// Copyright (c) 2026 DevBench contributors. MIT License.
import type { Result } from "./_shared";
import { sanitizeHtml } from "@/lib/sanitize-html";

export function caseConvert(input: string, targetCase: string): Result {
  const words = input.match(/[a-zA-Z0-9]+/g) || [];
  if (!words.length) return input;

  switch (targetCase) {
    case "camelCase":
      return words
        .map((w, i) =>
          i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join("");
    case "PascalCase":
      return words
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join("");
    case "snake_case":
      return words.map((w) => w.toLowerCase()).join("_");
    case "kebab-case":
      return words.map((w) => w.toLowerCase()).join("-");
    case "UPPER_CASE":
      return words.map((w) => w.toUpperCase()).join("_");
    case "lower":
      return input.toLowerCase();
    case "Title":
      return input.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    case "Sentence":
      return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    default:
      return input;
  }
}

export function slugify(input: string): Result {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function wordCount(input: string) {
  const text = input.trim();
  if (!text) return { words: 0, characters: 0, "characters (no spaces)": 0, sentences: 0, paragraphs: 0, "reading time": "0 min", "speaking time": "0 min" };
  const words = text.split(/\s+/).filter(Boolean).length;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = (text.match(/[.!?]+/g) || []).length || (text.length > 0 ? 1 : 0);
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length || 1;
  const readingMin = Math.max(1, Math.ceil(words / 200));
  const speakingMin = Math.max(1, Math.ceil(words / 130));
  return {
    words,
    characters: chars,
    "characters (no spaces)": charsNoSpace,
    sentences,
    paragraphs,
    "reading time": `${readingMin} min`,
    "speaking time": `${speakingMin} min`,
  };
}

const LOREM_SENTENCES = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
  "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
  "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.",
  "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit.",
  "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse.",
  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
  "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit.",
  "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus.",
  "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis.",
  "Nulla facilisi morbi tempus iaculis urna id volutpat lacus laoreet.",
  "Viverra maecenas accumsan lacus vel facilisis volutpat est velit.",
];

const LOREM_WORDS = LOREM_SENTENCES.join(" ").split(/\s+/);

export function loremIpsum(count: number, unit: "paragraphs" | "sentences" | "words"): Result {
  count = Math.min(count, 50);
  if (unit === "words") {
    const result: string[] = [];
    for (let i = 0; i < count; i++) result.push(LOREM_WORDS[i % LOREM_WORDS.length]);
    return result.join(" ");
  }
  if (unit === "sentences") {
    const result: string[] = [];
    for (let i = 0; i < count; i++) result.push(LOREM_SENTENCES[i % LOREM_SENTENCES.length]);
    return result.join(" ");
  }
  const paras: string[] = [];
  for (let p = 0; p < count; p++) {
    const sentCount = 4 + (p % 3);
    const para: string[] = [];
    for (let s = 0; s < sentCount; s++) {
      para.push(LOREM_SENTENCES[(p * sentCount + s) % LOREM_SENTENCES.length]);
    }
    paras.push(para.join(" "));
  }
  return paras.join("\n\n");
}

export function sortLines(input: string, mode: string): Result {
  const lines = input.split("\n");
  switch (mode) {
    case "asc":
      return lines.sort((a, b) => a.localeCompare(b)).join("\n");
    case "desc":
      return lines.sort((a, b) => b.localeCompare(a)).join("\n");
    case "reverse":
      return lines.reverse().join("\n");
    case "shuffle":
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // lgtm[js/insecure-randomness] — visual shuffle, not a security token // CodeQL[js/insecure-randomness]
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      return lines.join("\n");
    case "unique": {
      const unique = [...new Set(lines)];
      const removed = lines.length - unique.length;
      return `${unique.join("\n")}\n\n--- Removed ${removed} duplicate(s) ---`;
    }
    default:
      return input;
  }
}

export function findReplace(
  input: string,
  find: string,
  replace: string,
  useRegex: boolean,
  caseInsensitive: boolean
): Result {
  if (!find) return input;
  try {
    if (useRegex) {
      const flags = "g" + (caseInsensitive ? "i" : "");
      const re = new RegExp(find, flags);
      const count = (input.match(re) || []).length;
      return { output: input.replace(re, replace), error: count === 0 ? "No matches found" : undefined };
    }
    const flags = caseInsensitive ? "gi" : "g";
    const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(escaped, flags);
    const count = (input.match(re) || []).length;
    return { output: input.replace(re, replace), error: count === 0 ? "No matches found" : undefined };
  } catch (e) {
    return { output: "", error: `Invalid regex: ${(e as Error).message}` };
  }
}

export function normalizeWhitespace(input: string, mode: string): Result {
  switch (mode) {
    case "collapse":
      return input.replace(/ {2,}/g, " ");
    case "trim":
      return input.split("\n").map((l) => l.trim()).join("\n");
    case "remove-blank":
      return input.split("\n").filter((l) => l.trim()).join("\n");
    case "single-space":
      return input.replace(/\s+/g, " ").trim();
    case "all":
      return input
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l)
        .map((l) => l.replace(/ {2,}/g, " "))
        .join("\n");
    default:
      return input;
  }
}

