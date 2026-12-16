// Copyright (c) 2026 DevBench contributors. MIT License.

/**
 * Affiliate / referral program registry.
 *
 * ## How to start earning
 * Replace each `href` below with your own tracked referral URL (e.g.
 * `https://vercel.com/?ref=devbench`). Every entry ships with the plain
 * product URL so links are useful and safe to ship *before* you have referral
 * codes — swapping in your link is the only step required to monetise.
 *
 * ## Compliance (do not skip)
 * - Every link with `isAffiliate: true` renders with
 *   `rel="sponsored nofollow noopener noreferrer"`. Google's webmaster
 *   guidelines require the `sponsored` relationship for paid/affiliate links;
 *   omitting it risks the AdSense account that powers site revenue.
 * - `AFFILIATE_DISCLOSURE` is shown adjacent to the links and summarised in
 *   the site privacy policy (FTC endorsement-guide requirement).
 *
 * These are deliberately *not* ad slots — they are editorial recommendations,
 * which monetise far better than display ads for a developer audience.
 */

export type AffiliateCategory = "hosting" | "domains" | "learning" | "tooling";

export type AffiliateProgram = {
  /** Stable id — used as the React key and for analytics event labels. */
  id: string;
  name: string;
  /** One-line, non-hyperbolic reason this is worth a developer's attention. */
  blurb: string;
  /**
   * Destination URL. Replace with your referral link to earn.
   * Left as the plain product URL until then — `isAffiliate` stays true so the
   * `sponsored` rel is already correct the moment you swap the URL in.
   */
  href: string;
  /** Whether this href is (or will be) a tracked referral link. */
  isAffiliate: boolean;
  category: AffiliateCategory;
  /**
   * Whether this program shows on the site. True only when `href` is the
   * program's real tracked referral link (placeholder URLs earn $0 and stay
   * hidden).
   */
  live: boolean;
  /**
   * Where a live program may render. Defaults to `"all"` (every
   * AffiliateRecommendations surface). `"hosting-pages"` restricts the
   * program to the hosting-category mount on the five hosting-relevant
   * tool pages (see `HOSTING_TOOL_SLUGS` in `src/app/tools/[slug]/layout.tsx`),
   * keeping it off the homepage, other tool pages and blog posts.
   * `"domain-pages"` does the same for the domain-category mount on the
   * domain tools (see `DOMAIN_TOOL_SLUGS` in the same file).
   */
  surfaces?: "all" | "hosting-pages" | "domain-pages";
};

/**
 * Master switch for showing affiliate recommendations.
 *
 * ON: DigitalOcean (below) carries its real Awin tracking link, so the
 * recommendation cards show on the pages its `surfaces` allows. Programs stay
 * hidden via `live: false` until their real tracked URLs are in place.
 */
export const AFFILIATE_ENABLED = true;

export const AFFILIATE_PROGRAMS: AffiliateProgram[] = [
  {
    id: "vercel",
    name: "Vercel",
    blurb: "Deploy frontend apps with zero config — what DevBench itself runs on.",
    href: "https://vercel.com/?ref=devbench",
    isAffiliate: true,
    category: "hosting",
    live: false,
  },
  {
    id: "digitalocean",
    name: "DigitalOcean",
    blurb: "Straightforward VPS and app hosting with predictable pricing.",
    // Real Awin tracking link (publisher 3157348, advertiser 123996),
    // generated in the Awin Link Builder and approved by DigitalOcean.
    href: "https://www.awin1.com/cread.php?awinmid=123996&awinaffid=3157348&ued=https%3A%2F%2Fwww.digitalocean.com%2F",
    isAffiliate: true,
    category: "hosting",
    live: true,
    // Page-scoped like Contabo: the hosting, deployment and domain/DNS tools
    // only. Kept off the homepage, blog posts and every unrelated tool page.
    surfaces: "hosting-pages",
  },
  {
    id: "contabo",
    name: "Contabo",
    blurb: "Configurable cloud VPS: opens Contabo's Core VPS 18 setup page.",
    // Real CJ tracking link (CID 8128847, website property 101930074,
    // advertiser 4639721, link 15807108), from the CJ Links & Products
    // dashboard after Contabo approved the application on 18 Nov 2026.
    // Placement approved by the site owner for the five hosting-relevant
    // tool pages only.
    href: "https://www.jdoqocy.com/click-101930074-15807108",
    isAffiliate: true,
    category: "hosting",
    live: true,
    surfaces: "hosting-pages",
  },
  {
    id: "namecheap",
    name: "Namecheap",
    blurb: "Register or transfer a domain, with DNS managed from the same account.",
    // Real Impact tracking link (account 7275861, campaign 4194432,
    // creative 5618), copied from the Namecheap partner dashboard after the
    // program was approved. Lands on namecheap.com's domain name search with
    // the click ID and campaign parameters intact.
    href: "https://namecheap.pxf.io/c/7275861/4194432/5618",
    isAffiliate: true,
    category: "domains",
    live: true,
    // Domain tools only: DNS Lookup. Kept off hosting pages, the homepage,
    // blog posts and every unrelated tool page.
    surfaces: "domain-pages",
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    blurb: "AI pair-programming that autocomplete the boilerplate you'd otherwise write.",
    href: "https://github.com/features/copilot?aff=devbench",
    isAffiliate: true,
    category: "tooling",
    live: false,
  },
];

/**
 * FTC / Google endorsement disclosure shown next to affiliate links.
 * Leads with the exact wording DigitalOcean's affiliate manager (Awin)
 * requires for approval, so one disclosure covers every link it sits above.
 */
export const AFFILIATE_DISCLOSURE =
  "These are affiliate links: we earn commissions, at no additional cost to you, " +
  "when you shop through the links below.";

/**
 * Builds the `rel` attribute for an external link.
 *
 * - Affiliate links always get `sponsored nofollow` (Google requirement).
 * - Non-affiliate external links get `nofollow` only.
 * - `noopener noreferrer` is always included for `target="_blank"` safety.
 */
export function affiliateRel(isAffiliate: boolean): string {
  const relationships = isAffiliate
    ? ["sponsored", "nofollow", "noopener", "noreferrer"]
    : ["nofollow", "noopener", "noreferrer"];
  return relationships.join(" ");
}

/**
 * Programs for a given category, or the site-wide programs when category is
 * omitted. A category call returns every live program in that category,
 * including scoped ones; the no-category call excludes programs scoped to
 * `hosting-pages` so they never render outside their approved placement.
 */
export function getAffiliatePrograms(category?: AffiliateCategory): AffiliateProgram[] {
  // Hidden while AFFILIATE_ENABLED is false — AffiliateRecommendations renders
  // nothing when this returns empty, so every surface hides at once.
  if (!AFFILIATE_ENABLED) return [];
  // Only programs with a real tracked referral link (`live`) are shown;
  // placeholder URLs stay hidden even when the master switch is on.
  const live = AFFILIATE_PROGRAMS.filter((p) => p.live);
  if (category) return live.filter((p) => p.category === category);
  return live.filter((p) => (p.surfaces ?? "all") === "all");
}

/**
 * Every live program in the given categories, page-scoped ones included.
 *
 * Used by pages that carry more than one relevant category in a single card
 * grid: DNS Lookup is both a hosting and a domain surface, so it shows one
 * "Recommended for developers" section rather than two stacked ones.
 */
export function getAffiliateProgramsForCategories(
  categories: readonly AffiliateCategory[],
): AffiliateProgram[] {
  if (!AFFILIATE_ENABLED) return [];
  return AFFILIATE_PROGRAMS.filter(
    (p) => p.live && categories.includes(p.category),
  );
}
