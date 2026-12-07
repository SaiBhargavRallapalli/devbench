import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import { writeFile, readFile, unlink, mkdtemp, rmdir } from "fs/promises";
import { join } from "path";
import { tmpdir } from "os";
import { notebookToHtml, type Notebook } from "@/lib/notebook-to-html";
import { clientIp, createAsyncRateLimiter, isAllowedOrigin } from "@/lib/api-guard";

export const runtime = "nodejs";
/** Chromium PDF needs headroom on serverless (Hobby default is often too short). */
export const maxDuration = 60;

const execAsync = promisify(exec);

const MAX_FILE_BYTES = 50 * 1024 * 1024;

const isRateLimited = createAsyncRateLimiter("convert-notebook", 5);

/** Safe Content-Disposition filename (no quotes/CRLF/path separators). */
export function sanitizeDownloadFilename(name: string, fallback = "notebook.pdf"): string {
  const base = name.replace(/\.ipynb$/i, ".pdf");
  const cleaned = base
    .replace(/[\r\n"\\]/g, "")
    .replace(/[/\\?%*:|<>]/g, "_")
    .trim();
  if (!cleaned || cleaned === ".pdf") return fallback;
  return cleaned.slice(0, 180);
}

/** Minimal notebook shape check before Chromium (reject garbage uploads early). */
export function parseNotebookJson(raw: string): Notebook | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const cells = (data as { cells?: unknown }).cells;
  if (!Array.isArray(cells)) return null;
  return data as Notebook;
}

/** Skip jupyter on serverless — it isn't installed and only wastes spawn time. */
export function shouldTryJupyter(): boolean {
  if (process.env.DEVBENCH_SKIP_JUPYTER === "1") return false;
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) return false;
  // Cloudflare Workers have no child_process; use the Browser Rendering path.
  if (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers") return false;
  return true;
}

async function getBrowser() {
  // Cloudflare Workers: render with the Browser Rendering binding (Chromium
  // cannot run inside a Worker; @cloudflare/puppeteer drives a remote browser).
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    if ((env as Record<string, unknown> | undefined)?.BROWSER) {
      const puppeteer = await import("@cloudflare/puppeteer");
      return puppeteer.default.launch((env as { BROWSER: never }).BROWSER);
    }
  } catch {
    // Not running on Cloudflare — fall through to the Vercel/local path.
  }
  // On Vercel / serverless: use the bundled compressed Chromium.
  // On a Linux server with a system Chromium: set CHROMIUM_PATH env var.
  // Falls back to sparticuz in all other cases.
  if (process.env.CHROMIUM_PATH) {
    const puppeteer = await import("puppeteer-core");
    return puppeteer.default.launch({
      headless: true,
      executablePath: process.env.CHROMIUM_PATH,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });
  }

  const chromium = await import("@sparticuz/chromium");
  const puppeteer = await import("puppeteer-core");
  return puppeteer.default.launch({
    headless: true,
    executablePath: await chromium.default.executablePath(),
    args: chromium.default.args,
  });
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!isAllowedOrigin(origin)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const ip = clientIp(req);
  if (await isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Max 5 conversions per minute." },
      { status: 429 },
    );
  }

  // Temp paths are created with mkdtemp (atomic, 0700) on the jupyter path
  // only; the Browser Rendering path on Workers runs fully in-memory.
  let tempDir = "";
  let ipynbPath = "";
  let htmlPath = "";

  try {
    const form = await req.formData();
    const file = form.get("file");
    const scaleRaw = form.get("scale");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }
    if (!file.name.toLowerCase().endsWith(".ipynb")) {
      return NextResponse.json({ error: "Only .ipynb files are accepted." }, { status: 400 });
    }

    const scale = Math.min(1.0, Math.max(0.5, parseFloat(String(scaleRaw ?? "0.75")) || 0.75));
    const bytes = await file.arrayBuffer();
    if (bytes.byteLength > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "File exceeds the 50 MB limit." }, { status: 413 });
    }

    const ipynbBuffer = Buffer.from(bytes);

    // Step 1: ipynb → HTML
    // Prefer jupyter nbconvert on bare-metal hosts (better fidelity).
    // On serverless, skip straight to the JS renderer.
    let html: string;
    let jupyterAvailable = false;

    if (shouldTryJupyter()) {
      tempDir = await mkdtemp(join(tmpdir(), "nb-"));
      ipynbPath = join(tempDir, "notebook.ipynb");
      htmlPath = join(tempDir, "notebook.html");
      await writeFile(ipynbPath, ipynbBuffer);
      jupyterAvailable = await execAsync(
        `jupyter nbconvert --to html --output "${htmlPath}" "${ipynbPath}"`,
        { timeout: 120_000 },
      )
        .then(() => true)
        .catch(() => false);
    }

    if (jupyterAvailable) {
      html = await readFile(htmlPath, "utf-8");
    } else {
      const nb = parseNotebookJson(ipynbBuffer.toString("utf-8"));
      if (!nb) {
        return NextResponse.json(
          { error: "Invalid notebook JSON — expected an object with a cells array." },
          { status: 400 },
        );
      }
      const title = sanitizeDownloadFilename(file.name, "notebook.pdf").replace(/\.pdf$/i, "");
      html = notebookToHtml(nb, title, { includeCodeCells: true, includeOutputs: true });
    }

    // Step 2: HTML → PDF via Puppeteer
    const browser = await getBrowser();
    let pdfBytes: Uint8Array;
    try {
      const page = await browser.newPage();
      await page.setJavaScriptEnabled(false);
      // Network isolation: the HTML comes from an untrusted upload. Block
      // every network request so hostile markup can't make this function
      // reach internal addresses or exfiltrate data (blind SSRF). data:
      // and about: stay so inline notebook images still render.
      await page.setRequestInterception(true);
      page.on("request", (intercepted) => {
        const u = intercepted.url();
        if (u.startsWith("data:") || u.startsWith("about:")) {
          void intercepted.continue();
        } else {
          void intercepted.abort();
        }
      });
      await page.setContent(html, { waitUntil: "load", timeout: 60_000 });
      pdfBytes = await page.pdf({
        format: "A4",
        printBackground: true,
        scale,
        margin: { top: "10mm", right: "10mm", bottom: "10mm", left: "10mm" },
      });
    } finally {
      await browser.close();
    }

    const outName = sanitizeDownloadFilename(file.name);
    return new NextResponse(pdfBytes as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${outName}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Conversion failed. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  } finally {
    // Files are only written on the jupyter path (fs.unlink is unavailable
    // on Cloudflare Workers, where the Browser Rendering path runs in-memory).
    if (tempDir) {
      await Promise.allSettled([unlink(ipynbPath), unlink(htmlPath)]);
      await rmdir(tempDir).catch(() => {});
    }
  }
}