export function reverseString(input: string): Result {
  return [...input].reverse().join("");
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Allow only safe link schemes and reject attribute-breakout characters. */
function sanitizeMarkdownHref(href: string): string {
  const trimmed = href.trim();
  if (!/^(https?:\/\/|\/|#|mailto:)/i.test(trimmed)) return "#";
  if (/["'<>`\s]/.test(trimmed)) return "#";
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return "#";
  return trimmed;
}

/** Inline Markdown rules, applied to paragraph text and to table cells. */
function renderInlineMarkdown(text: string): string {
  let out = text;
  out = out.replace(/~~(.+?)~~/g, "<del>$1</del>");
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*(.+?)\*/g, "<em>$1</em>");
  out = out.replace(/`(.+?)`/g, "<code>$1</code>");
  out = out.replace(/\[(.+?)\]\((.+?)\)/g, (_, label, href) => {
    const safeHref = sanitizeMarkdownHref(String(href));
    return `<a href="${escapeHtmlAttr(safeHref)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  // Bare URLs become links, but never inside an href or an anchor's own text:
  // the match must start at a line start, whitespace or an opening bracket.
  out = out.replace(/(^|[\s(])(https?:\/\/[^\s<"]+)/g, (whole, lead: string, url: string) => {
    const trailing = /[.,;:!?)\]]+$/.exec(url)?.[0] ?? "";
    const clean = trailing ? url.slice(0, -trailing.length) : url;
    const safeHref = sanitizeMarkdownHref(clean);
    if (safeHref === "#") return whole;
    return `${lead}<a href="${escapeHtmlAttr(safeHref)}" target="_blank" rel="noopener noreferrer">${clean}</a>${trailing}`;
  });
  return out;
}

const CODE_PLACEHOLDER = /\u0000CODE(\d+)\u0000/g;
const TABLE_PLACEHOLDER = /\u0000TBL(\d+)\u0000/g;

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Pull fenced code blocks out before anything escapes or rewrites them, so the
 * code keeps its own characters and the inline rules cannot touch it.
 */
function extractFencedCode(input: string, blocks: string[]): string {
  const lines = input.split("\n");
  const kept: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const open = /^\s*```+\s*([A-Za-z0-9_+-]*)\s*$/.exec(lines[i]);
    if (!open) {
      kept.push(lines[i]);
      continue;
    }
    const body: string[] = [];
    let next = i + 1;
    let closed = false;
    for (; next < lines.length; next++) {
      if (/^\s*```+\s*$/.test(lines[next])) {
        closed = true;
        break;
      }
      body.push(lines[next]);
    }
    if (!closed) {
      kept.push(lines[i]);
      continue;
    }
    const language = open[1];
    const className = language ? ` class="language-${language}"` : "";
    blocks.push(`<pre><code${className}>${escapeHtmlText(body.join("\n"))}</code></pre>`);
    kept.push(`\u0000CODE${blocks.length - 1}\u0000`);
    i = next;
  }
  return kept.join("\n");
}

/** Split a table row into trimmed cells, or null when the line has no pipes. */
function splitTableRow(line: string): string[] | null {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return null;
  let inner = trimmed;
  if (inner.startsWith("|")) inner = inner.slice(1);
  if (inner.endsWith("|")) inner = inner.slice(0, -1);
  const cells = inner.split("|").map((c) => c.trim());
  return cells.length ? cells : null;
}

const TABLE_DELIMITER_CELL = /^:?-{1,}:?$/;

/** Parse the | --- | :---: | row, returning one alignment per column. */
function parseTableDelimiter(line: string, columns: number): (string | null)[] | null {
  const cells = splitTableRow(line);
  if (!cells || cells.length !== columns) return null;
  const aligns: (string | null)[] = [];
  for (const cell of cells) {
    if (!TABLE_DELIMITER_CELL.test(cell)) return null;
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    aligns.push(left && right ? "center" : left ? "left" : right ? "right" : null);
  }
  return aligns;
}

/**
 * Pull GFM tables out of the document and swap them for placeholders, so the
 * line-oriented passes below cannot wrap table markup in paragraphs.
 */
function extractTables(html: string, tables: string[]): string {
  const lines = html.split("\n");
  const kept: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const header = splitTableRow(lines[i]);
    const align = header ? parseTableDelimiter(lines[i + 1] ?? "", header.length) : null;
    if (!header || !align) {
      kept.push(lines[i]);
      continue;
    }
    const rows: string[][] = [];
    let next = i + 2;
    while (next < lines.length) {
      const row = splitTableRow(lines[next]);
      if (!row || row.length !== header.length) break;
      rows.push(row);
      next++;
    }
    // The sanitizer drops presentational attributes, so alignment travels as a
    // class the preview styles. Copied HTML keeps the class and renders plainly.
    const cellAlign = (index: number) => (align[index] ? ` class="md-align-${align[index]}"` : "");
    const head = header
      .map((cell, index) => `<th${cellAlign(index)}>${renderInlineMarkdown(cell)}</th>`)
      .join("");
    const body = rows
      .map(
        (row) =>
          "<tr>" +
          row.map((cell, index) => `<td${cellAlign(index)}>${renderInlineMarkdown(cell)}</td>`).join("") +
          "</tr>"
      )
      .join("\n");
    const table =
      `<table>\n<thead>\n<tr>${head}</tr>\n</thead>` +
      (rows.length ? `\n<tbody>\n${body}\n</tbody>` : "") +
      `\n</table>`;
    tables.push(table);
    kept.push(`\u0000TBL${tables.length - 1}\u0000`);
    i = next - 1;
  }
  return kept.join("\n");
}

export function markdownToHtml(input: string): Result {
  const codeBlocks: string[] = [];
  const withoutCode = extractFencedCode(input.replace(/\r\n/g, "\n"), codeBlocks);
  // Escape HTML entities before any rule runs: no raw tags can survive.
  let html = escapeHtmlText(withoutCode);
  const tables: string[] = [];
  html = extractTables(html, tables);
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");
  html = renderInlineMarkdown(html);
  html = html.replace(/^- \[( |x|X)\] (.+)$/gm, (_, mark: string, text: string) => {
    const box = mark === " " ? "\u2610" : "\u2611";
    return `<li class="task-item"><span class="task-box" aria-hidden="true">${box}</span> ${renderInlineMarkdown(text)}</li>`;
  });
  html = html.replace(/^- (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li[^>]*>.*<\/li>\n?)+/g, (m) => `<ul>\n${m}</ul>\n`);
  html = html.replace(/^(?!<[hulo]|\u0000TBL|\u0000CODE)((?!^\s*$).+)$/gm, "<p>$1</p>");
  html = html.replace(TABLE_PLACEHOLDER, (_, index) => tables[Number(index)] ?? "");
  html = html.replace(CODE_PLACEHOLDER, (_, index) => codeBlocks[Number(index)] ?? "");
  return sanitizeHtml(html);
}

/** Remove every <tag ...> by scanning, one pass, no regex sanitizing. */
function stripTagsScan(input: string): string {
  let out = "";
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (ch === "<" && /[A-Za-z/!]/.test(input[i + 1] ?? "")) {
      const end = input.indexOf(">", i);
      if (end === -1) break;
      i = end + 1;
    } else {
      out += ch;
      i++;
    }
  }
  return out;
}

/** Drop <name>...</name> blocks, case-insensitively, by scanning. */
function removeElementBlocks(input: string, name: string): string {
  const lower = input.toLowerCase();
  const open = "<" + name;
  const close = "</" + name;
  let out = "";
  let i = 0;
  for (;;) {
    const start = lower.indexOf(open, i);
    if (start === -1) return out + input.slice(i);
    out += input.slice(i, start);
    const closeAt = lower.indexOf(close, start);
    if (closeAt === -1) return out;
    const gt = lower.indexOf(">", closeAt);
    i = gt === -1 ? input.length : gt + 1;
  }
}

export function htmlToMarkdown(input: string): Result {
  let md = input.replace(/\r\n/g, "\n");
  // Drop script and style blocks entirely.
  md = removeElementBlocks(removeElementBlocks(md, "script"), "style");
  // Fenced code blocks first, so their content is left alone.
  const blocks: string[] = [];
  md = md.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_m, inner: string) => {
    const code = stripTagsScan(inner);
    blocks.push("\n\n```\n" + code.replace(/^\n|\n$/g, "") + "\n```\n\n");
    return `\u0000BLOCK${blocks.length - 1}\u0000`;
  });
  for (let n = 1; n <= 6; n++) {
    const re = new RegExp(`<h${n}[^>]*>([\\s\\S]*?)<\\/h${n}>`, "gi");
    md = md.replace(re, (_m, t: string) => `\n\n${"#".repeat(n)} ${t.trim()}\n\n`);
  }
  md = md.replace(/<(strong|b)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, "**$3**");
  md = md.replace(/<(em|i)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, "*$3*");
  md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");
  md = md.replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");
  md = md.replace(/<img\s[^>]*>/gi, (tag) => {
    const src = /src="([^"]*)"/i.exec(tag)?.[1] ?? "";
    const alt = /alt="([^"]*)"/i.exec(tag)?.[1] ?? "";
    return `![${alt}](${src})`;
  });
  md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, t: string) =>
    "\n\n" + stripTagsScan(t).trim().split("\n").map((l) => "> " + l.trim()).join("\n") + "\n\n"
  );
  // Lists: ordered lists are numbered, unordered use dashes.
  md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_m, inner: string) => {
    let i = 0;
    return "\n\n" + inner.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_x, t: string) => `${++i}. ${t.trim()}\n`) + "\n";
  });
  md = md.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_m, t: string) => `- ${t.trim()}\n`);
  md = md.replace(/<\/?(ul|ol)[^>]*>/gi, "\n");
  md = md.replace(/<hr\s*\/?>/gi, "\n\n---\n\n");
  md = md.replace(/<br\s*\/?>/gi, "  \n");
  md = md.replace(/<\/p>/gi, "\n\n").replace(/<p[^>]*>/gi, "");
  md = md.replace(/<\/?[^>]+(>|$)/g, "");
  md = md
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
  md = md.replace(/\u0000BLOCK(\d+)\u0000/g, (_m, i: string) => blocks[Number(i)]);
  md = md.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  return md.trim();
}

export function htmlToText(input: string): Result {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?p[^>]*>/gi, "\n")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function stripMarkdown(input: string): Result {
  let text = input;
  text = text.replace(/^#{1,6}\s+/gm, "");
  text = text.replace(/\*\*(.+?)\*\*/g, "$1");
  text = text.replace(/\*(.+?)\*/g, "$1");
  text = text.replace(/__(.+?)__/g, "$1");
  text = text.replace(/_(.+?)_/g, "$1");
  text = text.replace(/`(.+?)`/g, "$1");
  text = text.replace(/```[\s\S]*?```/g, "");
  text = text.replace(/\[(.+?)\]\(.+?\)/g, "$1");
  text = text.replace(/!\[.*?\]\(.+?\)/g, "");
  text = text.replace(/^[-*+]\s+/gm, "");
  text = text.replace(/^\d+\.\s+/gm, "");
  text = text.replace(/^>\s+/gm, "");
  text = text.replace(/---/g, "");
  return text.trim();
}

export function regexTest(_input: string, _pattern: string): Result {
  return { output: "", error: "Use the pattern option field above" };
}

export function textDiff(a: string, b: string): Result {
  if (!a && !b) return "";
  const linesA = a.split("\n");
  const linesB = b.split("\n");
  const result: string[] = [];
  const maxLen = Math.max(linesA.length, linesB.length);

  let added = 0;
  let removed = 0;

  for (let i = 0; i < maxLen; i++) {
    const la = i < linesA.length ? linesA[i] : undefined;
    const lb = i < linesB.length ? linesB[i] : undefined;

    if (la === lb) {
      result.push(`  ${la}`);
    } else {
      if (la !== undefined) {
        result.push(`- ${la}`);
        removed++;
      }
      if (lb !== undefined) {
        result.push(`+ ${lb}`);
        added++;
      }
    }
  }

  result.unshift(`@@ ${added} addition(s), ${removed} removal(s) @@`);
  return result.join("\n");
}

/** Split one delimited line, honouring double-quoted cells with "" escapes. */
function splitDelimited(line: string, delim: string): string[] {
  const cells: string[] = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; } else q = false;
      } else cur += c;
    } else if (c === '"' && cur === "") q = true;
    else if (c === delim) { cells.push(cur); cur = ""; }
    else cur += c;
  }
  cells.push(cur);
  return cells;
}

/**
 * Turn pasted CSV, TSV or pipe-separated rows into an aligned GitHub-flavored Markdown table.
 * The first row is the header. Delimiter: tab if the first line has one, else comma.
 * mode: "left" | "center" | "right" sets column alignment.
 */
export function markdownTable(input: string, align = "left"): Result {
  const lines = input.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim() !== "");
  if (lines.length < 1) return { output: "", error: "Paste at least a header row" };
  const first = lines[0];
  const delim = first.includes("\t") ? "\t" : first.includes(",") ? "," : first.includes("|") ? "|" : ",";
  let rows = lines.map((l) => splitDelimited(l, delim).map((c) => c.trim()));
  if (delim === "|") {
    rows = rows.map((r) => {
      const t = [...r];
      if (t[0] === "") t.shift();
      if (t.length && t[t.length - 1] === "") t.pop();
      return t;
    });
  }
  const width = Math.max(...rows.map((r) => r.length));
  const norm = rows.map((r) => Array.from({ length: width }, (_, i) => (r[i] ?? "").split("|").join("\\|")));
  const widths = Array.from({ length: width }, (_, c) => Math.max(3, ...norm.map((r) => r[c].length)));
  const fmt = (r: string[]) => "| " + r.map((c, i) => c.padEnd(widths[i])).join(" | ") + " |";
  const rule = (w: number) =>
    align === "center" ? ":" + "-".repeat(w - 2) + ":" : align === "right" ? "-".repeat(w - 1) + ":" : "-".repeat(w);
  const sep = "| " + widths.map(rule).join(" | ") + " |";
  return [fmt(norm[0]), sep, ...norm.slice(1).map(fmt)].join("\n");
}

/**
 * Pull emails, web links or IPv4 addresses out of pasted text.
 * Duplicates are removed and first-seen order is kept. Works token by token, no network calls.
 */
export function extractFromText(input: string, mode = "emails"): Result {
  const tokens = input
    .split(/[\s<>()[\]{}"'`,;|]+/)
    .map((t) => t.replace(/^[.:!?]+/, "").replace(/[.:!?]+$/, ""))
    .filter((t) => t.length > 0);
  const found: string[] = [];
  for (const t of tokens) {
    if (mode === "urls") {
      const low = t.toLowerCase();
      if ((low.startsWith("http://") || low.startsWith("https://")) && t.length > 8) found.push(t);
    } else if (mode === "ipv4") {
      const parts = t.split(".");
      if (parts.length === 4 && parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255)) found.push(t);
    } else {
      const at = t.indexOf("@");
      if (at < 1 || at !== t.lastIndexOf("@")) continue;
      const local = t.slice(0, at);
      const domain = t.slice(at + 1);
      const labels = domain.split(".");
      const tld = labels[labels.length - 1];
      if (
        /^[A-Za-z0-9._%+-]+$/.test(local) &&
        labels.length >= 2 &&
        labels.every((l) => /^[A-Za-z0-9-]+$/.test(l)) &&
        /^[A-Za-z]{2,}$/.test(tld)
      ) {
        found.push(t);
      }
    }
  }
  const unique = [...new Set(found)];
  if (!unique.length) return { output: "", error: "Nothing found. Check the mode and the pasted text." };
  return unique.join("\n");
}
