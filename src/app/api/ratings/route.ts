import { NextRequest, NextResponse } from "next/server";
import { clientIp, createAsyncRateLimiter, isAllowedOrigin } from "@/lib/api-guard";
import { getToolBySlug } from "@/lib/tools-registry";

/**
 * Tool rating storage, backed by Cloudflare D1 (binding `devbench_ratings`).
 * One vote per (tool, salted IP+UA hash); re-voting updates the vote.
 * On hosts without the D1 binding (local dev, Vercel preview) the route
 * degrades: GET reports zero ratings, POST answers 503.
 */

const isRateLimited = createAsyncRateLimiter("ratings", 30);
const VOTE_SALT = "devbench-ratings-v1";

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

async function getDb(): Promise<D1Database | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as Record<string, unknown> | undefined)?.devbench_ratings;
    return db ? (db as D1Database) : null;
  } catch {
    return null; // Not running on Cloudflare.
  }
}

async function voterHash(req: NextRequest, slug: string): Promise<string> {
  const material = `${VOTE_SALT}|${slug}|${clientIp(req)}|${req.headers.get("user-agent") ?? ""}`;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(material));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function validSlug(req: NextRequest): string | null {
  const slug = (req.nextUrl.searchParams.get("slug") ?? "").trim();
  return slug && getToolBySlug(slug) ? slug : null;
}

export async function GET(req: NextRequest) {
  const slug = validSlug(req);
  if (!slug) return json({ error: "Unknown tool." }, 400);

  const db = await getDb();
  if (!db) return json({ slug, count: 0, average: null, yourRating: null });

  const row = await db
    .prepare("SELECT COUNT(*) AS count, AVG(rating) AS average FROM tool_votes WHERE tool_slug = ?")
    .bind(slug)
    .first<{ count: number; average: number | null }>();

  let yourRating: number | null = null;
  const hash = await voterHash(req, slug);
  const mine = await db
    .prepare("SELECT rating FROM tool_votes WHERE tool_slug = ? AND voter_hash = ?")
    .bind(slug, hash)
    .first<{ rating: number }>();
  if (mine) yourRating = mine.rating;

  const count = Number(row?.count ?? 0);
  const average = count > 0 && row?.average != null ? Math.round(row.average * 100) / 100 : null;
  return json({ slug, count, average, yourRating });
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req.headers.get("origin"))) {
    return json({ error: "Forbidden." }, 403);
  }
  if (await isRateLimited(clientIp(req))) {
    return json({ error: "Rate limit exceeded. Try again in a minute." }, 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }
  const slug = typeof (body as { slug?: unknown })?.slug === "string" ? (body as { slug: string }).slug.trim() : "";
  const rating = Number((body as { rating?: unknown })?.rating);
  if (!slug || !getToolBySlug(slug)) return json({ error: "Unknown tool." }, 400);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return json({ error: "Rating must be a whole number from 1 to 5." }, 400);
  }

  const db = await getDb();
  if (!db) return json({ error: "Ratings are temporarily unavailable." }, 503);

  const hash = await voterHash(req, slug);
  await db
    .prepare(
      `INSERT INTO tool_votes (tool_slug, voter_hash, rating)
       VALUES (?, ?, ?)
       ON CONFLICT (tool_slug, voter_hash)
       DO UPDATE SET rating = excluded.rating, updated_at = datetime('now')`,
    )
    .bind(slug, hash, rating)
    .run();

  const row = await db
    .prepare("SELECT COUNT(*) AS count, AVG(rating) AS average FROM tool_votes WHERE tool_slug = ?")
    .bind(slug)
    .first<{ count: number; average: number | null }>();
  const count = Number(row?.count ?? 0);
  const average = count > 0 && row?.average != null ? Math.round(row.average * 100) / 100 : null;
  return json({ slug, count, average, yourRating: rating });
}
