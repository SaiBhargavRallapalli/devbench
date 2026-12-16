// Copyright (c) 2026 DevBench contributors. MIT License.
import {
  getToolBySlug,
  getToolsByCategory,
  type Tool,
} from "@/lib/tools-registry";

/**
 * Curated strongly-related tools (3–5 each). Falls back to siblings in the same category.
 */
const CURATED_RELATED: Partial<Record<string, readonly string[]>> = {
  "json-formatter": ["json-diff", "json-to-yaml", "json-to-csv", "yaml-formatter", "csv-to-json"],
  "json-diff": ["json-formatter", "text-diff", "json-to-yaml", "yaml-formatter"],
  "json-to-yaml": ["yaml-to-json", "json-formatter", "yaml-formatter", "json-to-csv"],
  "yaml-to-json": ["json-to-yaml", "yaml-formatter", "json-formatter", "json-to-typescript"],
  "yaml-formatter": ["json-to-yaml", "yaml-to-json", "json-formatter", "json-diff"],
  "json-to-csv": ["csv-to-json", "json-formatter", "json-to-tsv", "json-to-typescript"],
  "csv-to-json": ["json-to-csv", "json-formatter", "json-to-tsv", "tsv-to-json"],
  "json-to-tsv": ["tsv-to-json", "json-to-csv", "csv-to-json"],
  "tsv-to-json": ["json-to-tsv", "json-to-csv", "csv-to-json"],
  "json-to-typescript": ["json-formatter", "json-to-csv", "json-to-xml", "xml-to-json"],

  // 2026-10 expansion
  "code-runner": ["env-validator", "json-formatter", "text-diff", "regex-tester"],
  "image-compress-target": ["image-compressor", "image-resizer", "image-to-pdf", "compress-pdf"],
  "image-crop": ["image-resizer", "image-rotate", "image-compressor", "image-merger"],
  "image-rotate": ["image-crop", "image-resizer", "image-format-converter", "image-compressor"],
  "image-resize-units": ["image-resizer", "image-compress-target", "passport-photo", "image-to-pdf"],
  "passport-photo": ["image-resize-units", "image-crop", "background-remover", "image-to-pdf"],
  "remove-image-metadata": ["exif-viewer", "image-compressor", "image-format-converter", "image-to-pdf"],
  "favicon-generator": ["image-resizer", "image-format-converter", "base64-image", "qr-code", "barcode-generator"],
  "signature-maker": ["image-to-pdf", "text-to-pdf", "pdf-to-text", "image-crop"],
  "pdf-to-text": ["image-to-text", "pdf-to-jpg", "compress-pdf", "merge-pdf", "pdf-page-editor"],
  "image-to-text": ["pdf-to-text", "image-to-pdf", "exif-viewer", "image-compressor"],
  "text-to-handwriting": ["text-to-pdf", "word-counter", "notepad-plus-plus", "signature-maker"],
  "json-to-xml": ["xml-to-json", "json-formatter", "json-to-typescript"],
  "xml-to-json": ["json-to-xml", "json-formatter", "xml-suite"],

  "base64-encode": ["base64-decode", "url-encode", "text-to-hex", "base64-image"],
  "base64-decode": ["base64-encode", "url-decode", "hex-to-text", "base64-image"],
  "url-encode": ["url-decode", "base64-encode", "html-entity-encode", "string-escape"],
  "url-decode": ["url-encode", "base64-decode", "html-entity-decode", "string-escape"],
  "html-entity-encode": ["html-entity-decode", "url-encode", "base64-encode", "string-escape"],
  "html-entity-decode": ["html-entity-encode", "url-decode", "base64-decode"],
  "text-to-hex": ["hex-to-text", "text-to-binary", "base64-encode"],
  "hex-to-text": ["text-to-hex", "binary-to-text", "base64-decode"],
  "text-to-binary": ["binary-to-text", "text-to-hex", "base64-encode"],
  "binary-to-text": ["text-to-binary", "hex-to-text", "base64-decode"],
  "base64-image": ["base64-encode", "base64-decode", "image-compressor"],
  "speed-test": ["dns-lookup", "ip-info", "websocket-tester", "http-status-reference"],
  "down-detector": ["dns-lookup", "ip-info", "http-status-reference", "speed-test"],
  "stopwatch": ["timer", "countdown-creator", "countdown-calculator", "world-clock"],
  "timer": ["stopwatch", "countdown-creator", "countdown-calculator", "days-between-dates"],
  "countdown-creator": ["countdown-calculator", "timer", "days-between-dates", "world-clock"],
  "calendar-generator": ["custom-calendar", "days-between-dates", "countdown-creator", "date-calculator"],
  "custom-calendar": ["calendar-generator", "countdown-creator", "date-calculator", "days-between-dates"],
  "on-this-day": ["date-pattern", "calendar-generator", "days-between-dates", "custom-calendar"],
  "date-pattern": ["on-this-day", "unix-timestamp", "week-number-calculator", "days-between-dates"],
  "moon-phases": ["timezone-converter", "date-pattern", "countdown-creator", "on-this-day"],
  "fun-holidays": ["on-this-day", "spin-wheel", "countdown-creator", "calendar-generator"],
  "coin-flip": ["dice-roller", "magic-8-ball", "spin-wheel", "uuid-generator"],
  "dice-roller": ["coin-flip", "magic-8-ball", "spin-wheel", "uuid-generator"],
  "magic-8-ball": ["coin-flip", "dice-roller", "spin-wheel", "fun-holidays"],
  "spin-wheel": ["uuid-generator", "password-generator", "qr-code"],
  "iq-test": ["spin-wheel", "random-number-generator", "stopwatch", "magic-8-ball", "timer"],
  "random-number-generator": ["coin-flip", "dice-roller", "spin-wheel", "magic-8-ball", "uuid-generator"],

  // 2026-11 expansion
  "fancy-text": ["case-converter", "word-counter", "string-inspector", "notepad-plus-plus"],
  "html-formatter": ["html-minifier", "html-preview", "css-minifier", "markdown-preview"],
  "meta-tag-generator": ["word-counter", "slug-generator", "html-formatter", "json-formatter"],
  "business-day-calculator": ["days-between-dates", "date-calculator", "countdown-calculator", "week-number-calculator"],
  rot13: ["morse-code", "base64-encode", "text-to-hex"],
  "morse-code": ["rot13", "text-to-hex", "base64-encode"],

  "regex-tester": ["text-diff", "find-replace", "string-inspector", "string-escape", "markdown-preview"],
  "text-diff": ["json-diff", "regex-tester", "find-replace", "xml-suite"],
  "px-to-rem": ["unit-converter", "color-converter", "css-minifier", "css-box-shadow"],
  "extract-emails-urls": ["find-replace", "line-sorter", "regex-tester", "url-parser"],
  "jsonl-converter": ["json-formatter", "json-to-csv", "json-diff", "csv-to-json"],
  "markdown-table-generator": ["markdown-preview", "csv-to-json", "json-to-csv", "markdown-to-html", "strip-markdown"],
  "markdown-preview": ["markdown-to-html", "markdown-table-generator", "html-to-pdf", "word-counter", "slug-generator", "notepad-plus-plus"],
  "case-converter": ["slug-generator", "find-replace", "word-counter"],
  "word-counter": ["case-converter", "markdown-preview", "lorem-ipsum"],
  "slug-generator": ["case-converter", "url-encode", "word-counter"],
  "find-replace": ["regex-tester", "text-diff", "case-converter"],
  "string-escape": ["url-encode", "url-decode", "base64-encode", "html-entity-encode", "regex-tester"],
  "string-inspector": ["regex-tester", "text-to-hex", "word-counter"],
  "line-sorter": ["find-replace", "whitespace-normalizer", "text-diff"],
  "whitespace-normalizer": ["line-sorter", "find-replace", "text-diff"],
  "lorem-ipsum": ["word-counter", "markdown-preview", "case-converter"],

  // numbers cluster: both pages were unreachable from any other tool page
  "number-to-words": ["roman-numerals", "word-counter", "text-to-hex", "text-to-binary"],
  "roman-numerals": ["number-to-words", "word-counter", "text-to-binary"],

  // markdown cluster: html-to-markdown and strip-markdown had no related links at all
  "markdown-to-html": ["markdown-preview", "markdown-table-generator", "html-to-markdown", "strip-markdown"],
  "html-to-markdown": ["markdown-to-html", "strip-markdown", "markdown-preview"],
  "strip-markdown": ["markdown-preview", "html-to-markdown", "word-counter"],

  "hash-generator": ["password-generator", "uuid-generator", "aes-encrypt-decrypt", "jwt-debugger"],
  "uuid-generator": ["hash-generator", "password-generator", "semver-compare"],
  "password-generator": ["hash-generator", "uuid-generator", "aes-encrypt-decrypt"],
  "jwt-debugger": ["hash-generator", "base64-decode", "json-formatter"],
  "aes-encrypt-decrypt": ["hash-generator", "password-generator", "base64-encode"],
  "cron-parser": ["unix-timestamp", "timezone-converter", "epoch", "date-calculator"],
  "unix-timestamp": ["timezone-converter", "days-between-dates", "cron-parser", "date-pattern"],
  "timezone-converter": ["unix-timestamp", "days-between-dates", "date-calculator"],
  "semver-compare": ["hash-generator", "uuid-generator", "json-diff"],
  "curl-formatter": ["curl-to-fetch", "json-formatter", "url-parser", "dotenv-parser"],
  "sql-formatter": ["json-formatter", "dotenv-parser", "toml-to-json"],
  "dotenv-parser": ["toml-to-json", "yaml-formatter", "json-formatter"],
  "toml-to-json": ["yaml-to-json", "json-formatter", "dotenv-parser"],
  "chmod-calculator": ["hash-generator", "regex-tester", "uuid-generator"],
  "url-parser": ["url-encode", "url-decode", "curl-formatter"],

  "merge-pdf": ["split-pdf", "compress-pdf", "pdf-to-jpg", "rotate-pdf", "organize-pdf"],
  "split-pdf": ["merge-pdf", "compress-pdf", "organize-pdf"],
  "compress-pdf": ["merge-pdf", "split-pdf", "pdf-to-jpg"],
  "pdf-to-jpg": ["image-to-pdf", "image-format-converter", "compress-pdf"],
  "image-to-pdf": ["image-merger", "pdf-to-jpg", "html-to-pdf", "text-to-pdf", "image-format-converter"],
  "html-to-pdf": ["markdown-preview", "text-to-pdf", "image-to-pdf"],
  "text-to-pdf": ["html-to-pdf", "markdown-preview", "merge-pdf"],
  "watermark-pdf": ["merge-pdf", "compress-pdf", "organize-pdf"],
  "organize-pdf": ["merge-pdf", "split-pdf", "rotate-pdf", "pdf-page-numbers", "pdf-page-editor"],
  "rotate-pdf": ["organize-pdf", "merge-pdf", "split-pdf", "pdf-page-numbers", "pdf-page-editor"],

  "image-compressor": ["image-resizer", "image-merger", "svg-optimizer", "base64-image", "image-filters"],
  "image-resizer": ["image-compressor", "image-merger", "aspect-ratio", "color-converter"],
  "image-merger": ["image-resizer", "image-crop", "image-rotate", "image-to-pdf", "image-compressor"],
  "image-format-converter": ["image-compressor", "image-resizer", "image-merger", "svg-optimizer", "image-to-pdf"],
  "svg-optimizer": ["image-format-converter", "image-compressor", "qr-code", "color-converter"],
  "color-converter": ["contrast-checker", "color-palette", "image-resizer"],
  "contrast-checker": ["color-converter", "color-palette", "markdown-preview"],
  "color-palette": ["color-converter", "contrast-checker", "qr-code"],
  "qr-code": ["slug-generator", "url-encode", "svg-optimizer", "barcode-generator"],
  "barcode-generator": ["qr-code", "image-resizer", "favicon-generator", "svg-optimizer"],
  "image-watermark": ["image-filters", "image-crop", "image-compressor", "watermark-pdf"],
  "image-filters": ["image-watermark", "image-compressor", "image-format-converter", "contrast-checker"],

  "unit-converter": ["temperature-converter", "base-converter", "byte-converter"],
  "temperature-converter": ["unit-converter", "currency-converter", "base-converter"],
  "base-converter": ["unit-converter", "text-to-hex", "byte-converter"],
  "byte-converter": ["base-converter", "unit-converter", "text-to-hex"],
  "currency-converter": ["tip-calculator", "loan-emi-calculator", "gst-calculator"],

  "loan-emi-calculator": ["compound-interest", "sip-calculator", "fd-calculator", "gst-calculator", "percentage-calc"],
  "sip-calculator": ["compound-interest", "fd-calculator", "loan-emi-calculator", "roi-calculator"],
  "fd-calculator": ["compound-interest", "simple-interest", "sip-calculator", "loan-emi-calculator"],
  "compound-interest": ["sip-calculator", "fd-calculator", "loan-emi-calculator", "percentage-calc", "gst-calculator"],
  "gst-calculator": ["loan-emi-calculator", "tip-calculator", "percentage-calc", "profit-loss-calculator"],
  "tip-calculator": ["gst-calculator", "currency-converter", "percentage-calc"],
  "percentage-calc": ["loan-emi-calculator", "compound-interest", "tip-calculator", "profit-loss-calculator"],

  "bmi-calculator": ["body-fat-calculator", "calorie-calculator", "water-intake-calculator"],
  "calorie-calculator": ["bmi-calculator", "water-intake-calculator", "bmr-calculator"],
  "body-fat-calculator": ["bmi-calculator", "calorie-calculator", "water-intake-calculator"],
  "water-intake-calculator": ["calorie-calculator", "bmi-calculator", "bmr-calculator"],

  "quadratic-solver": ["percentage-calc", "gcd-lcm-calculator", "pythagorean-theorem"],
  "gcd-lcm-calculator": ["quadratic-solver", "percentage-calc", "pythagorean-theorem"],
  "cgpa-to-percentage": ["percentage-calc", "quadratic-solver", "gcd-lcm-calculator", "salary-hike-calculator"],
  "pythagorean-theorem": ["quadratic-solver", "aspect-ratio", "percentage-calc"],
  "aspect-ratio": ["image-resizer", "pythagorean-theorem", "percentage-calc"],
  "graph-calculator": ["quadratic-solver", "gcd-lcm-calculator", "percentage-calc"],

  "days-between-dates": ["unix-timestamp", "timezone-converter", "date-calculator"],
  "date-calculator": ["days-between-dates", "unix-timestamp", "timezone-converter"],

  "simple-interest": ["compound-interest", "loan-emi-calculator", "percentage-calc", "gst-calculator"],
  "discount-calculator": ["tip-calculator", "gst-calculator", "percentage-calc"],
  "roi-calculator": ["profit-loss-calculator", "compound-interest", "percentage-calc"],
  "profit-loss-calculator": ["roi-calculator", "gst-calculator", "percentage-calc"],
  "salary-hike-calculator": ["roi-calculator", "percentage-calc", "compound-interest"],

  "bmr-calculator": ["calorie-calculator", "bmi-calculator", "water-intake-calculator"],
  "countdown-calculator": ["days-between-dates", "date-calculator", "age-calculator"],
  "week-number-calculator": ["days-between-dates", "date-calculator", "unix-timestamp", "date-pattern"],
  "due-date-calculator": ["days-between-dates", "date-calculator", "age-calculator"],

  "background-remover": ["image-format-converter", "image-compressor", "image-resizer"],
  "pdf-page-editor": ["split-pdf", "organize-pdf", "merge-pdf", "pdf-page-numbers", "rotate-pdf"],
  "pdf-page-numbers": ["organize-pdf", "pdf-page-editor", "merge-pdf", "rotate-pdf", "watermark-pdf"],
  "pdf-compare": ["text-diff", "merge-pdf", "split-pdf"],
  "xml-suite": ["json-to-xml", "xml-to-json", "json-formatter", "regex-tester"],
  "age-calculator": ["days-between-dates", "date-calculator", "due-date-calculator"],
  "gradient-generator": ["color-palette", "color-converter", "contrast-checker"],
  "html-preview": ["html-to-pdf", "markdown-preview", "html-minifier"],
  "http-status-reference": ["url-parser", "curl-formatter", "webhook-simulator"],
  "css-box-shadow": ["gradient-generator", "color-converter", "html-preview"],
  "exif-viewer": ["image-format-converter", "image-resizer", "base64-image"],
  "unicode-checker": ["string-inspector", "regex-tester", "text-to-hex"],
  "mermaid-editor": ["markdown-preview", "svg-optimizer", "html-preview"],
  "websocket-tester": ["curl-formatter", "url-parser", "webhook-simulator"],
  "ipynb-to-pdf": ["markdown-preview", "text-to-pdf", "html-to-pdf"],
  "gitignore-generator": ["license-generator", "env-validator", "dotenv-parser"],
  "license-generator": ["gitignore-generator", "semver-compare", "uuid-generator"],
  "env-validator": ["dotenv-parser", "gitignore-generator", "password-generator"],
  "har-analyzer": ["curl-formatter", "log-parser", "http-status-reference", "json-formatter"],
  "dns-lookup": ["ip-info", "url-parser", "curl-formatter"],
  "ip-info": ["dns-lookup", "url-parser", "curl-formatter"],
  "npm-compare": ["semver-compare", "hash-generator", "uuid-generator"],
  "notepad-plus-plus": ["markdown-preview", "text-diff", "find-replace", "regex-tester", "line-sorter"],
};

export function getRelatedToolSlugs(slug: string, max = 5): string[] {
  const curated = CURATED_RELATED[slug];
  if (curated?.length) {
    return curated
      .filter((s) => s !== slug && getToolBySlug(s))
      .slice(0, max);
  }

  const tool = getToolBySlug(slug);
  if (!tool) return [];

  return getToolsByCategory(tool.category)
    .filter((t) => t.slug !== slug)
    .slice(0, max)
    .map((t) => t.slug);
}

export function getRelatedTools(slug: string, max = 5): Tool[] {
  return getRelatedToolSlugs(slug, max)
    .map((s) => getToolBySlug(s))
    .filter((t): t is Tool => Boolean(t));
}

/** Descriptive link label — prefer shortName when it reads well as anchor text. */
export function relatedToolLinkLabel(tool: Tool): string {
  if (tool.shortName.length <= 24 && !tool.shortName.includes("→")) {
    return tool.name.includes(tool.shortName) ? tool.shortName : tool.name;
  }
  return tool.name;
}
