import Link from "next/link";

const prose = "text-sm sm:text-base text-muted-foreground leading-relaxed";
const h2 = "text-xl font-semibold text-foreground mt-8 mb-3";
const h3 = "text-base font-semibold text-foreground mt-5 mb-2";
const ul = "list-disc list-outside pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground";
const ol = "list-decimal list-outside pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground";
const code = "font-mono text-xs bg-muted px-1.5 py-0.5 rounded";
const table = "w-full text-sm border-collapse my-4";
const th = "text-left px-3 py-2 bg-muted font-semibold text-foreground border border-border";
const td = "px-3 py-2 border border-border text-muted-foreground";

function UuidVsUlidVsNanoid() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every developer reaches for <code className={code}>UUID v4</code> without thinking — it's in every language's standard library and universally supported. But UUID has real problems: it's 36 characters, not sortable, and can fragment B-tree indexes. ULID and Nano ID solve these. Here's when each one is the right tool.
      </p>

      <h2 className={h2}>UUID v4 — the safe default</h2>
      <p className={prose}>
        UUID v4 is a 128-bit random number formatted as <code className={code}>xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</code> — 32 hex digits and 4 dashes. The probability of a collision is 1 in 2¹²², which is astronomically small.
      </p>
      <p className={prose}>
        Use UUID v4 when:
      </p>
      <ul className={ul}>
        <li>You need maximum ecosystem compatibility — PostgreSQL has a native <code className={code}>uuid</code> type, MySQL supports it, ORMs know how to handle it</li>
        <li>IDs are not exposed in URLs (so the 36-char length doesn't matter)</li>
        <li>Your database table is append-heavy and you're using <code className={code}>uuid_generate_v4()</code> or <code className={code}>gen_random_uuid()</code> at the DB level</li>
      </ul>
      <p className={prose}>
        <strong>The real problem with UUID v4</strong> is index fragmentation. Because UUIDs are random, each insert lands at a random position in your B-tree index — causing page splits and cache misses at scale. This matters at millions of rows, not thousands.
      </p>

      <h2 className={h2}>ULID — when insertion order matters</h2>
      <p className={prose}>
        ULID (Universally Unique Lexicographically Sortable Identifier) looks like this: <code className={code}>01ARZ3NDEKTSV4RRFFQ69G5FAV</code>. It's 26 characters in Crockford Base32 encoding.
      </p>
      <p className={prose}>
        The key property: the first 10 characters encode a millisecond timestamp. This means ULIDs generated close together sort together — inserts land near the end of the B-tree index rather than scattered randomly. <strong>This is much better for write-heavy workloads.</strong>
      </p>
      <ul className={ul}>
        <li>Time-sortable — rows with adjacent ULIDs were inserted at nearly the same time</li>
        <li>26 characters vs 36 for UUID (no dashes)</li>
        <li>Case-insensitive — the alphabet excludes I, L, O, U to avoid visual ambiguity</li>
        <li>128-bit entropy total (48 bits time + 80 bits random)</li>
      </ul>
      <p className={prose}>
        Use ULID for database primary keys where you care about index performance, or when you want IDs to carry implicit ordering by creation time (e.g., paginating by ID instead of a separate <code className={code}>created_at</code> column).
      </p>

      <h2 className={h2}>Nano ID — compact and URL-safe</h2>
      <p className={prose}>
        Nano ID generates short, URL-safe identifiers: <code className={code}>V1StGXR8_Z5jdHi6B-myT</code>. The default length is 21 characters using a 64-character alphabet (<code className={code}>A-Za-z0-9_-</code>).
      </p>
      <ul className={ul}>
        <li>21 characters by default (configurable down to 6, up to anything)</li>
        <li>URL-safe alphabet — no encoding needed in query strings or paths</li>
        <li>No timestamp component — purely random</li>
        <li>~126 bits of entropy at the default length (comparable to UUID v4)</li>
      </ul>
      <p className={prose}>
        Use Nano ID for short IDs that appear in URLs, API keys, session tokens, share links, and anywhere compact size matters more than sortability.
      </p>

      <h2 className={h2}>Quick comparison</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Property</th>
            <th className={th}>UUID v4</th>
            <th className={th}>ULID</th>
            <th className={th}>Nano ID</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Length</td><td className={td}>36 chars</td><td className={td}>26 chars</td><td className={td}>21 chars</td></tr>
          <tr><td className={td}>Sortable</td><td className={td}>No</td><td className={td}>Yes (by time)</td><td className={td}>No</td></tr>
          <tr><td className={td}>URL-safe</td><td className={td}>Yes (with dashes)</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
          <tr><td className={td}>DB index friendly</td><td className={td}>Poor at scale</td><td className={td}>Excellent</td><td className={td}>Poor at scale</td></tr>
          <tr><td className={td}>Ecosystem support</td><td className={td}>Universal</td><td className={td}>Good</td><td className={td}>Good</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>The verdict</h2>
      <p className={prose}>
        Default to UUID v4 if you're unsure — compatibility wins. Switch to ULID if you're building a write-heavy service and B-tree index performance matters. Use Nano ID when IDs appear in user-visible URLs and compactness is a priority.
      </p>
    </div>
  );
}

function MarkdownTablesGuide() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Tables are not part of the original Markdown specification. GitHub-flavored Markdown (GFM) added them, and most tools you use today, including GitHub, GitLab, many static site generators and documentation platforms, support the same syntax. This guide covers how the syntax works, the details that trip people up, and how to avoid typing tables by hand.
      </p>

      <h2 className={h2}>The basic syntax</h2>
      <p className={prose}>
        A table is a header row, a separator row of dashes, and then one line per data row. Cells are divided by pipe characters.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`| name | role     |
| ---- | -------- |
| Ada  | Engineer |
| Lin  | PM       |`}
      </pre>
      <p className={prose}>
        The separator row is required. Without it the renderer shows plain text with pipes in it. The padding inside cells is optional, since renderers ignore it, but aligned columns are much easier to read and review in a diff.
      </p>

      <h2 className={h2}>Column alignment</h2>
      <p className={prose}>
        Colons in the separator row set the alignment. A colon on the left means left aligned, a colon on the right means right aligned, and colons on both sides center the column. With no colons the renderer uses its default, which is left aligned in most themes.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`| item | qty | price |
| :--- | :-: | ----: |
| pen  |  2  |  1.50 |`}
      </pre>
      <p className={prose}>
        Right alignment is the usual choice for numbers, because the digits line up.
      </p>

      <h2 className={h2}>Things that break tables</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li className={prose}><strong>A pipe inside a cell.</strong> It ends the cell early. Write it as <code className={code}>{"\\|"}</code> to show a literal pipe. Inside inline code, GitHub still needs the backslash.</li>
        <li className={prose}><strong>A line break inside a cell.</strong> Each row must be on one line. If you need a break, many renderers accept an HTML <code className={code}>{"<br>"}</code> tag in the cell, but this depends on the platform.</li>
        <li className={prose}><strong>Merged cells.</strong> GFM tables cannot span columns or rows. If you need that layout, write the table in HTML.</li>
        <li className={prose}><strong>A missing blank line before the table.</strong> In some renderers a table that directly follows a paragraph is read as part of the paragraph. Leave an empty line above it.</li>
        <li className={prose}><strong>Rows with different cell counts.</strong> Extra cells may be dropped and missing cells left empty, depending on the renderer. Keep every row the same width.</li>
      </ul>

      <h2 className={h2}>Generate the table instead of typing it</h2>
      <p className={prose}>
        Most tables start life in a spreadsheet or a CSV file. Typing the pipes and dashes by hand is slow and easy to get wrong, especially once a cell changes and every row needs re-padding. The <Link href="/tools/markdown-table-generator" className="text-accent hover:underline">Markdown Table Generator</Link> takes pasted cells, treats the first row as the header, pads every column to the widest cell, escapes pipes, and lets you choose left, center or right alignment. Cells copied from Excel or Google Sheets are tab separated and are detected automatically. CSV with quoted cells that contain commas works too.
      </p>
      <p className={prose}>
        If your data starts as JSON, convert it to CSV first with the <Link href="/tools/json-to-csv" className="text-accent hover:underline">JSON to CSV</Link> tool, then paste the result into the table generator.
      </p>

      <h2 className={h2}>Check the result</h2>
      <p className={prose}>
        Paste the output into a preview before committing it. The <Link href="/tools/markdown-preview" className="text-accent hover:underline">Markdown Preview</Link> tool renders GFM tables, so you can confirm the columns line up and the alignment is what you wanted. GitHub, GitLab and most editors preview them too. For the rest of the syntax, see the <Link href="/blog/markdown-cheat-sheet" className="text-accent hover:underline">Markdown cheat sheet</Link>.
      </p>

      <h2 className={h2}>A short checklist</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li className={prose}>Header row, separator row, then data rows, each on one line.</li>
        <li className={prose}>Leave a blank line above the table.</li>
        <li className={prose}>Escape literal pipes with a backslash.</li>
        <li className={prose}>Right align numeric columns.</li>
        <li className={prose}>Keep very wide tables short. If a table scrolls sideways on mobile, consider a list instead.</li>
      </ul>
    </div>
  );
}

function JsonLinesExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSON Lines, also written NDJSON (newline-delimited JSON), is a text format where every line is one complete JSON value. There is no surrounding array and no commas between records. It looks like this:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`{"id":1,"event":"login"}
{"id":2,"event":"purchase","amount":19.5}
{"id":3,"event":"logout"}`}
      </pre>
      <p className={prose}>
        The same data as a JSON array would be wrapped in square brackets with commas after the first two records. That small difference changes how you can process the file.
      </p>

      <h2 className={h2}>Why use it instead of an array</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li className={prose}><strong>You can append.</strong> Adding a record means writing one more line. With an array you have to rewrite the closing bracket and manage commas.</li>
        <li className={prose}><strong>You can stream.</strong> A reader can parse line by line and never hold the whole file in memory. A JSON array normally has to be parsed in full.</li>
        <li className={prose}><strong>One bad record does not ruin the file.</strong> A broken line can be skipped or reported with its line number. A broken array usually fails to parse at all.</li>
        <li className={prose}><strong>Unix tools work on it.</strong> Commands such as <code className={code}>wc -l</code>, <code className={code}>head</code>, <code className={code}>grep</code> and <code className={code}>split</code> treat each line as one record.</li>
      </ul>

      <h2 className={h2}>The trade-offs</h2>
      <p className={prose}>
        JSON Lines is not a good fit for a document you want to read as a whole, such as a configuration file, and it has no place for metadata about the whole set of records. Each record must fit on one line, so line breaks inside strings have to be written as the escape sequence for a newline, which any JSON writer does for you. Pretty-printed JSON cannot be used as JSON Lines unless it is compacted first.
      </p>

      <h2 className={h2}>Common uses</h2>
      <p className={prose}>
        Application logs, event streams, data exports and machine learning datasets are common examples, along with bulk import endpoints in some APIs. The file extension is usually <code className={code}>.jsonl</code> or <code className={code}>.ndjson</code>.
      </p>

      <h2 className={h2}>Reading and writing it in code</h2>
      <p className={prose}>
        Writing is one <code className={code}>JSON.stringify</code> call per record followed by a newline. Reading is a loop over lines that parses each one. In JavaScript:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const records = text
  .split("\n")
  .filter((line) => line.trim() !== "")
  .map((line) => JSON.parse(line));

const out = records.map((r) => JSON.stringify(r)).join("\n");`}
      </pre>
      <p className={prose}>
        Skip blank lines, since many files end with a trailing newline. Handle a parse error per line if you want to keep going after a bad record.
      </p>

      <h2 className={h2}>Convert between the two formats</h2>
      <p className={prose}>
        For a quick conversion, paste your data into the <Link href="/tools/jsonl-converter" className="text-accent hover:underline">JSON Lines Converter</Link>. A JSON array becomes one record per line, and JSON Lines becomes a formatted array. If a line is invalid, the tool names the line number. To check a single record first, use the <Link href="/tools/json-formatter" className="text-accent hover:underline">JSON Formatter</Link>. If you need a spreadsheet instead, the <Link href="/tools/json-to-csv" className="text-accent hover:underline">JSON to CSV</Link> tool works on arrays of objects, and our guide to <Link href="/blog/how-to-validate-json-online" className="text-accent hover:underline">validating JSON</Link> covers common syntax errors.
      </p>
    </div>
  );
}

function ExtractEmailsUrlsFromText() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        You have a log file, a support thread or an exported web page, and you need the list of email addresses, links or IP addresses inside it. The usual answer is a regular expression, and the usual result is a pattern that almost works. This guide explains why, and what a simpler approach looks like.
      </p>

      <h2 className={h2}>Why one big regex is a poor fit</h2>
      <p className={prose}>
        The full email format in the standards is far more permissive than what people actually use, and the full pattern that matches it is long and hard to read. Short patterns are easy to write but miss valid cases or match text that only looks like an address. URLs are worse, because punctuation that belongs to a sentence, such as a closing bracket or a full stop, is also legal inside a link. Nested quantifiers in complex patterns can also make matching very slow on certain inputs, which is a known source of denial-of-service bugs.
      </p>

      <h2 className={h2}>A token-based approach</h2>
      <p className={prose}>
        A more reliable way for everyday text is to split the input on whitespace and common separators such as brackets, quotes and commas, trim sentence punctuation from the ends of each piece, and then test each piece with a few simple checks.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li className={prose}><strong>Email:</strong> exactly one at sign, a local part made of letters, digits and a few symbols, a domain with at least one dot, and a letters-only ending of two or more characters.</li>
        <li className={prose}><strong>Link:</strong> starts with <code className={code}>http://</code> or <code className={code}>https://</code> and has something after it.</li>
        <li className={prose}><strong>IPv4:</strong> four parts separated by dots, each a number from 0 to 255.</li>
      </ul>
      <p className={prose}>
        This misses unusual cases, such as addresses with quoted local parts or links without a scheme, but it rarely returns junk, and its behavior is easy to explain.
      </p>

      <h2 className={h2}>Clean the results</h2>
      <p className={prose}>
        Raw matches usually contain repeats. Keep the first occurrence of each and preserve the original order. After that you may want to sort the list, which the <Link href="/tools/line-sorter" className="text-accent hover:underline">Line Sorter</Link> does, or compare two lists with the <Link href="/tools/text-diff" className="text-accent hover:underline">Text Diff</Link> tool.
      </p>

      <h2 className={h2}>Try it</h2>
      <p className={prose}>
        The <Link href="/tools/extract-emails-urls" className="text-accent hover:underline">Email, URL and IP Extractor</Link> applies exactly these checks. Pick a mode, paste your text and copy the list. It checks only the shape of each item and does not contact any server. If you are building your own pattern, the <Link href="/tools/regex-tester" className="text-accent hover:underline">Regex Tester</Link> lets you try it on sample text first. Results from JSON data can be listed one per line with the <Link href="/blog/json-lines-ndjson-explained" className="text-accent hover:underline">JSON Lines</Link> format.
      </p>

      <h2 className={h2}>A note on use</h2>
      <p className={prose}>
        Pulling addresses out of text is easy. Using them is regulated. Many countries require consent before you send marketing email, and addresses in a log or support thread were shared for another purpose. Use extracted contact details only for the reason they were given to you.
      </p>
    </div>
  );
}

function PxVsRemVsEm() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        CSS gives you several ways to size text and spacing. The three you meet most are <code className={code}>px</code>, <code className={code}>rem</code> and <code className={code}>em</code>. They look similar, but they measure against different things, and the choice affects accessibility and how predictable your layout is.
      </p>

      <h2 className={h2}>px: a fixed CSS pixel</h2>
      <p className={prose}>
        A CSS pixel is an absolute unit. 16px is 16px wherever it appears. That is predictable, but a pixel font size set on text does not follow a user's chosen browser font size in the same way as relative units do, so people who raise their default size may see little change.
      </p>

      <h2 className={h2}>rem: relative to the root</h2>
      <p className={prose}>
        One rem equals the font size of the root element, the <code className={code}>html</code> tag. Browsers default that to 16px, so 1rem is usually 16px and 1.5rem is 24px. If a user sets a larger default font size, everything sized in rem grows with it. The value does not depend on where the element sits in the page, which makes rem easy to reason about.
      </p>

      <h2 className={h2}>em: relative to the parent</h2>
      <p className={prose}>
        An em is relative to the font size of the element itself for most properties, and for the <code className={code}>font-size</code> property it is relative to the parent. That makes em useful for components that should scale with their own text, such as a button whose padding grows with its font size. It also means nesting compounds the size: a list inside a list, each set to 1.2em, gets larger at each level.
      </p>

      <h2 className={h2}>The conversion formula</h2>
      <p className={prose}>
        Divide pixels by the root font size to get rem, and multiply rem by the root font size to get pixels. With a 16px root:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`24px  / 16 = 1.5rem
0.75rem * 16 = 12px`}
      </pre>
      <p className={prose}>
        If your CSS changes the root size, use that value instead of 16. The <Link href="/tools/px-to-rem" className="text-accent hover:underline">PX to REM Converter</Link> does this for a whole list at once. Put a line such as <code className={code}>base=10</code> first to set a different root size.
      </p>

      <h2 className={h2}>A practical rule set</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li className={prose}>Use rem for font sizes and for spacing that should scale with the user's settings.</li>
        <li className={prose}>Use em for spacing inside a component that should scale with that component's own text.</li>
        <li className={prose}>Use px for thin details such as borders and shadows, where scaling is not wanted.</li>
        <li className={prose}>Avoid setting the root font size in pixels. Leave it at the browser default, or use a percentage, so user preferences still apply.</li>
        <li className={prose}>Media queries are evaluated with the browser default size and ignore the root size set in CSS, so test them separately.</li>
      </ul>

      <h2 className={h2}>Related tools</h2>
      <p className={prose}>
        For other CSS work, see the <Link href="/tools/css-box-shadow" className="text-accent hover:underline">CSS Box Shadow generator</Link> and the <Link href="/tools/css-minifier" className="text-accent hover:underline">CSS Minifier</Link>. If you are documenting your design tokens in a README, the <Link href="/blog/markdown-tables-guide" className="text-accent hover:underline">Markdown tables guide</Link> shows how to lay them out in a table.
      </p>
    </div>
  );
}

function JwtExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        A JSON Web Token is three Base64URL-encoded strings joined by dots: <code className={code}>header.payload.signature</code>. The compact format makes JWTs easy to embed in HTTP headers, URL query strings, and cookies. But that compactness hides a lot of nuance — especially around security.
      </p>

      <h2 className={h2}>The header</h2>
      <p className={prose}>
        The header is a JSON object describing the token type and the signing algorithm. Decoded, it typically looks like:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`{
  "alg": "HS256",
  "typ": "JWT"
}`}
      </pre>
      <p className={prose}>
        The <code className={code}>alg</code> field is critical. Common values:
      </p>
      <ul className={ul}>
        <li><code className={code}>HS256</code> — HMAC-SHA256. Symmetric: the same secret is used to sign and verify. Simple but the secret must be shared between services.</li>
        <li><code className={code}>RS256</code> — RSA-SHA256. Asymmetric: sign with a private key, verify with a public key. Better for microservices — only the auth server needs the private key.</li>
        <li><code className={code}>ES256</code> — ECDSA with P-256. Like RS256 but smaller key sizes and faster operations.</li>
        <li><code className={code}>none</code> — No signature. <strong>Never accept this in production.</strong> Attackers can forge tokens with <code className={code}>"alg": "none"</code> if your library doesn't explicitly reject it.</li>
      </ul>

      <h2 className={h2}>The payload</h2>
      <p className={prose}>
        The payload contains claims — statements about the token subject. Standard registered claims:
      </p>
      <ul className={ul}>
        <li><code className={code}>sub</code> — subject: the user ID or entity this token represents</li>
        <li><code className={code}>iss</code> — issuer: the service that issued the token (e.g. <code className={code}>https://auth.example.com</code>)</li>
        <li><code className={code}>aud</code> — audience: the intended recipient service(s)</li>
        <li><code className={code}>exp</code> — expiry: Unix timestamp after which the token is invalid</li>
        <li><code className={code}>iat</code> — issued at: when the token was created</li>
        <li><code className={code}>nbf</code> — not before: token is invalid before this time</li>
        <li><code className={code}>jti</code> — JWT ID: unique identifier for this token (enables revocation)</li>
      </ul>
      <p className={prose}>
        <strong>Important:</strong> The payload is Base64URL-encoded, not encrypted. Anyone with the token can read the payload — never put passwords, credit card numbers, or other secrets in a JWT payload.
      </p>

      <h2 className={h2}>The signature</h2>
      <p className={prose}>
        The signature prevents tampering. For HS256, it is computed as:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`HMAC-SHA256(
  base64url(header) + "." + base64url(payload),
  secret
)`}
      </pre>
      <p className={prose}>
        If an attacker changes any bit of the header or payload, the signature won't verify. This is what makes JWTs tamper-evident — not confidential.
      </p>

      <h2 className={h2}>Common JWT pitfalls</h2>
      <ul className={ul}>
        <li><strong>Algorithm confusion attack</strong> — if your library accepts both HS256 and RS256, an attacker can take an RS256 public key (which is public), sign a token with it using HS256, and the library may accept it if it doesn't check the expected algorithm explicitly.</li>
        <li><strong>Not validating expiry</strong> — always check <code className={code}>exp</code>. A valid signature doesn't mean a token is still valid.</li>
        <li><strong>Not validating audience</strong> — a token issued for Service A should be rejected by Service B. Check <code className={code}>aud</code>.</li>
        <li><strong>Weak secrets for HS256</strong> — a short or guessable HMAC secret can be brute-forced. Use at least 256 bits of random entropy.</li>
        <li><strong>Storing in localStorage</strong> — accessible to any JavaScript on the page. Prefer httpOnly cookies for tokens that authorize actions.</li>
      </ul>

      <h2 className={h2}>JWT vs sessions</h2>
      <p className={prose}>
        JWTs are stateless — the server doesn't store anything. Sessions are stateful — the server stores session data and gives the client an opaque ID. JWTs scale horizontally without a shared session store, but can't be individually revoked (you have to wait for <code className={code}>exp</code> or implement a token blocklist — which adds state back anyway). For most applications, server-side sessions with a fast store (Redis) are simpler and more secure.
      </p>
      <h2 className={h2}>Debugging JWTs: the five failures that waste hours</h2>
      <p className={prose}>
        Most JWT production bugs fall into five buckets. Knowing which one you are looking at turns a multi-hour investigation into a two-minute check. The fastest first step is always the same: paste the token into our <Link href="/jwt-debugger" className="text-accent hover:underline">JWT Debugger</Link> to see the decoded header, payload and <code className={code}>exp</code> as a readable date, then work through the failures below in order.
      </p>

      <h2 className={h2}>1. Expired tokens</h2>
      <p className={prose}>
        The most common failure by far. The API returns <code className={code}>401 Unauthorized</code> with a body like <code className={code}>{"{"}"error":"token_expired"{"}"}</code> or <code className={code}>TokenExpiredError: jwt expired</code> (Node.js jsonwebtoken). The signature is fine; the token simply outlived its <code className={code}>exp</code> claim.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// What jsonwebtoken throws
TokenExpiredError: jwt expired
  expiredAt: 2026-11-29T04:30:00.000Z`}
      </pre>
      <p className={prose}>
        The fix is never "make tokens live longer" alone. Access tokens should be short-lived (5 to 60 minutes); pair them with a long-lived <strong>refresh token</strong> stored in an httpOnly cookie. When the access token expires, the client silently exchanges the refresh token for a new access token. If you see users logged out mid-session, your refresh flow is what is broken, not the expiry itself.
      </p>

      <h2 className={h2}>2. Clock skew</h2>
      <p className={prose}>
        A token that works against your US server but fails against your EU server, or that fails for exactly the first minute after issue, is almost always clock skew. <code className={code}>exp</code>, <code className={code}>iat</code> and <code className={code}>nbf</code> are Unix timestamps compared against the <em>verifying server's</em> clock. If the issuer's clock runs 90 seconds ahead of the verifier, a token with <code className={code}>nbf = now</code> is "not yet valid" for 90 seconds.
      </p>
      <p className={prose}>
        Two fixes, use both: sync every server with NTP (<code className={code}>chrony</code> or <code className={code}>systemd-timesyncd</code>; container base images often skip this), and configure a leeway in your verifier. Most libraries accept one:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Node.js (jsonwebtoken)
jwt.verify(token, secret, { clockTolerance: 30 }); // seconds

// Python (PyJWT)
jwt.decode(token, secret, algorithms=["HS256"], leeway=30)`}
      </pre>
      <p className={prose}>
        A 30 to 60 second leeway absorbs normal skew. If you need more than that, your clocks are the real bug.
      </p>

      <h2 className={h2}>3. Algorithm confusion, in practice</h2>
      <p className={prose}>
        This attack deserves more than a bullet point because it keeps working. Your API verifies RS256 tokens with a public key. That key is public, so an attacker has it. They forge a token whose header says <code className={code}>{"{"}"alg":"HS256"{"}"}</code> and sign it with your public key as the HMAC secret. If your verification code passes the algorithm from the token header into the verifier, the library happily verifies the HMAC with your public key. Forgery accepted.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Vulnerable: algorithm taken from the attacker-controlled header
jwt.verify(token, publicKey);

// Safe: algorithm pinned server-side
jwt.verify(token, publicKey, { algorithms: ["RS256"] });`}
      </pre>
      <p className={prose}>
        Pin the algorithm list on the server. Never let the token header choose it. Also reject <code className={code}>none</code> explicitly; several libraries accepted it by default in the past.
      </p>

      <h2 className={h2}>4. Key rotation</h2>
      <p className={prose}>
        The symptom: every token issued before your last deploy suddenly fails with <code className={code}>invalid signature</code>. You rotated the signing key, and every live token died with the old one. For HS256 shared secrets, rotation requires overlap: deploy a verifier that accepts <em>both</em> the old and new secret, wait one full token lifetime, then retire the old one.
      </p>
      <p className={prose}>
        For RS256 and ES256, the standard answer is JWKS: the auth server publishes its public keys at a <code className={code}>/.well-known/jwks.json</code> endpoint, and each token header carries a <code className={code}>kid</code> (key ID) naming the key that signed it. Verifiers fetch the JWKS, pick the key by <code className={code}>kid</code>, and cache it. Rotation becomes routine: add the new key to the JWKS, start signing with it, remove the old key after the longest token lifetime.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Header with a key ID: the verifier looks this up in the JWKS
{
  "alg": "RS256",
  "typ": "JWT",
  "kid": "2026-11-key-1"
}`}
      </pre>
      <p className={prose}>
        The classic JWKS bug is caching forever: your service fetched the keys at boot and never re-fetched, so rotation still breaks verification. Cache with a TTL (10 to 60 minutes) and re-fetch on an unknown <code className={code}>kid</code>.
      </p>

      <h2 className={h2}>5. A debugging checklist</h2>
      <p className={prose}>
        When a JWT fails, in order:
      </p>
      <ul className={ul}>
        <li><strong>Decode it.</strong> Read <code className={code}>exp</code>, <code className={code}>iat</code>, <code className={code}>nbf</code> as dates. Expired? That is the answer.</li>
        <li><strong>Check the algorithm.</strong> Does the header <code className={code}>alg</code> match what your server expects? A mismatch means the token came from a different issuer or a downgrade attempt.</li>
        <li><strong>Check issuer and audience.</strong> <code className={code}>iss</code> and <code className={code}>aud</code> must match your configuration exactly. A trailing slash difference is a common cause of "token works in staging, fails in prod".</li>
        <li><strong>Compare clocks.</strong> If <code className={code}>nbf</code> or <code className={code}>iat</code> looks like the future, suspect skew before anything else.</li>
        <li><strong>Verify the key.</strong> After a rotation or deploy, confirm the verifier is using the key you think it is, and that <code className={code}>kid</code> lookup works.</li>
      </ul>
      <p className={prose}>
        Related reading: <Link href="/blog/http-status-codes-explained" className="text-accent hover:underline">HTTP status codes explained</Link> for the 401 vs 403 distinction your API returns when a token fails, and <Link href="/blog/jwt-decoder-without-uploading-to-server" className="text-accent hover:underline">why decoding JWTs client-side matters</Link> when the token contains personal data.
      </p>

    </div>
  );
}

function EncodeUriComponentVsEncodeUri() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JavaScript has two built-in URL encoding functions and developers mix them up constantly. Using the wrong one either produces broken URLs or silently leaves characters unencoded that should be escaped. Here's the precise rule for each.
      </p>

      <h2 className={h2}>What is percent-encoding?</h2>
      <p className={prose}>
        URLs can only contain a limited set of ASCII characters. Any other character — including spaces, non-Latin letters, and many punctuation marks — must be converted to a <code className={code}>%XX</code> sequence where <code className={code}>XX</code> is the character's hexadecimal UTF-8 byte value. A space becomes <code className={code}>%20</code>, a euro sign € becomes <code className={code}>%E2%82%AC</code>.
      </p>

      <h2 className={h2}>encodeURIComponent — for individual values</h2>
      <p className={prose}>
        <code className={code}>encodeURIComponent()</code> encodes everything <em>except</em>:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`A-Z a-z 0-9 - _ . ! ~ * ' ( )`}
      </pre>
      <p className={prose}>
        This means it encodes structural URL characters like <code className={code}>/ ? # @ &amp; = + :</code>. That's intentional — you're encoding a <em>value</em>, not a URL, so those characters should be escaped so they can't be misinterpreted as URL structure.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const query = encodeURIComponent("hello world & more");
// → "hello%20world%20%26%20more"

const url = \`https://api.example.com/search?q=\${query}\`;
// → "https://api.example.com/search?q=hello%20world%20%26%20more"`}
      </pre>
      <p className={prose}><strong>Use this for:</strong> query parameter values, path segment values, form field data.</p>

      <h2 className={h2}>encodeURI — for complete URLs</h2>
      <p className={prose}>
        <code className={code}>encodeURI()</code> encodes everything <em>except</em> characters that are legal in a complete URL:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`A-Z a-z 0-9 - _ . ! ~ * ' ( ) ; / ? : @ & = + $ , #`}
      </pre>
      <p className={prose}>
        It deliberately leaves <code className={code}>/ ? # &amp; = + :</code> intact because it assumes those are structural URL characters, not data values.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const url = encodeURI("https://example.com/path with spaces?q=hello");
// → "https://example.com/path%20with%20spaces?q=hello"
// Note: the ? and = are preserved (they're structure)
// But the space in the path is encoded`}
      </pre>
      <p className={prose}><strong>Use this for:</strong> encoding a complete URL that may contain spaces or non-ASCII characters, but whose structure (<code className={code}>://</code>, <code className={code}>?</code>, <code className={code}>&amp;</code>, <code className={code}>=</code>) should be preserved.</p>

      <h2 className={h2}>The most common mistake</h2>
      <p className={prose}>
        Using <code className={code}>encodeURI()</code> for query parameter values. If your value contains <code className={code}>&amp;</code> (e.g. a company name "AT&amp;T"), <code className={code}>encodeURI()</code> won't encode it — breaking the query string. Always use <code className={code}>encodeURIComponent()</code> for values.
      </p>

      <h2 className={h2}>The modern alternative: URLSearchParams</h2>
      <p className={prose}>
        In modern JavaScript, you rarely need either function directly. Use <code className={code}>URLSearchParams</code> which handles encoding automatically:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const params = new URLSearchParams({
  q: "hello world & more",
  page: "1",
});
const url = \`https://api.example.com/search?\${params}\`;
// → "https://api.example.com/search?q=hello+world+%26+more&page=1"`}
      </pre>
      <p className={prose}>
        Note that <code className={code}>URLSearchParams</code> uses <code className={code}>+</code> for spaces (application/x-www-form-urlencoded) while <code className={code}>encodeURIComponent()</code> uses <code className={code}>%20</code>. Both are valid in query strings; most servers handle both.
      </p>
    </div>
  );
}

function CommonJsonErrors() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSON is strict. Patterns that work fine in JavaScript object literals silently break JSON parsers. These are the seven errors that account for the vast majority of "Unexpected token" and "JSON parse error" messages.
      </p>

      <h2 className={h2}>1. Trailing comma</h2>
      <p className={prose}>
        The most common JSON error. JavaScript allows trailing commas; JSON does not.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Invalid JSON
{
  "name": "Alice",
  "age": 30,   ← trailing comma
}

// ✅ Valid JSON
{
  "name": "Alice",
  "age": 30
}`}
      </pre>

      <h2 className={h2}>2. Single-quoted strings</h2>
      <p className={prose}>
        JSON requires double quotes. Single quotes are a JavaScript convenience, not part of the JSON spec.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Invalid
{ 'name': 'Alice' }

// ✅ Valid
{ "name": "Alice" }`}
      </pre>

      <h2 className={h2}>3. Unquoted keys</h2>
      <p className={prose}>
        Object keys must be quoted strings in JSON. Unquoted keys are valid in JavaScript (<code className={code}>{`{ name: "Alice" }`}</code>) but invalid in JSON.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Invalid JSON
{ name: "Alice" }

// ✅ Valid JSON
{ "name": "Alice" }`}
      </pre>

      <h2 className={h2}>4. Comments</h2>
      <p className={prose}>
        JSON has no comment syntax. Neither <code className={code}>{"// single-line"}</code> nor <code className={code}>{"/* block */"}</code> comments are valid. If you need comments in config files, consider JSONC (JSON with Comments, used by VS Code), YAML, or TOML instead.
      </p>

      <h2 className={h2}>5. NaN, Infinity, and undefined</h2>
      <p className={prose}>
        These are valid JavaScript values but not valid JSON. <code className={code}>JSON.stringify()</code> silently converts them:
      </p>
      <ul className={ul}>
        <li><code className={code}>NaN</code> → <code className={code}>null</code></li>
        <li><code className={code}>Infinity</code> → <code className={code}>null</code></li>
        <li><code className={code}>undefined</code> → key is omitted entirely</li>
      </ul>
      <p className={prose}>This means round-tripping through JSON can silently lose or change data if your objects contain these values.</p>

      <h2 className={h2}>6. Unescaped control characters in strings</h2>
      <p className={prose}>
        Literal newlines, tabs, and other control characters (U+0000 to U+001F) inside string values must be escaped. A raw newline in a string value is invalid.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Invalid — literal newline in string
{ "message": "line one
line two" }

// ✅ Valid — escaped newline
{ "message": "line one\\nline two" }`}
      </pre>

      <h2 className={h2}>7. Numbers: hex, leading zeros, bare decimal point</h2>
      <p className={prose}>
        JSON numbers must be decimal only. Hexadecimal literals, octal literals, and numbers with a leading decimal point are not valid.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Invalid JSON numbers
{ "a": 0xFF, "b": 077, "c": .5, "d": 1. }

// ✅ Valid
{ "a": 255, "b": 63, "c": 0.5, "d": 1.0 }`}
      </pre>

      <h2 className={h2}>Quick fix</h2>
      <p className={prose}>
        Paste your broken JSON into the validator below — it highlights the exact line and column of the error and explains what went wrong.
      </p>
    </div>
  );
}

function RegexCheatSheet() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Most developers use regex for the same 15–20 patterns repeatedly. This reference covers the patterns that actually appear in production JavaScript code, with copy-ready snippets and notes on edge cases.
      </p>

      <h2 className={h2}>Syntax quick reference</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Pattern</th>
            <th className={th}>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {[
            [".","Any character except newline (use s flag to include newlines)"],
            ["\\d / \\D","Digit / non-digit"],
            ["\\w / \\W","Word char (A-Za-z0-9_) / non-word"],
            ["\\s / \\S","Whitespace / non-whitespace"],
            ["^ / $","Start / end of string (m flag: start/end of line)"],
            ["* + ?","0 or more / 1 or more / 0 or 1"],
            ["{n} {n,} {n,m}","Exactly n / at least n / between n and m"],
            ["(abc)","Capture group — referenced as $1, $2..."],
            ["(?:abc)","Non-capturing group — groups but doesn't capture"],
            ["(?<name>abc)","Named capture group — referenced as $<name>"],
            ["a|b","Alternation: a or b"],
            ["[abc]","Character class: a, b, or c"],
            ["[^abc]","Negated class: anything except a, b, c"],
            ["\\b / \\B","Word boundary / non-word boundary"],
            ["(?=abc)","Positive lookahead: followed by abc"],
            ["(?!abc)","Negative lookahead: not followed by abc"],
          ].map(([pat, desc]) => (
            <tr key={pat}>
              <td className={td}><code className={code}>{pat}</code></td>
              <td className={td}>{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={h2}>Common patterns</h2>

      <h3 className={h3}>Email address (practical)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$/`}
      </pre>
      <p className={prose}>Note: the only truly correct email regex spans thousands of characters. For most apps, validate server-side by sending a confirmation email.</p>

      <h3 className={h3}>URL</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^https?:\\/\\/[^\\s/$.?#].[^\\s]*$/i`}
      </pre>

      <h3 className={h3}>IPv4 address</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^(25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.(25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.(25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.(25[0-5]|2[0-4]\\d|[01]?\\d\\d?)$/`}
      </pre>

      <h3 className={h3}>ISO 8601 date (YYYY-MM-DD)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/`}
      </pre>

      <h3 className={h3}>UUID v4</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i`}
      </pre>

      <h3 className={h3}>Semantic version (semver)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$/`}
      </pre>

      <h3 className={h3}>Hex color code</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/`}
      </pre>

      <h3 className={h3}>Phone number (E.164 international format)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^\\+[1-9]\\d{1,14}$/`}
      </pre>

      <h3 className={h3}>Strong password (min 8 chars, upper + lower + digit + symbol)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^a-zA-Z\\d]).{8,}$/`}
      </pre>

      <h3 className={h3}>Slug (URL-safe)</h3>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2">
{`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`}
      </pre>

      <h2 className={h2}>Flags cheatsheet</h2>
      <ul className={ul}>
        <li><code className={code}>g</code> — global: find all matches (not just first). Required for <code className={code}>String.matchAll()</code>.</li>
        <li><code className={code}>i</code> — case-insensitive</li>
        <li><code className={code}>m</code> — multiline: <code className={code}>^</code> and <code className={code}>$</code> match line boundaries, not string boundaries</li>
        <li><code className={code}>s</code> — dotAll: <code className={code}>.</code> matches <code className={code}>\n</code> too</li>
        <li><code className={code}>u</code> — unicode: enables <code className={code}>\p{"{...}"}</code> property escapes and correct handling of surrogate pairs</li>
        <li><code className={code}>d</code> — indices: adds <code className={code}>.indices</code> to match results with start/end positions</li>
      </ul>

      <h2 className={h2}>Test your patterns interactively</h2>
      <p className={prose}>
        Paste any pattern from above into the regex tester to see live match highlighting, capture group values, and the equivalent Python/Go/PHP code.
      </p>
    </div>
  );
}

function HowToValidateJsonOnline() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Invalid JSON is one of the fastest ways to break APIs, CI pipelines, and config deploys — often with an error message that points at the wrong line. Validating JSON before you merge or ship catches problems early. Here is what “validate” actually means, how online tools differ, and a repeatable workflow.
      </p>

      <h2 className={h2}>What “valid JSON” means</h2>
      <p className={prose}>
        JSON validation usually means <strong>syntax checking</strong>: the text must follow{" "}
        <Link href="/blog/common-json-errors" className="text-accent hover:underline">
          strict rules
        </Link>{" "}
        — double-quoted keys and strings, no trailing commas, no comments, no{" "}
        <code className={code}>undefined</code>. A validator runs <code className={code}>JSON.parse()</code> (or equivalent) and either succeeds or reports the first parse error with a position.
      </p>
      <p className={prose}>
        That is different from <strong>schema validation</strong> (JSON Schema, OpenAPI), which checks whether the <em>shape</em> of the data matches what your service expects — required fields, types, enums. You need both in mature systems: syntax first, then schema where it matters.
      </p>

      <h2 className={h2}>Why “online” matters for privacy</h2>
      <p className={prose}>
        Many “JSON validator” sites send your paste to a backend or third-party analytics. For internal configs, sample API payloads, or anything proprietary, that is a real leak surface. Before you paste sensitive data anywhere, check whether processing happens <strong>entirely in your browser</strong> (no upload) — or use a local editor / CLI.
      </p>
      <ul className={ul}>
        <li><strong>Browser-only tools</strong> — parsing runs in JavaScript on your machine; nothing should leave the tab except what you explicitly export.</li>
        <li><strong>Server-backed validators</strong> — convenient for huge files or shared links, but assume the text is stored or logged unless the product states otherwise.</li>
        <li><strong>CLI</strong> — <code className={code}>jq . file.json</code> or <code className={code}>python -m json.tool</code> are fine for local files and CI.</li>
      </ul>

      <h2 className={h2}>How to validate JSON online (step by step)</h2>
      <ol className={ol}>
        <li>Copy the raw JSON — not a screenshot, not markdown — from your editor, log, or HTTP client.</li>
        <li>Paste into a validator that runs client-side. You should get either “valid” or a single clear error (line/column or pointer).</li>
        <li>If invalid, fix the first error only; often later errors are cascading artifacts.</li>
        <li>Re-run until parse succeeds. Optionally pretty-print to confirm structure.</li>
        <li>For APIs, paste the same payload into your integration test or schema validator before deploy.</li>
      </ol>

      <h2 className={h2}>Tips that save time</h2>
      <ul className={ul}>
        <li>Watch for smart quotes from Slack or Word — replace with straight <code className={code}>"</code>.</li>
        <li>Large minified blobs: use a formatter after validation so diffs are readable.</li>
        <li>If validation passes but the API still rejects the body, the problem is usually headers, encoding, or schema — not JSON syntax.</li>
      </ul>

      <h2 className={h2}>Try it on DevBench</h2>
      <p className={prose}>
        The JSON Formatter &amp; Validator runs in your browser — paste, validate, and format without sending your payload to our servers. Use it whenever you need a quick sanity check before commit or deploy.
      </p>
    </div>
  );
}

function JwtDecoderWithoutUploading() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        A JWT looks opaque, but the header and payload are only <strong>Base64URL-encoded JSON</strong>. Anyone who has the token string can decode those two parts — no secret required. That is why “decoding” in the browser is straightforward; the security story is about where the token travels, not about magic encryption of the payload.
      </p>

      <h2 className={h2}>What “without uploading to a server” means</h2>
      <p className={prose}>
        Some JWT tools send your token to an API to decode or verify. If you care about operational secrecy — staging tokens, internal user IDs in claims, or compliance — you want a tool where the token never leaves your device in an HTTP request. A proper client-side decoder only runs JavaScript in your tab: split the three JWT segments, Base64URL-decode header and payload, then pretty-print JSON.
      </p>
      <p className={prose}>
        DevBench’s JWT Debugger follows that model: decode and inspect locally in the browser, with no round-trip to decode the header and payload.
      </p>

      <h2 className={h2}>Decoding is not verifying</h2>
      <p className={prose}>
        Reading the payload does <strong>not</strong> prove the token is legitimate. Signature verification (HMAC with a secret, or asymmetric keys) must use the correct key material on a trusted path. A malicious token can still contain arbitrary claims; only verification binds those claims to an issuer.
      </p>
      <p className={prose}>
        For a full tour of header algorithms and pitfalls, see{" "}
        <Link href="/blog/jwt-explained" className="text-accent hover:underline">
          JWT Explained: Header, Payload, and Signature Decoded
        </Link>
        .
      </p>

      <h2 className={h2}>When you should still be careful</h2>
      <ul className={ul}>
        <li><strong>Shared or recorded screens</strong> — claims may include emails, tenant IDs, or session metadata.</li>
        <li><strong>Browser extensions</strong> — treat them like untrusted code with access to page content.</li>
        <li><strong>Refresh tokens and long-lived secrets</strong> — decoding is fine; storing or logging them is not.</li>
      </ul>
      <p className={prose}>
        If a token is highly sensitive, prefer local OpenSSL or <code className={code}>jwt-cli</code> on an air-gapped machine — same math, zero web surface.
      </p>

      <h2 className={h2}>Practical workflow</h2>
      <ol className={ol}>
        <li>Copy the JWT from the <code className={code}>Authorization</code> header or your auth library’s debug output.</li>
        <li>Paste into a client-side decoder and confirm <code className={code}>alg</code>, <code className={code}>iss</code>, <code className={code}>exp</code>, and audience claims match expectations.</li>
        <li>If something looks wrong, rotate credentials and verify signatures on the server — never trust decode output alone for authorization decisions.</li>
      </ol>
    </div>
  );
}

function Base64EncodingExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Base64 is <strong>encoding</strong>, not encryption. It maps arbitrary bytes to a limited alphabet of 64 printable ASCII characters so binary data can survive channels that only tolerate text — email bodies (MIME), JSON fields, XML, URLs (often Base64URL), and HTML{" "}
        <code className={code}>data:</code> URIs. Understanding the mechanics explains the ~33% size overhead — and why Base64 is the wrong tool whenever you need secrecy or optimal bandwidth.
      </p>

      <h2 className={h2}>How Base64 works</h2>
      <p className={prose}>
        Input bytes are treated as a continuous stream of bits. Those bits are sliced into groups of <strong>six</strong> bits (64 possible values per group). Each sextet indexes a symbol from the alphabet{" "}
        <code className={code}>A–Z</code>, <code className={code}>a–z</code>, <code className={code}>0–9</code>, then typically <code className={code}>+</code> and <code className={code}>/</code> for the standard alphabet (MIME / PEM). Three bytes (24 bits) become four Base64 characters with no waste.
      </p>
      <p className={prose}>
        When the bit length is not divisible by 24, the final quantum is padded so the encoder always outputs full groups of four characters. Padding uses <code className={code}>=</code> (one or two equals signs) so decoders know how many trailing bits were insignificant. That padding is why you sometimes see <code className={code}>==</code> at the end of a string.
      </p>

      <h2 className={h2}>Base64 vs Base64URL</h2>
      <p className={prose}>
        In URLs, <code className={code}>+</code> and <code className={code}>/</code> are awkward without escaping. Base64URL replaces <code className={code}>+</code> → <code className={code}>-</code>, <code className={code}>/</code> → <code className={code}>_</code>, and usually omits padding. JWTs use Base64URL for header and payload segments — same math, URL-safe alphabet.
      </p>

      <h2 className={h2}>When Base64 is the right tool</h2>
      <ul className={ul}>
        <li><strong>Embedding small binaries in text formats</strong> — icons or thumbnails as <code className={code}>data:image/png;base64,...</code> in HTML or CSS.</li>
        <li><strong>Carrying binary inside JSON or XML</strong> — certificate PEM bodies, protobuf in JSON, attachment blobs.</li>
        <li><strong>SMTP and MIME</strong> — historical email attachments before binary transports were universal.</li>
        <li><strong>Checksums and fingerprints as text</strong> — hex is fine too; Base64 is shorter than hex for the same bytes but not human-sortable.</li>
      </ul>

      <h2 className={h2}>When NOT to use Base64</h2>
      <ul className={ul}>
        <li>
          <strong>Never call it “encryption.”</strong> Anyone can decode Base64 instantly — there is no key. If you need confidentiality, use real cryptography (for example TLS for transport, AES-256-GCM for payload protection at rest). Confusing encoding with encryption leads to leaked passwords and compliance failures.
        </li>
        <li>
          <strong>Large payloads without compression first.</strong> Base64 expands size by roughly one third. Encoding gigabytes of raw binary into JSON is slow, cache-unfriendly, and expensive at the edge. Compress or use dedicated blob storage with signed URLs instead.
        </li>
        <li>
          <strong>Secrets you hope to “hide” in URLs or logs.</strong> Obfuscation is not protection. Tokens in query strings end up in referrer headers, analytics, and server logs — Base64 does not change that risk profile.
        </li>
        <li>
          <strong>When hex or plain UTF-8 would work.</strong> If you already have text, encoding again wastes bytes and CPU.
        </li>
      </ul>

      <h2 className={h2}>Quick mental model</h2>
      <p className={prose}>
        Treat Base64 like turning binary into a fax-friendly alphabet: reversible, universal, and visible to everyone. Use it where the transport demands text; use cryptography where the data demands privacy.
      </p>
    </div>
  );
}

function JwtSecurityBestPractices() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JWTs solve real problems — horizontal scaling without sticky sessions, OAuth/OIDC interop, and signed assertions between services — but they are easy to misuse. Below are ten mistakes teams make repeatedly, with practical fixes. For structure of the token itself, see{" "}
        <Link href="/blog/jwt-explained" className="text-accent hover:underline">
          JWT Explained
        </Link>
        .
      </p>

      <h3 className={h3}>1. Treating the payload as confidential</h3>
      <p className={prose}>
        The middle segment is Base64URL-encoded JSON. Anyone with the JWT can decode it. Never put passwords, API keys, card numbers, or detailed PII in claims unless you also encrypt (JWE) — and most stacks stick to signed JWT (JWS) only.
      </p>

      <h3 className={h3}>2. Skipping signature verification</h3>
      <p className={prose}>
        Decoding is not verifying. Your API must validate the signature with the correct key (HMAC secret or asymmetric public key), check <code className={code}>alg</code> against an allowlist, and reject tokens signed with unexpected algorithms — algorithm confusion between HS256 and RS256 has caused real breaches.
      </p>

      <h3 className={h3}>3. Ignoring expiry and clock skew</h3>
      <p className={prose}>
        Always enforce <code className={code}>exp</code> (and usually <code className={code}>nbf</code>). Allow a small clock skew window (for example ±60 seconds) between issuers and validators so legitimate tokens are not rejected on boundary seconds.
      </p>

      <h3 className={h3}>4. Not constraining audience and issuer</h3>
      <p className={prose}>
        Validate <code className={code}>aud</code> against your API’s identifier and <code className={code}>iss</code> against your identity provider’s issuer URL. A token minted for Service A must not authorize requests to Service B.
      </p>

      <h3 className={h3}>5. Weak secrets for HS256</h3>
      <p className={prose}>
        Symmetric signing puts the entire security on one shared string. Use long, random secrets (≥256 bits of entropy), rotate them with a plan, and never embed secrets in client-side code — browsers cannot hold signing secrets safely for HS256-issued tokens consumed by the same browser.
      </p>

      <h3 className={h3}>6. Storing access tokens in localStorage</h3>
      <p className={prose}>
        Any XSS payload can read <code className={code}>localStorage</code>. Prefer <code className={code}>httpOnly</code>, <code className={code}>Secure</code>, <code className={code}>SameSite</code> cookies for refresh/session flows where your threat model includes XSS — paired with tight CSP and short-lived access tokens.
      </p>

      <h3 className={h3}>7. Long-lived access tokens without rotation</h3>
      <p className={prose}>
        Long expiry reduces traffic but increases blast radius when a token leaks. Prefer short access tokens plus refresh token rotation (one-time use refresh tokens stored server-side or in HttpOnly cookies).
      </p>

      <h3 className={h3}>8. No revocation story</h3>
      <p className={prose}>
        Stateless JWT means validators do not ask a database — until you need instant revoke after compromise. Plan for blocklists, session versions, or rotating signing keys (kid headers). Pure “JWT means no DB” breaks down the moment you must invalidate tokens early.
      </p>

      <h3 className={h3}>9. Logging tokens verbatim</h3>
      <p className={prose}>
        Request logs, APM traces, and error reports often capture Authorization headers. Log that a bearer token was present — never the full string — and scrub proxies accordingly.
      </p>

      <h3 className={h3}>10. Using JWT for everything by default</h3>
      <p className={prose}>
        Server-side sessions with opaque IDs and Redis often simplify revocation, device binding, and logout. JWT shines for federation and cross-service claims; it is not mandatory for every SPA. Pick the model from threat model and ops constraints, not hype.
      </p>

      <h2 className={h2}>Bottom line</h2>
      <p className={prose}>
        Secure JWT usage is mostly boring hygiene: verify signatures, narrow claims, short lifetimes, thoughtful storage, and explicit revocation. Decode in the browser for debugging — authorize only after cryptographic verification on the server.
      </p>
    </div>
  );
}

function YamlVsJsonExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSON is the lingua franca of APIs and browsers: strict, easy to parse, and ubiquitous. YAML optimizes for humans writing config: fewer quotes, readable structure, comments — plus features JSON does not have (anchors, aliases, tags). Both serialize structured data; they differ in ergonomics and foot-guns.
      </p>

      <h2 className={h2}>Syntax: noise vs intent</h2>
      <p className={prose}>
        JSON requires double quotes around keys and strings, commas between properties, and no trailing commas — see{" "}
        <Link href="/blog/common-json-errors" className="text-accent hover:underline">
          common JSON mistakes
        </Link>
        . YAML often lets you drop quotes when strings look unambiguous and uses indentation instead of braces for nesting.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// JSON — explicit punctuation
{
  "service": "payments",
  "timeout_ms": 3000,
  "regions": ["iad", "pdx"]
}`}
      </pre>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`# YAML — indentation defines scope (use spaces; tabs are messy)
service: payments
timeout_ms: 3000
regions:
  - iad
  - pdx`}
      </pre>

      <h2 className={h2}>Comments</h2>
      <p className={prose}>
        Standard JSON has no comments. YAML supports <code className={code}>#</code> line comments — invaluable for explaining flags in Kubernetes manifests and CI configs. Tools that claim “JSON with comments” are extensions (JSONC), not RFC 8259 JSON.
      </p>

      <h2 className={h2}>Types and surprises</h2>
      <p className={prose}>
        YAML 1.1 treats unquoted <code className={code}>yes</code>/<code className={code}>no</code>/<code className={code}>on</code>/<code className={code}>off</code> as booleans in some parsers — a notorious source of Kubernetes bugs when a country code like NO disappeared into a boolean. JSON only has explicit <code className={code}>true</code>/<code className={code}>false</code>.
      </p>
      <p className={prose}>
        YAML also exposes multiple numeric forms (sexagesimal in older specs, plain integers vs floats). JSON numbers are decimal only. For interoperable configs, quote ambiguous scalars in YAML and validate with a schema (JSON Schema / OpenAPI).
      </p>

      <h2 className={h2}>Anchors and aliases — YAML-only power</h2>
      <p className={prose}>
        YAML can deduplicate structures with anchors (<code className={code}>&amp;</code>) and aliases (<code className={code}>*</code>), reducing repetition in large documents. JSON has no equivalent — you duplicate or generate JSON programmatically.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`defaults: &defaults
  timeout_ms: 3000
  retries: 2

payments:
  <<: *defaults
  path: /pay

refunds:
  <<: *defaults
  path: /refund`}
      </pre>

      <h2 className={h2}>Streams and documents</h2>
      <p className={prose}>
        YAML can concatenate multiple documents in one file separated by <code className={code}>---</code>. JSON is typically one value per file — joining objects requires JSON Lines or wrapping arrays (unless you use extensions).
      </p>

      <h2 className={h2}>JSON inside YAML</h2>
      <p className={prose}>
        Many pipelines embed JSON strings inside YAML for opaque blobs — Kubernetes annotations, CI matrices — because downstream APIs expect JSON. You still validate twice: YAML structure plus inner JSON text.
      </p>

      <h2 className={h2}>When to choose which</h2>
      <ul className={ul}>
        <li><strong>Prefer JSON</strong> for HTTP APIs, browser <code className={code}>fetch</code>, WebSockets, and anywhere unknown parsers must interoperate without ambiguity.</li>
        <li><strong>Prefer YAML</strong> for hand-written infra and app config where humans iterate daily — after linting and schema validation.</li>
        <li><strong>Machine-generated config</strong> often stays JSON end-to-end to avoid YAML’s implicit typing edge cases.</li>
      </ul>

      <h2 className={h2}>Validate before you ship</h2>
      <p className={prose}>
        Paste YAML into a formatter that rejects tabs and fixes indentation, and keep JSON on the narrow path from editor to CI so trailing commas never reach production parsers.
      </p>
    </div>
  );
}

function BrowserCodePlaygroundPrivacy() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Not every &quot;Run&quot; button means the same thing. Some playgrounds execute entirely in your browser tab; others forward source to a remote compiler farm. The difference matters the moment you paste an API key, a JWT from production, or proprietary business logic.
      </p>

      <h2 className={h2}>Three execution patterns you should recognise</h2>
      <ol className={ol}>
        <li>
          <strong className="text-foreground">Sandboxed JavaScript in an iframe.</strong> User code runs in an isolated browsing context with no direct access to your cookies or DevBench DOM. Console output is bridged back to the parent page. There is still a trust boundary: malicious code could try CPU-heavy loops or annoy you — but it cannot open arbitrary network sockets from classic sandbox rules.
        </li>
        <li>
          <strong className="text-foreground">WebAssembly interpreters (Pyodide).</strong> CPython and wheels are shipped to the client and run locally. First load can be large, but after that your Python source stays in-memory in the tab unless you explicitly fetch data. Stdin can be simulated line-by-line from a text area — useful for teaching and quick scripts.
        </li>
        <li>
          <strong className="text-foreground">Remote compile or run APIs.</strong> Some languages proxy to an official or vendor-hosted service (for example the Go Playground). Your source crosses the network under that provider&apos;s policy. Read their terms before shipping internal code.
        </li>
      </ol>

      <h2 className={h2}>Stdin and &quot;feels like a terminal&quot;</h2>
      <p className={prose}>
        Browser playgrounds cannot give you a real TTY. They approximate stdin with buffered lines or shims around small subsets of Node APIs. That is enough for exercises and many algorithms, but not for interactive ncurses apps or programs that expect binary stdin. When behaviour diverges, run the same snippet locally with your real toolchain.
      </p>

      <h2 className={h2}>Practical rules</h2>
      <ul className={ul}>
        <li>Treat every hosted editor as <strong className="text-foreground">public</strong> unless you have verified end-to-end where bytes go.</li>
        <li>Use browser-first tools for <strong className="text-foreground">shape checks</strong> and learning; use locked-down CI or laptops for secrets.</li>
        <li>Open DevTools → Network once per product so you know which requests fire on Run.</li>
      </ul>

      <p className={prose}>
        DevBench&apos;s{" "}
        <Link href="/playground" className="text-accent hover:underline">
          code playground
        </Link>{" "}
        keeps JS/TS and Pyodide paths in the tab and documents Go&apos;s remote compile path in-page — match the tool to your threat model, then get back to shipping.
      </p>
    </div>
  );
}

function HowToGenerateSecurePasswords() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Passwords fail for two reasons: they are too short to withstand brute force, or they come from a predictable source. A truly secure password is long, drawn from a large character set, and generated by a cryptographically strong random number generator — not <code className={code}>Math.random()</code>, a human brain, or a pattern like <code className={code}>P@ssword1!</code>.
      </p>

      <h2 className={h2}>What makes a password secure: entropy</h2>
      <p className={prose}>
        Password strength is measured in bits of entropy — the number of equally likely possibilities an attacker must search. A brute-force attacker tries possibilities at a rate determined by their hardware; entropy determines how large the search space is.
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Length</th>
            <th className={th}>Character set</th>
            <th className={th}>Entropy (bits)</th>
            <th className={th}>Verdict</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>8 chars</td><td className={td}>lowercase only (26)</td><td className={td}>~37.6</td><td className={td}>Crackable in seconds</td></tr>
          <tr><td className={td}>8 chars</td><td className={td}>upper + lower + digits (62)</td><td className={td}>~47.6</td><td className={td}>Hours to days</td></tr>
          <tr><td className={td}>12 chars</td><td className={td}>upper + lower + digits + symbols (94)</td><td className={td}>~78.7</td><td className={td}>Years on current hardware</td></tr>
          <tr><td className={td}>16 chars</td><td className={td}>same 94-char set</td><td className={td}>~105</td><td className={td}>Astronomically large</td></tr>
          <tr><td className={td}>5 words</td><td className={td}>diceware (7776 word list)</td><td className={td}>~64.6</td><td className={td}>Strong and memorable</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Entropy formula: <code className={code}>bits = length × log₂(charsetSize)</code>. Aim for at least 80 bits for standard accounts; 128 bits or more for critical credentials.
      </p>

      <h2 className={h2}>Why Math.random() is wrong for passwords</h2>
      <p className={prose}>
        JavaScript's <code className={code}>Math.random()</code> is a pseudo-random number generator (PRNG) seeded from a predictable source. An attacker who knows the seed can reproduce your entire output. For password generation you need a <strong>cryptographically secure</strong> PRNG (CSPRNG) backed by the operating system's entropy pool.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// ❌ Never use for passwords
const random = Math.random(); // not cryptographically secure

// ✅ Use the Web Crypto API
const array = new Uint32Array(1);
crypto.getRandomValues(array);
const randomValue = array[0];`}
      </pre>

      <h2 className={h2}>Generating a secure password in JavaScript</h2>
      <p className={prose}>
        The Web Crypto API is available in all modern browsers and Node.js 15+. Here is a clean, unbiased implementation:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`function generatePassword(length = 16, options = {}) {
  const { upper = true, lower = true, digits = true, symbols = true } = options;
  let charset = "";
  if (upper)   charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lower)   charset += "abcdefghijklmnopqrstuvwxyz";
  if (digits)  charset += "0123456789";
  if (symbols) charset += "!@#$%^&*()-_=+[]{}|;:,.<>?";

  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);

  // Modulo bias fix: rejection sampling
  const max = Math.floor(0xFFFFFFFF / charset.length) * charset.length;
  const chars: string[] = [];
  let i = 0;
  while (chars.length < length) {
    const val = bytes[i % length];
    if (val < max) chars.push(charset[val % charset.length]);
    i++;
    if (i >= length && chars.length < length) {
      crypto.getRandomValues(bytes); i = 0;
    }
  }
  return chars.join("");
}`}
      </pre>
      <p className={prose}>
        The rejection-sampling step avoids modulo bias — a subtle flaw where values near the end of the character set are slightly more likely when the charset size does not evenly divide the random range.
      </p>

      <h2 className={h2}>Generating a secure password in Python</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`import secrets
import string

def generate_password(length=16):
    alphabet = string.ascii_letters + string.digits + string.punctuation
    return "".join(secrets.choice(alphabet) for _ in range(length))

print(generate_password(20))`}
      </pre>
      <p className={prose}>
        Python's <code className={code}>secrets</code> module (added in 3.6) is the correct tool for security-sensitive random generation. <code className={code}>random.choice()</code> is the Python equivalent of <code className={code}>Math.random()</code> — do not use it for credentials.
      </p>

      <h2 className={h2}>On the command line</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`# macOS / Linux — openssl
openssl rand -base64 24

# Linux — /dev/urandom
head -c 32 /dev/urandom | base64

# Cross-platform — pwgen
pwgen -s 20 1`}
      </pre>

      <h2 className={h2}>Passphrases vs random strings</h2>
      <p className={prose}>
        A five-word diceware passphrase like <code className={code}>correct-horse-battery-staple-bridge</code> has ~65 bits of entropy, is more memorable than a random string, and survives dictionary attacks if words are chosen from a large enough wordlist (7776+ words from physical dice rolls, not a guessable pattern). Use passphrases for human-typed credentials; use random strings for API keys and machine credentials.
      </p>

      <h2 className={h2}>Where not to store passwords</h2>
      <ul className={ul}>
        <li><strong>Plain text files or spreadsheets</strong> — if the file leaks, every credential is exposed instantly.</li>
        <li><strong>Environment variables in version control</strong> — <code className={code}>.env</code> files with real secrets should never be committed.</li>
        <li><strong>Sticky notes or browser autofill for shared credentials</strong> — use a team password manager with audit logs.</li>
      </ul>
      <p className={prose}>
        For server-side storage of user passwords, never store plaintext or reversible encryption. Hash with a purpose-built password hashing function: <code className={code}>bcrypt</code>, <code className={code}>scrypt</code>, or <code className={code}>Argon2id</code>.
      </p>
    </div>
  );
}

function Sha256VsMd5() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        MD5 and SHA-1 are dead as security tools — collision attacks exist, and GPU clusters can compute billions of hashes per second. SHA-256 is today's minimum for integrity and digital signatures. But even SHA-256 is the wrong choice when you are hashing passwords. Here is the full picture.
      </p>

      <h2 className={h2}>What a hash function does</h2>
      <p className={prose}>
        A cryptographic hash function takes arbitrary-length input and produces a fixed-length digest. Three properties define a secure hash:
      </p>
      <ul className={ul}>
        <li><strong>Pre-image resistance</strong> — given a digest, you cannot find the original input.</li>
        <li><strong>Second pre-image resistance</strong> — given an input, you cannot find a different input with the same digest.</li>
        <li><strong>Collision resistance</strong> — you cannot find any two inputs that produce the same digest.</li>
      </ul>
      <p className={prose}>
        MD5 fails on collision resistance. SHA-1 is practically broken for collision attacks. SHA-256 passes all three for currently known attacks.
      </p>

      <h2 className={h2}>MD5 — fast and broken</h2>
      <p className={prose}>
        MD5 produces a 128-bit (32 hex character) digest and is extremely fast — around 10 GB/s on modern hardware. That speed is a liability for security applications: an attacker can precompute rainbow tables or brute-force password hashes rapidly.
      </p>
      <p className={prose}>
        The practical verdict: MD5 collisions are trivially producible. Two different files can share the same MD5 hash. A certificate authority was forged using MD5 collision attacks in 2008. <strong>Do not use MD5 for anything security-sensitive.</strong>
      </p>
      <p className={prose}>
        MD5 is still fine for non-security use cases: checksums for detecting accidental corruption (not tampering), cache keys, deduplication identifiers, and content-addressable storage where an adversary cannot craft inputs.
      </p>

      <h2 className={h2}>SHA-256 — the modern baseline</h2>
      <p className={prose}>
        SHA-256 is part of the SHA-2 family. It produces a 256-bit (64 hex character) digest and has no known practical attacks against its collision resistance. It is the hash function used in TLS certificates, code signing, Bitcoin's proof-of-work, and HMAC-SHA256 (used in JWT signing and HMAC authentication headers).
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// SHA-256 in the browser (Web Crypto API)
async function sha256(message) {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

const digest = await sha256("hello world");
// → "b94d27b9934d3e08a52e52d7da7dabfac484efe04294e576..."`}
      </pre>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`# Python
import hashlib
digest = hashlib.sha256(b"hello world").hexdigest()
print(digest)`}
      </pre>

      <h2 className={h2}>SHA-512 and SHA-3</h2>
      <p className={prose}>
        SHA-512 doubles the digest size (512 bits / 128 hex chars) and is faster than SHA-256 on 64-bit hardware due to wider native word operations. Use it when you need a larger digest or are operating on 64-bit architectures. SHA-3 (Keccak) uses an entirely different internal construction (sponge function) and is the correct fallback if SHA-2 were ever broken — but SHA-2 breakage is not a realistic near-term threat.
      </p>

      <h2 className={h2}>Comparison table</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Algorithm</th>
            <th className={th}>Digest size</th>
            <th className={th}>Collision resistance</th>
            <th className={th}>Speed</th>
            <th className={th}>Use today?</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>MD5</td><td className={td}>128-bit</td><td className={td}>Broken</td><td className={td}>Very fast</td><td className={td}>Non-security only</td></tr>
          <tr><td className={td}>SHA-1</td><td className={td}>160-bit</td><td className={td}>Broken</td><td className={td}>Fast</td><td className={td}>No</td></tr>
          <tr><td className={td}>SHA-256</td><td className={td}>256-bit</td><td className={td}>Strong</td><td className={td}>Fast</td><td className={td}>Yes — baseline</td></tr>
          <tr><td className={td}>SHA-512</td><td className={td}>512-bit</td><td className={td}>Strong</td><td className={td}>Fast on 64-bit</td><td className={td}>Yes</td></tr>
          <tr><td className={td}>SHA-3-256</td><td className={td}>256-bit</td><td className={td}>Strong</td><td className={td}>Moderate</td><td className={td}>Yes (future-proof)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Why you should not hash passwords with SHA-256</h2>
      <p className={prose}>
        General-purpose hash functions are designed to be fast. Password hashing needs to be deliberately slow to resist brute-force attacks. Use a purpose-built password hashing function:
      </p>
      <ul className={ul}>
        <li><strong>bcrypt</strong> — work factor configurable; well-supported across languages; 72-byte input limit.</li>
        <li><strong>scrypt</strong> — memory-hard; harder to parallelize on ASICs.</li>
        <li><strong>Argon2id</strong> — winner of the Password Hashing Competition; recommended by OWASP; tunable memory, time, and parallelism.</li>
      </ul>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Node.js — argon2 package
const argon2 = require("argon2");
const hash = await argon2.hash("user_password");
const valid = await argon2.verify(hash, "user_password"); // true`}
      </pre>

      <h2 className={h2}>HMAC — keyed hashing for authentication</h2>
      <p className={prose}>
        If you want to verify that a message came from someone who knows a secret key, use HMAC (Hash-based Message Authentication Code). HMAC-SHA256 is used in AWS Signature V4, JWT HS256, and webhook verification. A plain SHA-256 hash without a key does not authenticate the sender.
      </p>
    </div>
  );
}

function CronExpressionSyntaxGuide() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Cron is the original Unix job scheduler, and its expression syntax has become a cross-platform standard for describing recurring schedules in CI/CD pipelines, cloud functions, database maintenance windows, and task queues. The syntax is compact but easy to misread — a single character mistake can cause a job to run every minute instead of once a day.
      </p>

      <h2 className={h2}>The five standard fields</h2>
      <p className={prose}>
        A standard cron expression has five space-separated fields:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`┌─────────────── minute        (0–59)
│ ┌───────────── hour          (0–23)
│ │ ┌─────────── day of month  (1–31)
│ │ │ ┌───────── month         (1–12 or JAN–DEC)
│ │ │ │ ┌─────── day of week   (0–6, 0=Sunday, or SUN–SAT)
│ │ │ │ │
* * * * *`}
      </pre>

      <h2 className={h2}>Field values and special characters</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Character</th>
            <th className={th}>Meaning</th>
            <th className={th}>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>*</code></td><td className={td}>Every value in the field</td><td className={td}><code className={code}>* * * * *</code> — every minute</td></tr>
          <tr><td className={td}><code className={code}>,</code></td><td className={td}>List of values</td><td className={td}><code className={code}>0 9,17 * * *</code> — 9 AM and 5 PM</td></tr>
          <tr><td className={td}><code className={code}>-</code></td><td className={td}>Range of values</td><td className={td}><code className={code}>0 9-17 * * *</code> — every hour 9 AM–5 PM</td></tr>
          <tr><td className={td}><code className={code}>/</code></td><td className={td}>Step / interval</td><td className={td}><code className={code}>*/15 * * * *</code> — every 15 minutes</td></tr>
          <tr><td className={td}><code className={code}>?</code></td><td className={td}>No specific value (day fields only, Quartz/AWS)</td><td className={td}><code className={code}>0 12 15 * ?</code></td></tr>
          <tr><td className={td}><code className={code}>L</code></td><td className={td}>Last day of month or week (Quartz)</td><td className={td}><code className={code}>0 0 L * ?</code> — last day of month</td></tr>
          <tr><td className={td}><code className={code}>W</code></td><td className={td}>Nearest weekday (Quartz)</td><td className={td}><code className={code}>0 9 15W * ?</code></td></tr>
          <tr><td className={td}><code className={code}>#</code></td><td className={td}>Nth weekday of month (Quartz)</td><td className={td}><code className={code}>0 9 ? * 2#1</code> — first Monday</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Common schedule patterns</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Expression</th>
            <th className={th}>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>* * * * *</code></td><td className={td}>Every minute</td></tr>
          <tr><td className={td}><code className={code}>0 * * * *</code></td><td className={td}>Every hour (on the hour)</td></tr>
          <tr><td className={td}><code className={code}>0 0 * * *</code></td><td className={td}>Daily at midnight</td></tr>
          <tr><td className={td}><code className={code}>0 9 * * 1-5</code></td><td className={td}>Weekdays at 9 AM</td></tr>
          <tr><td className={td}><code className={code}>0 0 * * 0</code></td><td className={td}>Every Sunday at midnight</td></tr>
          <tr><td className={td}><code className={code}>0 0 1 * *</code></td><td className={td}>First day of every month</td></tr>
          <tr><td className={td}><code className={code}>0 0 1 1 *</code></td><td className={td}>Once a year, Jan 1st at midnight</td></tr>
          <tr><td className={td}><code className={code}>*/5 * * * *</code></td><td className={td}>Every 5 minutes</td></tr>
          <tr><td className={td}><code className={code}>30 8,20 * * *</code></td><td className={td}>8:30 AM and 8:30 PM daily</td></tr>
          <tr><td className={td}><code className={code}>0 2 * * 6,0</code></td><td className={td}>Weekends at 2 AM (Sat and Sun)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Six-field cron (with seconds)</h2>
      <p className={prose}>
        Some schedulers (Quartz, AWS EventBridge, GitHub Actions) add a sixth field for seconds or year. The order varies by platform:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`# Quartz (seconds first)
0 0 12 * * ?        → every day at noon

# AWS EventBridge (seconds first, year last)
0 0 12 * * ? *      → every day at noon`}
      </pre>
      <p className={prose}>
        Always check which variant your platform uses — mixing up the field order is a common source of confusion.
      </p>

      <h2 className={h2}>Special strings (vixie cron and systemd)</h2>
      <p className={prose}>
        Many cron implementations support named shortcuts instead of numeric expressions:
      </p>
      <ul className={ul}>
        <li><code className={code}>@yearly</code> / <code className={code}>@annually</code> — equivalent to <code className={code}>0 0 1 1 *</code></li>
        <li><code className={code}>@monthly</code> — equivalent to <code className={code}>0 0 1 * *</code></li>
        <li><code className={code}>@weekly</code> — equivalent to <code className={code}>0 0 * * 0</code></li>
        <li><code className={code}>@daily</code> / <code className={code}>@midnight</code> — equivalent to <code className={code}>0 0 * * *</code></li>
        <li><code className={code}>@hourly</code> — equivalent to <code className={code}>0 * * * *</code></li>
        <li><code className={code}>@reboot</code> — run once at startup (vixie cron only)</li>
      </ul>

      <h2 className={h2}>Platform differences to watch for</h2>
      <ul className={ul}>
        <li><strong>Sunday is 0 or 7</strong> — vixie cron accepts both 0 and 7 as Sunday; some platforms only accept 0.</li>
        <li><strong>Day of month + day of week interaction</strong> — in most cron implementations, if both are non-<code className={code}>*</code>, the job runs when either condition is true (OR logic), not when both are true (AND). Quartz uses <code className={code}>?</code> to say "don't care" for one of them.</li>
        <li><strong>Timezone</strong> — cron traditionally runs in the server's local timezone. Cloud schedulers (AWS, GCP, GitHub Actions) let you specify a timezone explicitly — always do this for production jobs.</li>
        <li><strong>GitHub Actions</strong> — uses UTC and the standard five-field format. Minimum interval is every 5 minutes.</li>
      </ul>

      <h2 className={h2}>Debugging tips</h2>
      <p className={prose}>
        Before deploying a cron expression, run it through a parser that shows the next N execution times. A schedule that looks right in your head often has off-by-one errors in the day-of-week field (0 vs 7 for Sunday) or in step expressions (<code className={code}>*/30</code> in the minute field runs at :00 and :30, not 30 minutes after the last run).
      </p>
    </div>
  );
}

function UnixTimestampsExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        A Unix timestamp is the number of seconds elapsed since the Unix epoch — <strong>1970-01-01T00:00:00Z</strong> (midnight UTC on January 1st, 1970). It is the standard representation of a point in time in operating systems, databases, log files, and APIs. Understanding how timestamps work prevents the most common datetime bugs: timezone confusion, milliseconds vs seconds mismatches, and the 2038 problem.
      </p>

      <h2 className={h2}>The Unix epoch</h2>
      <p className={prose}>
        The epoch is an agreed-upon origin point. Time before it produces negative timestamps (e.g., 1969-12-31 is timestamp <code className={code}>-86400</code>). The number is always expressed in UTC, meaning it has no timezone. Converting to a human-readable date requires knowing what timezone to display — the timestamp itself carries no timezone information.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Current timestamp in JavaScript
const seconds = Math.floor(Date.now() / 1000);  // seconds
const millis  = Date.now();                       // milliseconds

// From timestamp to date
new Date(1_700_000_000 * 1000).toISOString();
// → "2023-11-14T22:13:20.000Z"`}
      </pre>

      <h2 className={h2}>Seconds vs milliseconds</h2>
      <p className={prose}>
        This is the most common source of timestamp bugs. Unix time is canonically in <strong>seconds</strong>, but JavaScript's <code className={code}>Date.now()</code> and many APIs return <strong>milliseconds</strong>. At the time of writing, the current Unix timestamp in seconds is around 1.7 billion; in milliseconds it is 1.7 trillion. If you store a millisecond value where seconds are expected, dates will show up in the year 56,000.
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Language / API</th>
            <th className={th}>Default unit</th>
            <th className={th}>How to get seconds</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>JavaScript <code className={code}>Date.now()</code></td><td className={td}>Milliseconds</td><td className={td}><code className={code}>Math.floor(Date.now() / 1000)</code></td></tr>
          <tr><td className={td}>Python <code className={code}>time.time()</code></td><td className={td}>Seconds (float)</td><td className={td}><code className={code}>int(time.time())</code></td></tr>
          <tr><td className={td}>Unix shell <code className={code}>date +%s</code></td><td className={td}>Seconds</td><td className={td}>Native</td></tr>
          <tr><td className={td}>PostgreSQL <code className={code}>extract(epoch from now())</code></td><td className={td}>Seconds</td><td className={td}>Native</td></tr>
          <tr><td className={td}>MySQL <code className={code}>UNIX_TIMESTAMP()</code></td><td className={td}>Seconds</td><td className={td}>Native</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Working with timestamps in JavaScript</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Current timestamp (seconds)
const now = Math.floor(Date.now() / 1000);

// Parse a timestamp into a Date
const date = new Date(1_700_000_000 * 1000);
console.log(date.toISOString());    // UTC string
console.log(date.toLocaleString()); // Local timezone string

// Future timestamp (24 hours from now)
const tomorrow = Math.floor(Date.now() / 1000) + 86400;

// Check if a timestamp is expired
function isExpired(ts) {
  return ts < Math.floor(Date.now() / 1000);
}`}
      </pre>

      <h2 className={h2}>Working with timestamps in Python</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`import time
from datetime import datetime, timezone

# Current timestamp
now = int(time.time())

# Parse timestamp to datetime (always UTC-aware)
dt = datetime.fromtimestamp(1_700_000_000, tz=timezone.utc)
print(dt.isoformat())  # 2023-11-14T22:13:20+00:00

# datetime to timestamp
ts = int(dt.timestamp())`}
      </pre>

      <h2 className={h2}>Timezones and timestamps</h2>
      <p className={prose}>
        A Unix timestamp is always UTC — there is no such thing as "a Unix timestamp in Eastern time." Timezone only matters when converting to or from a human-readable string. The two main mistakes:
      </p>
      <ul className={ul}>
        <li><strong>Storing local time as if it were UTC</strong> — a timestamp generated on a machine set to UTC-5 will be off by 5 hours if naively treated as UTC.</li>
        <li><strong>Displaying UTC timestamps without conversion</strong> — users see the wrong hour unless you convert to their local timezone in the UI.</li>
      </ul>
      <p className={prose}>
        Best practice: store and transmit UTC timestamps everywhere. Convert to the user's local timezone only at display time, using the browser's <code className={code}>Intl.DateTimeFormat</code> or a library like <code className={code}>date-fns-tz</code>.
      </p>

      <h2 className={h2}>The Year 2038 problem</h2>
      <p className={prose}>
        On January 19, 2038 at 03:14:07 UTC, 32-bit signed integer Unix timestamps will overflow from <code className={code}>2147483647</code> to <code className={code}>-2147483648</code>, wrapping clocks back to 1901. This affects legacy embedded systems, 32-bit C code, and old database schemas using <code className={code}>INT</code> for timestamps. Modern 64-bit systems can represent dates billions of years into the future. The fix is to use 64-bit integers for timestamps — which all modern languages and databases already do by default.
      </p>
    </div>
  );
}

function HexRgbHslCssColors() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        CSS gives you multiple ways to express the same color — HEX, RGB, RGBA, HSL, HSLA, and newer formats like <code className={code}>oklch</code>. Each format has a job: HEX is what you copy from design tools, RGB maps to hardware, and HSL makes programmatic color manipulation readable. Knowing how they relate saves time when converting between design files, code, and accessibility tools.
      </p>

      <h2 className={h2}>HEX — the design-tool default</h2>
      <p className={prose}>
        Hexadecimal colors encode red, green, and blue channels as two hex digits each, prefixed with <code className={code}>#</code>. The range per channel is <code className={code}>00</code>–<code className={code}>FF</code> (0–255 decimal).
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`#RRGGBB       → 6-digit standard
#RGB          → 3-digit shorthand (each digit doubled: #ABC = #AABBCC)
#RRGGBBAA     → 8-digit with alpha channel (CSS Colors Level 4)
#RGBA         → 4-digit shorthand with alpha

/* Examples */
#ff0000       → red
#00ff00       → green
#0000ff       → blue
#ffffff       → white
#000000       → black
#ff000080     → red at ~50% opacity`}
      </pre>
      <p className={prose}>
        HEX is compact and universally supported but not human-readable — you cannot intuit what <code className={code}>#3a7bd5</code> looks like without a color picker. It is the format Figma, Sketch, and most design tools export by default.
      </p>

      <h2 className={h2}>RGB and RGBA — the hardware model</h2>
      <p className={prose}>
        RGB expresses each channel as a decimal 0–255 (or 0–100% in newer CSS). RGBA adds an alpha channel for opacity as a 0–1 float.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`rgb(255, 0, 0)          → red
rgb(58, 123, 213)       → a medium blue
rgba(58, 123, 213, 0.5) → same blue at 50% opacity

/* CSS Colors Level 4 — space-separated, optional alpha */
rgb(58 123 213)
rgb(58 123 213 / 50%)`}
      </pre>
      <p className={prose}>
        RGB maps directly to how monitors display color (additive mixing). It is the format used by canvas APIs, WebGL, and image processing code. <code className={code}>rgb(0,0,0)</code> is black; <code className={code}>rgb(255,255,255)</code> is white. Equal values of R, G, B always produce a grey.
      </p>

      <h2 className={h2}>HSL and HSLA — the intuitive model</h2>
      <p className={prose}>
        HSL stands for Hue, Saturation, Lightness. It describes color in terms that match how humans think about it:
      </p>
      <ul className={ul}>
        <li><strong>Hue</strong> — the color angle on a color wheel, 0–360°. 0° = red, 120° = green, 240° = blue.</li>
        <li><strong>Saturation</strong> — 0% is grey; 100% is the full color.</li>
        <li><strong>Lightness</strong> — 0% is black; 50% is the pure color; 100% is white.</li>
      </ul>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`hsl(0, 100%, 50%)       → red
hsl(120, 100%, 50%)     → green
hsl(240, 100%, 50%)     → blue
hsl(240, 100%, 25%)     → dark blue
hsl(240, 100%, 75%)     → light blue
hsl(0, 0%, 50%)         → medium grey

hsla(240, 100%, 50%, 0.3)  → blue at 30% opacity`}
      </pre>
      <p className={prose}>
        HSL shines for programmatic color manipulation. To darken a button on hover, subtract lightness. To create a color palette, vary hue while keeping saturation and lightness constant. To generate accessible text colors, check lightness against the background.
      </p>

      <h2 className={h2}>Conversion formulas</h2>
      <p className={prose}>
        HEX and RGB are the same data in different notation — converting between them is simple arithmetic. HEX <code className={code}>FF</code> = decimal <code className={code}>255</code>. HSL requires trigonometry to convert to/from RGB, but any color picker or CSS library handles this.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// HEX → RGB in JavaScript
function hexToRgb(hex) {
  const result = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
}

hexToRgb("#3a7bd5") // → { r: 58, g: 123, b: 213 }`}
      </pre>

      <h2 className={h2}>Modern CSS color formats</h2>
      <p className={prose}>
        CSS Colors Level 4 and 5 introduce additional formats now widely supported in modern browsers:
      </p>
      <ul className={ul}>
        <li><code className={code}>oklch(L C H)</code> — perceptual lightness, chroma, hue. Changing hue does not shift perceived brightness, making it ideal for accessible design systems.</li>
        <li><code className={code}>color(display-p3 R G B)</code> — the Display P3 wide-gamut color space used by modern Apple and Samsung displays. Covers more saturated reds and greens than sRGB.</li>
        <li><code className={code}>color-mix(in srgb, red 50%, blue)</code> — mix two colors in CSS without JavaScript.</li>
      </ul>

      <h2 className={h2}>When to use which format</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Format</th>
            <th className={th}>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>HEX</code></td><td className={td}>Copying from design tools; static design tokens</td></tr>
          <tr><td className={td}><code className={code}>RGB / RGBA</code></td><td className={td}>Canvas, WebGL, image processing, dynamic opacity in JS</td></tr>
          <tr><td className={td}><code className={code}>HSL / HSLA</code></td><td className={td}>Programmatic theming, hover states, color scales in CSS variables</td></tr>
          <tr><td className={td}><code className={code}>oklch</code></td><td className={td}>Design systems needing perceptual uniformity; accessible palettes</td></tr>
          <tr><td className={td}><code className={code}>color(display-p3)</code></td><td className={td}>High-fidelity visuals targeting wide-gamut displays</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Accessibility: contrast and color</h2>
      <p className={prose}>
        WCAG 2.1 defines contrast ratio requirements: 4.5:1 for normal text (AA), 3:1 for large text (AA), and 7:1 for enhanced contrast (AAA). Contrast ratio is calculated from relative luminance — a function of the linear RGB values. HSL lightness is a shortcut heuristic, not a precise predictor of WCAG contrast. Use a dedicated contrast checker and favor <code className={code}>oklch</code> for color systems where consistent perceived contrast matters.
      </p>
    </div>
  );
}

function CelsiusToFahrenheit() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Converting between Celsius and Fahrenheit comes up constantly — whether you are checking a weather forecast, reading a recipe, or monitoring a patient's temperature. The two scales use different zero points and different step sizes, so the conversion requires both multiplication and addition.
      </p>

      <h2 className={h2}>The Formula</h2>
      <p className={prose}>
        To convert Celsius to Fahrenheit, multiply by 9/5 (or 1.8) and then add 32:
      </p>
      <p className={prose}>
        <code className={code}>°F = (°C × 9/5) + 32</code>
      </p>
      <p className={prose}>
        To go the other way — Fahrenheit to Celsius — subtract 32 first, then multiply by 5/9:
      </p>
      <p className={prose}>
        <code className={code}>°C = (°F − 32) × 5/9</code>
      </p>
      <p className={prose}>
        The factor 9/5 comes from the ratio of the Fahrenheit degree size to the Celsius degree size. One Celsius degree spans 1.8 Fahrenheit degrees. The offset of 32 aligns the zero points: 0 °C (water freezes) equals 32 °F.
      </p>

      <h2 className={h2}>Quick Mental Trick</h2>
      <p className={prose}>
        For a fast approximation without a calculator, double the Celsius value and add 30:
      </p>
      <p className={prose}>
        <code className={code}>°F ≈ (°C × 2) + 30</code>
      </p>
      <p className={prose}>
        Example: 20 °C → (20 × 2) + 30 = 70 °F. The exact answer is 68 °F — off by just 2 degrees. This trick works well in the everyday temperature range (0–40 °C). It gets less accurate near the extremes.
      </p>

      <h2 className={h2}>Worked Example: What is 35 °C in Fahrenheit?</h2>
      <p className={prose}>
        35 °C is a hot summer day or a slightly elevated body temperature. Here is the step-by-step calculation:
      </p>
      <ol className={ol}>
        <li>Start with the formula: <code className={code}>°F = (°C × 9/5) + 32</code></li>
        <li>Substitute: <code className={code}>°F = (35 × 9/5) + 32</code></li>
        <li>Multiply: <code className={code}>35 × 9 = 315</code>, then <code className={code}>315 ÷ 5 = 63</code></li>
        <li>Add 32: <code className={code}>63 + 32 = 95</code></li>
        <li>Result: <strong>35 °C = 95 °F</strong></li>
      </ol>
      <p className={prose}>
        Similarly, 37 °C (normal human body temperature) = (37 × 9/5) + 32 = 66.6 + 32 = <strong>98.6 °F</strong>.
      </p>

      <h2 className={h2}>Reference Conversion Table</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Celsius (°C)</th>
            <th className={th}>Fahrenheit (°F)</th>
            <th className={th}>Context</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>−40</td><td className={td}>−40</td><td className={td}>The only point where both scales meet</td></tr>
          <tr><td className={td}>0</td><td className={td}>32</td><td className={td}>Water freezes / ice melts</td></tr>
          <tr><td className={td}>10</td><td className={td}>50</td><td className={td}>Cool autumn day</td></tr>
          <tr><td className={td}>20</td><td className={td}>68</td><td className={td}>Room temperature</td></tr>
          <tr><td className={td}>25</td><td className={td}>77</td><td className={td}>Warm indoor temperature</td></tr>
          <tr><td className={td}>30</td><td className={td}>86</td><td className={td}>Warm summer day</td></tr>
          <tr><td className={td}>35</td><td className={td}>95</td><td className={td}>Hot day / mild fever</td></tr>
          <tr><td className={td}>37</td><td className={td}>98.6</td><td className={td}>Normal human body temperature</td></tr>
          <tr><td className={td}>40</td><td className={td}>104</td><td className={td}>High fever / extreme heat</td></tr>
          <tr><td className={td}>50</td><td className={td}>122</td><td className={td}>Dangerously hot weather</td></tr>
          <tr><td className={td}>100</td><td className={td}>212</td><td className={td}>Water boils (at sea level)</td></tr>
          <tr><td className={td}>180</td><td className={td}>356</td><td className={td}>Slow oven (bread proofing temperature)</td></tr>
          <tr><td className={td}>200</td><td className={td}>392</td><td className={td}>Moderate oven (baking cakes)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Why These Temperatures Matter</h2>
      <ul className={ul}>
        <li><strong>0 °C / 32 °F</strong> — water transitions between solid and liquid. Critical for food safety, road conditions, and biology.</li>
        <li><strong>37 °C / 98.6 °F</strong> — average human core body temperature. Readings above 38 °C (100.4 °F) indicate fever.</li>
        <li><strong>100 °C / 212 °F</strong> — water boils at standard atmospheric pressure (sea level). Boiling point drops about 1 °C for every 300 m of altitude.</li>
        <li><strong>Oven temperatures</strong> — most baking recipes are written in one scale. A moderate oven is around 180 °C (356 °F); a hot oven is 220 °C (428 °F).</li>
        <li><strong>Weather comfort</strong> — temperatures below 0 °C (32 °F) risk frost; above 35 °C (95 °F) pose heat-stress risks without proper hydration.</li>
      </ul>

      <h2 className={h2}>Adding Kelvin to the Mix</h2>
      <p className={prose}>
        Scientists use the Kelvin scale, which starts at absolute zero — the theoretical point where all molecular motion stops. Converting from Celsius to Kelvin is straightforward:
      </p>
      <p className={prose}>
        <code className={code}>K = °C + 273.15</code>
      </p>
      <p className={prose}>
        So 0 °C = 273.15 K, 100 °C = 373.15 K, and −273.15 °C = 0 K (absolute zero). Kelvin has no negative values and no degree symbol — you write 300 K, not 300 °K.
      </p>

      <p className={prose}>
        Need to convert any temperature instantly?{" "}
        <Link href="/tools/temperature-converter" className="text-primary underline underline-offset-2 hover:no-underline">
          Use the DevBench Temperature Converter
        </Link>{" "}
        — it handles Celsius, Fahrenheit, Kelvin, and Rankine in real time.
      </p>
    </div>
  );
}

function MorseCodeAlphabetChart() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Morse code is one of the most enduring communication systems ever invented. Nearly two centuries after its creation, it still appears in ham radio transmissions, aviation beacons, and accessibility tools. This guide covers the complete alphabet, numbers, punctuation, and a brief look at why Morse has lasted so long.
      </p>

      <h2 className={h2}>A Brief History</h2>
      <p className={prose}>
        In the 1830s, American artist and inventor Samuel Morse partnered with physicist Joseph Henry and machinist Alfred Vail to develop an electrical telegraph system. The code they devised — officially called International Morse Code after its 1865 standardization — assigned short signals (dots) and long signals (dashes) to each letter of the alphabet. On 24 May 1844, Morse sent the first long-distance telegraph message from Washington D.C. to Baltimore: "What hath God wrought."
      </p>
      <p className={prose}>
        The original American Morse Code differed slightly from the International version used today. The International standard was adopted by the ITU and remains the global reference.
      </p>

      <h2 className={h2}>How Morse Code Works</h2>
      <p className={prose}>
        Morse uses just two signals — a short mark called a <strong>dot</strong> (<code className={code}>·</code>) and a long mark called a <strong>dash</strong> (<code className={code}>−</code>). The timing rules define everything:
      </p>
      <ul className={ul}>
        <li>A dash is 3× the duration of a dot.</li>
        <li>The gap between signals within a letter = 1 dot length.</li>
        <li>The gap between letters = 3 dot lengths.</li>
        <li>The gap between words = 7 dot lengths.</li>
      </ul>
      <p className={prose}>
        These timing ratios mean Morse can be sent at any speed — a skilled operator can transmit over 30 words per minute, while a beginner might start at 5 wpm.
      </p>

      <h2 className={h2}>Complete A–Z Alphabet</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Letter</th>
            <th className={th}>Morse Code</th>
            <th className={th}>Letter</th>
            <th className={th}>Morse Code</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>A</td><td className={td}><code className={code}>· −</code></td><td className={td}>N</td><td className={td}><code className={code}>− ·</code></td></tr>
          <tr><td className={td}>B</td><td className={td}><code className={code}>− · · ·</code></td><td className={td}>O</td><td className={td}><code className={code}>− − −</code></td></tr>
          <tr><td className={td}>C</td><td className={td}><code className={code}>− · − ·</code></td><td className={td}>P</td><td className={td}><code className={code}>· − − ·</code></td></tr>
          <tr><td className={td}>D</td><td className={td}><code className={code}>− · ·</code></td><td className={td}>Q</td><td className={td}><code className={code}>− − · −</code></td></tr>
          <tr><td className={td}>E</td><td className={td}><code className={code}>·</code></td><td className={td}>R</td><td className={td}><code className={code}>· − ·</code></td></tr>
          <tr><td className={td}>F</td><td className={td}><code className={code}>· · − ·</code></td><td className={td}>S</td><td className={td}><code className={code}>· · ·</code></td></tr>
          <tr><td className={td}>G</td><td className={td}><code className={code}>− − ·</code></td><td className={td}>T</td><td className={td}><code className={code}>−</code></td></tr>
          <tr><td className={td}>H</td><td className={td}><code className={code}>· · · ·</code></td><td className={td}>U</td><td className={td}><code className={code}>· · −</code></td></tr>
          <tr><td className={td}>I</td><td className={td}><code className={code}>· ·</code></td><td className={td}>V</td><td className={td}><code className={code}>· · · −</code></td></tr>
          <tr><td className={td}>J</td><td className={td}><code className={code}>· − − −</code></td><td className={td}>W</td><td className={td}><code className={code}>· − −</code></td></tr>
          <tr><td className={td}>K</td><td className={td}><code className={code}>− · −</code></td><td className={td}>X</td><td className={td}><code className={code}>− · · −</code></td></tr>
          <tr><td className={td}>L</td><td className={td}><code className={code}>· − · ·</code></td><td className={td}>Y</td><td className={td}><code className={code}>− · − −</code></td></tr>
          <tr><td className={td}>M</td><td className={td}><code className={code}>− −</code></td><td className={td}>Z</td><td className={td}><code className={code}>− − · ·</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Numbers 0–9</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Digit</th>
            <th className={th}>Morse Code</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>0</td><td className={td}><code className={code}>− − − − −</code></td></tr>
          <tr><td className={td}>1</td><td className={td}><code className={code}>· − − − −</code></td></tr>
          <tr><td className={td}>2</td><td className={td}><code className={code}>· · − − −</code></td></tr>
          <tr><td className={td}>3</td><td className={td}><code className={code}>· · · − −</code></td></tr>
          <tr><td className={td}>4</td><td className={td}><code className={code}>· · · · −</code></td></tr>
          <tr><td className={td}>5</td><td className={td}><code className={code}>· · · · ·</code></td></tr>
          <tr><td className={td}>6</td><td className={td}><code className={code}>− · · · ·</code></td></tr>
          <tr><td className={td}>7</td><td className={td}><code className={code}>− − · · ·</code></td></tr>
          <tr><td className={td}>8</td><td className={td}><code className={code}>− − − · ·</code></td></tr>
          <tr><td className={td}>9</td><td className={td}><code className={code}>− − − − ·</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Common Punctuation</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Symbol</th>
            <th className={th}>Morse Code</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>. (period)</td><td className={td}><code className={code}>· − · − · −</code></td></tr>
          <tr><td className={td}>, (comma)</td><td className={td}><code className={code}>− − · · − −</code></td></tr>
          <tr><td className={td}>? (question mark)</td><td className={td}><code className={code}>· · − − · ·</code></td></tr>
          <tr><td className={td}>! (exclamation)</td><td className={td}><code className={code}>− · − · − −</code></td></tr>
          <tr><td className={td}>/ (slash)</td><td className={td}><code className={code}>− · · − ·</code></td></tr>
          <tr><td className={td}>@ (at sign)</td><td className={td}><code className={code}>· − − · − ·</code></td></tr>
          <tr><td className={td}>= (equals)</td><td className={td}><code className={code}>− · · · −</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>SOS — The Most Famous Morse Sequence</h2>
      <p className={prose}>
        The international distress signal SOS is sent as <code className={code}>· · · − − − · · ·</code> (three dots, three dashes, three dots) without any letter gaps — it is transmitted as a single continuous prosign. It was chosen in 1906 precisely because it is easy to recognize: a distinct pattern that stands out from ordinary traffic. SOS does not stand for "Save Our Ship" or "Save Our Souls" — those backronyms came later. The letters were simply chosen for their memorability in Morse.
      </p>

      <h2 className={h2}>Where Morse Code is Still Used Today</h2>
      <ul className={ul}>
        <li><strong>Amateur (ham) radio</strong> — the FCC no longer requires a Morse test to obtain a US amateur licence, but many operators still use CW (continuous wave Morse) because it cuts through noise better than voice at low power levels.</li>
        <li><strong>Aviation</strong> — VOR navigation beacons and Non-Directional Beacons (NDB) transmit their three-letter identifier in Morse so pilots can confirm they are tuned to the correct station.</li>
        <li><strong>Military and emergency communications</strong> — Morse remains a backup communication method in scenarios where voice or digital links fail.</li>
        <li><strong>Accessibility</strong> — people with limited motor control can input Morse via a single switch to type text. iOS and Android both support Morse input as an accessibility keyboard option.</li>
        <li><strong>Hobbyist and cultural uses</strong> — Morse tattoos, jewellery, puzzle design, and escape rooms have given the code a popular-culture second life.</li>
      </ul>

      <p className={prose}>
        Want to translate text to Morse and hear the audio?{" "}
        <Link href="/tools/morse-code" className="text-primary underline underline-offset-2 hover:no-underline">
          Try the DevBench Morse Code Translator
        </Link>{" "}
        — it converts in both directions and plays back the dots and dashes.
      </p>
    </div>
  );
}

function PythagoreanTheoremExamples() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        The Pythagorean theorem is one of the oldest and most useful relationships in mathematics. It connects the three sides of any right-angled triangle and appears in everything from construction and navigation to screen dimensions and physics. Here is a complete guide — from the formula to worked examples and real-world applications.
      </p>

      <h2 className={h2}>The Theorem</h2>
      <p className={prose}>
        In a right-angled triangle, the square of the length of the hypotenuse (the side opposite the right angle) equals the sum of the squares of the other two sides. Written as a formula:
      </p>
      <p className={prose}>
        <code className={code}>a² + b² = c²</code>
      </p>
      <p className={prose}>
        Where <code className={code}>c</code> is the hypotenuse (the longest side, always opposite the 90° angle) and <code className={code}>a</code> and <code className={code}>b</code> are the two shorter sides, called legs. The theorem holds for <em>every</em> right-angled triangle, regardless of size.
      </p>
      <p className={prose}>
        Geometrically, it means: the area of the square drawn on the hypotenuse equals the combined area of the squares drawn on the two legs. This is why the theorem is often shown with three squares attached to the sides of a triangle.
      </p>

      <h2 className={h2}>Finding the Hypotenuse</h2>
      <p className={prose}>
        When you know both legs and need the hypotenuse, rearrange to isolate <code className={code}>c</code>:
      </p>
      <p className={prose}>
        <code className={code}>c = √(a² + b²)</code>
      </p>
      <h3 className={h3}>Worked Example: The 3-4-5 Triangle</h3>
      <ol className={ol}>
        <li>Known values: <code className={code}>a = 3</code>, <code className={code}>b = 4</code></li>
        <li>Apply the formula: <code className={code}>c = √(3² + 4²)</code></li>
        <li>Square each leg: <code className={code}>9 + 16 = 25</code></li>
        <li>Take the square root: <code className={code}>√25 = 5</code></li>
        <li>Result: <strong>c = 5</strong></li>
      </ol>
      <p className={prose}>
        The 3-4-5 triangle is the simplest Pythagorean triple — three whole numbers that satisfy the theorem exactly with no rounding.
      </p>

      <h2 className={h2}>Finding a Missing Leg</h2>
      <p className={prose}>
        When you know the hypotenuse and one leg, rearrange to find the missing leg:
      </p>
      <p className={prose}>
        <code className={code}>b = √(c² − a²)</code>
      </p>
      <h3 className={h3}>Worked Example: Hypotenuse 13, One Leg 5</h3>
      <ol className={ol}>
        <li>Known values: <code className={code}>c = 13</code>, <code className={code}>a = 5</code></li>
        <li>Apply the formula: <code className={code}>b = √(13² − 5²)</code></li>
        <li>Square each value: <code className={code}>169 − 25 = 144</code></li>
        <li>Take the square root: <code className={code}>√144 = 12</code></li>
        <li>Result: <strong>b = 12</strong></li>
      </ol>
      <p className={prose}>
        This is the 5-12-13 triple — another set of whole-number values that satisfy the theorem perfectly.
      </p>

      <h2 className={h2}>Pythagorean Triples</h2>
      <p className={prose}>
        A Pythagorean triple is a set of three positive integers that satisfy <code className={code}>a² + b² = c²</code>. They are useful for quick mental checks and for problems where exact integer answers are expected.
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>a</th>
            <th className={th}>b</th>
            <th className={th}>c</th>
            <th className={th}>Verification</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>3</td><td className={td}>4</td><td className={td}>5</td><td className={td}><code className={code}>9 + 16 = 25</code></td></tr>
          <tr><td className={td}>5</td><td className={td}>12</td><td className={td}>13</td><td className={td}><code className={code}>25 + 144 = 169</code></td></tr>
          <tr><td className={td}>8</td><td className={td}>15</td><td className={td}>17</td><td className={td}><code className={code}>64 + 225 = 289</code></td></tr>
          <tr><td className={td}>7</td><td className={td}>24</td><td className={td}>25</td><td className={td}><code className={code}>49 + 576 = 625</code></td></tr>
          <tr><td className={td}>20</td><td className={td}>21</td><td className={td}>29</td><td className={td}><code className={code}>400 + 441 = 841</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Real-World Applications</h2>
      <ul className={ul}>
        <li>
          <strong>Construction squareness check</strong> — builders use the 3-4-5 method to verify a corner is exactly 90°. Measure 3 units along one wall and 4 units along the adjacent wall; if the diagonal is 5 units, the corner is square. No protractor needed.
        </li>
        <li>
          <strong>Screen diagonal</strong> — a monitor described as "27 inches" refers to the diagonal. If you know the width is 23.5 in and the height is 13.2 in, verify: <code className={code}>√(23.5² + 13.2²) = √(552.25 + 174.24) ≈ 26.97 in</code>.
        </li>
        <li>
          <strong>Navigation distance</strong> — if a ship travels 60 km east and 80 km north, the straight-line distance from start to finish is <code className={code}>√(60² + 80²) = √(3600 + 6400) = √10000 = 100 km</code>.
        </li>
        <li>
          <strong>Ramp and staircase design</strong> — given a horizontal run and a required height, the Pythagorean theorem gives the exact length of the ramp or stringer needed.
        </li>
      </ul>

      <h2 className={h2}>Word Problem: The Ladder</h2>
      <p className={prose}>
        A ladder 10 ft long leans against a wall. The base of the ladder is 6 ft from the wall. How high up the wall does the ladder reach?
      </p>
      <ol className={ol}>
        <li>The ladder is the hypotenuse: <code className={code}>c = 10</code></li>
        <li>The base distance is one leg: <code className={code}>a = 6</code></li>
        <li>Find the height (other leg): <code className={code}>b = √(c² − a²) = √(100 − 36) = √64 = 8</code></li>
        <li>Result: the ladder reaches <strong>8 ft</strong> up the wall.</li>
      </ol>
      <p className={prose}>
        Notice that 6, 8, 10 is just the 3-4-5 triple scaled by 2. Recognising common triples lets you solve these problems in your head.
      </p>

      <p className={prose}>
        Need to solve a triangle quickly?{" "}
        <Link href="/tools/pythagorean-theorem" className="text-primary underline underline-offset-2 hover:no-underline">
          Use the DevBench Pythagorean Theorem Calculator
        </Link>{" "}
        — enter any two sides and it instantly computes the third.
      </p>
    </div>
  );
}

function MergePdfOnline() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Merging PDFs is one of those tasks that sounds trivial until you realise your options are: install Adobe Acrobat (expensive), upload files to a random website (risky), or use a command-line tool (overkill for a quick task). This guide covers all three approaches — and explains when each makes sense.
      </p>

      <h2 className={h2}>Why merge PDFs?</h2>
      <ul className={ul}>
        <li><strong>Contracts and agreements</strong> — combine the main document with attachments into one file before signing</li>
        <li><strong>Invoices and receipts</strong> — merge multiple monthly invoices into one for expense reports</li>
        <li><strong>Portfolio or report submissions</strong> — universities and employers often require one PDF upload</li>
        <li><strong>Scanned documents</strong> — a scanner that produces one PDF per page needs merging before sharing</li>
        <li><strong>Presentations</strong> — combine slide deck exports from multiple contributors</li>
      </ul>

      <h2 className={h2}>Online vs desktop vs command line</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Method</th>
            <th className={th}>Pros</th>
            <th className={th}>Cons</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Online tool (browser-side)</td><td className={td}>No install, works on any OS, files never leave your device</td><td className={td}>Depends on browser PDF libraries</td></tr>
          <tr><td className={td}>Online tool (server-side)</td><td className={td}>Handles large files, richer features</td><td className={td}>Files uploaded to a third-party server — privacy risk</td></tr>
          <tr><td className={td}>Adobe Acrobat</td><td className={td}>Full-featured, reliable</td><td className={td}>Paid subscription, overkill for occasional use</td></tr>
          <tr><td className={td}>macOS Preview</td><td className={td}>Built-in, free, fast</td><td className={td}>macOS only</td></tr>
          <tr><td className={td}>Ghostscript (CLI)</td><td className={td}>Free, scriptable, handles any file size</td><td className={td}>Command-line setup required</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>The privacy question</h2>
      <p className={prose}>
        Before you drag your bank statements or NDA into an online tool, check whether processing happens in your browser or on their server. A tool that runs in the browser — using JavaScript libraries like <code className={code}>pdf-lib</code> or <code className={code}>pdf.js</code> — never transmits your files. A server-side tool receives, processes, and (ideally) deletes your file, but you're trusting their infrastructure and privacy policy.
      </p>
      <p className={prose}>
        Look for explicit "processed in your browser" language, or check the browser's network tab while merging — if no file upload request appears, processing is local.
      </p>

      <h2 className={h2}>How to merge PDFs in your browser (DevBench)</h2>
      <ol className={ol}>
        <li>Open <Link href="/tools/merge-pdf" className="text-primary underline underline-offset-2 hover:no-underline">DevBench PDF Merger</Link> — no account needed</li>
        <li>Click <strong>Add PDFs</strong> or drag and drop your files into the upload zone</li>
        <li>Reorder pages by dragging the thumbnail list — put them in the sequence you want in the final document</li>
        <li>Click <strong>Merge PDFs</strong></li>
        <li>Download the combined file — it's generated entirely in your browser using pdf-lib</li>
      </ol>
      <p className={prose}>
        Your files are never sent to a server. The download happens client-side and the result exists only in your browser memory until you save it.
      </p>

      <h2 className={h2}>Merge PDFs on macOS (Preview)</h2>
      <ol className={ol}>
        <li>Open the first PDF in Preview</li>
        <li>Go to <strong>View → Thumbnails</strong> to show the page sidebar</li>
        <li>Drag additional PDF files into the sidebar at the position where you want them inserted</li>
        <li>Go to <strong>File → Export as PDF</strong> to save the merged document</li>
      </ol>
      <p className={prose}>
        This works for any number of files. Drag pages between positions to reorder before exporting.
      </p>

      <h2 className={h2}>Merge PDFs with Ghostscript (command line)</h2>
      <p className={prose}>
        Install Ghostscript (<code className={code}>brew install ghostscript</code> on macOS, <code className={code}>apt install ghostscript</code> on Ubuntu), then:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`gs -dBATCH -dNOPAUSE -q -sDEVICE=pdfwrite \\
   -sOutputFile=merged.pdf \\
   file1.pdf file2.pdf file3.pdf`}
      </pre>
      <p className={prose}>
        Ghostscript recompresses content during merge, which can slightly reduce quality on image-heavy PDFs. Use <code className={code}>-dCompatibilityLevel=1.7 -dPDFSETTINGS=/prepress</code> to preserve quality:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`gs -dBATCH -dNOPAUSE -q -sDEVICE=pdfwrite \\
   -dCompatibilityLevel=1.7 -dPDFSETTINGS=/prepress \\
   -sOutputFile=merged.pdf \\
   file1.pdf file2.pdf file3.pdf`}
      </pre>

      <h2 className={h2}>Merge PDFs with Python (pypdf)</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`from pypdf import PdfWriter

writer = PdfWriter()
for filename in ["file1.pdf", "file2.pdf", "file3.pdf"]:
    writer.append(filename)

with open("merged.pdf", "wb") as output:
    writer.write(output)`}
      </pre>
      <p className={prose}>
        Install with <code className={code}>pip install pypdf</code>. This is ideal for batch merging in scripts — merge hundreds of files in a loop.
      </p>

      <h2 className={h2}>Common problems and fixes</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Problem</th>
            <th className={th}>Cause</th>
            <th className={th}>Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Merged file is very large</td><td className={td}>High-res images in source PDFs</td><td className={td}>Compress first, then merge; or use <code className={code}>/screen</code> setting in Ghostscript</td></tr>
          <tr><td className={td}>Fonts look wrong</td><td className={td}>Fonts not embedded in source PDF</td><td className={td}>Regenerate source PDFs with embedded fonts</td></tr>
          <tr><td className={td}>Pages appear rotated</td><td className={td}>PDF rotation metadata mismatch</td><td className={td}>Rotate pages before merging using a PDF editor or tool</td></tr>
          <tr><td className={td}>Password-protected PDF fails</td><td className={td}>Encrypted PDFs can't be merged without the password</td><td className={td}>Unlock the PDF first (requires the password)</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function ImageToPdfPost() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Whether you're submitting scanned documents, sending photos as a professional attachment, or archiving screenshots, converting images to PDF is a routine task. This guide covers every method — browser tools, built-in OS features, and command-line options — with a clear take on when to use each.
      </p>

      <h2 className={h2}>When do you need image-to-PDF?</h2>
      <ul className={ul}>
        <li><strong>Document submissions</strong> — universities, banks, and government portals almost always require PDF, not JPEG</li>
        <li><strong>Multi-page scans</strong> — a scanner that produces one image per page; you need them as a single paginated document</li>
        <li><strong>Professional sharing</strong> — a PDF preserves layout and doesn't accidentally get compressed by email clients or messaging apps</li>
        <li><strong>Archiving photos</strong> — PDF/A is an ISO standard for long-term digital archiving</li>
        <li><strong>iOS/Android screenshots</strong> — HEIC photos from iPhones need conversion before Windows users can view them</li>
      </ul>

      <h2 className={h2}>Supported formats</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Format</th>
            <th className={th}>Common source</th>
            <th className={th}>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>JPEG / JPG</td><td className={td}>Photos, scans</td><td className={td}>Most widely supported; lossy compression</td></tr>
          <tr><td className={td}>PNG</td><td className={td}>Screenshots, graphics with transparency</td><td className={td}>Lossless; transparency becomes white background in PDF</td></tr>
          <tr><td className={td}>HEIC / HEIF</td><td className={td}>iPhone photos (iOS 11+)</td><td className={td}>Modern format; not natively supported on older Windows/Linux</td></tr>
          <tr><td className={td}>WebP</td><td className={td}>Web-optimised images</td><td className={td}>Increasingly common; browser tools handle it natively</td></tr>
          <tr><td className={td}>BMP</td><td className={td}>Old Windows graphics</td><td className={td}>Large file size; always convert to JPEG first</td></tr>
          <tr><td className={td}>TIFF</td><td className={td}>High-res scans, print</td><td className={td}>Large file; preserve for archival PDFs</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Convert images to PDF in your browser (DevBench)</h2>
      <ol className={ol}>
        <li>Open <Link href="/tools/image-to-pdf" className="text-primary underline underline-offset-2 hover:no-underline">DevBench Image to PDF</Link></li>
        <li>Drag and drop your images — JPG, PNG, WebP, HEIC, BMP, or TIFF</li>
        <li>Reorder pages by dragging thumbnails into the desired sequence</li>
        <li>Choose page size (A4 is the global standard; Letter is common in North America)</li>
        <li>Click <strong>Convert to PDF</strong> and download</li>
      </ol>
      <p className={prose}>
        All processing happens in your browser with pdf-lib. No images are uploaded. Works with multiple images at once — one image per page.
      </p>

      <h2 className={h2}>Convert on macOS (built-in, no install)</h2>
      <p className={prose}>
        For a single image: open it in Preview → <strong>File → Export as PDF</strong>. Done.
      </p>
      <p className={prose}>
        For multiple images: select all files in Finder → right-click → <strong>Quick Actions → Create PDF</strong>. macOS creates a multi-page PDF in the same folder with images sorted by filename.
      </p>

      <h2 className={h2}>Convert on Windows 10/11 (built-in)</h2>
      <ol className={ol}>
        <li>Open the image in the Photos app</li>
        <li>Press <code className={code}>Ctrl + P</code> to print</li>
        <li>In the printer dropdown, select <strong>Microsoft Print to PDF</strong></li>
        <li>Choose orientation and click Print — then save the PDF</li>
      </ol>
      <p className={prose}>
        For multiple images, select all in File Explorer → right-click → Print → choose Microsoft Print to PDF. Windows will ask for page layout and create a multi-page PDF.
      </p>

      <h2 className={h2}>Convert with ImageMagick (command line)</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`# Single image
convert photo.jpg output.pdf

# Multiple images to one PDF
convert page1.jpg page2.jpg page3.jpg combined.pdf

# With quality control (lower number = smaller file)
convert -quality 80 photo.jpg output.pdf`}
      </pre>
      <p className={prose}>
        Install ImageMagick with <code className={code}>brew install imagemagick</code> (macOS) or <code className={code}>apt install imagemagick</code> (Ubuntu). For HEIC files on macOS you also need <code className={code}>brew install libheif</code>.
      </p>
      <p className={prose}>
        Note: some Linux systems restrict ImageMagick's PDF output by default due to security policies. Edit <code className={code}>/etc/ImageMagick-6/policy.xml</code> and change the PDF policy from <code className={code}>none</code> to <code className={code}>read|write</code> if you get a "not authorized" error.
      </p>

      <h2 className={h2}>Tips for better output quality</h2>
      <ul className={ul}>
        <li><strong>Page size matters</strong> — A4 (210×297mm) is standard globally; if your images are portrait photos they'll fit correctly. Landscape photos may need a rotated page setting.</li>
        <li><strong>DPI for scans</strong> — 150 DPI is readable; 300 DPI is the standard for document archival. Higher DPI = larger file.</li>
        <li><strong>Transparent PNG</strong> — transparency is not supported in PDF. It renders as white. If you need the transparent background preserved, convert to PNG with a coloured background before converting to PDF.</li>
        <li><strong>HEIC to PDF</strong> — browsers natively support HEIC → PDF now; if your tool doesn't, convert HEIC → JPEG first using macOS Photos or a converter.</li>
      </ul>
    </div>
  );
}

function LoanEmiCalculator() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        An EMI — Equated Monthly Installment — is the fixed amount you pay every month to repay a loan. It combines principal repayment and interest in a single number. Understanding how the EMI formula works helps you compare loan offers, plan prepayments, and avoid being surprised by amortisation schedules.
      </p>

      <h2 className={h2}>The EMI formula</h2>
      <p className={prose}>
        The standard EMI formula is:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`EMI = P × r × (1 + r)^n
      ─────────────────────
          (1 + r)^n − 1

Where:
  P = Principal loan amount
  r = Monthly interest rate (annual rate ÷ 12 ÷ 100)
  n = Loan tenure in months`}
      </pre>
      <p className={prose}>
        The formula looks complex but the intuition is straightforward: you're spreading the loan amount (plus all future interest) evenly across <code className={code}>n</code> payments so that the outstanding balance reaches exactly zero at the last payment.
      </p>

      <h2 className={h2}>Worked example: home loan</h2>
      <p className={prose}>
        Suppose you take a home loan of <strong>₹50,00,000</strong> at <strong>8.5% per annum</strong> for <strong>20 years</strong>.
      </p>
      <ul className={ul}>
        <li>P = 50,00,000</li>
        <li>Annual rate = 8.5%, so monthly rate r = 8.5 ÷ 12 ÷ 100 = 0.007083</li>
        <li>n = 20 × 12 = 240 months</li>
      </ul>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`EMI = 50,00,000 × 0.007083 × (1.007083)^240
      ──────────────────────────────────────
              (1.007083)^240 − 1

    = 50,00,000 × 0.007083 × 5.2748
      ─────────────────────────────
              5.2748 − 1

    = 50,00,000 × 0.03735 / 4.2748

    ≈ ₹43,671 per month`}
      </pre>
      <p className={prose}>
        Over 240 months you pay ₹43,671 × 240 = <strong>₹1,04,81,040</strong> in total. The interest cost is ₹1,04,81,040 − ₹50,00,000 = <strong>₹54,81,040</strong> — more than the original principal. This is why tenure choice matters enormously.
      </p>

      <h2 className={h2}>How interest rate affects EMI</h2>
      <p className={prose}>
        Same ₹50 lakh loan, 20-year tenure at different rates:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Interest rate</th>
            <th className={th}>Monthly EMI</th>
            <th className={th}>Total interest paid</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>7.0% p.a.</td><td className={td}>₹38,765</td><td className={td}>₹43,03,600</td></tr>
          <tr><td className={td}>8.0% p.a.</td><td className={td}>₹41,822</td><td className={td}>₹50,37,280</td></tr>
          <tr><td className={td}>8.5% p.a.</td><td className={td}>₹43,671</td><td className={td}>₹54,81,040</td></tr>
          <tr><td className={td}>9.0% p.a.</td><td className={td}>₹44,986</td><td className={td}>₹57,96,640</td></tr>
          <tr><td className={td}>10.0% p.a.</td><td className={td}>₹48,251</td><td className={td}>₹65,80,240</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        A 1% rate difference on a ₹50 lakh loan over 20 years costs roughly <strong>₹7–8 lakh more in interest</strong>. Negotiating your interest rate down by even 0.5% at origination is worth significant effort.
      </p>

      <h2 className={h2}>How tenure affects EMI and total cost</h2>
      <p className={prose}>
        Same ₹50 lakh loan at 8.5% p.a. at different tenures:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Tenure</th>
            <th className={th}>Monthly EMI</th>
            <th className={th}>Total interest paid</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>10 years</td><td className={td}>₹62,000</td><td className={td}>₹24,40,000</td></tr>
          <tr><td className={td}>15 years</td><td className={td}>₹49,250</td><td className={td}>₹38,65,000</td></tr>
          <tr><td className={td}>20 years</td><td className={td}>₹43,671</td><td className={td}>₹54,81,040</td></tr>
          <tr><td className={td}>25 years</td><td className={td}>₹40,260</td><td className={td}>₹70,78,000</td></tr>
          <tr><td className={td}>30 years</td><td className={td}>₹38,446</td><td className={td}>₹88,40,560</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Extending from 20 to 30 years saves only ₹5,225/month in EMI but costs an extra <strong>₹33,59,520 in interest</strong>. Shorter tenures hurt your monthly cash flow but dramatically reduce the total cost of the loan.
      </p>

      <h2 className={h2}>How amortisation works</h2>
      <p className={prose}>
        In the early months, most of your EMI is interest and very little is principal repayment. As the outstanding balance shrinks, the interest component falls and the principal component rises — but the EMI stays constant.
      </p>
      <p className={prose}>
        For the ₹50 lakh / 8.5% / 20-year example, the first few months look like:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Month</th>
            <th className={th}>EMI</th>
            <th className={th}>Interest</th>
            <th className={th}>Principal</th>
            <th className={th}>Outstanding</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>1</td><td className={td}>₹43,671</td><td className={td}>₹35,417</td><td className={td}>₹8,254</td><td className={td}>₹49,91,746</td></tr>
          <tr><td className={td}>2</td><td className={td}>₹43,671</td><td className={td}>₹35,358</td><td className={td}>₹8,313</td><td className={td}>₹49,83,433</td></tr>
          <tr><td className={td}>12</td><td className={td}>₹43,671</td><td className={td}>₹34,820</td><td className={td}>₹8,851</td><td className={td}>₹49,14,400</td></tr>
          <tr><td className={td}>120</td><td className={td}>₹43,671</td><td className={td}>₹24,108</td><td className={td}>₹19,563</td><td className={td}>₹33,73,000</td></tr>
          <tr><td className={td}>240</td><td className={td}>₹43,671</td><td className={td}>₹309</td><td className={td}>₹43,362</td><td className={td}>₹0</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Prepayment: how it helps</h2>
      <p className={prose}>
        Making a lump-sum prepayment directly reduces the outstanding principal, which shrinks future interest. Even a small prepayment in the early years has outsized impact because you eliminate years of compounding interest.
      </p>
      <p className={prose}>
        Example: a ₹2 lakh prepayment at the end of year 1 on the above loan reduces the remaining tenure by approximately 14 months and saves roughly ₹6 lakh in total interest — a 3× return on the prepayment amount.
      </p>
      <p className={prose}>
        Check the prepayment penalty clause before paying early — some lenders charge 1–2% on prepaid amounts for fixed-rate loans.
      </p>

      <p className={prose}>
        Use the{" "}
        <Link href="/tools/loan-emi-calculator" className="text-primary underline underline-offset-2 hover:no-underline">
          DevBench EMI Calculator
        </Link>{" "}
        to compute your exact monthly installment, total interest, and amortisation schedule for any loan amount, rate, and tenure.
      </p>
    </div>
  );
}

function BmiCalculatorPost() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        BMI — Body Mass Index — is a number derived from your height and weight that classifies body size into underweight, normal, overweight, and obese ranges. It's the most widely used screening tool in clinical practice, but it has important limitations that are worth understanding before acting on a number.
      </p>

      <h2 className={h2}>The BMI formula</h2>
      <p className={prose}>
        BMI is calculated differently depending on which unit system you use:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>System</th>
            <th className={th}>Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Metric</td><td className={td}>BMI = weight (kg) ÷ height (m)²</td></tr>
          <tr><td className={td}>Imperial</td><td className={td}>BMI = 703 × weight (lb) ÷ height (in)²</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Worked examples</h2>
      <p className={prose}>
        <strong>Example 1 (metric):</strong> A person who weighs 70 kg and is 1.75 m tall.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`BMI = 70 ÷ (1.75)²
    = 70 ÷ 3.0625
    = 22.9`}
      </pre>
      <p className={prose}>
        <strong>Example 2 (imperial):</strong> A person who weighs 154 lb and is 5′9″ (69 inches) tall.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`BMI = 703 × 154 ÷ (69)²
    = 703 × 154 ÷ 4761
    = 108,262 ÷ 4761
    = 22.7`}
      </pre>

      <h2 className={h2}>BMI classification (WHO standard)</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>BMI range</th>
            <th className={th}>Category</th>
            <th className={th}>Health risk</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Below 16.0</td><td className={td}>Severe underweight</td><td className={td}>High risk of malnutrition, bone density loss, heart problems</td></tr>
          <tr><td className={td}>16.0 – 16.9</td><td className={td}>Moderate underweight</td><td className={td}>Elevated risk, clinical evaluation recommended</td></tr>
          <tr><td className={td}>17.0 – 18.4</td><td className={td}>Mild underweight</td><td className={td}>Slightly elevated risk</td></tr>
          <tr><td className={td}>18.5 – 24.9</td><td className={td}>Normal weight</td><td className={td}>Lowest risk range</td></tr>
          <tr><td className={td}>25.0 – 29.9</td><td className={td}>Overweight</td><td className={td}>Moderately increased risk of metabolic disease</td></tr>
          <tr><td className={td}>30.0 – 34.9</td><td className={td}>Obese Class I</td><td className={td}>High risk</td></tr>
          <tr><td className={td}>35.0 – 39.9</td><td className={td}>Obese Class II</td><td className={td}>Very high risk</td></tr>
          <tr><td className={td}>40.0 and above</td><td className={td}>Obese Class III (severe)</td><td className={td}>Extremely high risk</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Asian BMI cut-offs</h2>
      <p className={prose}>
        The WHO classification above is based primarily on European populations. Multiple studies have shown that people of South Asian, East Asian, and Southeast Asian origin have higher rates of metabolic disease (type 2 diabetes, cardiovascular disease) at the same BMI compared to European populations. Several health authorities — including India's National Institute of Nutrition — recommend adjusted cut-offs:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Category</th>
            <th className={th}>Standard WHO cut-off</th>
            <th className={th}>Recommended Asian cut-off</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Overweight</td><td className={td}>≥ 25.0</td><td className={td}>≥ 23.0</td></tr>
          <tr><td className={td}>Obese</td><td className={td}>≥ 30.0</td><td className={td}>≥ 27.5</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Limitations of BMI</h2>
      <p className={prose}>
        BMI is a population-level screening tool, not a diagnostic metric. It has known blind spots:
      </p>
      <ul className={ul}>
        <li><strong>Muscle vs fat</strong> — BMI doesn't distinguish between muscle and fat tissue. A muscular athlete can have a BMI of 28–30 (overweight by classification) with very low body fat. Conversely, a sedentary person with a "normal" BMI of 23 can carry excess visceral fat.</li>
        <li><strong>Fat distribution</strong> — where you carry fat matters more than total fat. Visceral fat (around the abdomen) is more metabolically active and dangerous than subcutaneous fat. Waist circumference is a better predictor of cardiovascular risk than BMI alone.</li>
        <li><strong>Age</strong> — older adults tend to have more body fat at the same BMI due to muscle loss (sarcopenia). BMI slightly overestimates health for older people.</li>
        <li><strong>Sex</strong> — women naturally carry more body fat than men at the same BMI. The 18.5–24.9 range is identical for both sexes despite this biological difference.</li>
        <li><strong>Pregnancy</strong> — BMI is not applicable during pregnancy.</li>
      </ul>
      <p className={prose}>
        Use BMI as a first-pass indicator. For a more complete picture, pair it with waist circumference (risk increases above 88 cm for women / 102 cm for men by WHO criteria) and body fat percentage measured by DEXA scan or bioimpedance analysis.
      </p>

      <h2 className={h2}>Healthy weight range by height</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Height</th>
            <th className={th}>Healthy weight (BMI 18.5–24.9)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>155 cm (5′1″)</td><td className={td}>44 – 60 kg (98 – 132 lb)</td></tr>
          <tr><td className={td}>160 cm (5′3″)</td><td className={td}>47 – 64 kg (104 – 141 lb)</td></tr>
          <tr><td className={td}>165 cm (5′5″)</td><td className={td}>50 – 68 kg (111 – 149 lb)</td></tr>
          <tr><td className={td}>170 cm (5′7″)</td><td className={td}>54 – 72 kg (118 – 159 lb)</td></tr>
          <tr><td className={td}>175 cm (5′9″)</td><td className={td}>57 – 76 kg (125 – 168 lb)</td></tr>
          <tr><td className={td}>180 cm (5′11″)</td><td className={td}>60 – 81 kg (133 – 178 lb)</td></tr>
          <tr><td className={td}>185 cm (6′1″)</td><td className={td}>63 – 85 kg (140 – 188 lb)</td></tr>
        </tbody>
      </table>

      <p className={prose}>
        Calculate your BMI instantly with the{" "}
        <Link href="/tools/bmi-calculator" className="text-primary underline underline-offset-2 hover:no-underline">
          DevBench BMI Calculator
        </Link>{" "}
        — enter height and weight in metric or imperial and get your BMI, category, and healthy weight range.
      </p>
    </div>
  );
}

function JsonToCsvPost() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSON is the lingua franca of APIs; CSV is the lingua franca of spreadsheets. Converting between them is a daily task for data engineers, analysts, and developers pulling data from APIs into Excel, Google Sheets, or a SQL import. This guide covers how the conversion works, the edge cases that trip people up, and code examples in JavaScript and Python.
      </p>

      <h2 className={h2}>When you need JSON → CSV</h2>
      <ul className={ul}>
        <li><strong>API data into spreadsheets</strong> — export REST API responses to Excel or Google Sheets for non-technical stakeholders</li>
        <li><strong>Database exports</strong> — MongoDB and Firestore export JSON; downstream tools often expect CSV</li>
        <li><strong>Data science pipelines</strong> — pandas, R, and most ML toolkits read CSV natively and have no built-in JSON array reader</li>
        <li><strong>Bulk imports</strong> — CRMs, email platforms, and accounting tools almost universally accept CSV for data import</li>
      </ul>

      <h2 className={h2}>How JSON arrays map to CSV</h2>
      <p className={prose}>
        The conversion only makes sense for a JSON array of objects with consistent keys. Each object becomes a row; the keys become column headers.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Input JSON
[
  { "name": "Alice", "age": 30, "city": "Mumbai" },
  { "name": "Bob",   "age": 25, "city": "Delhi"  },
  { "name": "Carol", "age": 35, "city": "Pune"   }
]

// Output CSV
name,age,city
Alice,30,Mumbai
Bob,25,Delhi
Carol,35,Pune`}
      </pre>

      <h2 className={h2}>Convert online (DevBench)</h2>
      <ol className={ol}>
        <li>Open <Link href="/tools/json-to-csv" className="text-primary underline underline-offset-2 hover:no-underline">DevBench JSON to CSV</Link></li>
        <li>Paste your JSON array (or upload a .json file)</li>
        <li>Click <strong>Convert</strong> — headers are auto-detected from the first object's keys</li>
        <li>Copy the CSV output or download as a .csv file</li>
      </ol>
      <p className={prose}>
        DevBench handles nested objects by flattening them with dot notation (<code className={code}>address.city</code>) and arrays by joining values with a semicolon.
      </p>

      <h2 className={h2}>Convert in JavaScript</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`function jsonToCsv(arr) {
  if (!arr.length) return "";
  const headers = Object.keys(arr[0]);
  const escape = (val) => {
    const str = String(val ?? "");
    return str.includes(",") || str.includes('"') || str.includes("\\n")
      ? \`"\${str.replace(/"/g, '""')}"\`
      : str;
  };
  const rows = arr.map((obj) =>
    headers.map((h) => escape(obj[h])).join(",")
  );
  return [headers.join(","), ...rows].join("\\n");
}

const data = [
  { name: "Alice", age: 30, city: "Mumbai" },
  { name: "Bob",   age: 25, city: "Delhi"  },
];
console.log(jsonToCsv(data));`}
      </pre>
      <p className={prose}>
        The <code className={code}>escape</code> function handles the RFC 4180 quoting rules: wrap in double-quotes if the value contains a comma, double-quote, or newline; double up any embedded double-quotes.
      </p>

      <h2 className={h2}>Convert in Python</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`import json, csv, io

with open("data.json") as f:
    data = json.load(f)

output = io.StringIO()
writer = csv.DictWriter(output, fieldnames=data[0].keys())
writer.writeheader()
writer.writerows(data)
print(output.getvalue())`}
      </pre>
      <p className={prose}>
        Python's <code className={code}>csv.DictWriter</code> handles all quoting automatically. Replace <code className={code}>io.StringIO()</code> with <code className={code}>open("output.csv", "w", newline="")</code> to write directly to a file. The <code className={code}>newline=""</code> argument is required on Windows to prevent double line endings.
      </p>

      <h2 className={h2}>Edge cases and how to handle them</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Edge case</th>
            <th className={th}>Example</th>
            <th className={th}>How to handle</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Missing keys</td><td className={td}>Object 2 has no <code className={code}>city</code> key</td><td className={td}>Output empty string for the cell; don't skip the column</td></tr>
          <tr><td className={td}>Value contains comma</td><td className={td}><code className={code}>"New York, NY"</code></td><td className={td}>Wrap in double-quotes: <code className={code}>"New York, NY"</code></td></tr>
          <tr><td className={td}>Value contains double-quote</td><td className={td}><code className={code}>He said "hello"</code></td><td className={td}>Escape as <code className={code}>"He said ""hello"""</code></td></tr>
          <tr><td className={td}>Nested object</td><td className={td}><code className={code}>{`{ "addr": { "city": "Mumbai" } }`}</code></td><td className={td}>Flatten to <code className={code}>addr.city</code> column, or JSON-encode the value as a string</td></tr>
          <tr><td className={td}>Array value</td><td className={td}><code className={code}>{`{ "tags": ["a", "b"] }`}</code></td><td className={td}>Join as <code className={code}>a;b</code> or JSON-encode as <code className={code}>["a","b"]</code></td></tr>
          <tr><td className={td}>Null / undefined</td><td className={td}><code className={code}>null</code></td><td className={td}>Output as empty string (most spreadsheet tools interpret blank as null)</td></tr>
          <tr><td className={td}>Very large numbers</td><td className={td}><code className={code}>9007199254740993</code></td><td className={td}>Wrap in double-quotes to prevent Excel from rounding with float precision</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Handling nested JSON: flatten vs stringify</h2>
      <p className={prose}>
        Two strategies for nested objects:
      </p>
      <ul className={ul}>
        <li><strong>Flatten</strong> — recursively expand <code className={code}>{`{ "address": { "city": "Mumbai", "pin": "400001" } }`}</code> into two columns: <code className={code}>address.city</code> and <code className={code}>address.pin</code>. Good when nested structure is shallow and consistent.</li>
        <li><strong>Stringify</strong> — JSON-encode the nested value as a string and put it in a single column. Good for deeply nested or variable-structure objects — preserves data without exploding column count.</li>
      </ul>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// Flatten approach
function flatten(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [k, v]) => {
    const key = prefix ? \`\${prefix}.\${k}\` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(acc, flatten(v, key));
    } else {
      acc[key] = v;
    }
    return acc;
  }, {});
}

const flat = data.map(flatten);
console.log(jsonToCsv(flat));`}
      </pre>

      <p className={prose}>
        For quick conversions without writing code, use the{" "}
        <Link href="/tools/json-to-csv" className="text-primary underline underline-offset-2 hover:no-underline">
          DevBench JSON to CSV converter
        </Link>
        {" "}— paste your array and download the result in one click.
      </p>
    </div>
  );
}

function JsonSchemaValidation() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSON is flexible by design — any key, any value, any depth. That flexibility is great for prototyping and terrible for production APIs. JSON Schema is the standard way to describe what a valid JSON document must look like: which fields are required, what types they must be, and what constraints they must satisfy.
      </p>

      <h2 className={h2}>What JSON Schema actually is</h2>
      <p className={prose}>
        A JSON Schema is itself a JSON document. You write it once, then use it to validate any number of input documents against it. The schema lives at <code className={code}>$schema: "https://json-schema.org/draft/2020-12/schema"</code> by convention. Libraries like <strong>AJV</strong> (Node.js), <strong>jsonschema</strong> (Python), and <strong>Newtonsoft.Json.Schema</strong> (.NET) implement validation against it.
      </p>
      <p className={prose}>A minimal schema looks like this:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["id", "name", "email"],
  "properties": {
    "id":    { "type": "integer", "minimum": 1 },
    "name":  { "type": "string",  "minLength": 1 },
    "email": { "type": "string",  "format": "email" }
  },
  "additionalProperties": false
}`}</code></pre>
      <p className={prose}>This schema says: the document must be an object with three required fields. <code className={code}>id</code> must be a positive integer, <code className={code}>name</code> a non-empty string, <code className={code}>email</code> a valid email address, and no extra fields are allowed.</p>

      <h2 className={h2}>The six core keywords</h2>
      <table className={table}>
        <thead><tr><th className={th}>Keyword</th><th className={th}>What it does</th><th className={th}>Example</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>type</code></td><td className={td}>Constrains the JSON type</td><td className={td}><code className={code}>{`"type": "string"`}</code></td></tr>
          <tr><td className={td}><code className={code}>required</code></td><td className={td}>Lists mandatory keys in an object</td><td className={td}><code className={code}>{`"required": ["id"]`}</code></td></tr>
          <tr><td className={td}><code className={code}>properties</code></td><td className={td}>Defines sub-schemas for each key</td><td className={td}><code className={code}>{`"properties": { "age": { ... } }`}</code></td></tr>
          <tr><td className={td}><code className={code}>enum</code></td><td className={td}>Restricts value to a fixed set</td><td className={td}><code className={code}>{`"enum": ["active", "inactive"]`}</code></td></tr>
          <tr><td className={td}><code className={code}>minimum / maximum</code></td><td className={td}>Numeric range constraints</td><td className={td}><code className={code}>{`"minimum": 0, "maximum": 100`}</code></td></tr>
          <tr><td className={td}><code className={code}>pattern</code></td><td className={td}>Regex the string must match</td><td className={td}><code className={code}>{`"pattern": "^[A-Z]{2}\\d{4}$"`}</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>String constraints</h2>
      <ul className={ul}>
        <li><code className={code}>minLength</code> / <code className={code}>maxLength</code> — character count bounds</li>
        <li><code className={code}>pattern</code> — a regex the value must satisfy (anchored to the full string)</li>
        <li><code className={code}>format</code> — semantic hints: <code className={code}>email</code>, <code className={code}>uri</code>, <code className={code}>date</code>, <code className={code}>date-time</code>, <code className={code}>uuid</code>. Note: formats are annotations by default — validators only enforce them if you opt in (e.g. <code className={code}>ajv.opts.formats</code>)</li>
      </ul>

      <h2 className={h2}>Array constraints</h2>
      <ul className={ul}>
        <li><code className={code}>items</code> — the schema every element must satisfy</li>
        <li><code className={code}>minItems</code> / <code className={code}>maxItems</code> — length bounds</li>
        <li><code className={code}>uniqueItems: true</code> — no duplicates allowed</li>
      </ul>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`{
  "type": "array",
  "items": { "type": "string" },
  "minItems": 1,
  "uniqueItems": true
}`}</code></pre>

      <h2 className={h2}>Composition keywords</h2>
      <p className={prose}>JSON Schema has four composition keywords that let you build complex rules from simpler schemas:</p>
      <ul className={ul}>
        <li><code className={code}>allOf</code> — must satisfy every listed schema (AND)</li>
        <li><code className={code}>anyOf</code> — must satisfy at least one listed schema (OR)</li>
        <li><code className={code}>oneOf</code> — must satisfy exactly one listed schema (XOR)</li>
        <li><code className={code}>not</code> — must not satisfy the given schema</li>
      </ul>
      <p className={prose}>A common pattern is <code className={code}>anyOf</code> for nullable fields: <code className={code}>{`"anyOf": [{ "type": "string" }, { "type": "null" }]`}</code>. In JSON Schema 2019-09+ you can write this more concisely as <code className={code}>{`"type": ["string", "null"]`}</code>.</p>

      <h2 className={h2}>Validating with AJV in Node.js</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`import Ajv from "ajv";
import addFormats from "ajv-formats";

const ajv = new Ajv();
addFormats(ajv); // enables "email", "uri", "date-time" etc.

const schema = {
  type: "object",
  required: ["id", "name"],
  properties: {
    id:   { type: "integer", minimum: 1 },
    name: { type: "string", minLength: 1 },
  },
  additionalProperties: false,
};

const validate = ajv.compile(schema);
const valid = validate({ id: 1, name: "Alice" });

if (!valid) {
  console.error(validate.errors);
}`}</code></pre>
      <p className={prose}>
        <code className={code}>ajv.compile()</code> returns a reusable validation function — compile once, call many times. The <code className={code}>validate.errors</code> array contains detailed error objects with the failing path, keyword, and message.
      </p>

      <h2 className={h2}>$ref and reusable definitions</h2>
      <p className={prose}>Large schemas use <code className={code}>$defs</code> (formerly <code className={code}>definitions</code>) and <code className={code}>$ref</code> to avoid repetition:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`{
  "$defs": {
    "Address": {
      "type": "object",
      "required": ["street", "city"],
      "properties": {
        "street": { "type": "string" },
        "city":   { "type": "string" }
      }
    }
  },
  "type": "object",
  "properties": {
    "billing":  { "$ref": "#/$defs/Address" },
    "shipping": { "$ref": "#/$defs/Address" }
  }
}`}</code></pre>

      <h2 className={h2}>Common mistakes</h2>
      <ul className={ul}>
        <li><strong>Forgetting <code className={code}>additionalProperties: false</code></strong> — without it, extra fields silently pass validation</li>
        <li><strong>Confusing <code className={code}>format</code> enforcement</strong> — <code className={code}>{`"format": "email"`}</code> is not enforced unless your validator is configured to check formats</li>
        <li><strong>Using <code className={code}>oneOf</code> where <code className={code}>anyOf</code> is correct</strong> — <code className={code}>oneOf</code> fails if more than one sub-schema matches, which is rarely what you want</li>
        <li><strong>Schema draft mismatch</strong> — AJV v8 defaults to Draft 2020-12; older tooling may use Draft 4 or 7 with different keyword semantics</li>
      </ul>
    </div>
  );
}

function JsonPathCheatSheet() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        JSONPath is a query language for JSON, analogous to XPath for XML. Given a deeply nested JSON document, a JSONPath expression lets you extract one value, a list of values, or everything that matches a pattern — without writing loops. It is supported natively in PostgreSQL (<code className={code}>jsonb_path_query</code>), AWS CloudFormation, Kubernetes admission webhooks, and most API testing tools.
      </p>

      <h2 className={h2}>Root and current node</h2>
      <table className={table}>
        <thead><tr><th className={th}>Symbol</th><th className={th}>Meaning</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>$</code></td><td className={td}>Root of the document</td></tr>
          <tr><td className={td}><code className={code}>@</code></td><td className={td}>Current node (used inside filter expressions)</td></tr>
        </tbody>
      </table>
      <p className={prose}>Every JSONPath expression starts with <code className={code}>$</code>.</p>

      <h2 className={h2}>Navigation operators</h2>
      <table className={table}>
        <thead><tr><th className={th}>Operator</th><th className={th}>Meaning</th><th className={th}>Example</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>.key</code></td><td className={td}>Child key (dot notation)</td><td className={td}><code className={code}>$.user.name</code></td></tr>
          <tr><td className={td}><code className={code}>["key"]</code></td><td className={td}>Child key (bracket notation — use for keys with spaces or special chars)</td><td className={td}><code className={code}>{`$["first name"]`}</code></td></tr>
          <tr><td className={td}><code className={code}>[n]</code></td><td className={td}>Array element at index <em>n</em> (0-based)</td><td className={td}><code className={code}>$.items[0]</code></td></tr>
          <tr><td className={td}><code className={code}>[*]</code></td><td className={td}>All array elements (wildcard)</td><td className={td}><code className={code}>$.items[*].id</code></td></tr>
          <tr><td className={td}><code className={code}>.*</code></td><td className={td}>All children of current node</td><td className={td}><code className={code}>$.user.*</code></td></tr>
          <tr><td className={td}><code className={code}>..</code></td><td className={td}>Recursive descent — searches all depths</td><td className={td}><code className={code}>$..name</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Array slicing</h2>
      <p className={prose}>JSONPath supports Python-style slice notation <code className={code}>[start:end:step]</code>:</p>
      <table className={table}>
        <thead><tr><th className={th}>Expression</th><th className={th}>Result</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>$.a[0:3]</code></td><td className={td}>Elements at index 0, 1, 2</td></tr>
          <tr><td className={td}><code className={code}>$.a[-1]</code></td><td className={td}>Last element</td></tr>
          <tr><td className={td}><code className={code}>$.a[::2]</code></td><td className={td}>Every second element (0, 2, 4 …)</td></tr>
          <tr><td className={td}><code className={code}>$.a[1,3]</code></td><td className={td}>Elements at index 1 and 3 (union)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Filter expressions</h2>
      <p className={prose}>Filter expressions use <code className={code}>?(…)</code> syntax to select elements that satisfy a condition. Inside the filter, <code className={code}>@</code> refers to the current array element:</p>
      <table className={table}>
        <thead><tr><th className={th}>Expression</th><th className={th}>Selects</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>{`$.items[?(@.price < 10)]`}</code></td><td className={td}>Items where price is less than 10</td></tr>
          <tr><td className={td}><code className={code}>{`$.users[?(@.active == true)]`}</code></td><td className={td}>Active users</td></tr>
          <tr><td className={td}><code className={code}>{`$..book[?(@.isbn)]`}</code></td><td className={td}>Any book with an isbn field</td></tr>
          <tr><td className={td}><code className={code}>{`$.orders[?(@.total >= 100 && @.status == "shipped")]`}</code></td><td className={td}>Shipped orders over $100</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Practical examples</h2>
      <p className={prose}>Given this document:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`{
  "store": {
    "books": [
      { "title": "Clean Code",    "price": 29.99, "inStock": true  },
      { "title": "Refactoring",   "price": 34.99, "inStock": false },
      { "title": "The Pragmatic Programmer", "price": 39.99, "inStock": true }
    ]
  }
}`}</code></pre>
      <table className={table}>
        <thead><tr><th className={th}>Expression</th><th className={th}>Result</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>$.store.books[*].title</code></td><td className={td}>All three titles</td></tr>
          <tr><td className={td}><code className={code}>$.store.books[-1].title</code></td><td className={td}><code className={code}>"The Pragmatic Programmer"</code></td></tr>
          <tr><td className={td}><code className={code}>{`$.store.books[?(@.inStock)].title`}</code></td><td className={td}><code className={code}>"Clean Code"</code>, <code className={code}>"The Pragmatic Programmer"</code></td></tr>
          <tr><td className={td}><code className={code}>{`$.store.books[?(@.price < 35)].title`}</code></td><td className={td}><code className={code}>"Clean Code"</code>, <code className={code}>"Refactoring"</code></td></tr>
          <tr><td className={td}><code className={code}>$..price</code></td><td className={td}>All three prices (recursive)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>JSONPath in JavaScript</h2>
      <p className={prose}>No native browser or Node.js API supports JSONPath — you need a library. The most widely used is <code className={code}>jsonpath-plus</code>:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`import { JSONPath } from "jsonpath-plus";

const result = JSONPath({
  path: "$.store.books[?(@.price < 35)].title",
  json: document,
});
// ["Clean Code", "Refactoring"]`}</code></pre>

      <h2 className={h2}>JSONPath in PostgreSQL</h2>
      <p className={prose}>PostgreSQL 12+ supports the SQL/JSON standard path language (similar to JSONPath) via <code className={code}>jsonb_path_query</code>:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`SELECT jsonb_path_query(data, '$.store.books[*] ? (@.price < 35).title')
FROM products;`}</code></pre>

      <h2 className={h2}>Gotchas</h2>
      <ul className={ul}>
        <li><strong>No universal standard</strong> — RFC 9535 (2024) finally standardised JSONPath, but many tools pre-date it and differ in filter syntax and recursion behaviour. Test your expressions against your specific library.</li>
        <li><strong>Recursive descent is slow on large documents</strong> — <code className={code}>$..key</code> traverses the entire tree. Use specific paths in performance-sensitive code.</li>
        <li><strong>Missing nodes return an empty array</strong>, not null — account for this in your error handling.</li>
      </ul>
    </div>
  );
}

function UrlEncodingExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Open your browser's network panel and look at a real URL. You will see strings like <code className={code}>Hello%20World</code>, <code className={code}>price%3D99</code>, or <code className={code}>tag=c%2B%2B</code>. These are percent-encoded characters — a transformation applied because URLs can only safely contain a limited set of ASCII characters.
      </p>

      <h2 className={h2}>Why URL encoding exists</h2>
      <p className={prose}>
        The URI specification (RFC 3986) defines a small set of <strong>unreserved characters</strong> that are always safe in a URL: <code className={code}>A–Z a–z 0–9 - _ . ~</code>. Everything else — spaces, slashes, equals signs, question marks, Unicode characters — must be percent-encoded before being placed in a URL component.
      </p>
      <p className={prose}>
        Percent-encoding works by replacing the character with <code className={code}>%</code> followed by its two-digit hexadecimal UTF-8 byte value. A space (byte 0x20) becomes <code className={code}>%20</code>. The <code className={code}>/</code> character (byte 0x2F) becomes <code className={code}>%2F</code>.
      </p>

      <h2 className={h2}>Reserved vs unreserved characters</h2>
      <table className={table}>
        <thead><tr><th className={th}>Category</th><th className={th}>Characters</th><th className={th}>Rule</th></tr></thead>
        <tbody>
          <tr><td className={td}>Unreserved</td><td className={td}><code className={code}>A-Z a-z 0-9 - _ . ~</code></td><td className={td}>Never encoded — always safe</td></tr>
          <tr><td className={td}>Reserved (general delimiters)</td><td className={td}><code className={code}>: / ? # [ ] @</code></td><td className={td}>Have structural meaning — encode when used as data</td></tr>
          <tr><td className={td}>Reserved (sub-delimiters)</td><td className={td}><code className={code}>! $ & {"'"} ( ) * + , ; =</code></td><td className={td}>Have component-specific meaning — encode when used as data</td></tr>
          <tr><td className={td}>Everything else</td><td className={td}>Spaces, Unicode, <code className={code}>{`<>`}</code>, <code className={code}>%</code> itself</td><td className={td}>Must always be encoded</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>%20 vs + for spaces</h2>
      <p className={prose}>
        You will see both <code className={code}>%20</code> and <code className={code}>+</code> used for spaces, and they are <em>not</em> interchangeable:
      </p>
      <ul className={ul}>
        <li><code className={code}>%20</code> is the correct percent-encoding of a space in any URL component (path, query, fragment)</li>
        <li><code className={code}>+</code> means a space <strong>only</strong> in <code className={code}>application/x-www-form-urlencoded</code> bodies — the format used by HTML forms. It does NOT mean a space in a path segment.</li>
      </ul>
      <p className={prose}>
        If you are building a URL by hand, always use <code className={code}>%20</code> for spaces. Use <code className={code}>+</code> only when serialising HTML form data.
      </p>

      <h2 className={h2}>Common percent-encoded characters</h2>
      <table className={table}>
        <thead><tr><th className={th}>Character</th><th className={th}>Encoded</th><th className={th}>Where it appears</th></tr></thead>
        <tbody>
          <tr><td className={td}>Space</td><td className={td}><code className={code}>%20</code></td><td className={td}>Search queries, file names with spaces</td></tr>
          <tr><td className={td}><code className={code}>/</code></td><td className={td}><code className={code}>%2F</code></td><td className={td}>Slash inside a path segment (not as path separator)</td></tr>
          <tr><td className={td}><code className={code}>?</code></td><td className={td}><code className={code}>%3F</code></td><td className={td}>Literal question mark in query value</td></tr>
          <tr><td className={td}><code className={code}>=</code></td><td className={td}><code className={code}>%3D</code></td><td className={td}>Equals sign in a query value</td></tr>
          <tr><td className={td}><code className={code}>&</code></td><td className={td}><code className={code}>%26</code></td><td className={td}>Ampersand in a query value</td></tr>
          <tr><td className={td}><code className={code}>+</code></td><td className={td}><code className={code}>%2B</code></td><td className={td}>Literal plus in query value (to avoid space confusion)</td></tr>
          <tr><td className={td}><code className={code}>#</code></td><td className={td}><code className={code}>%23</code></td><td className={td}>Hash in a query value (prevents fragment confusion)</td></tr>
          <tr><td className={td}>€ (U+20AC)</td><td className={td}><code className={code}>%E2%82%AC</code></td><td className={td}>Non-ASCII — UTF-8 bytes, each percent-encoded</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>encodeURIComponent vs encodeURI</h2>
      <p className={prose}>
        JavaScript has two built-in encoding functions. The key difference is what they leave alone:
      </p>
      <ul className={ul}>
        <li><code className={code}>encodeURIComponent(str)</code> — encodes everything except <code className={code}>A-Z a-z 0-9 - _ . ! ~ * {"'"} ( )</code>. Use this for <strong>individual query parameter values</strong> — it encodes <code className={code}>/</code>, <code className={code}>?</code>, <code className={code}>&</code>, <code className={code}>=</code>, and <code className={code}>#</code>.</li>
        <li><code className={code}>encodeURI(str)</code> — leaves reserved characters alone (assumes the input is already a complete URL). Use this only if you have a full URL and want to encode stray non-ASCII characters in it without breaking the URL structure.</li>
      </ul>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`// Building a URL with query params — use encodeURIComponent
const q = encodeURIComponent("C++ programming & design");
const url = \`https://example.com/search?q=\${q}\`;
// https://example.com/search?q=C%2B%2B%20programming%20%26%20design

// Using encodeURI on an existing URL — leaves / ? & = intact
encodeURI("https://example.com/path with spaces?q=hello");
// https://example.com/path%20with%20spaces?q=hello`}</code></pre>

      <h2 className={h2}>Decoding</h2>
      <p className={prose}>
        The reverse functions are <code className={code}>decodeURIComponent()</code> and <code className={code}>decodeURI()</code>. Use <code className={code}>decodeURIComponent()</code> for individual query values. Calling <code className={code}>decodeURIComponent()</code> on a full URL will decode structural characters like <code className={code}>%2F</code> back to <code className={code}>/</code>, which may break path parsing.
      </p>
      <p className={prose}>
        Always decode query values on the server side — never in a browser URL bar. Most server frameworks (Express, FastAPI, Laravel) decode query parameters automatically.
      </p>
    </div>
  );
}

function AesVsRsaEncryption() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        AES and RSA are both encryption algorithms, but they solve different problems. You need to understand both — not to choose one over the other, but because real-world systems use them together: RSA to exchange a key, AES to encrypt the actual data. TLS, PGP, and SSH all work this way.
      </p>

      <h2 className={h2}>AES — symmetric encryption</h2>
      <p className={prose}>
        AES (Advanced Encryption Standard) is a <strong>symmetric</strong> cipher: the same key is used to encrypt and decrypt. It operates on fixed-size 128-bit blocks using key sizes of 128, 192, or 256 bits. AES-256 is the current gold standard for data-at-rest encryption.
      </p>
      <ul className={ul}>
        <li><strong>Speed</strong> — extremely fast, hardware-accelerated on modern CPUs (AES-NI instructions). Can encrypt gigabytes per second.</li>
        <li><strong>Key size</strong> — 128, 192, or 256 bits. AES-256 provides 2²⁵⁶ possible keys — computationally unbreakable.</li>
        <li><strong>Modes of operation</strong> — the mode determines how blocks are chained. Use GCM (Galois/Counter Mode) for authenticated encryption. Avoid ECB (Electronic Codebook) — it leaks patterns.</li>
        <li><strong>The problem</strong> — both parties must share the same secret key. How do you securely exchange it with someone you have never met before?</li>
      </ul>

      <h2 className={h2}>RSA — asymmetric encryption</h2>
      <p className={prose}>
        RSA is an <strong>asymmetric</strong> cipher: it uses a key pair — a <strong>public key</strong> that anyone can have, and a <strong>private key</strong> that only you hold. Data encrypted with the public key can only be decrypted with the private key.
      </p>
      <ul className={ul}>
        <li><strong>Speed</strong> — slow. RSA-2048 encryption is roughly 1000× slower than AES-256. Never use RSA to encrypt large payloads directly.</li>
        <li><strong>Key size</strong> — 2048-bit minimum (4096-bit for long-lived keys). The security comes from the difficulty of factoring large integers.</li>
        <li><strong>What it solves</strong> — the key distribution problem. You can publish your RSA public key anywhere. Anyone can encrypt a message that only your private key can read.</li>
        <li><strong>Signatures</strong> — RSA works in reverse for signing: you sign with the private key, anyone with the public key can verify. This is how code signing, SSL certificates, and JWT RS256 work.</li>
      </ul>

      <h2 className={h2}>Side-by-side comparison</h2>
      <table className={table}>
        <thead><tr><th className={th}>Property</th><th className={th}>AES</th><th className={th}>RSA</th></tr></thead>
        <tbody>
          <tr><td className={td}>Key type</td><td className={td}>Symmetric (one shared key)</td><td className={td}>Asymmetric (public + private pair)</td></tr>
          <tr><td className={td}>Speed</td><td className={td}>Very fast (GB/s with AES-NI)</td><td className={td}>Slow (~1 ms per operation)</td></tr>
          <tr><td className={td}>Max plaintext</td><td className={td}>Unlimited</td><td className={td}>Key size minus padding (~245 bytes for RSA-2048)</td></tr>
          <tr><td className={td}>Key exchange</td><td className={td}>Requires a secure channel</td><td className={td}>Public key can be distributed openly</td></tr>
          <tr><td className={td}>Use for</td><td className={td}>Bulk data encryption, file encryption, disk encryption</td><td className={td}>Key exchange, digital signatures, certificates</td></tr>
          <tr><td className={td}>Common key sizes</td><td className={td}>128, 256 bits</td><td className={td}>2048, 4096 bits</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>How TLS combines both</h2>
      <p className={prose}>
        TLS (the protocol behind HTTPS) uses RSA (or Elliptic Curve Diffie-Hellman) to establish a shared secret, then switches to AES for the actual data transfer. This is called a <strong>hybrid encryption scheme</strong>:
      </p>
      <ol className={ol}>
        <li>The server sends its RSA public key (in its SSL certificate)</li>
        <li>The client generates a random AES session key</li>
        <li>The client encrypts the session key with the server's RSA public key and sends it</li>
        <li>The server decrypts the session key with its RSA private key</li>
        <li>Both parties now share a secret AES key — all further communication is AES-encrypted</li>
      </ol>
      <p className={prose}>RSA secures the key exchange; AES handles the fast bulk encryption. Neither could replace the other in this flow.</p>

      <h2 className={h2}>Modern alternatives to RSA</h2>
      <p className={prose}>
        RSA is being phased out in favour of <strong>Elliptic Curve Cryptography (ECC)</strong>. A 256-bit ECC key provides equivalent security to a 3072-bit RSA key, with much smaller key sizes and faster operations. Specifically:
      </p>
      <ul className={ul}>
        <li><strong>ECDH</strong> (Elliptic Curve Diffie-Hellman) — replaces RSA for key exchange in TLS 1.3</li>
        <li><strong>Ed25519</strong> — replaces RSA for signatures (SSH keys, JWT EdDSA)</li>
        <li><strong>X25519</strong> — replaces RSA for key encapsulation in modern protocols</li>
      </ul>
      <p className={prose}>AES-256-GCM remains the standard for symmetric encryption regardless of which asymmetric algorithm you choose.</p>

      <h2 className={h2}>When to use each</h2>
      <ul className={ul}>
        <li><strong>Use AES-256-GCM</strong> when encrypting files, database fields, or any data where both sides already share a key (e.g. a password-derived key)</li>
        <li><strong>Use RSA or ECDH</strong> when you need to establish a shared secret with a party you have no pre-shared key with</li>
        <li><strong>Use RSA or Ed25519 signatures</strong> when you need to prove authenticity without sharing a secret (code signing, JWTs, API request signing)</li>
        <li><strong>Never use RSA directly for bulk data</strong> — it will fail or produce insecure output for payloads over ~245 bytes</li>
      </ul>
    </div>
  );
}

function ChmodPermissionsExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every file and directory on a Unix system has a permission set that controls who can read it, write to it, or execute it. When a deployment fails because your web server cannot read a config file, or your CI script is not executable, the fix is usually one <code className={code}>chmod</code> command — once you understand what the numbers mean.
      </p>

      <h2 className={h2}>The three permission classes</h2>
      <p className={prose}>Unix permissions apply to three categories of user:</p>
      <table className={table}>
        <thead><tr><th className={th}>Class</th><th className={th}>Symbol</th><th className={th}>Who it applies to</th></tr></thead>
        <tbody>
          <tr><td className={td}>Owner</td><td className={td}><code className={code}>u</code></td><td className={td}>The user who owns the file</td></tr>
          <tr><td className={td}>Group</td><td className={td}><code className={code}>g</code></td><td className={td}>Members of the file's group</td></tr>
          <tr><td className={td}>Others</td><td className={td}><code className={code}>o</code></td><td className={td}>Everyone else</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>The three permission bits</h2>
      <table className={table}>
        <thead><tr><th className={th}>Permission</th><th className={th}>Symbol</th><th className={th}>On a file</th><th className={th}>On a directory</th></tr></thead>
        <tbody>
          <tr><td className={td}>Read</td><td className={td}><code className={code}>r</code></td><td className={td}>View file contents</td><td className={td}>List directory contents (<code className={code}>ls</code>)</td></tr>
          <tr><td className={td}>Write</td><td className={td}><code className={code}>w</code></td><td className={td}>Modify or delete the file</td><td className={td}>Create, rename, delete files inside</td></tr>
          <tr><td className={td}>Execute</td><td className={td}><code className={code}>x</code></td><td className={td}>Run as a program</td><td className={td}>Enter the directory (<code className={code}>cd</code>)</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Symbolic notation: rwxr-xr--</h2>
      <p className={prose}>Run <code className={code}>ls -l</code> and you will see something like <code className={code}>-rwxr-xr--</code>. Reading left to right:</p>
      <ul className={ul}>
        <li>Position 1: file type (<code className={code}>-</code> regular file, <code className={code}>d</code> directory, <code className={code}>l</code> symlink)</li>
        <li>Positions 2–4: <strong>owner</strong> permissions (<code className={code}>rwx</code> = read, write, execute)</li>
        <li>Positions 5–7: <strong>group</strong> permissions (<code className={code}>r-x</code> = read, no write, execute)</li>
        <li>Positions 8–10: <strong>others</strong> permissions (<code className={code}>r--</code> = read only)</li>
      </ul>
      <p className={prose}>A dash <code className={code}>-</code> in any position means that permission is not granted.</p>

      <h2 className={h2}>Octal notation</h2>
      <p className={prose}>Each permission triplet maps to a single octal digit (0–7) because there are exactly three bits:</p>
      <table className={table}>
        <thead><tr><th className={th}>Binary</th><th className={th}>Octal</th><th className={th}>Symbolic</th><th className={th}>Meaning</th></tr></thead>
        <tbody>
          <tr><td className={td}>111</td><td className={td}><code className={code}>7</code></td><td className={td}>rwx</td><td className={td}>Read + write + execute</td></tr>
          <tr><td className={td}>110</td><td className={td}><code className={code}>6</code></td><td className={td}>rw-</td><td className={td}>Read + write</td></tr>
          <tr><td className={td}>101</td><td className={td}><code className={code}>5</code></td><td className={td}>r-x</td><td className={td}>Read + execute</td></tr>
          <tr><td className={td}>100</td><td className={td}><code className={code}>4</code></td><td className={td}>r--</td><td className={td}>Read only</td></tr>
          <tr><td className={td}>000</td><td className={td}><code className={code}>0</code></td><td className={td}>---</td><td className={td}>No permissions</td></tr>
        </tbody>
      </table>
      <p className={prose}>So <code className={code}>chmod 755</code> means: owner=7(rwx), group=5(r-x), others=5(r-x).</p>

      <h2 className={h2}>Common permission patterns</h2>
      <table className={table}>
        <thead><tr><th className={th}>Octal</th><th className={th}>Symbolic</th><th className={th}>Typical use</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>755</code></td><td className={td}><code className={code}>rwxr-xr-x</code></td><td className={td}>Directories, public executables (web server binaries, scripts)</td></tr>
          <tr><td className={td}><code className={code}>644</code></td><td className={td}><code className={code}>rw-r--r--</code></td><td className={td}>Regular files, HTML, config files (not secret)</td></tr>
          <tr><td className={td}><code className={code}>600</code></td><td className={td}><code className={code}>rw-------</code></td><td className={td}>Private keys, SSH <code className={code}>id_rsa</code>, secrets (owner read/write only)</td></tr>
          <tr><td className={td}><code className={code}>700</code></td><td className={td}><code className={code}>rwx------</code></td><td className={td}>Private directories (e.g. <code className={code}>~/.ssh</code>)</td></tr>
          <tr><td className={td}><code className={code}>777</code></td><td className={td}><code className={code}>rwxrwxrwx</code></td><td className={td}>Avoid — everyone can write. Temporary workaround only.</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Using chmod</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# Set permissions using octal
chmod 755 deploy.sh
chmod 644 config.yaml
chmod 600 ~/.ssh/id_rsa

# Set permissions using symbolic mode
chmod u+x deploy.sh        # add execute for owner
chmod go-w sensitive.txt   # remove write from group and others
chmod a+r public.html      # add read for all (a = all)

# Recursive — apply to directory and all contents
chmod -R 755 /var/www/html`}</code></pre>

      <h2 className={h2}>Setuid, setgid, and sticky bit</h2>
      <p className={prose}>A fourth octal digit controls three special bits:</p>
      <ul className={ul}>
        <li><strong>Setuid (4xxx)</strong> — executable runs as the file's owner, not the caller. Used by <code className={code}>sudo</code> and <code className={code}>passwd</code>. Example: <code className={code}>chmod 4755 binary</code></li>
        <li><strong>Setgid (2xxx)</strong> — on files: runs as the file's group. On directories: new files inherit the directory's group, not the creator's. Example: <code className={code}>chmod 2755 shared-dir/</code></li>
        <li><strong>Sticky bit (1xxx)</strong> — on directories: only the owner can delete their own files, even if others have write permission. Used on <code className={code}>/tmp</code>. Example: <code className={code}>chmod 1777 /tmp</code></li>
      </ul>

      <h2 className={h2}>Checking current permissions</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`ls -la            # show permissions for all files in directory
stat file.txt     # detailed permissions, owner, size, timestamps
find . -perm 777  # find world-writable files (security audit)`}</code></pre>
    </div>
  );
}

function DotenvBestPractices() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        The <code className={code}>.env</code> file pattern is ubiquitous in modern development — it is how applications separate configuration from code. It is also one of the most common ways secrets get accidentally leaked. The rules are simple but they are violated constantly.
      </p>

      <h2 className={h2}>.env file syntax</h2>
      <p className={prose}>Each line is a key-value pair in <code className={code}>KEY=value</code> format:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb

# API keys
STRIPE_SECRET_KEY=sk_live_...
OPENAI_API_KEY=sk-...

# App config
PORT=3000
NODE_ENV=production

# Multiline value (most parsers support quoted newlines)
PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----
MIIEow...
-----END RSA PRIVATE KEY-----"`}</code></pre>
      <p className={prose}>Lines starting with <code className={code}>#</code> are comments. Values do not need quotes unless they contain spaces or special characters. Most parsers (<code className={code}>dotenv</code>, <code className={code}>python-dotenv</code>) strip surrounding whitespace from values.</p>

      <h2 className={h2}>Rule 1 — never commit .env to Git</h2>
      <p className={prose}>
        Add <code className={code}>.env</code> to your <code className={code}>.gitignore</code> immediately. One committed <code className={code}>.env</code> file containing production secrets can expose your entire infrastructure — even after you delete it, because secrets remain in git history.
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# .gitignore
.env
.env.local
.env.production
.env*.local`}</code></pre>
      <p className={prose}>If you have already committed a secret, rotating the credential is not enough — rewrite git history with <code className={code}>git filter-repo</code> or BFG Repo Cleaner, and assume the secret is compromised.</p>

      <h2 className={h2}>Rule 2 — commit .env.example</h2>
      <p className={prose}>
        Every project should have a <code className={code}>.env.example</code> (or <code className={code}>.env.template</code>) file committed to the repo. It lists all the required environment variables with placeholder values or descriptions — no real secrets:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# .env.example — commit this, not .env
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
STRIPE_SECRET_KEY=sk_live_<your_stripe_key>
OPENAI_API_KEY=sk-<your_openai_key>
PORT=3000
NODE_ENV=development`}</code></pre>
      <p className={prose}>New team members copy this file, fill in their own values, and are immediately productive. They also know exactly which secrets to obtain, without having to reverse-engineer the codebase.</p>

      <h2 className={h2}>Rule 3 — use different files per environment</h2>
      <ul className={ul}>
        <li><code className={code}>.env</code> — local development defaults (never secrets you cannot afford to lose)</li>
        <li><code className={code}>.env.local</code> — local overrides, not committed (per-developer values)</li>
        <li><code className={code}>.env.test</code> — test environment settings</li>
        <li><code className={code}>.env.production</code> — production values, never stored in the repo; injected by CI/CD</li>
      </ul>
      <p className={prose}>Next.js, Create React App, and Vite all follow this convention, loading files in a defined precedence order.</p>

      <h2 className={h2}>CI/CD: injecting secrets without .env files</h2>
      <p className={prose}>
        In production and CI environments, use the platform's native secret management instead of .env files:
      </p>
      <table className={table}>
        <thead><tr><th className={th}>Platform</th><th className={th}>Mechanism</th></tr></thead>
        <tbody>
          <tr><td className={td}>GitHub Actions</td><td className={td}>Repository Secrets → accessed as <code className={code}>{"${{ secrets.MY_KEY }}"}</code></td></tr>
          <tr><td className={td}>Vercel / Netlify</td><td className={td}>Environment variables dashboard → injected at build time</td></tr>
          <tr><td className={td}>AWS</td><td className={td}>Secrets Manager or Parameter Store → fetched at runtime</td></tr>
          <tr><td className={td}>Docker</td><td className={td}><code className={code}>--env-file</code> flag or Docker Secrets (Swarm/Kubernetes)</td></tr>
          <tr><td className={td}>Kubernetes</td><td className={td}>Secrets objects → mounted as env vars or volume files</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Rule 4 — validate required variables at startup</h2>
      <p className={prose}>
        Your application should fail fast with a clear error if a required environment variable is missing, rather than crashing later with a cryptic error:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`// Node.js — validate at startup
const required = ["DATABASE_URL", "STRIPE_SECRET_KEY", "JWT_SECRET"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(\`Missing required environment variable: \${key}\`);
  }
}

// Or use a validation library like zod
import { z } from "zod";

const env = z.object({
  DATABASE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  PORT: z.coerce.number().default(3000),
}).parse(process.env);`}</code></pre>

      <h2 className={h2}>Common mistakes</h2>
      <ul className={ul}>
        <li><strong>Committing .env to a public repo</strong> — automated scanners (like GitHub's secret scanning) will find it immediately, but so will attackers</li>
        <li><strong>Logging environment variables</strong> — never <code className={code}>console.log(process.env)</code> in production; this prints all secrets to stdout/logs</li>
        <li><strong>Sharing .env files over Slack or email</strong> — use a password manager or a tool like 1Password Secrets Automation</li>
        <li><strong>Using the same secrets across environments</strong> — production and staging should have different credentials so a staging breach does not affect production</li>
        <li><strong>Storing secrets in .env and also in code</strong> — the .env pattern only works if the code truly has no hardcoded fallbacks</li>
      </ul>
    </div>
  );
}

function SemanticVersioningExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        If you have ever run <code className={code}>npm install</code> and seen a dependency jump from <code className={code}>2.3.1</code> to <code className={code}>3.0.0</code> and break everything, you have experienced a SemVer violation. Semantic versioning is a contract between package maintainers and their users — when followed correctly, version numbers communicate intent, not just change.
      </p>

      <h2 className={h2}>The format: MAJOR.MINOR.PATCH</h2>
      <p className={prose}>A SemVer version has exactly three dot-separated numeric components:</p>
      <table className={table}>
        <thead><tr><th className={th}>Component</th><th className={th}>When to increment</th><th className={th}>Example bump</th></tr></thead>
        <tbody>
          <tr><td className={td}><strong>MAJOR</strong></td><td className={td}>Breaking changes — existing code will need updating</td><td className={td}><code className={code}>2.4.1 → 3.0.0</code></td></tr>
          <tr><td className={td}><strong>MINOR</strong></td><td className={td}>New backward-compatible features</td><td className={td}><code className={code}>2.3.1 → 2.4.0</code></td></tr>
          <tr><td className={td}><strong>PATCH</strong></td><td className={td}>Backward-compatible bug fixes</td><td className={td}><code className={code}>2.3.1 → 2.3.2</code></td></tr>
        </tbody>
      </table>
      <p className={prose}>When you increment MAJOR, reset MINOR and PATCH to 0. When you increment MINOR, reset PATCH to 0.</p>

      <h2 className={h2}>What counts as a breaking change?</h2>
      <p className={prose}>A change is breaking if existing consumers of the public API need to change their code to keep working:</p>
      <ul className={ul}>
        <li>Removing a function, method, class, or exported value</li>
        <li>Renaming a public API (even a typo fix)</li>
        <li>Changing a function's signature (parameter types, order, or return type)</li>
        <li>Changing default behaviour in a way that alters existing results</li>
        <li>Raising the minimum Node.js / runtime version requirement</li>
      </ul>
      <p className={prose}>Adding new optional parameters, adding new exports, or fixing a bug without changing the interface are <em>not</em> breaking changes.</p>

      <h2 className={h2}>Pre-release versions</h2>
      <p className={prose}>Pre-release identifiers follow the patch number with a hyphen:</p>
      <table className={table}>
        <thead><tr><th className={th}>Version</th><th className={th}>Meaning</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>1.0.0-alpha.1</code></td><td className={td}>Early unstable release, no API guarantees</td></tr>
          <tr><td className={td}><code className={code}>1.0.0-beta.2</code></td><td className={td}>Feature-complete but potentially buggy</td></tr>
          <tr><td className={td}><code className={code}>1.0.0-rc.1</code></td><td className={td}>Release candidate — API locked, final testing</td></tr>
        </tbody>
      </table>
      <p className={prose}>Pre-release versions have lower precedence than the release: <code className={code}>1.0.0-rc.1 {"<"} 1.0.0</code>. They are not installed by npm unless you explicitly request them or use <code className={code}>@next</code> / <code className={code}>@beta</code> dist-tags.</p>

      <h2 className={h2}>npm version range operators</h2>
      <p className={prose}>npm's <code className={code}>package.json</code> uses a range syntax to specify which versions are acceptable:</p>
      <table className={table}>
        <thead><tr><th className={th}>Operator</th><th className={th}>Meaning</th><th className={th}>Example</th><th className={th}>Installs</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>^</code></td><td className={td}>Compatible — same MAJOR, any higher MINOR/PATCH</td><td className={td}><code className={code}>^2.3.1</code></td><td className={td}><code className={code}>{">=2.3.1 <3.0.0"}</code></td></tr>
          <tr><td className={td}><code className={code}>~</code></td><td className={td}>Approximately — same MAJOR.MINOR, any higher PATCH</td><td className={td}><code className={code}>~2.3.1</code></td><td className={td}><code className={code}>{">=2.3.1 <2.4.0"}</code></td></tr>
          <tr><td className={td}><code className={code}>{">=2.0.0 <3.0.0"}</code></td><td className={td}>Explicit range</td><td className={td}><code className={code}>{">=2.0.0 <3.0.0"}</code></td><td className={td}>Any v2.x</td></tr>
          <tr><td className={td}><code className={code}>2.3.1</code></td><td className={td}>Exact version (pinned)</td><td className={td}><code className={code}>2.3.1</code></td><td className={td}>Exactly 2.3.1</td></tr>
          <tr><td className={td}><code className={code}>*</code></td><td className={td}>Any version</td><td className={td}><code className={code}>*</code></td><td className={td}>Latest</td></tr>
        </tbody>
      </table>
      <p className={prose}><code className={code}>^</code> is the npm default and usually the right choice for application dependencies. Use <code className={code}>~</code> (or exact pinning) for critical dependencies where unexpected MINOR changes could cause issues.</p>

      <h2 className={h2}>Version 0.x — special case</h2>
      <p className={prose}>
        When MAJOR is 0 (e.g. <code className={code}>0.4.2</code>), SemVer specifies that the API is not yet stable. Any version bump may be breaking. Treat each <code className={code}>0.x</code> release like a MAJOR bump. The <code className={code}>^</code> operator reflects this: <code className={code}>^0.4.2</code> only allows <code className={code}>{">=0.4.2 <0.5.0"}</code>, not <code className={code}>0.5.x</code>.
      </p>

      <h2 className={h2}>Checking compatibility</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# See what version npm would install for a range
npm info react@"^18.0.0" version

# Check if two versions are compatible
npx semver -r "^2.3.1" 2.4.0    # exits 0 (match)
npx semver -r "^2.3.1" 3.0.0    # exits 1 (no match)`}</code></pre>
    </div>
  );
}

function SqlFormattingBestPractices() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        A well-formatted SQL query communicates intent as clearly as the data it retrieves. Poorly formatted SQL — with mixed casing, unpredictable line breaks, and unexplained aliases — is one of the most common sources of slow code reviews and subtle production bugs. These conventions make queries easier to read, diff, and maintain.
      </p>

      <h2 className={h2}>The short version: a SQL best-practices checklist</h2>
      <p className={prose}>If you only remember one thing from this page, make it this list. It covers the formatting rules below plus the habits that matter most in review:</p>
      <ul className={ul}>
        <li>Keywords in UPPERCASE, identifiers in the same case as the schema.</li>
        <li>One clause per line: SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY, LIMIT.</li>
        <li>One column per line for wide SELECT lists, with a leading comma so columns can be added or removed cleanly.</li>
        <li>Always alias tables and qualify columns with that alias when more than one table is involved.</li>
        <li>Use explicit JOIN ... ON syntax, never comma joins with the condition in WHERE.</li>
        <li>Name aliases for meaning (<code className={code}>order_total</code>), not for brevity (<code className={code}>x</code>).</li>
        <li>Prefer CTEs over deeply nested subqueries once a query needs more than one level.</li>
        <li>Keep formatting consistent across the codebase — run the <Link href="/tools/sql-formatter" className="text-accent hover:underline">SQL Formatter</Link> rather than hand-aligning.</li>
      </ul>

      <h2 className={h2}>Keyword casing — UPPERCASE</h2>
      <p className={prose}>
        SQL keywords are case-insensitive, but uppercase keywords are the near-universal convention. They visually separate the structure of a query from its data:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`-- Bad
select id, name from users where active = true order by created_at desc;

-- Good
SELECT id, name
FROM users
WHERE active = true
ORDER BY created_at DESC;`}</code></pre>
      <p className={prose}>Identifiers (table names, column names) stay lowercase to match the database schema exactly and avoid quoting issues.</p>

      <h2 className={h2}>One clause per line</h2>
      <p className={prose}>Place each major clause (<code className={code}>SELECT</code>, <code className={code}>FROM</code>, <code className={code}>WHERE</code>, <code className={code}>GROUP BY</code>, <code className={code}>ORDER BY</code>, <code className={code}>LIMIT</code>) on its own line. This makes diffs readable — a diff that changes one WHERE condition should not touch the entire query.</p>

      <h2 className={h2}>Column lists</h2>
      <p className={prose}>For queries with multiple columns, put each column on its own line with a leading comma:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`SELECT
    u.id
  , u.name
  , u.email
  , o.total AS order_total
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE u.active = true;`}</code></pre>
      <p className={prose}>Leading commas (the <em>river</em> style) make it easy to spot a missing comma — it is always at the beginning of the line, never at the end where it hides. Some teams prefer trailing commas; consistency within a project matters more than which style you choose.</p>

      <h2 className={h2}>Aliases</h2>
      <ul className={ul}>
        <li>Always use the <code className={code}>AS</code> keyword for aliases — <code className={code}>u.name AS full_name</code> is clearer than <code className={code}>u.name full_name</code></li>
        <li>Table aliases should be short (1–3 characters) and predictable — <code className={code}>u</code> for <code className={code}>users</code>, <code className={code}>o</code> for <code className={code}>orders</code></li>
        <li>Avoid single-letter aliases for tables involved in self-joins — use <code className={code}>e</code> and <code className={code}>m</code> (employee and manager) instead of <code className={code}>a</code> and <code className={code}>b</code></li>
        <li>Column aliases should be snake_case and descriptive — <code className={code}>COUNT(*) AS order_count</code>, not <code className={code}>COUNT(*) AS c</code></li>
      </ul>

      <h2 className={h2}>JOIN formatting</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`SELECT
    u.name
  , p.title
  , c.name AS category_name
FROM users u
INNER JOIN posts p
    ON p.author_id = u.id
   AND p.published = true
LEFT JOIN categories c
    ON c.id = p.category_id
WHERE u.active = true;`}</code></pre>
      <p className={prose}>Indent the <code className={code}>ON</code> clause by two more levels than the <code className={code}>JOIN</code>. Put multi-condition joins on separate lines with <code className={code}>AND</code> aligned. This makes complex joins scannable at a glance.</p>

      <h2 className={h2}>CTEs (Common Table Expressions)</h2>
      <p className={prose}>For queries longer than ~30 lines, use CTEs to name intermediate result sets instead of nesting subqueries:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`-- Hard to read — nested subquery
SELECT u.name, order_counts.total
FROM users u
JOIN (
    SELECT user_id, COUNT(*) AS total
    FROM orders
    WHERE created_at > NOW() - INTERVAL '30 days'
    GROUP BY user_id
) order_counts ON order_counts.user_id = u.id;

-- Easier to read — CTE
WITH recent_orders AS (
    SELECT
        user_id
      , COUNT(*) AS total
    FROM orders
    WHERE created_at > NOW() - INTERVAL '30 days'
    GROUP BY user_id
)
SELECT
    u.name
  , ro.total AS orders_last_30_days
FROM users u
JOIN recent_orders ro ON ro.user_id = u.id;`}</code></pre>

      <h2 className={h2}>WHERE conditions</h2>
      <ul className={ul}>
        <li>Put each condition on its own line with <code className={code}>AND</code> / <code className={code}>OR</code> at the start</li>
        <li>Group <code className={code}>OR</code> conditions in parentheses to make precedence explicit: <code className={code}>WHERE (status = 'active' OR status = 'trial') AND plan = 'pro'</code></li>
        <li>Prefer <code className={code}>IN (…)</code> over long chains of <code className={code}>OR status = 'a' OR status = 'b'</code></li>
        <li>Avoid functions on indexed columns in WHERE: <code className={code}>WHERE DATE(created_at) = '2026-01-01'</code> prevents index usage; use range comparison instead: <code className={code}>WHERE created_at {">="}  '2026-01-01' AND created_at {"<"} '2026-01-02'</code></li>
      </ul>

      <h2 className={h2}>Avoid SELECT *</h2>
      <p className={prose}>
        <code className={code}>SELECT *</code> fetches every column, including ones your application does not use, breaking silently when the schema changes. Always list the specific columns you need. The one exception is exploratory queries in a database client — never in production application code.
      </p>

      <h2 className={h2}>Comments in SQL</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`-- Single-line comment — explain the WHY, not the WHAT

/*
  Multi-line comment for longer explanations.
  Use when documenting a non-obvious business rule
  or a known performance trade-off.
*/

SELECT
    user_id
  -- Exclude test accounts (emails ending in @example.com)
  , COUNT(*) AS real_user_events
FROM events
WHERE email NOT LIKE '%@example.com'
GROUP BY user_id;`}</code></pre>
      <h2 className={h2}>Window functions</h2>
      <p className={prose}>
        Window functions pack a lot of logic into one expression. Break the <code className={code}>OVER</code> clause onto its own lines so the partitioning and ordering stay visible:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`SELECT
    o.user_id
  , o.total
  , ROW_NUMBER() OVER (
        PARTITION BY o.user_id
        ORDER BY o.created_at DESC
    ) AS recent_rank
  , SUM(o.total) OVER (
        PARTITION BY o.user_id
    ) AS lifetime_value
FROM orders o;`}</code></pre>
      <p className={prose}>
        One window function per line in the SELECT list, <code className={code}>PARTITION BY</code> and <code className={code}>ORDER BY</code> indented inside <code className={code}>OVER</code>. When the same window repeats, name it: <code className={code}>WINDOW w AS (PARTITION BY user_id)</code> then <code className={code}>OVER w</code>.
      </p>

      <h2 className={h2}>CASE expressions</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`SELECT
    u.plan
  , CASE
        WHEN u.trial_ends_at > NOW() THEN 'trial'
        WHEN u.plan = 'free' THEN 'free'
        ELSE 'paid'
    END AS billing_state
FROM users u;`}</code></pre>
      <p className={prose}>
        Align the <code className={code}>WHEN</code> clauses, keep each condition on one line, and put <code className={code}>END</code> at the same indent as <code className={code}>CASE</code>. A CASE that does not fit this shape in a few lines is usually a lookup table waiting to happen.
      </p>

      <h2 className={h2}>A complete before-and-after</h2>
      <p className={prose}>
        Every rule above applied to one realistic query:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`-- Before
select u.id,u.name,count(o.id),sum(o.total) from users u left join orders o on o.user_id=u.id and o.created_at>now()-interval '90 days' where u.active=true and (u.plan='pro' or u.plan='team') group by u.id,u.name having count(o.id)>0 order by sum(o.total) desc limit 100;

-- After
SELECT
    u.id
  , u.name
  , COUNT(o.id) AS order_count
  , COALESCE(SUM(o.total), 0) AS revenue_90d
FROM users u
LEFT JOIN orders o
    ON o.user_id = u.id
   AND o.created_at > NOW() - INTERVAL '90 days'
WHERE u.active = true
  AND u.plan IN ('pro', 'team')
GROUP BY
    u.id
  , u.name
HAVING COUNT(o.id) > 0
ORDER BY revenue_90d DESC
LIMIT 100;`}</code></pre>
      <p className={prose}>
        The reformatted version is longer in lines and shorter in reading time. Notice what the formatting exposes that the original hid: the LEFT JOIN combined with <code className={code}>HAVING COUNT(o.id) &gt; 0</code> silently behaves like an INNER JOIN. That is a real bug that was invisible in the wall of text, and it is the point of a style guide: it makes logic visible.
      </p>

      <h2 className={h2}>Enforcing the style automatically</h2>
      <p className={prose}>
        A style guide that depends on reviewers remembering it will drift. Two levels of automation work well:
      </p>
      <ul className={ul}>
        <li><strong>Formatters:</strong> sqlfluff (<code className={code}>sqlfluff fix</code>), pgFormatter, or your editor's SQL plugin normalize casing and indentation on save. For one-off cleanup of a pasted query, our <Link href="/tools/sql-formatter" className="text-accent hover:underline">SQL Formatter</Link> does it in the browser.</li>
        <li><strong>CI linting:</strong> <code className={code}>sqlfluff lint</code> in a pre-commit hook or CI job fails the build on violations, the same way ESLint does for JavaScript. Pick a rule set, document it in the repo, and let the tool argue about commas so humans do not have to.</li>
      </ul>
      <p className={prose}>
        Related reading: <Link href="/blog/regex-cheat-sheet-javascript" className="text-accent hover:underline">regex cheat sheet</Link> for the patterns inside <code className={code}>LIKE</code> and <code className={code}>SIMILAR TO</code>, and <Link href="/blog/json-to-csv" className="text-accent hover:underline">JSON to CSV</Link> for what to do with the export once the query runs.
      </p>

    </div>
  );
}

function MarkdownCheatSheet() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Markdown is the universal writing format for developers — README files, documentation, GitHub issues, pull request descriptions, and technical blogs all use it. The syntax is minimal by design: a few punctuation conventions translate to clean HTML. This reference covers standard CommonMark syntax plus the GitHub Flavored Markdown (GFM) extensions that most platforms support.
      </p>

      <h2 className={h2}>Headings</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# H1 — Page title (use once per document)
## H2 — Major section
### H3 — Subsection
#### H4 — Sub-subsection
##### H5
###### H6`}</code></pre>
      <p className={prose}>Always put a space between the <code className={code}>#</code> and the heading text. Leave a blank line before and after headings.</p>

      <h2 className={h2}>Emphasis</h2>
      <table className={table}>
        <thead><tr><th className={th}>Markdown</th><th className={th}>Output</th></tr></thead>
        <tbody>
          <tr><td className={td}><code className={code}>**bold**</code></td><td className={td}><strong>bold</strong></td></tr>
          <tr><td className={td}><code className={code}>*italic*</code> or <code className={code}>_italic_</code></td><td className={td}><em>italic</em></td></tr>
          <tr><td className={td}><code className={code}>***bold italic***</code></td><td className={td}><strong><em>bold italic</em></strong></td></tr>
          <tr><td className={td}><code className={code}>~~strikethrough~~</code></td><td className={td}><s>strikethrough</s> (GFM)</td></tr>
          <tr><td className={td}><code className={code}>`inline code`</code></td><td className={td}><code className={code}>inline code</code></td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Lists</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`- Unordered item (use - or * or +)
- Second item
  - Nested item (indent 2 spaces)
    - Deeper nested

1. Ordered item
2. Second item
   1. Nested ordered
3. Third item`}</code></pre>
      <p className={prose}>For consistent rendering, use <code className={code}>-</code> for unordered lists. Do not mix marker characters in the same list. Indent nested items by 2 spaces (CommonMark) or 4 spaces (some older parsers).</p>

      <h2 className={h2}>Task lists (GFM)</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`- [x] Completed task
- [ ] Incomplete task
- [ ] Another task`}</code></pre>

      <h2 className={h2}>Links and images</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`[Link text](https://example.com)
[Link with title](https://example.com "Tooltip on hover")

![Alt text](image.png)
![Alt text](https://example.com/image.png "Optional title")

<!-- Reference-style links -->
[Link text][ref]
[ref]: https://example.com "Optional title"`}</code></pre>

      <h2 className={h2}>Blockquotes</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`> This is a blockquote.
> It can span multiple lines.
>
> Separate paragraphs with a blank quoted line.
>
> > Nested blockquote.`}</code></pre>

      <h2 className={h2}>Code blocks</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`\`\`\`javascript
const greeting = "Hello, world!";
console.log(greeting);
\`\`\`

\`\`\`python
def greet(name):
    return f"Hello, {name}!"
\`\`\`

\`\`\`sql
SELECT id, name FROM users WHERE active = true;
\`\`\``}</code></pre>
      <p className={prose}>Always specify the language identifier after the opening backticks — it enables syntax highlighting on GitHub, GitLab, and most documentation platforms.</p>

      <h2 className={h2}>Tables (GFM)</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`| Column 1 | Column 2 | Column 3 |
| -------- | :------: | -------: |
| Left     | Center   | Right    |
| aligned  | aligned  | aligned  |`}</code></pre>
      <p className={prose}>The colon in the separator row controls alignment: <code className={code}>:----</code> = left (default), <code className={code}>:----:</code> = center, <code className={code}>----:</code> = right. Pipes at the start and end are optional but recommended for readability.</p>

      <h2 className={h2}>Horizontal rules</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`---

***

___`}</code></pre>
      <p className={prose}>Three or more hyphens, asterisks, or underscores on their own line. Always surround with blank lines to avoid being parsed as an H2 underline.</p>

      <h2 className={h2}>Escaping</h2>
      <p className={prose}>Backslash-escape any Markdown character to output it literally:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`\*not italic\*
\[not a link\]
\# not a heading`}</code></pre>

      <h2 className={h2}>HTML in Markdown</h2>
      <p className={prose}>
        Most parsers allow raw HTML inline. Use it sparingly for things Markdown cannot express — centered content, custom attributes, or subscript/superscript:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`H<sub>2</sub>O and E = mc<sup>2</sup>

<details>
<summary>Click to expand</summary>

Collapsed content here.

</details>`}</code></pre>

      <h2 className={h2}>Quick reference</h2>
      <table className={table}>
        <thead><tr><th className={th}>Element</th><th className={th}>Syntax</th></tr></thead>
        <tbody>
          <tr><td className={td}>Heading</td><td className={td}><code className={code}># H1  ## H2  ### H3</code></td></tr>
          <tr><td className={td}>Bold</td><td className={td}><code className={code}>**text**</code></td></tr>
          <tr><td className={td}>Italic</td><td className={td}><code className={code}>*text*</code></td></tr>
          <tr><td className={td}>Inline code</td><td className={td}><code className={code}>`code`</code></td></tr>
          <tr><td className={td}>Code block</td><td className={td}><code className={code}>```lang … ```</code></td></tr>
          <tr><td className={td}>Link</td><td className={td}><code className={code}>[text](url)</code></td></tr>
          <tr><td className={td}>Image</td><td className={td}><code className={code}>![alt](url)</code></td></tr>
          <tr><td className={td}>Blockquote</td><td className={td}><code className={code}>{"> text"}</code></td></tr>
          <tr><td className={td}>Unordered list</td><td className={td}><code className={code}>- item</code></td></tr>
          <tr><td className={td}>Ordered list</td><td className={td}><code className={code}>1. item</code></td></tr>
          <tr><td className={td}>Horizontal rule</td><td className={td}><code className={code}>---</code></td></tr>
          <tr><td className={td}>Table (GFM)</td><td className={td}><code className={code}>| col | col |</code></td></tr>
          <tr><td className={td}>Task list (GFM)</td><td className={td}><code className={code}>- [x] done  - [ ] todo</code></td></tr>
          <tr><td className={td}>Strikethrough (GFM)</td><td className={td}><code className={code}>~~text~~</code></td></tr>
        </tbody>
      </table>
    </div>
  );
}

function SplitPdfOnline() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Splitting a PDF — extracting a chapter, isolating a single page, or separating a scanned
        invoice from a contract — is one of the most frequent document tasks. If you have a
        browser open, the no-install path is covered in the companion guide:{" "}
        <Link href="/blog/split-pdf-document" className="text-accent hover:underline">how to split a PDF document in your browser</Link> covers the two
        client-side workflows (whole document to a ZIP of single-page files, or a chosen range
        extracted in one click). This article is about the other half of the toolbox — the
        methods that work offline, in a script, or with tools that are already on your machine.
      </p>

      <h2 className={h2}>Method 1 — macOS Preview (built in)</h2>
      <ol className={ol}>
        <li>Open the PDF in Preview and show the thumbnails sidebar (<strong>View → Thumbnails</strong>).</li>
        <li>Select the pages you want to keep (Cmd-click for non-contiguous pages).</li>
        <li>Drag the selected thumbnails out of the window to your Desktop — this creates a new PDF containing just those pages, leaving the original intact.</li>
        <li>Alternatively, print a subset: <strong>File → Print</strong>, enter the page range, then <strong>PDF → Save as PDF</strong>.</li>
      </ol>
      <p className={prose}>
        Preview is pre-installed, works with no network at all, and handles password-protected
        files once you supply the password — which makes it the sensible default on a Mac when
        the document is confidential.
      </p>

      <h2 className={h2}>Method 2 — Windows: print a page range to a new PDF</h2>
      <p className={prose}>
        Windows ships no PDF editor, but it does ship a PDF printer, and every PDF viewer that
        can print can extract a range:
      </p>
      <ol className={ol}>
        <li>Open the PDF in Microsoft Edge (or Chrome).</li>
        <li><strong>Ctrl+P</strong> → printer: <strong>Microsoft Print to PDF</strong>.</li>
        <li>Under Pages, choose the range — for example <code className={code}>12-24</code> — and print.</li>
        <li>Windows saves the range as a new PDF file you pick the location for.</li>
      </ol>
      <p className={prose}>
        The same trick works on macOS with any printer dialog&apos;s PDF button, and in Chrome
        the destination <strong>Save as PDF</strong> does the same job cross-platform. It is
        the fastest built-in route when you want one contiguous range and nothing else.
      </p>

      <h2 className={h2}>Method 3 — Python (pypdf)</h2>
      <p className={prose}><code className={code}>pypdf</code> is the standard Python library for PDF manipulation. Install it with <code className={code}>pip install pypdf</code>:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")
writer = PdfWriter()

# Extract pages 3–7 (0-indexed: 2–6)
for page_num in range(2, 7):
    writer.add_page(reader.pages[page_num])

with open("extracted.pdf", "wb") as f:
    writer.write(f)
print(f"Extracted {len(writer.pages)} pages")`}</code></pre>
      <p className={prose}>To split into individual single-page PDFs:</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")

for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    with open(f"page_{i+1}.pdf", "wb") as f:
        writer.write(f)`}</code></pre>

      <h2 className={h2}>Method 4 — Ghostscript (command line)</h2>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`# Extract pages 3 to 7
gs -sDEVICE=pdfwrite -dNOPAUSE -dBATCH \
   -dFirstPage=3 -dLastPage=7 \
   -sOutputFile=extracted.pdf input.pdf

# macOS/Linux — single page (page 5)
gs -sDEVICE=pdfwrite -dNOPAUSE -dBATCH \
   -dFirstPage=5 -dLastPage=5 \
   -sOutputFile=page5.pdf input.pdf`}</code></pre>
      <p className={prose}>Ghostscript is pre-installed on many Linux distributions. On macOS, install with <code className={code}>brew install ghostscript</code>.</p>

      <h2 className={h2}>Handling password-protected PDFs</h2>
      <p className={prose}>
        If the PDF is password-protected, you need to supply the password before splitting:
      </p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`from pypdf import PdfReader, PdfWriter

reader = PdfReader("protected.pdf")
if reader.is_encrypted:
    reader.decrypt("your-password")

# Now proceed with splitting normally`}</code></pre>

      <h2 className={h2}>When the file size is unexpectedly large after splitting</h2>
      <p className={prose}>
        A PDF may embed fonts and images once for the whole document. When you extract a few
        pages, each output file may still include those full embedded resources. To optimise
        file size after splitting, run the output through the{" "}
        <Link href="/tools/compress-pdf" className="text-accent hover:underline">PDF Compressor</Link> — it works client-side like the rest of the toolkit — or use
        Ghostscript with the <code className={code}>-dPDFSETTINGS=/ebook</code> flag.
      </p>

      <h2 className={h2}>Choosing a method</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Method</th>
            <th className={th}>Best for</th>
            <th className={th}>Needs install?</th>
            <th className={th}>Scriptable?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={td}>Browser (DevBench)</td>
            <td className={td}>Quick interactive splits with no upload; per-page ZIPs and chosen ranges</td>
            <td className={td}>No</td>
            <td className={td}>No</td>
          </tr>
          <tr>
            <td className={td}>macOS Preview</td>
            <td className={td}>Offline Mac use, password-protected files, drag-to-extract</td>
            <td className={td}>Built in</td>
            <td className={td}>No</td>
          </tr>
          <tr>
            <td className={td}>Print to PDF</td>
            <td className={td}>One contiguous range, any OS, zero tools</td>
            <td className={td}>Built in</td>
            <td className={td}>No</td>
          </tr>
          <tr>
            <td className={td}>Python (pypdf)</td>
            <td className={td}>Batch jobs, non-contiguous pages, integrating into a pipeline</td>
            <td className={td}><code className={code}>pip install pypdf</code></td>
            <td className={td}>Yes</td>
          </tr>
          <tr>
            <td className={td}>Ghostscript</td>
            <td className={td}>Shell one-liners, Linux servers, split plus compress in one pass</td>
            <td className={td}><code className={code}>brew install ghostscript</code></td>
            <td className={td}>Yes</td>
          </tr>
        </tbody>
      </table>

      <h2 className={h2}>FAQ</h2>
      <h3 className={h3}>Which method is safest for confidential documents?</h3>
      <p className={prose}>
        Any method that never uploads the file: the browser workflows, Preview, Print to PDF
        and the command-line tools all process locally. Avoid upload-based converter websites
        for contracts and IDs — once a file is on someone else&apos;s server you are trusting
        their retention policy, deletion story and breach history.
      </p>
      <h3 className={h3}>Can I split a PDF without installing anything?</h3>
      <p className={prose}>
        Yes — the browser method in the{" "}
        <Link href="/blog/split-pdf-document" className="text-accent hover:underline">companion guide</Link> needs no installation, and Preview or Print to PDF covers
        the offline case on a stock machine.
      </p>
      <h3 className={h3}>How do I split many documents with the same rule?</h3>
      <p className={prose}>
        Script it. A pypdf loop over a directory (extract the same range from every file) or a
        shell loop over Ghostscript does in seconds what would take an hour of clicking. For
        one-off files, the browser tool is faster than writing the script.
      </p>
      <h3 className={h3}>Removing pages instead of extracting them?</h3>
      <p className={prose}>
        Deletion is the complement of extraction — keep everything except the pages you drop.
        The <Link href="/blog/remove-page-from-pdf" className="text-accent hover:underline">remove-a-page guide</Link> covers that direction step by step, including
        odd/even pages and what happens to bookmarks afterwards.
      </p>
    </div>
  );
}

function RemovePageFromPdf() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        A PDF with one wrong page is still a problem: the double-scanned page at the front of a
        form, a blank sheet wedged into a contract, a draft page left in a report that is about
        to be sent to a client. You do not need Acrobat or an account to fix it — removing pages
        is a local operation, and a browser can do it while the file never leaves your device.
        This guide shows the fastest in-browser method first, then the built-in alternatives on
        macOS, Windows, phones and tablets, and finishes with the edge cases that actually trip
        people up: password-protected files, broken bookmarks, stale page numbers, and file
        size.
      </p>

      <h2 className={h2}>Method 1 — remove pages in your browser (recommended)</h2>
      <p className={prose}>
        The <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">DevBench PDF Page Editor</Link> loads your file, shows every page as a tick-box, and writes a
        new PDF with the selected pages dropped. It uses pdf-lib inside the page — no upload, no
        signup, no watermark:
      </p>
      <ol className={ol}>
        <li>
          Open the <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">PDF Page Editor</Link> and click <strong>Choose PDF</strong>. Your file is read
          directly from disk into browser memory.
        </li>
        <li>
          The page count loads and a grid of checkboxes appears — <code className={code}>Page 1</code>, <code className={code}>Page 2</code>, and so on. Tick every page you want to
          delete.
        </li>
        <li>
          Click <strong>Download PDF (remove selected pages)</strong>. The edited file downloads
          as <code className={code}>yourfile-removed-pages.pdf</code>; the original is untouched.
        </li>
      </ol>
      <p className={prose}>
        Because the bytes never move, this is safe for tax documents, contracts, ID scans and
        anything under an NDA — the network tab stays empty apart from loading the page itself.
      </p>

      <h3 className={h3}>Removing a single page</h3>
      <p className={prose}>
        Tick exactly one checkbox — the page you want gone — and hit remove. This is the common
        case: one stray page at the start or end of a scan. The output keeps every other page in
        its original order, with the original dimensions and images intact.
      </p>

      <h3 className={h3}>Removing a page range</h3>
      <p className={prose}>
        Tick the first and last page of the unwanted stretch — every checkbox in between counts
        as part of the range, so a five-page removal is five ticks. The{" "}
        <strong>Select all</strong> and <strong>Clear selection</strong> buttons above the grid
        reset the selection in one click when you are working through a long document. The grid
        covers documents of up to 60 pages; for larger files the tool suggests splitting the
        file first (see the <Link href="/blog/split-pdf-document" className="text-accent hover:underline">splitting guide</Link>) or using a desktop editor.
      </p>

      <h3 className={h3}>Removing odd or even pages</h3>
      <p className={prose}>
        This is the fix for a very specific annoyance: double-sided scans that produce a blank
        page between every real one. Click <strong>Clear selection</strong>, then tick every
        second page — 2, 4, 6, 8 … — and remove them. To keep only the even pages instead,
        invert the selection: tick the odds and remove those. Either direction takes one pass
        over the grid.
      </p>

      <h3 className={h3}>The inverse: keep only what you select</h3>
      <p className={prose}>
        The second button, <strong>Download PDF (selected pages only)</strong>, does the
        opposite job: it exports the ticked pages as a new file and leaves everything else
        behind. When you want pages 12–24 out of a 300-page report, selecting what to{" "}
        <em>keep</em> is fewer clicks than selecting 276 pages to delete. Both buttons produce
        a standard PDF — the difference is only which set of pages survives.
      </p>

      <h2 className={h2}>Method 2 — macOS Preview (built in)</h2>
      <ol className={ol}>
        <li>Open the PDF in Preview and show the thumbnails sidebar (<strong>View → Thumbnails</strong>).</li>
        <li>Select the pages to delete — click the first, then Shift-click a range or Cmd-click non-adjacent pages.</li>
        <li>Press <strong>Delete</strong> (or Edit → Delete). The thumbnails disappear immediately.</li>
        <li>Save with <strong>Cmd+S</strong>, or export a copy with File → Export to keep the original untouched.</li>
      </ol>
      <p className={prose}>
        Preview is the quickest offline option on a Mac. One caveat: you cannot delete every
        page (a PDF must contain at least one), and Preview edits the file in place unless you
        export — export a copy when the original matters.
      </p>

      <h2 className={h2}>Method 3 — desktop and mobile apps</h2>
      <ul className={ul}>
        <li>
          <strong>Adobe Acrobat Pro</strong> (Windows/Mac): open the Page Thumbnails panel,
          select pages, press Delete. Acrobat also has Remove Pages under the Organize Pages
          tool, and it handles password-protected files once you supply the password.
        </li>
        <li>
          <strong>Windows 10/11</strong> ships no built-in PDF page editor. Edge can view and
          annotate but not delete pages — for a one-off removal, the browser method above is
          genuinely faster than installing anything; for repeat work, Acrobat or a trusted
          desktop suite is the investment.
        </li>
        <li>
          <strong>Phones and tablets</strong>: the Adobe Acrobat Reader mobile app has an
          Organize Pages view — select a thumbnail, tap Delete, save a copy. Files stay on the
          device unless you explicitly share them, and it works on iPad and Android alike.
        </li>
      </ul>

      <h2 className={h2}>Edge cases: passwords, scans, bookmarks and size</h2>

      <h3 className={h3}>Password-protected PDFs</h3>
      <p className={prose}>
        If the file is encrypted, the editor reports{" "}
        <em>&quot;Could not read this PDF. It may be encrypted&quot;</em> and stops. That is a
        deliberate limitation — pdf-lib does not decrypt files in the browser. Unlock it first:
        open the document with its password in Acrobat (File → Properties → Security → set the
        security to None and save) or in any desktop tool that lets an owner remove security
        with the password in hand, then run the removal on the unlocked copy. If you do not
        know the password, no editor — local or online — can remove its pages; the password
        protects the whole file, pages included.
      </p>

      <h3 className={h3}>Scanned documents</h3>
      <p className={prose}>
        Removing pages from a scan needs no OCR. Each scanned page is just an image inside a
        page object, and deleting the object deletes the image with it. The one thing to check
        first is rotation: if your scanner produced sideways pages, rotate them before or after
        the edit with the <Link href="/tools/rotate-pdf" className="text-accent hover:underline">Rotate PDF tool</Link>, which turns every page in one pass.
      </p>

      <h3 className={h3}>Bookmarks, internal links and page numbers</h3>
      <p className={prose}>
        Page removal edits the page tree, but it does not rewrite everything that points into
        it. After the download, open the result and check three things: the{" "}
        <strong>bookmarks panel</strong> (entries that pointed at a removed page now jump to the
        wrong place or nowhere), <strong>internal links</strong> such as &quot;see page 7&quot;
        annotations, and any <strong>footer page numbers</strong> — with pages gone, &quot;Page
        14 of 52&quot; is now a lie. Renumbering is a second quick pass: the{" "}
        <Link href="/tools/pdf-page-numbers" className="text-accent hover:underline">PDF Page Numbers tool</Link> stamps fresh footers after the edit. If bookmarks are
        critical (a legal filing, a thesis), verify them before you send the file on.
      </p>

      <h3 className={h3}>File size after removing pages</h3>
      <p className={prose}>
        Removing pages removes their content, so a mostly-image document shrinks roughly in
        proportion to what you deleted. Text-heavy files shrink less: fonts are typically
        embedded once for the whole document and stay embedded even when the pages that used
        them are gone. If the result still trips an upload limit — government portals often cap
        at 1–2 MB — run it through the <Link href="/tools/compress-pdf" className="text-accent hover:underline">PDF Compressor</Link>, which downsamples images and
        subsets fonts client-side.
      </p>

      <h2 className={h2}>Troubleshooting</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Symptom</th>
            <th className={th}>Cause and fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={td}>&quot;Could not read this PDF…&quot;</td>
            <td className={td}>The file is encrypted or damaged. Unlock it first (above); if it is corrupt, open and re-save it in Preview or Acrobat, which usually repairs the structure.</td>
          </tr>
          <tr>
            <td className={td}>&quot;You cannot remove every page&quot;</td>
            <td className={td}>A PDF must contain at least one page. Untick one page, or if the goal is a different subset, use <strong>Download PDF (selected pages only)</strong> to export just what you want.</td>
          </tr>
          <tr>
            <td className={td}>No checkboxes appear</td>
            <td className={td}>Documents over 60 pages hide the grid — split out the section you need first, or use a desktop editor for very large files.</td>
          </tr>
          <tr>
            <td className={td}>Nothing happens when I click</td>
            <td className={td}>JavaScript is disabled or blocked by an extension. The editor is a client-side app — enable JS for the page and reload.</td>
          </tr>
          <tr>
            <td className={td}>Output looks shifted or cropped</td>
            <td className={td}>Unusual page sizes and rotated pages are preserved as-is; if the source was sideways, rotate before or after with the Rotate tool.</td>
          </tr>
        </tbody>
      </table>

      <h2 className={h2}>FAQ</h2>
      <h3 className={h3}>Is removing pages here really free?</h3>
      <p className={prose}>
        Yes — there is no account, no file-count quota and no watermark on the output. The
        processing runs in your browser, so the cost to operate the service is close to zero,
        and your document is never sent anywhere.
      </p>
      <h3 className={h3}>Do my files get uploaded when I edit them?</h3>
      <p className={prose}>
        No. The file is read into browser memory with the File API, edited by pdf-lib, and
        written back as a download. Nothing is posted to a server — which is exactly why this
        works for confidential material where an upload-based editor would be off the table.
      </p>
      <h3 className={h3}>Can I remove pages from a scanned or image-only PDF?</h3>
      <p className={prose}>
        Yes. Scanned pages are images inside page objects; deleting the page removes the image
        with it. No text layer or OCR is involved in either direction.
      </p>
      <h3 className={h3}>What is the difference between deleting and extracting?</h3>
      <p className={prose}>
        Deleting keeps everything <em>except</em> the ticked pages; extracting (the second
        button) keeps <em>only</em> the ticked pages. For small unwanted sections, deleting is
        fewer ticks; for keeping a small section out of a large file, extracting is. The result
        is a valid PDF either way.
      </p>
      <h3 className={h3}>Will this work on a phone?</h3>
      <p className={prose}>
        The editor is responsive and the checkboxes are tappable, so short documents work fine
        on a phone or tablet. For a 40-page grid, a desktop screen (or the Acrobat mobile app&apos;s
        thumbnail view) will be more comfortable.
      </p>

      <p className={prose}>
        Ready to try it? Open the{" "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">PDF Page Editor</Link>, tick the pages you do not want, and download the
        clean copy — or press <code className={code}>⌘K</code> anywhere on DevBench and search
        for any tool by name. If the job is the other way around — pulling pages{" "}
        <em>out</em> instead of dropping them — the{" "}
        <Link href="/blog/split-pdf-document" className="text-accent hover:underline">PDF splitting guide</Link> covers ranges, single-page files and rebuilding page
        order.
      </p>
    </div>
  );
}

function SplitPdfDocument() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Splitting a PDF comes up constantly: you need to share chapter 4 without the other 300
        pages, a portal refuses a 40 MB upload, a scanned contract has one invoice buried inside
        it, or every page of a deck has to become its own file. The usual advice — install a
        desktop suite or upload your document to a converter website — is unnecessary. Both
        common splits work entirely in the browser, with no signup, no installation, and no
        file ever leaving your machine.
      </p>
      <p className={prose}>
        There are two browser-based paths, and which one you need depends on the question you
        are asking. &quot;One PDF per page, all of them&quot; is a single button. &quot;Pages 12
        through 24 only&quot; is a tick-box selection. Both live on DevBench&apos;s PDF hub at{" "}
        <Link href="/pdf" className="text-accent hover:underline">/pdf</Link>.
      </p>

      <h2 className={h2}>Path A — split a whole document into single-page files</h2>
      <p className={prose}>
        Use this when every page becomes its own artifact — uploading slides individually,
        archiving a scanned binder, or forwarding one page you will locate by its number:
      </p>
      <ol className={ol}>
        <li>
          Open the <Link href="/tools/split-pdf" className="text-accent hover:underline">Split PDF tool</Link> and click <strong>Choose PDF</strong>.
        </li>
        <li>
          The tool reports the page count — <em>&quot;N pages — download one PDF per page inside
          a ZIP&quot;</em> — so you can sanity-check that the right file loaded.
        </li>
        <li>
          Click <strong>Split into ZIP</strong>. Everything is generated in memory and a single
          download arrives as <code className={code}>yourfile-split.zip</code>.
        </li>
        <li>
          Unzip it: inside are <code className={code}>yourfile-page-1.pdf</code>,{" "}
          <code className={code}>yourfile-page-2.pdf</code> and so on — one valid, standalone PDF
          per page.
        </li>
      </ol>
      <p className={prose}>
        The ZIP keeps a thousand downloads from landing in your folder at once, and the
        per-page names follow the original filename, so a document called{" "}
        <code className={code}>invoice-march.pdf</code> produces{" "}
        <code className={code}>invoice-march-page-7.pdf</code> — already halfway to a useful
        name.
      </p>

      <h2 className={h2}>Path B — extract a page range or section</h2>
      <p className={prose}>
        Use this when you want <em>one</em> output containing specific pages — a chapter, a
        form&apos;s three pages, the signed portion of an agreement. The{" "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">PDF Page Editor</Link> does it by selection rather than range syntax:
      </p>
      <ol className={ol}>
        <li>
          Open the Page Editor and <strong>Choose PDF</strong>. A grid of checkboxes appears
          (documents up to 60 pages show the grid).
        </li>
        <li>
          Tick the pages you want to keep — for a chapter, the first and last page of the
          stretch plus everything between.
        </li>
        <li>
          Click <strong>Download PDF (selected pages only)</strong>. The result downloads as{" "}
          <code className={code}>yourfile-extract.pdf</code> with those pages in their original
          order.
        </li>
      </ol>
      <p className={prose}>
        The other button — <strong>Download PDF (remove selected pages)</strong> — is the same
        operation viewed from the opposite side: tick what to <em>drop</em> instead of what to
        keep. If your mental model is &quot;delete page 7,&quot; that button is literally{" "}
        <Link href="/blog/remove-page-from-pdf" className="text-accent hover:underline">how to remove a page from a PDF</Link>, covered step by step in the companion
        guide.
      </p>

      <h2 className={h2}>Recipes for common jobs</h2>
      <h3 className={h3}>Extract one page from a long PDF</h3>
      <p className={prose}>
        Path B with a single tick: page 42 in, <em>selected pages only</em> out. (If you would
        rather have every page available and pick afterwards, Path A gives you the whole set as
        individual files — delete the ones you do not keep.)
      </p>
      <h3 className={h3}>Split out odd or even pages</h3>
      <p className={prose}>
        Run Path B twice: tick the odd pages, extract, then <strong>Clear selection</strong>,
        tick the evens, extract again. This handles two-sided scans where each side needs a
        separate destination, and interleaved book pages that read in two passes.
      </p>
      <h3 className={h3}>Rebuild a document in a different order</h3>
      <p className={prose}>
        Extract the pieces with Path B, then reassemble: <Link href="/tools/organize-pdf" className="text-accent hover:underline">Organize PDF</Link> moves pages up or down inside one file,{" "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">Merge PDF</Link> joins several files in the order you drag them. Extract → reorder →
        merge is the three-step answer to &quot;this report is in the wrong order and half of
        it does not belong.&quot;
      </p>
      <h3 className={h3}>Split several documents in a row</h3>
      <p className={prose}>
        Nothing is uploaded, so there is no upload queue to manage — reload the tool, choose
        the next file, split, repeat. Because each pass is seconds rather than minutes (no
        server round trip), working through a stack of documents is rhythm rather than
        ceremony. The <Link href="/pdf" className="text-accent hover:underline">PDF hub</Link> also has a batch panel for the operations that genuinely
        batch — merging many files or inspecting page counts in one go.
      </p>

      <h2 className={h2}>Tips that save a second round trip</h2>
      <ul className={ul}>
        <li>
          <strong>Name files before you upload anywhere.</strong> Split outputs inherit the
          source name plus a page number — rename before publishing to a CMS or attaching to a
          form; spaces and capitals cause more rejections than people expect.
        </li>
        <li>
          <strong>Large files are a memory game.</strong> Splitting runs on your device, so the
          practical ceiling is your RAM, not a server quota. A multi-hundred-page text PDF is
          routine; a 300-page scan of photographs may want fewer browser tabs open first.
        </li>
        <li>
          <strong>Scanned PDFs need no special handling.</strong> Pages are images — splitting
          copies them byte-for-byte, no OCR, no quality loss, no re-encoding.
        </li>
        <li>
          <strong>Confidential files are fine.</strong> The File API reads the document into
          memory and the ZIP is built in the browser; the network tab shows no document traffic
          at all.
        </li>
        <li>
          <strong>Check the page order after extracting.</strong> A PDF&apos;s internal order is
          the document&apos;s order — if the source was assembled oddly, verify the extract
          before sending it on (fix order with Organize PDF).
        </li>
      </ul>

      <h2 className={h2}>After the split: companion operations</h2>
      <ul className={ul}>
        <li>
          <strong>Rebuild:</strong> <Link href="/tools/merge-pdf" className="text-accent hover:underline">Merge PDF</Link> combines the pieces back in any order — the
          undo path if you split too far.
        </li>
        <li>
          <strong>Shrink:</strong> extracted files can still trip upload limits because fonts
          and images stay embedded — <Link href="/tools/compress-pdf" className="text-accent hover:underline">Compress PDF</Link> downsamples for portals with 1–2 MB caps.
        </li>
        <li>
          <strong>Convert:</strong> <Link href="/tools/pdf-to-jpg" className="text-accent hover:underline">PDF to JPG</Link> turns pages into images for slides or email,
          and <Link href="/tools/image-to-pdf" className="text-accent hover:underline">Image to PDF</Link> goes the other way when a form demands one combined file.
        </li>
      </ul>

      <h2 className={h2}>Troubleshooting</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Symptom</th>
            <th className={th}>Cause and fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={td}>&quot;Could not read this PDF&quot; or &quot;file may be
            encrypted&quot;</td>
            <td className={td}>The document is password-protected. Open it with its password
            in Acrobat or another desktop tool, save an unlocked copy, and split that — browser
            libraries deliberately do not decrypt files.</td>
          </tr>
          <tr>
            <td className={td}>Split stops partway or the ZIP is incomplete</td>
            <td className={td}>The source is probably damaged. Open it in Preview or Acrobat,
            re-save it (that usually repairs the structure), then split the re-saved copy.</td>
          </tr>
          <tr>
            <td className={td}>Pages come out in the wrong order</td>
            <td className={td}>The original&apos;s internal order is wrong. Reorder with
            Organize PDF before splitting, or fix the output with a quick merge.</td>
          </tr>
          <tr>
            <td className={td}>The output file is barely smaller</td>
            <td className={td}>Embedded fonts and shared resources carry over. Run the result
            through Compress PDF when a portal enforces an upload limit.</td>
          </tr>
          <tr>
            <td className={td}>No checkboxes for my file</td>
            <td className={td}>The Page Editor grid covers up to 60 pages. For larger
            documents, Path A (one PDF per page, as a ZIP) has no such limit — or split out the
            section with a desktop editor first.</td>
          </tr>
        </tbody>
      </table>

      <h2 className={h2}>FAQ</h2>
      <h3 className={h3}>Which tool should I use — Split PDF or the Page Editor?</h3>
      <p className={prose}>
        Split PDF when you want the <em>entire</em> document as individual page files (one
        button, always produces every page). The Page Editor when you want{" "}
        <em>specific</em> pages in one output — a range, a chapter, a selection. Both are free
        and client-side; the choice is just all-pages-as-files versus chosen-pages-as-one-file.
      </p>
      <h3 className={h3}>Is there a limit on pages or file size?</h3>
      <p className={prose}>
        No server-side limit exists because there is no server in the path — the ceiling is
        your device&apos;s memory. Typical documents process in seconds; very large scanned
        files are the ones to watch, and closing other tabs frees memory if a split feels slow.
      </p>
      <h3 className={h3}>Does splitting reduce the quality of the pages?</h3>
      <p className={prose}>
        No. Vector text, fonts and images are copied at the byte level — there is no rendering
        step to lose quality from. Scanned pages move as they are. Size can drop slightly
        because per-page resources are pruned, but nothing is re-encoded.
      </p>
      <h3 className={h3}>Are my files uploaded anywhere?</h3>
      <p className={prose}>
        Never. The browser reads the PDF, pdf-lib rewrites it, and JSZip packages the result —
        all in memory on your machine. It is a safe way to handle contracts, IDs and internal
        documents, and the reason DevBench is worth bookmarking for this kind of task.
      </p>

      <p className={prose}>
        Try it now: <Link href="/tools/split-pdf" className="text-accent hover:underline">Split PDF</Link> for one-file-per-page, or{" "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">PDF Page Editor</Link> for a chosen range — or press <code className={code}>⌘K</code> on
        any DevBench page and type the tool&apos;s name. Deleting pages rather than extracting
        them? The{" "}
        <Link href="/blog/remove-page-from-pdf" className="text-accent hover:underline">remove-a-page guide</Link> walks through that in detail, and{" "}
        <Link href="/blog/split-pdf-online" className="text-accent hover:underline">the desktop and CLI methods</Link> cover Preview, Python and Ghostscript when
        you are offline or scripting.
      </p>
    </div>
  );
}

function TimezonesDstForDevelopers() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Time zones cause more production bugs than almost any other single source of complexity. Not because they are mysterious, but because developers encounter three different things — Unix timestamps, UTC offsets, and named time zones — and treat them as interchangeable. They are not.
      </p>

      <h2 className={h2}>The three concepts</h2>
      <table className={table}>
        <thead><tr><th className={th}>Concept</th><th className={th}>Example</th><th className={th}>What it represents</th></tr></thead>
        <tbody>
          <tr><td className={td}><strong>Unix timestamp</strong></td><td className={td}><code className={code}>1719446400</code></td><td className={td}>Seconds since 1970-01-01 00:00:00 UTC. Absolute, unambiguous, time-zone-free.</td></tr>
          <tr><td className={td}><strong>UTC offset</strong></td><td className={td}><code className={code}>+05:30</code></td><td className={td}>A fixed offset from UTC. Does NOT account for DST — it is just a number.</td></tr>
          <tr><td className={td}><strong>Named time zone</strong></td><td className={td}><code className={code}>America/New_York</code></td><td className={td}>A political zone with a history of offsets and DST rules. The IANA database defines ~600 of them.</td></tr>
        </tbody>
      </table>
      <p className={prose}><strong>The critical mistake</strong>: storing <code className={code}>+05:30</code> when you mean <code className={code}>Asia/Kolkata</code>. An offset is a snapshot; a named zone is a policy that changes over time.</p>

      <h2 className={h2}>What DST actually does</h2>
      <p className={prose}>
        Daylight Saving Time (DST) shifts clocks forward by one hour in spring and back in autumn. The effect on a fixed UTC offset:
      </p>
      <ul className={ul}>
        <li><code className={code}>America/New_York</code> is UTC−5 in winter (EST) and UTC−4 in summer (EDT)</li>
        <li><code className={code}>Europe/London</code> is UTC+0 in winter (GMT) and UTC+1 in summer (BST)</li>
        <li>About 40% of the world does not observe DST — <code className={code}>Asia/Tokyo</code> and <code className={code}>Asia/Kolkata</code> are always UTC+9 and UTC+5:30 respectively</li>
      </ul>

      <h2 className={h2}>The two DST edge cases that break code</h2>
      <h3 className={h3}>Gap — spring forward (2:00 AM → 3:00 AM)</h3>
      <p className={prose}>When clocks spring forward, times between 2:00 and 3:00 AM do not exist. Code that constructs a <code className={code}>DateTime</code> at 2:30 AM on that day is creating an invalid time. Different libraries handle this differently — some throw, some silently shift forward, some shift backward. Know what yours does.</p>
      <h3 className={h3}>Fold — fall back (2:00 AM → 1:00 AM)</h3>
      <p className={prose}>When clocks fall back, times between 1:00 and 2:00 AM occur twice. <code className={code}>2026-11-01T01:30:00</code> in <code className={code}>America/New_York</code> is ambiguous — it could be EDT (UTC−4) or EST (UTC−5). A correct representation must specify which fold: <code className={code}>2026-11-01T01:30:00-04:00</code> (first occurrence) or <code className={code}>2026-11-01T01:30:00-05:00</code> (second).</p>

      <h2 className={h2}>Rule: store UTC, display local</h2>
      <p className={prose}>The universal rule for any application that stores timestamps:</p>
      <ol className={ol}>
        <li><strong>Store</strong> all timestamps as UTC (or Unix timestamp integers)</li>
        <li><strong>Convert to local</strong> only at display time, using the user's time zone</li>
        <li><strong>Never</strong> store a local time without its time zone information</li>
      </ol>
      <p className={prose}>A timestamp stored as <code className={code}>2026-06-15 14:00:00</code> with no time zone is a ticking bug. Is that UTC? The server's local time? The user's local time? Nobody knows.</p>

      <h2 className={h2}>JavaScript: Temporal API vs Date</h2>
      <p className={prose}>JavaScript's built-in <code className={code}>Date</code> object is notoriously bad at time zones — it only knows UTC and the local system time zone. For anything more complex, use a library or the new <strong>Temporal API</strong> (Stage 3, available in Node 22+ with the <code className={code}>--experimental-vm-modules</code> flag and via polyfill):</p>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`// Temporal API — the correct modern approach
import { Temporal } from "@js-temporal/polyfill";

const utcNow = Temporal.Now.instant();

// Convert to New York time
const nyTime = utcNow.toZonedDateTimeISO("America/New_York");
console.log(nyTime.toString());
// 2026-06-15T10:00:00-04:00[America/New_York]

// Convert to Kolkata time
const koTime = utcNow.toZonedDateTimeISO("Asia/Kolkata");
console.log(koTime.toString());
// 2026-06-15T19:30:00+05:30[Asia/Kolkata]

// Safe arithmetic — skips DST gaps automatically
const tomorrow = nyTime.add({ days: 1 });`}</code></pre>
      <p className={prose}>For production code today, use <code className={code}>date-fns-tz</code> or <code className={code}>Luxon</code> — both handle named time zones correctly using the IANA database.</p>

      <h2 className={h2}>PostgreSQL: timestamp vs timestamptz</h2>
      <p className={prose}>PostgreSQL has two timestamp types:</p>
      <ul className={ul}>
        <li><code className={code}>timestamp</code> (without time zone) — stores the value as-is with no zone awareness. Dangerous if your app and DB server are in different zones.</li>
        <li><code className={code}>timestamptz</code> (with time zone) — always stored as UTC internally, converted to the session time zone on display. <strong>Always use this.</strong></li>
      </ul>
      <pre className="bg-muted rounded-xl p-4 text-xs font-mono overflow-auto my-3"><code>{`-- Set session time zone for queries
SET TIME ZONE 'America/New_York';

-- Always use timestamptz for application timestamps
CREATE TABLE events (
  id         BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Convert for display
SELECT created_at AT TIME ZONE 'Asia/Kolkata' AS kolkata_time
FROM events;`}</code></pre>

      <h2 className={h2}>REST API: ISO 8601 with offset</h2>
      <p className={prose}>
        Always include a time zone offset in API timestamps. <code className={code}>2026-06-15T14:00:00Z</code> (the <code className={code}>Z</code> means UTC) is unambiguous. <code className={code}>2026-06-15T14:00:00</code> is not — clients may interpret it as local time, UTC, or refuse to parse it.
      </p>
      <ul className={ul}>
        <li>Use <code className={code}>Z</code> suffix for UTC: <code className={code}>2026-06-15T14:00:00Z</code></li>
        <li>Use explicit offsets when storing user-local context: <code className={code}>2026-06-15T10:00:00-04:00</code></li>
        <li>Never return bare local times from an API</li>
      </ul>

      <h2 className={h2}>Common bugs and fixes</h2>
      <table className={table}>
        <thead><tr><th className={th}>Bug</th><th className={th}>Fix</th></tr></thead>
        <tbody>
          <tr><td className={td}>Recurring event fires at wrong time after DST change</td><td className={td}>Schedule in named time zone, not UTC offset</td></tr>
          <tr><td className={td}>Age/duration calculation is off by 1 hour</td><td className={td}>Compute in UTC; convert only for display</td></tr>
          <tr><td className={td}>Dates jump when server time zone differs from user</td><td className={td}>Use <code className={code}>timestamptz</code> in Postgres; store UTC everywhere</td></tr>
          <tr><td className={td}><code className={code}>new Date("2026-06-15")</code> returns previous day in US</td><td className={td}>Date-only strings are parsed as UTC midnight; add time component or use a library</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function ChoosingPrivacyFirstOnlineDeveloperTools() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Online developer tools are convenient — and often the wrong place for production secrets.
        The problem is rarely the feature itself (decode a JWT, format JSON, merge a PDF). The
        problem is opacity: you cannot tell whether the site is running JavaScript in your tab
        or quietly posting your paste to a server for “processing.”
      </p>
      <p className={prose}>
        This checklist is what we use when evaluating tools for DevBench, and what we recommend
        before you trust any random converter with credentials, customer data, or unreleased
        documents.
      </p>

      <h2 className={h2}>1. Open the Network tab before you paste anything sensitive</h2>
      <p className={prose}>
        In Chrome or Firefox DevTools, open the Network panel, clear it, then perform the action
        (format, decode, hash, merge). For a true browser-only tool you should see{" "}
        <strong>no request that carries your payload</strong> — no{" "}
        <code className={code}>POST /api/…</code>, no WebSocket with the document body, no
        mysterious beacon with a Base64 blob.
      </p>
      <p className={prose}>
        Analytics and ad scripts may still fire on page load. That is different from uploading
        the text you typed into the tool. If you see your JWT or JSON leave the origin, treat
        the site as a third party with a copy of your data — regardless of what the marketing
        copy claims.
      </p>

      <h2 className={h2}>2. Demand an honest list of network exceptions</h2>
      <p className={prose}>
        “100% client-side” is only trustworthy when the product also lists the features that
        <em> do</em> leave the browser. Legitimate exceptions look like:
      </p>
      <ul className={ul}>
        <li>A CORS proxy that forwards an HTTP request you explicitly send (API tester)</li>
        <li>A webhook fire to a URL you typed</li>
        <li>A remote compiler (for example the public Go playground) for a language that cannot run in-browser yet</li>
        <li>An ephemeral convert endpoint that discards the upload after the response</li>
      </ul>
      <p className={prose}>
        Vague claims with zero exceptions are a red flag. So is a privacy policy that never
        mentions relays, proxies, or third-party compile APIs when the UI clearly needs them.
      </p>

      <h2 className={h2}>3. Prefer tools that teach, not only transform</h2>
      <p className={prose}>
        Thin pages that only offer an input box and a green “Success” badge are easy to clone
        and hard to audit. Higher-quality tools explain the format, show common mistakes, and
        link to deeper guides — for example when Base64 is not encryption, or when a decoded
        JWT payload is not proof of authenticity without signature verification.
      </p>
      <p className={prose}>
        If the page cannot explain <em>why</em> a result is correct, you should be sceptical of
        the implementation quality behind the button.
      </p>

      <h2 className={h2}>4. Separate ads from your paste buffer</h2>
      <p className={prose}>
        Many free sites fund hosting with advertising. That can be fine — if ad scripts are
        isolated from tool inputs. What you want to see in a privacy policy is an explicit
        statement that advertising partners do not receive the contents of the tool forms.
        Opt-out links (Google Ad Settings, YourAdChoices) are a good signal that the publisher
        is not pretending ads are invisible.
      </p>
      <p className={prose}>
        Affiliate bars that push unrelated products into every viewport are a different
        problem: they rarely steal your JWT, but they are a strong hint the product is
        optimised for clicks rather than craft.
      </p>

      <h2 className={h2}>5. A short workflow you can reuse</h2>
      <ol className={ol}>
        <li>Skim the privacy policy for “browser,” “client-side,” and any named exceptions.</li>
        <li>Open DevTools → Network; clear; run a harmless sample through the tool.</li>
        <li>If the sample leaves the tab unexpectedly, stop — do not paste real secrets.</li>
        <li>For credentials, prefer offline CLIs or self-hosted utilities when the risk is high.</li>
        <li>Close the tab when finished on a shared machine; clear downloads if you saved files.</li>
      </ol>

      <h2 className={h2}>How DevBench fits this checklist</h2>
      <p className={prose}>
        Most DevBench utilities (JWT debugger, JSON/YAML formatters, hash generators, most PDF
        and image edits) run in your browser with Web Crypto, File APIs, and Web Workers. A
        small set of features use short-lived relays by design — API Tester, Webhook Simulator,
        Notebook → PDF, and the Go playground path to go.dev — and those are called out in the{" "}
        <Link href="/privacy-policy" className="text-accent hover:underline">
          privacy policy
        </Link>
        . Site analytics and AdSense fund hosting; they are not wired to receive tool payloads.
      </p>
      <p className={prose}>
        If you are evaluating us the same way you evaluate anyone else: open the Network tab on
        the{" "}
        <Link href="/jwt-debugger" className="text-accent hover:underline">
          JWT Debugger
        </Link>{" "}
        or{" "}
        <Link href="/json" className="text-accent hover:underline">
          JSON toolkit
        </Link>
        , paste a synthetic sample, and verify the behaviour matches the documentation.
      </p>
    </div>
  );
}

function PassportPhotoSizeForOnlineForms() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Half of all rejected online applications fail on one thing: the photo. A form asks for a passport-size photo, you upload a perfectly good one, and it comes back “invalid dimensions”. The problem is that passport photo size is not one universal standard — it depends on the country and the portal, and the same photo can be correct for one form and wrong for the next.
      </p>

      <h2 className={h2}>The two standards you will actually meet</h2>
      <p className={prose}>
        Nearly every form in the world uses one of two sizes:
      </p>
      <ul className={ul}>
        <li><strong className="text-foreground">35 × 45 mm</strong> — the metric standard used by India, the entire Schengen area, the UK, Australia, Russia, Japan and most of Asia, Africa and South America.</li>
        <li><strong className="text-foreground">2 × 2 inches</strong> (51 × 51 mm) — the US and Canadian standard.</li>
      </ul>
      <p className={prose}>
        A few countries have their own variant — China uses 33 × 48 mm, Bangladesh 45 × 55 mm — and some countries accept either. The classic mistake is using a US-style 2×2in photo on a 35×45mm form: 2 inches is 51 mm wide, so the photo is both too wide and too short, and automated validators reject it before a human ever sees it.
      </p>

      <h2 className={h2}>Millimetres to pixels: the DPI math</h2>
      <p className={prose}>
        Online forms do not measure your screen with a ruler — they count pixels. The bridge between the printed size (mm) and the digital size (px) is DPI, dots per inch:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`pixels = millimetres ÷ 25.4 × DPI

35 mm at 300 DPI = 35 ÷ 25.4 × 300 = 413 px
45 mm at 300 DPI = 45 ÷ 25.4 × 300 = 531 px`}
      </pre>
      <p className={prose}>
        The same 35×45mm photo at different DPIs:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>DPI</th>
            <th className={th}>35 × 45 mm in pixels</th>
            <th className={th}>Use</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>96 DPI</td><td className={td}>132 × 170 px</td><td className={td}>Screen-only uploads</td></tr>
          <tr><td className={td}>300 DPI</td><td className={td}>413 × 531 px</td><td className={td}>Print + uploads (the safe default)</td></tr>
          <tr><td className={td}>600 DPI</td><td className={td}>827 × 1063 px</td><td className={td}>High-quality print sheets</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Start at 300 DPI (413 × 531 px). It prints sharply, and every portal that wants smaller dimensions can downscale — but no portal can recover detail from a 132 × 170 px source. Upscaling a small photo is the second most common cause of rejection after wrong dimensions: validators detect the blur.
      </p>

      <h2 className={h2}>What else makes a photo compliant</h2>
      <ul className={ul}>
        <li><strong className="text-foreground">Background</strong> — plain white or light grey for most countries; some Indian portal instructions ask for white specifically. No shadows, no patterns.</li>
        <li><strong className="text-foreground">Face coverage</strong> — typically 70–80% of the frame height, eyes at roughly two-thirds up.</li>
        <li><strong className="text-foreground">Format</strong> — JPEG almost everywhere; a few portals accept PNG. No borders, no watermarks, no screenshots of a photo.</li>
        <li><strong className="text-foreground">Recency</strong> — most forms require a photo taken within the last 3–6 months.</li>
      </ul>

      <h2 className={h2}>Make a compliant photo free, in your browser</h2>
      <p className={prose}>
        The DevBench <Link href="/tools/passport-photo" className="text-accent hover:underline">Passport &amp; ID Photo Maker</Link> encodes all of this: pick a country preset (US 2×2in, India/Schengen/UK 35×45mm, China 33×48mm, and more), choose a DPI — the tool shows the exact pixel dimensions live, e.g. 35×45mm at 300 DPI = 413 × 531 px — and pick a background fill colour. It can lay the result out on an A4 sheet with gaps for cutting, at print-shop quality. The photo never leaves your device; the whole thing runs in your browser.
      </p>
      <p className={prose}>
        A common flow: remove the original background first with the{" "}
        <Link href="/tools/background-remover" className="text-accent hover:underline">Background Remover</Link>, then place the cut-out on a white 35×45mm frame, then — if the portal has a file-size limit like 50 KB — compress it with{" "}
        <Link href="/tools/image-compress-target" className="text-accent hover:underline">Compress Image to Exact Size</Link>. For offline forms that want the photo and application merged, <Link href="/tools/image-to-pdf" className="text-accent hover:underline">Image to PDF</Link> builds the attachment in one step.
      </p>
    </div>
  );
}

function CompressPhotoUnder50KbForForms() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        You filled the form carefully, attached the photo, and got “file size exceeds limit”. Indian government portals — SSC, UPSC, IBPS, SBI recruitment, income tax services — commonly cap uploaded photos at 20–50 KB and signatures at 10–20 KB, while a modern phone camera produces photos of 2–5 MB. That is a 100× reduction, and doing it wrong is how photos end up blurry and get rejected anyway.
      </p>

      <h2 className={h2}>Why portals cap file size at all</h2>
      <p className={prose}>
        These portals process millions of applications in a few weeks. Every megabyte of photo multiplies their storage and bandwidth cost, so they enforce tight caps and — importantly — validate them automatically before your form reaches anyone. The limit is not personal; it is infrastructure. Which also means the validator checks the exact byte count, not whether the photo “looks small”.
      </p>

      <h2 className={h2}>The two levers: quality and resolution</h2>
      <p className={prose}>
        JPEG size is driven by two things: encoder quality (compression strength) and pixel count. When you need a 100× reduction, the order matters:
      </p>
      <ol className={ol}>
        <li><strong className="text-foreground">Lower quality first.</strong> Dropping JPEG quality from 90 to about 60 usually cuts file size by 60–80% with no visible difference at form-photo scale.</li>
        <li><strong className="text-foreground">Reduce resolution only if needed.</strong> Once quality is at its floor, shrinking dimensions finishes the job — but each step loses real detail, so take as little as the target allows.</li>
      </ol>
      <p className={prose}>
        Blindly “compressing to 50 KB” with a generic slider either overshoots (photo becomes a muddy 8 KB) or undershoots (54 KB — still rejected). The reliable approach is binary search: try a quality, measure, adjust — about seven attempts to land exactly on target.
      </p>

      <h2 className={h2}>Worked example: 2 MB → under 50 KB</h2>
      <p className={prose}>
        Take a typical phone photo of a passport-size portrait (about 3 MB, 3024 × 4032 px):
      </p>
      <ol className={ol}>
        <li>First crop it to 35×45mm proportions — use the <Link href="/tools/image-crop" className="text-accent hover:underline">Crop tool</Link> or make the whole frame with the <Link href="/tools/passport-photo" className="text-accent hover:underline">Passport Photo Maker</Link>.</li>
        <li>Open <Link href="/tools/image-compress-target" className="text-accent hover:underline">Compress Image to Exact Size</Link>, drop the photo in, and pick the <strong className="text-foreground">50 KB</strong> preset (or type any exact target).</li>
        <li>The tool searches encoder quality automatically and, if quality alone cannot reach the target, applies at most one downscale — then reports honestly: “reached 47 KB of 50 KB” or “closest achievable”, so you are never guessing.</li>
        <li>Download the JPEG. Check the file in Finder or Explorer: size and dimensions, both visible before you upload.</li>
      </ol>
      <p className={prose}>
        Two details worth knowing: if your source is a PNG or has transparency, the compressor composites onto white and exports JPEG/WebP — keep JPEG if the portal validation names it explicitly. And compression happens in a Web Worker on your machine; the photo is never uploaded to DevBench or anyone else.
      </p>

      <h2 className={h2}>Strip the metadata too</h2>
      <p className={prose}>
        Phone photos carry EXIF: camera model, timestamps, sometimes GPS coordinates. It does not affect validation, but it does travel with your photo into a government database. The <Link href="/tools/remove-image-metadata" className="text-accent hover:underline">Strip EXIF tool</Link> shows what is attached (including a prominent GPS row) and removes it by re-encoding — a ten-second habit worth building before any upload.
      </p>

      <h2 className={h2}>If it still gets rejected</h2>
      <ul className={ul}>
        <li>Over the limit but the photo is already small → lower quality further; the validator counts bytes, not pixels.</li>
        <li>Rejected for “dimensions” not “size” → compressing changed nothing there; resize to the exact pixel spec with <Link href="/tools/image-resize-units" className="text-accent hover:underline">Resize in mm/px</Link>.</li>
        <li>Portal says “invalid file” → some old portals reject WebP and modern JPEG encodings; re-export plain JPEG.</li>
      </ul>
      <p className={prose}>
        Full dimension and size specs for each Indian portal are in the{" "}
        <Link href="/blog/government-form-photo-specs-india" className="text-accent hover:underline">photo &amp; signature specs cheat sheet</Link>.
      </p>
    </div>
  );
}

function SignatureSizeForOnlineForms() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        The signature box on Indian online forms is surprisingly standardized — and surprisingly strict. Exam portals (SSC, UPSC, banking and insurance recruitment) almost universally want your signature scanned into a tiny file: typically around 60 × 20 mm at 300 DPI, under 10–20 KB. Here is the spec, the math, and how to produce one without owning a scanner.
      </p>

      <h2 className={h2}>The standard sizes</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Spec</th>
            <th className={th}>Print size</th>
            <th className={th}>Pixels @ 300 DPI</th>
            <th className={th}>Common use</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Standard</td><td className={td}>60 × 20 mm</td><td className={td}>709 × 236 px</td><td className={td}>SSC, most exam forms</td></tr>
          <tr><td className={td}>Compact</td><td className={td}>50 × 20 mm</td><td className={td}>591 × 236 px</td><td className={td}>Some banking portals</td></tr>
          <tr><td className={td}>Narrow</td><td className={td}>70 × 15 mm</td><td className={td}>827 × 177 px</td><td className={td}>Wide signature boxes</td></tr>
          <tr><td className={td}>Pixel-specified</td><td className={td}>—</td><td className={td}>140 × 60 px</td><td className={td}>IBPS/SBI-style uploads</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        File-size limits are the other half of the spec: signatures are usually capped at 10–20 KB. A signature is mostly flat white with thin strokes, so it compresses extremely well — the challenge is keeping the strokes crisp at those sizes, which is why a clean 300 DPI source matters more than pixel count.
      </p>

      <h2 className={h2}>Rules that get signatures rejected</h2>
      <ul className={ul}>
        <li><strong className="text-foreground">Photographing the signature at an angle</strong> — perspective makes strokes thin and uneven; validators and exam hall staff both compare it against your live signature.</li>
        <li><strong className="text-foreground">Signatures that overflow the box</strong> — strokes touching the border crop badly after resizing.</li>
        <li><strong className="text-foreground">Wrong ink colour</strong> — most forms specify black or blue-black ink on white; a few accept blue. Check the notification.</li>
        <li><strong className="text-foreground">Inconsistent versions</strong> — use one master signature across every form; exam verification compares them later.</li>
      </ul>

      <h2 className={h2}>Option A: draw it digitally (no scanner needed)</h2>
      <p className={prose}>
        The DevBench <Link href="/tools/signature-maker" className="text-accent hover:underline">Signature Maker</Link> lets you draw with a mouse, trackpad, or finger, with stroke smoothing — or type it in a handwriting font if you prefer a clean look. The size presets are exact at 300 DPI: Standard 60×20mm = 709 × 236 px, Compact 50×20mm, Narrow 70×15mm, plus a custom option for portal-specific pixel counts. It trims the transparent margin by default (so no wasted white space pushes strokes out of frame) and exports a transparent PNG. Everything runs in the browser — your signature is not a document you want sitting on a stranger’s server.
      </p>

      <h2 className={h2}>Option B: scan a paper signature properly</h2>
      <ol className={ol}>
        <li>Sign once on plain white paper with a pen you actually use. Do it in one take — pick the version with even pressure.</li>
        <li>Scan or photograph it <strong className="text-foreground">straight on</strong>, at 300 DPI or higher, filling the frame horizontally.</li>
        <li>Crop tightly with the <Link href="/tools/image-crop" className="text-accent hover:underline">Crop tool</Link>, leaving a small even margin.</li>
        <li>Compress to the portal limit with <Link href="/tools/image-compress-target" className="text-accent hover:underline">Compress to Exact Size</Link> — target 10 or 15 KB.</li>
      </ol>
      <p className={prose}>
        For offline forms that need photo and signature together on one page, build the sheet with <Link href="/tools/image-to-pdf" className="text-accent hover:underline">Image to PDF</Link>. Related reading: the{" "}
        <Link href="/blog/passport-photo-size-for-online-forms" className="text-accent hover:underline">passport photo size guide</Link> covers the other half of every form, and the{" "}
        <Link href="/blog/government-form-photo-specs-india" className="text-accent hover:underline">specs cheat sheet</Link> lists the numbers per portal.
      </p>
    </div>
  );
}

function GovernmentFormPhotoSpecsIndia() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every Indian government portal publishes its own photo and signature specification, and no two agree exactly. This page collects the commonly published numbers in one table, gives you the conversion math once, and shows a single workflow that satisfies any of them. Specs are summarised from public notifications — portals revise limits between recruitment cycles, so always verify against the latest official advertisement before submitting.
      </p>

      <h2 className={h2}>The cheat sheet</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Portal / form</th>
            <th className={th}>Photo spec</th>
            <th className={th}>Signature spec</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Passport (Passport Seva)</td><td className={td}>35 × 45 mm, JPEG, commonly 20–200 KB</td><td className={td}>Not uploaded (collected at PSK)</td></tr>
          <tr><td className={td}>SSC (CGL, CHSL, MTS…)</td><td className={td}>3.5 × 4.5 cm, JPEG, 20–50 KB</td><td className={td}>6 × 2 cm scanned, 10–20 KB</td></tr>
          <tr><td className={td}>IBPS / SBI / banking</td><td className={td}>~200 × 230 px, 20–50 KB</td><td className={td}>~140 × 60 px, 10–20 KB</td></tr>
          <tr><td className={td}>UPSC (CDS, NDA, CSE)</td><td className={td}>Passport size (35 × 45 mm), usually under ~100 KB</td><td className={td}>Varies by application</td></tr>
          <tr><td className={td}>Income tax portal</td><td className={td}>Commonly ~200 × 230 px, small JPEG</td><td className={td}>Scan as specified in the form</td></tr>
          <tr><td className={td}>Aadhaar updates</td><td className={td}>Recent photo, portal-enforced limit</td><td className={td}>—</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Notice the pattern: <strong className="text-foreground">35 × 45 mm</strong> is the physical standard almost everywhere, and the file limits cluster around 20–50 KB for photos and 10–20 KB for signatures. If you keep compliant masters of both, you only ever need to re-export, never re-shoot.
      </p>

      <h2 className={h2}>The conversion math, once</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`pixels = millimetres ÷ 25.4 × DPI

35 × 45 mm @ 300 DPI = 413 × 531 px   (print-safe master)
35 × 45 mm @  96 DPI = 132 × 170 px   (screen uploads)
60 × 20 mm @ 300 DPI = 709 × 236 px   (signature master)
200 × 230 px @  96 DPI ≈ 53 × 61 mm   (portal pixel specs)`}
      </pre>
      <p className={prose}>
        When a portal specifies pixels, it almost always means 96-DPI screen units — that is why “200 × 230 px” looks nothing like a millimetre spec. Keep 300 DPI masters and downscale; never upscale.
      </p>

      <h2 className={h2}>One workflow for any portal</h2>
      <ol className={ol}>
        <li><strong className="text-foreground">Make the master photo.</strong> <Link href="/tools/passport-photo" className="text-accent hover:underline">Passport Photo Maker</Link> — 35×45mm preset, white background fill, 300 DPI. Also exports an A4 cut sheet if you need printed copies.</li>
        <li><strong className="text-foreground">Make the master signature.</strong> <Link href="/tools/signature-maker" className="text-accent hover:underline">Signature Maker</Link> — draw or type, 60×20mm @ 300 DPI, trimmed, transparent.</li>
        <li><strong className="text-foreground">Resize for the portal.</strong> <Link href="/tools/image-resize-units" className="text-accent hover:underline">Resize in mm/px</Link> — type the exact pixel target (e.g. 200 × 230) with aspect lock off if the portal demands those exact numbers.</li>
        <li><strong className="text-foreground">Hit the KB limit.</strong> <Link href="/tools/image-compress-target" className="text-accent hover:underline">Compress to Exact Size</Link> — enter the portal’s number (30 KB, 50 KB) and get a file that lands under it and reports the final size honestly.</li>
        <li><strong className="text-foreground">Strip EXIF before uploading.</strong> <Link href="/tools/remove-image-metadata" className="text-accent hover:underline">Strip EXIF</Link> removes camera and GPS data in one pass.</li>
      </ol>
      <p className={prose}>
        Every step runs in your browser — no account, no upload, no photo of you sitting on a file-sharing server. That matters more here than anywhere: these are identity documents in progress.
      </p>

      <h2 className={h2}>The rejection checklist</h2>
      <ul className={ul}>
        <li>File size over the stated KB limit — the most common failure by far.</li>
        <li>Wrong dimensions: a 2×2in US photo on a 35×45mm form, or vice versa.</li>
        <li>Blur — from low resolution or upscaling; always start from a 300 DPI source.</li>
        <li>Background not plain, or a visible border/shadow around the crop.</li>
        <li>Signature photographed at an angle, or strokes touching the box edge.</li>
        <li>Format mismatches: portal demands JPEG, you sent WebP or PNG.</li>
      </ul>
      <p className={prose}>
        Deeper dives: <Link href="/blog/passport-photo-size-for-online-forms" className="text-accent hover:underline">passport photo sizes by country</Link>,{" "}
        <Link href="/blog/compress-photo-under-50kb-for-forms" className="text-accent hover:underline">compressing photos under 50 KB</Link>, and{" "}
        <Link href="/blog/signature-size-for-online-forms" className="text-accent hover:underline">the 60×20mm signature standard</Link>.
      </p>
    </div>
  );
}

function HttpStatusCodesExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every API response, every page load, every failed deploy comes down to a three-digit number. HTTP status codes look like trivia until you are debugging a production incident at 2 AM and the difference between a <code className={code}>502</code> and a <code className={code}>504</code> tells you which service to restart. This is the working set of codes that actually show up in logs, plus the ones that quietly change how browsers and caches treat your site.
      </p>

      <h2 className={h2}>The five classes, in one glance</h2>
      <p className={prose}>
        The first digit is the category. <strong>1xx</strong> is informational (rare in practice, mostly protocol upgrades like <code className={code}>101 Switching Protocols</code> for WebSockets). <strong>2xx</strong> means success. <strong>3xx</strong> means the resource lives somewhere else, or has not changed. <strong>4xx</strong> means the client sent something wrong. <strong>5xx</strong> means the server failed. If you remember nothing else: 4xx is your caller's fault, 5xx is yours.
      </p>

      <h2 className={h2}>2xx — success is not always 200</h2>
      <p className={prose}>
        <code className={code}>200 OK</code> covers most responses, but three others carry real meaning:
      </p>
      <ul className={ul}>
        <li><code className={code}>201 Created</code> — the correct response to a POST that makes a new resource. Return it with a <code className={code}>Location</code> header pointing at the new resource. Clients that poll for creation depend on this.</li>
        <li><code className={code}>204 No Content</code> — success with an empty body. Ideal for DELETE endpoints and fire-and-forget updates. Sending a 200 with <code className={code}>{`{}`}</code> instead forces clients to parse a meaningless payload.</li>
        <li><code className={code}>206 Partial Content</code> — the server honored a <code className={code}>Range</code> request. This is what makes resumable downloads and video scrubbing work; if you serve large files, check that your CDN passes it through.</li>
      </ul>

      <h2 className={h2}>3xx — the redirect codes that change SEO and caching</h2>
      <p className={prose}>
        <code className={code}>301 Moved Permanently</code> tells browsers and search engines the old URL is gone forever; Google transfers ranking signals to the target. <code className={code}>302 Found</code> is a temporary move and passes nothing. Sending a 302 when you mean 301 is one of the most common silent SEO bugs — the old URL keeps competing with the new one in search results.
      </p>
      <p className={prose}>
        <code className={code}>307</code> and <code className={code}>308</code> are the strict modern versions: unlike 301/302, they forbid changing the request method, so a POST stays a POST. Use <code className={code}>308 Permanent Redirect</code> for API endpoint migrations where a method flip would break clients.
      </p>
      <p className={prose}>
        <code className={code}>304 Not Modified</code> is the quiet performance win. When a browser revalidates with <code className={code}>If-None-Match</code> or <code className={code}>If-Modified-Since</code> and your ETag or timestamp still matches, a 304 sends no body at all. On repeat visits this is the difference between transferring 200 KB and transferring 200 bytes.
      </p>

      <h2 className={h2}>4xx — client errors, and the two everyone confuses</h2>
      <p className={prose}>
        <code className={code}>401 Unauthorized</code> means "you are not authenticated" — no valid credentials were presented. <code className={code}>403 Forbidden</code> means "I know who you are, and you are not allowed." Returning 403 for a logged-out user sends them in circles; returning 401 when permissions are the problem sends them to re-login for no reason. The names are misleading (401 should have been called Unauthenticated), but the distinction matters for client retry logic.
      </p>
      <ul className={ul}>
        <li><code className={code}>400 Bad Request</code> — malformed syntax; the request could not be parsed at all.</li>
        <li><code className={code}>404 Not Found</code> — no resource at this URL. For APIs, also correct when the ID does not exist; do not return 200 with an error body.</li>
        <li><code className={code}>409 Conflict</code> — the request collides with current state, like creating a username that exists or editing a stale version of a record.</li>
        <li><code className={code}>413 Payload Too Large</code> — body exceeds the server limit; check nginx <code className={code}>client_max_body_size</code> and your platform's cap before blaming app code.</li>
        <li><code className={code}>415 Unsupported Media Type</code> — wrong <code className={code}>Content-Type</code>, usually JSON sent as form data or vice versa.</li>
        <li><code className={code}>422 Unprocessable Content</code> — syntactically valid JSON that fails validation. Preferred over 400 for field-level errors in modern APIs.</li>
        <li><code className={code}>429 Too Many Requests</code> — rate limited. Always pair it with a <code className={code}>Retry-After</code> header so well-behaved clients back off instead of hammering.</li>
      </ul>

      <h2 className={h2}>5xx — server errors, and which service to blame</h2>
      <p className={prose}>
        <code className={code}>500 Internal Server Error</code> is the generic "code threw an exception." <code className={code}>502 Bad Gateway</code> means a proxy (nginx, a load balancer, Cloudflare) got an invalid response from the upstream — the app server answered badly or crashed mid-response. <code className={code}>503 Service Unavailable</code> means the server is alive but refusing work: overload, maintenance mode, or a deploy in progress; send <code className={code}>Retry-After</code> with it. <code className={code}>504 Gateway Timeout</code> means the proxy waited and the upstream never answered — the request is probably still running somewhere.
      </p>
      <p className={prose}>
        The practical split: 502 says "the upstream talked nonsense," 504 says "the upstream said nothing." If you see 504s during traffic spikes, look at slow queries and worker pools, not crashes.
      </p>

      <h2 className={h2}>Quick reference: the 15 codes worth memorizing</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Code</th>
            <th className={th}>Name</th>
            <th className={th}>What it means in practice</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>200</code></td><td className={td}>OK</td><td className={td}>Standard success with a body</td></tr>
          <tr><td className={td}><code className={code}>201</code></td><td className={td}>Created</td><td className={td}>POST made a new resource; check Location header</td></tr>
          <tr><td className={td}><code className={code}>204</code></td><td className={td}>No Content</td><td className={td}>Success, nothing to return</td></tr>
          <tr><td className={td}><code className={code}>301</code></td><td className={td}>Moved Permanently</td><td className={td}>URL is gone for good; SEO transfers</td></tr>
          <tr><td className={td}><code className={code}>304</code></td><td className={td}>Not Modified</td><td className={td}>Cache is fresh; no body sent</td></tr>
          <tr><td className={td}><code className={code}>308</code></td><td className={td}>Permanent Redirect</td><td className={td}>301 that keeps the request method</td></tr>
          <tr><td className={td}><code className={code}>400</code></td><td className={td}>Bad Request</td><td className={td}>Unparseable request syntax</td></tr>
          <tr><td className={td}><code className={code}>401</code></td><td className={td}>Unauthorized</td><td className={td}>Not logged in (or bad credentials)</td></tr>
          <tr><td className={td}><code className={code}>403</code></td><td className={td}>Forbidden</td><td className={td}>Logged in, but not allowed</td></tr>
          <tr><td className={td}><code className={code}>404</code></td><td className={td}>Not Found</td><td className={td}>No resource at this URL</td></tr>
          <tr><td className={td}><code className={code}>409</code></td><td className={td}>Conflict</td><td className={td}>Collides with current state</td></tr>
          <tr><td className={td}><code className={code}>422</code></td><td className={td}>Unprocessable Content</td><td className={td}>Valid JSON, failed validation</td></tr>
          <tr><td className={td}><code className={code}>429</code></td><td className={td}>Too Many Requests</td><td className={td}>Rate limited; respect Retry-After</td></tr>
          <tr><td className={td}><code className={code}>502</code></td><td className={td}>Bad Gateway</td><td className={td}>Upstream sent an invalid response</td></tr>
          <tr><td className={td}><code className={code}>503</code></td><td className={td}>Service Unavailable</td><td className={td}>Overloaded or in maintenance</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>A debugging habit that pays off</h2>
      <p className={prose}>
        When an integration fails, read the status code before the error message. The code tells you whose problem it is and whether a retry will help: 4xx means fix the request (retrying unchanged is pointless), 429 means retry later with backoff, 5xx means retry soon but alert if it persists. Half of API debugging is just honoring that split.
      </p>
      <p className={prose}>
        Need the full list, searchable, with what triggers each code and when to use it? Our <Link href="/tools/http-status-reference" className="text-accent hover:underline">HTTP Status Reference</Link> covers every code from 100 to 599, free and in your browser.
      </p>
      <p className={prose}>
        Related reading: <Link href="/blog/jwt-explained" className="text-accent hover:underline">how JWT authentication works</Link> (the source of many 401s),{" "}
        <Link href="/blog/common-json-errors" className="text-accent hover:underline">the JSON mistakes behind most 400s</Link>, and{" "}
        <Link href="/blog/url-encoding-explained" className="text-accent hover:underline">URL encoding</Link> for the 414s and malformed-query 400s.
      </p>
    </div>
  );
}

function DnsRecordTypesExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        DNS is the phone book of the internet, but the "phone book" metaphor hides the part that actually bites developers: there is no single record per domain, there are a dozen record types, each with its own rules. Misconfigure a CNAME at your apex and email breaks. Set the wrong TTL before a migration and users see the old server for hours. This is the working guide to the record types you will actually touch, what breaks when you get them wrong, and how to check any of them in seconds.
      </p>

      <h2 className={h2}>A and AAAA — the address records</h2>
      <p className={prose}>
        The <code className={code}>A</code> record maps a name to an IPv4 address (<code className={code}>93.184.216.34</code>); the <code className={code}>AAAA</code> record does the same for IPv6. These are the only records that point directly at a server. Everything else either aliases to a name that eventually resolves to an A/AAAA record, or carries metadata.
      </p>
      <p className={prose}>
        Practical notes: you can have multiple A records for one name (round-robin load distribution — clients pick one, roughly at random). And when you move hosts, the A record is what you change; everything about "DNS propagation" is really about how long caches keep the old A record answer, which brings us to TTL below.
      </p>

      <h2 className={h2}>CNAME — the alias, with one hard rule</h2>
      <p className={prose}>
        A <code className={code}>CNAME</code> says "this name is just another name for that name" — <code className={code}>www.example.com</code> → <code className={code}>example.com</code>, or <code className={code}>app.example.com</code> → <code className={code}>my-app.vercel.app</code>. The resolver follows the chain until it hits an A or AAAA record.
      </p>
      <p className={prose}>
        <strong>The hard rule: a CNAME cannot coexist with any other record type at the same name.</strong> This is why you cannot put a CNAME at your apex (bare domain): the apex must have SOA and NS records, so a CNAME there is illegal. Providers work around this with proprietary flattening (Cloudflare calls it CNAME flattening, Route53 calls them alias records) that resolves the target and serves the result as synthetic A records. If your apex "CNAME" works, that is what is happening underneath.
      </p>

      <h2 className={h2}>MX — where your email goes</h2>
      <p className={prose}>
        <code className={code}>MX</code> records name the mail servers that accept email for your domain, each with a priority number — lower wins, and the others are fallbacks. Two things trip people up: MX targets must be hostnames, not IP addresses, and those hostnames must themselves have A/AAAA records (a MX pointing at a CNAME is technically allowed but widely discouraged because it doubles lookups). If email suddenly stops after a DNS change, check MX first — it often gets clobbered when someone recreates the zone file.
      </p>

      <h2 className={h2}>TXT — the junk drawer that runs security</h2>
      <p className={prose}>
        <code className={code}>TXT</code> records hold arbitrary strings, and an entire ecosystem grew up inside them:
      </p>
      <ul className={ul}>
        <li><strong>SPF</strong> — which servers may send email as your domain (<code className={code}>v=spf1 include:_spf.google.com ~all</code>)</li>
        <li><strong>DKIM</strong> — the public key recipients use to verify your mail signatures</li>
        <li><strong>DMARC</strong> — what recipients should do when SPF or DKIM fails</li>
        <li><strong>Verification</strong> — proving domain ownership to Google Search Console, Microsoft, Stripe, and everyone else ("add this TXT record")</li>
      </ul>
      <p className={prose}>
        One domain can have many TXT records, and order does not matter. The classic mistake is creating a second SPF record instead of merging includes into the existing one — two SPF records make both invalid, and your email deliverability silently degrades.
      </p>

      <h2 className={h2}>NS and SOA — who is in charge</h2>
      <p className={prose}>
        <code className={code}>NS</code> records delegate a zone to nameservers; they are set at your registrar and inside the zone itself. Changing hosts or moving to Cloudflare means changing NS at the registrar, and the old and new nameservers must serve the same records during the transition or things flap. <code className={code}>SOA</code> (Start of Authority) is the zone's metadata record: primary nameserver, admin contact, and the serial number secondary servers use to know when to re-sync. You rarely edit SOA by hand, but its refresh/retry/expire timers explain why some secondaries lag hours behind.
      </p>

      <h2 className={h2}>TTL — the number that decides how fast changes apply</h2>
      <p className={prose}>
        Every record carries a TTL in seconds: how long resolvers may cache the answer. A TTL of 3600 means your change can take an hour to be visible everywhere; 86400 means a day. <strong>Before any migration, lower the TTL to 300 a day ahead</strong>, make the change, verify, then raise it back. Forgetting this is the difference between a 5-minute cutover and a day of "it works for me but not for the client."
      </p>

      <h2 className={h2}>Quick reference</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Type</th>
            <th className={th}>Holds</th>
            <th className={th}>Watch out for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>A</code></td><td className={td}>IPv4 address</td><td className={td}>Multiple records = round-robin</td></tr>
          <tr><td className={td}><code className={code}>AAAA</code></td><td className={td}>IPv6 address</td><td className={td}>Missing AAAA on an IPv6-only host = unreachable</td></tr>
          <tr><td className={td}><code className={code}>CNAME</code></td><td className={td}>Alias to another name</td><td className={td}>Illegal at the apex; cannot coexist with other records</td></tr>
          <tr><td className={td}><code className={code}>MX</code></td><td className={td}>Mail servers + priority</td><td className={td}>Target must be a hostname with an A record</td></tr>
          <tr><td className={td}><code className={code}>TXT</code></td><td className={td}>Arbitrary strings</td><td className={td}>Two SPF records invalidate both</td></tr>
          <tr><td className={td}><code className={code}>NS</code></td><td className={td}>Authoritative nameservers</td><td className={td}>Keep old and new serving during moves</td></tr>
          <tr><td className={td}><code className={code}>SOA</code></td><td className={td}>Zone metadata + serial</td><td className={td}>Timers explain secondary lag</td></tr>
          <tr><td className={td}><code className={code}>SRV</code></td><td className={td}>Service host + port</td><td className={td}>Used by SIP, XMPP, Minecraft, not web</td></tr>
          <tr><td className={td}><code className={code}>CAA</code></td><td className={td}>Which CAs may issue certs</td><td className={td}>A wrong CAA blocks certificate issuance</td></tr>
          <tr><td className={td}><code className={code}>PTR</code></td><td className={td}>Reverse: IP → name</td><td className={td}>Set at the IP owner, not your DNS provider</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Debugging in the real world</h2>
      <p className={prose}>
        When something DNS-shaped breaks, work the chain: query the record, then query it against a specific resolver (<code className={code}>dig example.com A @1.1.1.1</code>), then against the authoritative nameserver (<code className={code}>dig example.com A @ns1.yourhost.com</code>). If the authoritative answer is right but the resolver answer is stale, you are waiting on TTL. If the authoritative answer is wrong, the problem is your zone file, and no amount of waiting fixes it.
      </p>
      <p className={prose}>
        No terminal handy? Our <Link href="/tools/dns-lookup" className="text-accent hover:underline">DNS Lookup</Link> tool queries A, AAAA, MX, TXT, CNAME, NS, and SOA for any domain via DNS-over-HTTPS, straight from your browser — handy on a phone mid-incident.
      </p>
      <p className={prose}>
        Related reading: <Link href="/blog/http-status-codes-explained" className="text-accent hover:underline">HTTP status codes</Link> for the layer above DNS,{" "}
        <Link href="/blog/url-encoding-explained" className="text-accent hover:underline">URL encoding</Link> for what happens to hostnames and query strings, and{" "}
        <Link href="/blog/unix-timestamps-explained" className="text-accent hover:underline">Unix timestamps</Link> for the TTL and SOA timer math.
      </p>
    </div>
  );
}

function CurlCheatSheet() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        curl is the HTTP client that is already installed on your machine, your CI runner, your Docker image, and the server you just SSH'd into. It is also the format every API's documentation secretly uses: when a doc shows you a request, it shows you a curl command. This cheat sheet covers the flags you will actually use, the ones that save you during debugging, and the shell traps that make curl look broken when it is not.
      </p>

      <h2 className={h2}>The anatomy: method, header, body</h2>
      <p className={prose}>
        Three flags cover most requests: <code className={code}>-X</code> sets the method, <code className={code}>-H</code> adds a header, <code className={code}>-d</code> attaches a body.
      </p>
      <p className={prose}>
        <code className={code}>{"curl -X POST -H \"Content-Type: application/json\" -d '{\"name\":\"ada\"}' https://api.example.com/users"}</code>
      </p>
      <p className={prose}>
        Two things to know. First, <code className={code}>-d</code> implies POST, so <code className={code}>-X POST</code> is redundant there; you only need <code className={code}>-X</code> for PUT, PATCH, and DELETE. Second, <code className={code}>-d</code> does not set a Content-Type for you: it defaults to <code className={code}>application/x-www-form-urlencoded</code>, which is why APIs reject JSON bodies sent without the header.
      </p>

      <h2 className={h2}>GET requests with query strings</h2>
      <p className={prose}>
        Never hand-assemble query strings. Use <code className={code}>-G</code> with <code className={code}>--data-urlencode</code> and curl encodes each parameter correctly:
      </p>
      <p className={prose}>
        <code className={code}>curl -G https://api.example.com/search --data-urlencode "q=hello world" --data-urlencode "lang=en"</code>
      </p>
      <p className={prose}>
        This produces <code className={code}>?q=hello%20world&lang=en</code>. Spaces, ampersands, and non-ASCII text are handled for you. If you paste a raw query string into the URL instead, quote the whole URL or the shell will split it at the <code className={code}>&</code> and run half your request as a background job.
      </p>

      <h2 className={h2}>Sending JSON the short way</h2>
      <p className={prose}>
        Since curl 7.82, <code className={code}>--json</code> bundles the three flags a JSON POST needs: it sets the Content-Type and Accept headers and attaches the body.
      </p>
      <p className={prose}>
        <code className={code}>{"curl --json '{\"name\":\"ada\"}' https://api.example.com/users"}</code>
      </p>
      <p className={prose}>
        To send a JSON file instead of an inline string, use <code className={code}>--json @payload.json</code>. The <code className={code}>@</code> prefix reads from a file with <code className={code}>-d</code> too, but <code className={code}>--json</code> gets the headers right in one step.
      </p>

      <h2 className={h2}>Forms and file uploads</h2>
      <p className={prose}>
        HTML-style form posts use <code className={code}>-d</code> with <code className={code}>key=value</code> pairs (repeat the flag for each field). Multipart uploads, the kind with files, use <code className={code}>-F</code>:
      </p>
      <p className={prose}>
        <code className={code}>curl -F "file=@report.pdf" -F "title=Q3 report" https://api.example.com/upload</code>
      </p>
      <p className={prose}>
        <code className={code}>-F</code> builds a proper multipart/form-data request; <code className={code}>-d @file</code> sends the raw file bytes as the whole body, which is what you want for a plain PUT of a file to signed storage URLs. Mixing them up is a classic source of "the server says my file is empty."
      </p>

      <h2 className={h2}>Auth patterns</h2>
      <ul className={ul}>
        <li><strong>Basic auth:</strong> <code className={code}>-u username:password</code> (prompts for the password if you write <code className={code}>-u username</code>, keeping it out of your shell history)</li>
        <li><strong>Bearer tokens:</strong> <code className={code}>-H "Authorization: Bearer $TOKEN"</code>, with the token in an environment variable so it never lands in the command itself</li>
        <li><strong>API keys:</strong> usually just a header, <code className={code}>-H "X-API-Key: ..."</code></li>
        <li><strong>Cookies:</strong> <code className={code}>-c jar.txt</code> saves cookies from a response, <code className={code}>-b jar.txt</code> sends them on the next request; use both together to stay logged in across a scripted session</li>
      </ul>

      <h2 className={h2}>Seeing what actually happened</h2>
      <p className={prose}>
        When a request misbehaves, three flags tell you everything. <code className={code}>-i</code> includes the response headers (status line, cookies, caching) above the body. <code className={code}>-v</code> shows the full conversation: the exact request curl sent, TLS details, and every response header. And <code className={code}>-w</code> prints timing and status after the body:
      </p>
      <p className={prose}>
        <code className={code}>{"curl -s -o /dev/null -w \"%{http_code} %{time_total}s\\n\" https://api.example.com/health"}</code>
      </p>
      <p className={prose}>
        That last one is the uptime-check pattern: discard the body, print just the status code and total time. Pair <code className={code}>-s</code> (silent) with <code className={code}>-S</code> (show errors) as <code className={code}>-sS</code> in scripts so progress noise disappears but real failures still surface.
      </p>

      <h2 className={h2}>Downloads that behave</h2>
      <p className={prose}>
        <code className={code}>-o name.zip</code> saves to a filename you choose; <code className={code}>-O</code> keeps the server's filename. <code className={code}>-L</code> follows redirects, and you almost always want it for downloads, since most file hosts 302 to a CDN. <code className={code}>--fail</code> (or <code className={code}>-f</code>) makes curl exit non-zero on HTTP errors instead of happily saving an HTML error page as your download. A resumable download adds <code className={code}>-C -</code>, which picks up where the previous attempt stopped.
      </p>
      <p className={prose}>
        The working download incantation: <code className={code}>curl -fLO --retry 3 -C - https://example.com/big.tar.gz</code>
      </p>

      <h2 className={h2}>The quoting trap</h2>
      <p className={prose}>
        Most "curl is broken" reports are shell quoting. Single quotes protect everything but cannot contain a single quote; double quotes allow <code className={code}>$VARIABLE</code> expansion but also let the shell eat backticks and <code className={code}>!</code> in interactive shells. A JSON body with a variable in it needs the hybrid: <code className={code}>{"-d '{\"name\":\"'\"$NAME\"'\"}'"}</code>, or better, build the body with a tool like jq. On Windows, cmd.exe does not understand single quotes at all: use double quotes outside and escape the inner ones.
      </p>
      <p className={prose}>
        And a word on <code className={code}>-k</code> (<code className={code}>--insecure</code>): it disables certificate verification. Fine against your own staging box with a self-signed cert, never fine as a permanent fix. If you need it in production, the real problem is a missing or misconfigured certificate.
      </p>

      <h2 className={h2}>Quick reference</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Flag</th>
            <th className={th}>Does</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}><code className={code}>-X PUT</code></td><td className={td}>Set the HTTP method</td></tr>
          <tr><td className={td}><code className={code}>-H "K: V"</code></td><td className={td}>Add a request header (repeatable)</td></tr>
          <tr><td className={td}><code className={code}>-d data</code></td><td className={td}>Request body; implies POST; <code className={code}>@file</code> reads a file</td></tr>
          <tr><td className={td}><code className={code}>--json data</code></td><td className={td}>JSON body with correct headers in one flag</td></tr>
          <tr><td className={td}><code className={code}>-G --data-urlencode</code></td><td className={td}>Build an encoded query string for GET</td></tr>
          <tr><td className={td}><code className={code}>-F field=@file</code></td><td className={td}>Multipart form upload</td></tr>
          <tr><td className={td}><code className={code}>-u user:pass</code></td><td className={td}>Basic auth</td></tr>
          <tr><td className={td}><code className={code}>-b / -c jar</code></td><td className={td}>Send / save cookies</td></tr>
          <tr><td className={td}><code className={code}>-i / -v</code></td><td className={td}>Show response headers / full debug trace</td></tr>
          <tr><td className={td}><code className={code}>-sS</code></td><td className={td}>Quiet but still show errors</td></tr>
          <tr><td className={td}><code className={code}>-o / -O</code></td><td className={td}>Save body to named / server-named file</td></tr>
          <tr><td className={td}><code className={code}>-L</code></td><td className={td}>Follow redirects</td></tr>
          <tr><td className={td}><code className={code}>--fail</code></td><td className={td}>Exit non-zero on HTTP errors</td></tr>
          <tr><td className={td}><code className={code}>-C -</code></td><td className={td}>Resume an interrupted download</td></tr>
          <tr><td className={td}><code className={code}>-w format</code></td><td className={td}>Print status, timing, sizes after the body</td></tr>
          <tr><td className={td}><code className={code}>--retry 3</code></td><td className={td}>Retry transient failures</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Putting it together: an API test in one line</h2>
      <p className={prose}>
        <code className={code}>{"curl -sS --fail --json '{\"email\":\"ada@example.com\"}' https://api.example.com/users | jq .id"}</code>
      </p>
      <p className={prose}>
        Quiet unless something fails, non-zero exit when the API returns an error, JSON headers handled, and the response piped into jq for the one field you care about. This pattern drops straight into CI scripts and health checks.
      </p>
      <p className={prose}>
        When your query strings get complicated, our <Link href="/tools/url-encode" className="text-accent hover:underline">URL Encoder</Link> shows exactly how each character encodes, useful for checking what curl will send. Related reading: <Link href="/blog/http-status-codes-explained" className="text-accent hover:underline">HTTP status codes</Link> for reading the responses, <Link href="/blog/url-encoding-explained" className="text-accent hover:underline">URL encoding</Link> for the percent-encoding rules, and <Link href="/blog/dns-record-types-explained" className="text-accent hover:underline">DNS record types</Link> for when curl cannot resolve the host at all.
      </p>
    </div>
  );
}

function GitRebaseVsMergeExplained() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every team eventually has the argument: should feature branches merge or rebase onto main? The honest answer is that both are right, for different jobs. Merge preserves history exactly as it happened. Rebase rewrites history into a straight line. The trouble starts when someone rebases a branch other people have pulled, or merges everything and turns the log into spaghetti. This guide explains what each one actually does to your commits, when to use which, and the one rule that keeps rebase safe.
      </p>

      <h2 className={h2}>What a merge really does</h2>
      <p className={prose}>
        <code className={code}>git merge feature</code> takes the two branch tips and their common ancestor and creates a <strong>merge commit</strong> with two parents. Nothing that already existed changes: every commit keeps its original hash, author, and timestamp. The history is a faithful record, including the fact that work happened in parallel.
      </p>
      <p className={prose}>
        The cost is shape. On a busy repo where everyone merges their feature branches into main, the log becomes a braid of crossing lines, and <code className={code}>git log</code> fills up with "Merge branch 'x' into main" commits that carry no information. <code className={code}>git log --first-parent</code> helps, but the underlying graph is still noisy.
      </p>

      <h2 className={h2}>What a rebase really does</h2>
      <p className={prose}>
        <code className={code}>git rebase main</code> takes your branch's commits, temporarily sets them aside, fast-forwards your branch to main's tip, then <strong>replays your commits one by one on top</strong>. Each replayed commit is a new commit: same changes and same message, but a new hash and a new committer date. When it finishes, your branch looks like you started from the latest main all along.
      </p>
      <p className={prose}>
        The payoff is a linear history: every feature lands as a clean sequence of commits, <code className={code}>git log</code> reads like a changelog, and <code className={code}>git bisect</code> works without navigating merge commits. The danger is exactly the thing that makes it work: it rewrites commits.
      </p>

      <h2 className={h2}>The golden rule of rebase</h2>
      <p className={prose}>
        <strong>Never rebase commits that exist anywhere outside your local repo.</strong> If you pushed a branch and a teammate pulled it, rebasing it gives the same logical commits new hashes. Their copy and yours now disagree about history, and the next pull merges the old and new versions together, duplicating every commit. This is the accident that gives rebase its scary reputation.
      </p>
      <p className={prose}>
        The safe scope for rebase is work only you have: your local branch, or a feature branch that is genuinely yours alone. If you do rebase a branch you already pushed, the push needs <code className={code}>--force-with-lease</code>, which refuses to overwrite the remote if someone else added commits since your last fetch. Plain <code className={code}>--force</code> skips that check; there is almost never a reason to use it.
      </p>

      <h2 className={h2}>A practical workflow that uses both</h2>
      <p className={prose}>
        The common pattern in teams that like clean history:
      </p>
      <ul className={ul}>
        <li><strong>While you work:</strong> rebase your feature branch onto main regularly (<code className={code}>git fetch && git rebase origin/main</code>) so it stays current and conflicts arrive in small, understandable doses.</li>
        <li><strong>Before opening the PR:</strong> optionally <code className={code}>git rebase -i</code> to squash fixup commits, so reviewers see the story, not your typos.</li>
        <li><strong>Landing the PR:</strong> merge it (or squash-merge, which is a different beast: GitHub builds one new commit from the whole branch) so the main branch records when the feature actually landed.</li>
        <li><strong>On shared long-lived branches</strong> (main, release branches): merge only. Rebase never touches these.</li>
      </ul>

      <h2 className={h2}>Conflicts: the real difference in feel</h2>
      <p className={prose}>
        With a merge you resolve every conflict <strong>once</strong>, in the merge commit. With a rebase you resolve conflicts <strong>per replayed commit</strong>, in the order they were written. If three of your commits all touch the same lines that changed on main, you may resolve the same hunk three times, but each resolution is small and sits next to the commit that caused it. <code className={code}>git rerere</code> (reuse recorded resolution) remembers how you resolved a conflict and applies it automatically next time; turn it on if you rebase often.
      </p>
      <p className={prose}>
        Mid-rebase you have three exits: fix and <code className={code}>git rebase --continue</code>, skip the commit with <code className={code}>--skip</code>, or bail out entirely with <code className={code}>git rebase --abort</code>, which puts your branch back exactly as it was. Abort is the feature that makes rebasing safe to learn on.
      </p>

      <h2 className={h2}>Interactive rebase in three commands</h2>
      <p className={prose}>
        <code className={code}>git rebase -i HEAD~5</code> opens the last five commits in your editor. Change <code className={code}>pick</code> to <code className={code}>reword</code> to fix a message, <code className={code}>squash</code> to fold a commit into the one above it, or <code className={code}>drop</code> to delete it. Save and git rewrites the sequence. This is how "wip", "fix", "actually fix" becomes one presentable commit, and it only touches commits that are already yours.
      </p>

      <h2 className={h2}>Quick reference</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Question</th>
            <th className={th}>Merge</th>
            <th className={th}>Rebase</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Rewrites existing commits?</td><td className={td}>Never</td><td className={td}>Yes (new hashes)</td></tr>
          <tr><td className={td}>History shape</td><td className={td}>True graph, can get noisy</td><td className={td}>Linear, reads like a changelog</td></tr>
          <tr><td className={td}>Safe on shared branches?</td><td className={td}>Yes</td><td className={td}>No, never</td></tr>
          <tr><td className={td}>Conflict resolution</td><td className={td}>Once, at the merge</td><td className={td}>Per replayed commit</td></tr>
          <tr><td className={td}>Undo path</td><td className={td}>Revert the merge commit</td><td className={td}><code className={code}>--abort</code> mid-way, reflog after</td></tr>
          <tr><td className={td}>Best for</td><td className={td}>Landing PRs, shared branches</td><td className={td}>Updating and cleaning your own branch</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>When it goes wrong anyway</h2>
      <p className={prose}>
        If you rebased something you should not have, or lost a commit in an interactive rebase, <code className={code}>git reflog</code> is the safety net: it records everywhere HEAD has been, including the state before the rebase. Find the pre-rebase entry and <code className={code}>git reset --hard</code> to it. Commits are almost never truly lost; they are just unreferenced for a while.
      </p>
      <p className={prose}>
        Ever wondered what those commit hashes actually are? Our <Link href="/tools/hash-generator" className="text-accent hover:underline">Hash Generator</Link> shows the SHA family git uses, and <Link href="/blog/sha256-vs-md5-hash-functions" className="text-accent hover:underline">SHA-256 vs MD5</Link> explains why git moved to SHA-256. Related reading: the <Link href="/blog/curl-cheat-sheet" className="text-accent hover:underline">curl cheat sheet</Link> for the CLI commands that pair with git in daily work, and <Link href="/blog/semantic-versioning-explained" className="text-accent hover:underline">semantic versioning</Link> for what a clean history should produce at release time.
      </p>
    </div>
  );
}


function WebsocketVsPolling() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        HTTP has one awkward limitation: the server can never start the conversation. Every response needs a request first. That works fine for pages and APIs, but the moment you build a live dashboard, a chat, a multiplayer game, or a "someone is typing" indicator, you need the server to push news to the client the instant it happens. There are four ways people solve this: short polling, long polling, Server-Sent Events, and WebSocket. This guide explains how each one actually works, what it costs, and how to choose.
      </p>

      <h2 className={h2}>Short polling: ask over and over</h2>
      <p className={prose}>
        Short polling is the brute-force answer: the client fires a request every few seconds and asks "anything new?". Most of the time the answer is no.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`setInterval(async () => {
  const res = await fetch("/api/messages");
  const messages = await res.json();
  render(messages);
}, 5000);`}
      </pre>
      <p className={prose}>
        It is simple, stateless, and works through every proxy and firewall on earth. The cost is waste: if updates arrive once a minute and you poll every 5 seconds, roughly 11 out of 12 requests return nothing. Each one still pays the full price of connection setup, TLS, authentication, and a database query. Multiply by a few thousand connected users and you are running a self-inflicted DDoS for data that has not changed.
      </p>
      <p className={prose}>
        Updates also arrive late by up to the poll interval, and every client sees them at a different moment. For a notification badge, fine. For a stock ticker, unusable.
      </p>

      <h2 className={h2}>Long polling: ask, then wait</h2>
      <p className={prose}>
        Long polling flips the timing. The client sends a request and the server <strong>holds it open</strong> instead of answering immediately. When new data arrives, the server finally responds; the client processes it and immediately opens the next request. If nothing happens within a timeout (usually 30-60 seconds), the server responds empty and the client reconnects.
      </p>
      <p className={prose}>
        Now every response carries real news, and latency drops to near zero because a request is always parked on the server waiting. The costs move server-side: each waiting client ties up a connection (and on naive stacks, a thread or worker), and you need careful timeout handling so load balancers do not kill the parked request early. It also still creates a fresh HTTP request per message burst, so chatty streams are inefficient. Long polling was the backbone of early web chat and still survives as a fallback in libraries like Socket.IO.
      </p>

      <h2 className={h2}>Server-Sent Events: a one-way firehose</h2>
      <p className={prose}>
        Server-Sent Events (SSE) are the underused middle option. The client opens one ordinary HTTP request and the server never finishes it: it keeps the response open and streams events down as text, one <code className={code}>data:</code> block at a time. The browser's <code className={code}>EventSource</code> API handles parsing and, crucially, <strong>reconnects automatically</strong> with the last event ID.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const source = new EventSource("/api/stock-feed");
source.onmessage = (event) => {
  const tick = JSON.parse(event.data);
  updatePrice(tick);
};`}
      </pre>
      <p className={prose}>
        SSE is just HTTP, so it works with standard proxies, auth headers are tricky but cookies work, and it needs no special server framework. Its limits: it is strictly server-to-client (the client talks back over ordinary fetch calls), it is text-only, and browsers cap HTTP/1.1 connections per domain (six), which a few open SSE streams can eat into. For feeds, notifications, live logs, and progress bars, SSE is often the right answer and far simpler than WebSocket.
      </p>

      <h2 className={h2}>WebSocket: a real two-way channel</h2>
      <p className={prose}>
        WebSocket is a different protocol that starts life as HTTP. The client sends a normal request with an <code className={code}>Upgrade: websocket</code> header; if the server agrees, it replies <code className={code}>101 Switching Protocols</code> and the TCP connection stops speaking HTTP at all. From then on both sides send lightweight frames whenever they want, in either direction, with a few bytes of overhead per message instead of full HTTP headers.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`GET /chat HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=`}
      </pre>
      <p className={prose}>
        The browser side is a small API:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`const ws = new WebSocket("wss://example.com/chat");

ws.onopen = () => ws.send(JSON.stringify({ type: "join", room: "general" }));
ws.onmessage = (event) => showMessage(JSON.parse(event.data));
ws.onclose = () => scheduleReconnect(); // sockets do not reconnect on their own`}
      </pre>
      <p className={prose}>
        A minimal server with the <code className={code}>ws</code> package in Node:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });
wss.on("connection", (socket) => {
  socket.on("message", (data) => {
    // broadcast to everyone else
    wss.clients.forEach((client) => client.send(data.toString()));
  });
});`}
      </pre>
      <p className={prose}>
        Note <code className={code}>wss://</code> in the client URL: it is the TLS version, and you should treat plain <code className={code}>ws://</code> as development-only, exactly like HTTP vs HTTPS.
      </p>

      <h2 className={h2}>Side by side</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}></th>
            <th className={th}>Short polling</th>
            <th className={th}>Long polling</th>
            <th className={th}>SSE</th>
            <th className={th}>WebSocket</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Direction</td><td className={td}>Client pulls</td><td className={td}>Client pulls</td><td className={td}>Server pushes</td><td className={td}>Both ways</td></tr>
          <tr><td className={td}>Latency</td><td className={td}>Up to the interval</td><td className={td}>Near zero</td><td className={td}>Near zero</td><td className={td}>Near zero</td></tr>
          <tr><td className={td}>Overhead per message</td><td className={td}>Full HTTP request</td><td className={td}>Full HTTP request per burst</td><td className={td}>Tiny text frame</td><td className={td}>A few bytes</td></tr>
          <tr><td className={td}>Auto-reconnect</td><td className={td}>N/A (always retries)</td><td className={td}>You build it</td><td className={td}>Built in</td><td className={td}>You build it</td></tr>
          <tr><td className={td}>Binary data</td><td className={td}>Yes</td><td className={td}>Yes</td><td className={td}>No (text only)</td><td className={td}>Yes</td></tr>
          <tr><td className={td}>Proxy/firewall friendly</td><td className={td}>Perfectly</td><td className={td}>Mostly</td><td className={td}>Mostly</td><td className={td}>Sometimes blocked</td></tr>
          <tr><td className={td}>Server complexity</td><td className={td}>None</td><td className={td}>Moderate</td><td className={td}>Low</td><td className={td}>Highest</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>How to choose</h2>
      <ul className={ul}>
        <li><strong>Updates every minute or more, one screen, low stakes:</strong> short polling. An interval fetch behind <code className={code}>setInterval</code> or SWR/React Query's <code className={code}>refetchInterval</code> is boring and correct. Do not over-engineer.</li>
        <li><strong>Server-to-client stream only</strong> (feeds, notifications, live logs, progress): SSE. One endpoint, automatic reconnection, plain HTTP infrastructure.</li>
        <li><strong>Both sides talk frequently</strong> (chat, collaborative editing, multiplayer, live cursors): WebSocket. The bidirectional, low-overhead channel is what it was built for.</li>
        <li><strong>Must work through hostile corporate proxies, or as a fallback:</strong> long polling, or let Socket.IO negotiate for you (it starts on long polling and upgrades to WebSocket when it can).</li>
      </ul>

      <h2 className={h2}>The gotchas that bite in production</h2>
      <p className={prose}>
        <strong>Idle timeouts kill connections.</strong> Load balancers and proxies (nginx, Cloudflare, AWS ALB) close connections that look idle, often after 60 seconds. Send a ping/heartbeat every 20-30 seconds, or your "real-time" channel silently dies whenever traffic pauses.
      </p>
      <p className={prose}>
        <strong>WebSocket does not reconnect.</strong> Networks drop, laptops sleep, mobile radios switch towers. Implement reconnect with exponential backoff and jitter, and replay any state the client missed while it was gone. SSE does this for you; WebSocket does not.
      </p>
      <p className={prose}>
        <strong>Auth happens at the handshake.</strong> A WebSocket connection is authenticated once, at the HTTP upgrade request, usually with a cookie or a short-lived token in the query string. If the session expires at 2 PM, the open socket does not notice. Decide how your server handles expiry mid-connection.
      </p>
      <p className={prose}>
        <strong>Scaling past one server is a design problem.</strong> With polling, any server can answer any request. With WebSocket or SSE, the connection lives on one specific server: you need sticky sessions at the load balancer, and a pub/sub layer (Redis, NATS, Kafka) so a message produced on server A reaches clients connected to server B. Plan for this before launch day, not after.
      </p>
      <p className={prose}>
        <strong>Test the HTTP side too.</strong> The upgrade request, your SSE endpoint, and your auth callback are all ordinary HTTP. The <Link href="/blog/http-status-codes-explained" className="text-accent hover:underline">HTTP status codes guide</Link> covers the responses you will see while debugging, including the 101 upgrade, and the <Link href="/blog/curl-cheat-sheet" className="text-accent hover:underline">curl cheat sheet</Link> shows how to probe those endpoints directly (<code className={code}>curl -N</code> keeps an SSE stream open so you can watch events arrive). When your events are JSON, our <Link href="/tools/json-formatter" className="text-accent hover:underline">JSON Formatter</Link> makes raw frames readable, and <Link href="/blog/jwt-explained" className="text-accent hover:underline">JWT explained</Link> covers the tokens most teams use to authenticate the handshake.
      </p>
    </div>
  );
}


function CorsExplainedForDevelopers() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Every web developer meets the same red console message: <em>Access to fetch at 'https://api.example.com' from origin 'http://localhost:3000' has been blocked by CORS policy.</em> The reflex is to search for a browser flag or a proxy that makes it go away. Resist it. CORS is a conversation between the browser and the server, and the only real fix is on the server side. This guide explains what the browser is actually enforcing, when the preflight OPTIONS request fires, the exact headers that fix each failure, and the mistakes that make CORS errors look like something they are not.
      </p>

      <h2 className={h2}>Why the browser blocks you at all</h2>
      <p className={prose}>
        Your browser sends your cookies with every request to a domain, automatically. That ambient authority is what keeps you logged in, and it is exactly what makes cross-site requests dangerous: without a rule, any page you open could quietly call your bank's API as you. The <strong>same-origin policy</strong> says a page may read responses only from its own origin, where an origin is the triple of scheme, host, and port. <code className={code}>https://app.example.com</code> and <code className={code}>https://api.example.com</code> are different origins. So are <code className={code}>http</code> vs <code className={code}>https</code>, and <code className={code}>:3000</code> vs <code className={code}>:8080</code>.
      </p>
      <p className={prose}>
        CORS (Cross-Origin Resource Sharing) is the controlled exception: the server tells the browser which other origins may read its responses. The key mental model: <strong>the request usually happens; the browser blocks your code from reading the response.</strong> That is why the API works in curl and Postman but fails in the browser, and why the server log shows the request arriving.
      </p>

      <h2 className={h2}>Simple requests vs the preflight</h2>
      <p className={prose}>
        Requests that a plain HTML form could already make (GET, HEAD, POST with <code className={code}>text/plain</code>, <code className={code}>application/x-www-form-urlencoded</code>, or <code className={code}>multipart/form-data</code>, and only safelisted headers) go straight out as "simple" requests. The browser attaches an <code className={code}>Origin</code> header and checks the response for permission afterwards.
      </p>
      <p className={prose}>
        Anything more interesting triggers a <strong>preflight</strong>: the browser first sends an OPTIONS request asking permission. Preflights fire when you use:
      </p>
      <ul className={ul}>
        <li>Methods beyond GET/HEAD/POST: <code className={code}>PUT</code>, <code className={code}>PATCH</code>, <code className={code}>DELETE</code></li>
        <li><code className={code}>Content-Type: application/json</code> — this alone is why every JSON API call preflights</li>
        <li>Custom headers, most commonly <code className={code}>Authorization</code> (so every Bearer-token call preflights too)</li>
      </ul>
      <p className={prose}>
        The preflight asks: may this origin use this method with these headers? The server answers with <code className={code}>Access-Control-Allow-Origin</code>, <code className={code}>Access-Control-Allow-Methods</code>, and <code className={code}>Access-Control-Allow-Headers</code>. Only if the answer covers the real request does the browser send it.
      </p>

      <h2 className={h2}>The server-side fix, header by header</h2>
      <p className={prose}>
        An Express example that covers the common cases:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`app.use((req, res, next) => {
  const allowed = ["https://app.example.com", "http://localhost:3000"];
  const origin = req.headers.origin;
  if (allowed.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin); // echo, never "*"
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Max-Age", "86400"); // cache the preflight for a day
  if (req.method === "OPTIONS") return res.sendStatus(204); // answer preflights here
  next();
});`}
      </pre>
      <ul className={ul}>
        <li><code className={code}>Access-Control-Allow-Origin</code> — the one required header. An exact origin, or <code className={code}>*</code> for genuinely public APIs. When you echo the requesting origin from an allowlist, also send <code className={code}>Vary: Origin</code> so caches do not serve one origin's answer to another.</li>
        <li><code className={code}>Access-Control-Allow-Methods</code> / <code className={code}>Access-Control-Allow-Headers</code> — preflight answers. List what you actually support; <code className={code}>Content-Type, Authorization</code> covers most JSON APIs.</li>
        <li><code className={code}>Access-Control-Max-Age</code> — lets the browser cache the preflight so it does not OPTIONS before every call.</li>
        <li><code className={code}>Access-Control-Allow-Credentials: true</code> — required if the frontend sends cookies or uses <code className={code}>credentials: "include"</code>. With credentials, <code className={code}>*</code> is forbidden: the header must name the exact origin. The wildcard-plus-credentials combination is silently rejected and is a classic hour-eater.</li>
        <li><code className={code}>Access-Control-Expose-Headers</code> — by default JS can read only a handful of response headers. If your API returns pagination in <code className={code}>X-Total-Count</code> or tokens in a custom header, expose them explicitly.</li>
      </ul>

      <h2 className={h2}>The client side is one line</h2>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// cookie-based session: opt in on BOTH sides
const res = await fetch("https://api.example.com/me", {
  credentials: "include",
});

// token-based: the Authorization header triggers a preflight
const res2 = await fetch("https://api.example.com/data", {
  headers: { Authorization: "Bearer " + token },
});`}
      </pre>
      <p className={prose}>
        There is no CORS "mode" you set on fetch to get permission. <code className={code}>mode: "no-cors"</code> does not bypass the policy; it tells the browser to send the request and hand you back an opaque, unreadable response. It exists for things like analytics pings, and it is never the answer for an API you need to read.
      </p>

      <h2 className={h2}>Mistakes that waste hours</h2>
      <ul className={ul}>
        <li><strong>Fixing the happy path only.</strong> If your error handler returns a 500 without the CORS headers, the browser reports a CORS failure and hides the real error. Put the headers on every response, including errors and 404s. Half of all "random CORS errors in production" are unhandled 500s.</li>
        <li><strong>Thinking CORS protects the server.</strong> It does not. curl, Postman, and every server-to-server call ignore it completely. CORS only governs what browsers let page JavaScript read. Rate limiting, auth, and CSRF tokens are still your job.</li>
        <li><strong>Routing through a public CORS proxy.</strong> Services that fetch the API for you and add permissive headers "work" in demos, but you are sending your users' data and tokens through a stranger's server, and production apps that depend on them break the day the proxy rate-limits or shuts down. Use a dev-only proxy you control instead.</li>
        <li><strong>Wildcard with credentials.</strong> As above: <code className={code}>Access-Control-Allow-Origin: *</code> plus <code className={code}>Allow-Credentials: true</code> is rejected by every browser. Echo the exact origin.</li>
        <li><strong>Preflight answered by the wrong layer.</strong> With nginx or a CDN in front, make sure OPTIONS actually reaches (or is answered by) something that returns the headers. A preflight that hits a static-file rule and returns 405 fails the whole request.</li>
      </ul>

      <h2 className={h2}>Local development without the pain</h2>
      <p className={prose}>
        The clean dev fix is a proxy on the dev server: Vite and the Next.js rewrites config forward <code className={code}>/api/*</code> to the real backend, so the browser only ever talks to one origin and CORS never enters the picture. This mirrors production when the API and app sit behind the same domain, which is the most robust setup of all.
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
{`// vite.config.ts
export default {
  server: {
    proxy: { "/api": "https://api.example.com" },
  },
};`}
      </pre>

      <h2 className={h2}>Error message to fix, quickly</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Console says</th>
            <th className={th}>Actual cause</th>
            <th className={th}>Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>No 'Access-Control-Allow-Origin' header</td><td className={td}>Server did not send the header (or the response was an error page without it)</td><td className={td}>Add the header on every response, errors included</td></tr>
          <tr><td className={td}>Request header field authorization is not allowed</td><td className={td}>Preflight answer missing <code className={code}>Authorization</code></td><td className={td}>Add it to <code className={code}>Access-Control-Allow-Headers</code></td></tr>
          <tr><td className={td}>Method PUT is not allowed</td><td className={td}>Preflight answer missing the method</td><td className={td}>Add it to <code className={code}>Access-Control-Allow-Methods</code></td></tr>
          <tr><td className={td}>Credential is not supported if the CORS header is '*'</td><td className={td}>Wildcard origin plus credentials</td><td className={td}>Echo the exact origin instead of <code className={code}>*</code></td></tr>
          <tr><td className={td}>CORS error but curl works fine</td><td className={td}>Normal: curl ignores CORS</td><td className={td}>Debug in the browser's Network tab, inspect the OPTIONS response</td></tr>
          <tr><td className={td}>Worked yesterday, fails after deploy</td><td className={td}>New error page or proxy layer lost the headers</td><td className={td}>Check who now answers OPTIONS and error paths</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Debugging methodically</h2>
      <p className={prose}>
        Open the Network tab and find the OPTIONS request, not just the failed one. Its response headers are the server's actual answer; compare them against what your request needs. If OPTIONS never appears, your request was "simple" and the missing header is on the main response. If OPTIONS returns 404/405/500, the preflight is being routed wrong. And if you want to see the raw exchange without the browser, the <Link href="/blog/curl-cheat-sheet" className="text-accent hover:underline">curl cheat sheet</Link> covers <code className={code}>curl -v -X OPTIONS -H "Origin: ..."</code> for simulating a preflight from the terminal.
      </p>
      <p className={prose}>
        Related reading: <Link href="/blog/http-status-codes-explained" className="text-accent hover:underline">HTTP status codes</Link> for the 204 your preflight should return and the 500s that masquerade as CORS errors, and <Link href="/blog/jwt-explained" className="text-accent hover:underline">JWT explained</Link> for the Authorization header pattern that triggers preflights on every authenticated call. When the JSON finally comes through, our <Link href="/tools/json-formatter" className="text-accent hover:underline">JSON Formatter</Link> makes the response readable.
      </p>
    </div>
  );
}

function AddSubtractDaysFromDate() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        &quot;Add 30 days to this date&quot; sounds like the simplest programming task there is, until January 31 meets February, or a daylight saving weekend quietly turns a day into 23 hours. Most wrong answers in date code come from three traps. Here is what they are, and the order of operations that avoids them.
      </p>

      <h2 className={h2}>Trap 1: a day is not 86,400 seconds</h2>
      <p className={prose}>
        The classic shortcut is <code className={code}>date + n * 24 * 60 * 60 * 1000</code>. That works for exact timestamps, but not for calendar dates. On the day clocks spring forward, a calendar day has 23 hours; on the day they fall back, 25. Add 86,400,000 milliseconds to the morning of a transition day and you land at 09:00 or 11:00, and a <code className={code}>getDate()</code> call can now read the wrong day.
      </p>
      <p className={prose}>
        Calendar arithmetic sidesteps this by moving the date fields instead of the clock: advance the day-of-month and let the month and year roll over. The time of day stays put, and the date you read back is the date you expected.
      </p>

      <h2 className={h2}>Trap 2: months have different lengths</h2>
      <p className={prose}>
        Add one month to January 31 and there is no February 31. Two conventions exist:
      </p>
      <ul className={ul}>
        <li><strong>Clamping:</strong> the result snaps to the last day of the shorter month, so January 31 + 1 month = February 28 (February 29 in a leap year). This is what <code className={code}>relativedelta</code> in Python and most calendar libraries do.</li>
        <li><strong>Rolling:</strong> the extra days spill into the next month, so January 31 + 1 month = March 2 or 3. Raw JavaScript <code className={code}>setMonth()</code> does this by default.</li>
      </ul>
      <p className={prose}>
        Neither is wrong, but mixing them inside one system is. The <Link href="/date-calculator" className="text-accent hover:underline">date calculator</Link> clamps month overflow, so the answer to &quot;January 31 plus one month&quot; is the last day of February, never a date in March.
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Start</th>
            <th className={th}>Change</th>
            <th className={th}>Result</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>January 31, 2026</td><td className={td}>+ 1 month</td><td className={td}>February 28, 2026 (clamped)</td></tr>
          <tr><td className={td}>January 31, 2024</td><td className={td}>+ 1 month</td><td className={td}>February 29, 2024 (leap year)</td></tr>
          <tr><td className={td}>March 31, 2026</td><td className={td}>- 1 month</td><td className={td}>February 28, 2026 (clamped)</td></tr>
          <tr><td className={td}>December 15, 2026</td><td className={td}>+ 90 days</td><td className={td}>March 15, 2027</td></tr>
        </tbody>
      </table>

      <h2 className={h2}>Trap 3: leap years make a &quot;year&quot; variable</h2>
      <p className={prose}>
        A year is 365 or 366 days, so year arithmetic has the same edge case as months, once every four years: February 29 plus one year has no exact answer. Libraries disagree here too. Some clamp to February 28; the DevBench calculator rolls forward to March 1, matching what JavaScript does natively. If your system has a rule for this case, write it down, because finance and legal code will eventually hit it.
      </p>

      <h2 className={h2}>The order that keeps it sane</h2>
      <p className={prose}>
        When a change mixes units, apply calendar units before day units: years, then months (with clamping), then weeks and days. The order matters because months are not a fixed number of days. &quot;One month and 30 days from January 31&quot; gives a different answer depending on whether the month or the days are added first, and the calendar-first order is the one most people mean.
      </p>

      <h2 className={h2}>In JavaScript</h2>
      <p className={prose}>
        The same pattern the calculator uses, in a few lines:
      </p>
      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">{`function shiftDate(start, { years = 0, months = 0, weeks = 0, days = 0 }) {
  const d = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  d.setFullYear(d.getFullYear() + years);
  const origDay = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < origDay) d.setDate(0); // clamp month overflow
  d.setDate(d.getDate() + weeks * 7 + days);
  return d;
}`}</pre>
      <p className={prose}>
        Working with instants rather than calendar dates, or across time zones, is a different problem. Use a timestamp library and read our guides to <Link href="/blog/unix-timestamps-explained" className="text-accent hover:underline">Unix timestamps</Link> and <Link href="/blog/timezones-dst-for-developers" className="text-accent hover:underline">time zones and DST</Link> first.
      </p>

      <h2 className={h2}>Try it</h2>
      <p className={prose}>
        The <Link href="/date-calculator" className="text-accent hover:underline">date calculator</Link> adds or subtracts years, months, weeks and days from any date and shows the weekday of the result, using the clamping rules above. To count the gap between two dates instead, use <Link href="/tools/days-between-dates" className="text-accent hover:underline">Days Between Dates</Link>; to skip weekends, the <Link href="/tools/business-day-calculator" className="text-accent hover:underline">Business Day Calculator</Link>; and to see which week of the year a date falls in, the <Link href="/tools/week-number-calculator" className="text-accent hover:underline">Week Number Calculator</Link>. Everything runs in your browser, and nothing you type is sent to a server.
      </p>
    </div>
  );
}

function MergeImagesSideBySide() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Before-and-after photos, price comparisons, a receipt next to the invoice, four screenshots stitched into one strip: combining pictures into a single image is one of those jobs that comes up constantly, and most online tools make you upload your photos to a server to do it. Here is how to pick the right layout, what to watch for with mixed sizes, and which output format to choose.
      </p>

      <h2 className={h2}>Pick the layout for the job</h2>
      <p className={prose}>
        Three layouts cover almost every case:
      </p>
      <ul className={ul}>
        <li><strong className="text-foreground">Side by side (horizontal)</strong> for comparisons: before/after edits, two product options, a screenshot next to the real page. Readers scan left to right, so put the &quot;before&quot; or the reference image first.</li>
        <li><strong className="text-foreground">Stacked (vertical)</strong> for sequences: a chat conversation, a long receipt, or steps of a process. Vertical strips also survive social feeds better, because the combined image stays narrow enough to read on a phone.</li>
        <li><strong className="text-foreground">Grid (two columns)</strong> when you have three or more photos of equal weight: a set of product shots, event photos, or a small portfolio. Two columns keep every image large enough to see detail.</li>
      </ul>

      <h2 className={h2}>What happens when the photos are different sizes</h2>
      <p className={prose}>
        Real photo sets are never uniform: one is 4000×3000 from a phone, another is a 1200×800 screenshot. A merger has to normalise them somehow, and the rule decides whether faces look stretched or tiny. The <Link href="/tools/image-merger" className="text-accent hover:underline">image merger</Link> scales proportionally, never stretches, and follows one rule per layout:
      </p>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Layout</th>
            <th className={th}>Normalising rule</th>
            <th className={th}>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Side by side</td><td className={td}>Every image is scaled to the height of the tallest one</td><td className={td}>3000px-tall photo + 800px-tall screenshot: both end up 3000px tall</td></tr>
          <tr><td className={td}>Stacked</td><td className={td}>Every image is scaled to the width of the widest one</td><td className={td}>4000px-wide photo + 1200px-wide screenshot: both end up 4000px wide</td></tr>
          <tr><td className={td}>Grid</td><td className={td}>Each image is scaled to its column&apos;s width; each row takes the tallest scaled height</td><td className={td}>A wide banner and a square icon in one row: the row is as tall as the scaled banner</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Scaling up the smallest image keeps the strip even, but it can enlarge a low-resolution screenshot until it looks soft. If one image is much smaller than the rest, either accept the softness or resize the big ones down first with the <Link href="/tools/image-resizer" className="text-accent hover:underline">image resizer</Link>, which also keeps the merged file smaller.
      </p>

      <h2 className={h2}>Gap and background colour</h2>
      <p className={prose}>
        The gap is the space between images, in pixels (8px by default). The background colour fills that gap and everything else the photos do not cover, including the transparent areas of any PNG you merge. That means the merged file is never transparent: pick white for documents and print, or a dark colour when the strip will sit on a dark website or slide.
      </p>

      <h2 className={h2}>PNG, JPEG or WebP for the merged file</h2>
      <table className={table}>
        <thead>
          <tr>
            <th className={th}>Format</th>
            <th className={th}>Best for</th>
            <th className={th}>Watch out for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>PNG</td><td className={td}>Screenshots, text, line art, anything with sharp edges</td><td className={td}>Largest files; no quality setting, it is always lossless</td></tr>
          <tr><td className={td}>JPEG</td><td className={td}>Photos and collages where file size matters</td><td className={td}>Blurs fine text at low quality; use the quality slider (0.92 is a good default)</td></tr>
          <tr><td className={td}>WebP</td><td className={td}>The middle ground: smaller than PNG, cleaner than JPEG at the same size</td><td className={td}>Some older tools cannot open it</td></tr>
        </tbody>
      </table>
      <p className={prose}>
        Rule of thumb: screenshots and receipts go out as PNG, photo collages as JPEG or WebP. If the merged PNG comes out too big for a form or email, run it through the <Link href="/tools/image-compressor" className="text-accent hover:underline">image compressor</Link> or convert it with the <Link href="/tools/image-format-converter" className="text-accent hover:underline">format converter</Link> instead of re-merging at a lower quality.
      </p>

      <h2 className={h2}>One hard limit: canvas size</h2>
      <p className={prose}>
        Browsers cap how big a single canvas can be. The merger stops at 16,384 pixels per side and about 50 megapixels in total, because bigger outputs crash tabs. Ten 12-megapixel phone photos side by side would produce a strip roughly 40,000 pixels wide, well past that cap. The fix is to resize the photos first: four 4000×3000 photos shrunk to 1200×900 each merge into a roughly 4800×900 strip that still looks sharp on any screen.
      </p>

      <h2 className={h2}>Try it</h2>
      <p className={prose}>
        The <Link href="/tools/image-merger" className="text-accent hover:underline">image merger</Link> combines two or more PNG, JPEG, WebP, GIF or BMP files side by side, stacked, or in a grid. Drag or use the arrows to reorder, set the gap and background, preview, and download as PNG, JPEG or WebP. To turn the result into a document, the <Link href="/tools/image-to-pdf" className="text-accent hover:underline">image to PDF converter</Link> is one step further. Everything runs in your browser, and your photos are never uploaded to a server.
      </p>
    </div>
  );
}

function GoogleSheetsHabitTracker() {
  return (
    <div className="space-y-4">
      <p className={prose}>
        Most habit apps die in week three.
      </p>

      <p className={prose}>
        Not because you stopped caring. Because opening an app is a decision, and you make it at 11pm when you&apos;re already tired. A spreadsheet you already have open makes it a click.
      </p>

      <p className={prose}>
        I wanted three things: no account, no notifications, no subscription. One action per day. So I built the whole thing in Google Sheets, with one rule that keeps it alive: a single tick has to move everything else by itself.
      </p>

      <p className={prose}>
        Here is the build, in the order that works.
      </p>

      <h2 className={h2}>Why a checkbox and not an X</h2>

      <p className={prose}>
        Select the grid, then Insert &gt; Checkbox. A ticked box holds TRUE. An empty box holds FALSE.
      </p>

      <p className={prose}>
        That matters because a real TRUE is countable. <code className={code}>{"COUNTIF(B6:AF6,TRUE)"}</code> gives you the number of days. An X you type by hand can be x, X, ✓, or a space with a letter in it, and every one of those breaks the count without telling you. A checkbox can&apos;t be typed wrong.
      </p>

      <h2 className={h2}>The build order</h2>

      <p className={prose}>
        Habits tab first. One month tab second. Copy it eleven times. Dashboard last.
      </p>

      <p className={prose}>
        Build the dashboard first and you&apos;ll write every formula twelve times, then rewrite all of them.
      </p>

      <h2 className={h2}>Step 1: the Habits tab</h2>

      <p className={prose}>
        Three columns: the habit, an emoji, and one line on why it matters.
      </p>

      <table className={table}>
        <thead>
          <tr>
            <th className={th}>HABIT</th>
            <th className={th}>EMOJI</th>
            <th className={th}>WHY IT MATTERS</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className={td}>Read 10 pages</td><td className={td}>📖</td><td className={td}>It&apos;s the one thing that slows the day down</td></tr>
          <tr><td className={td}>Stretch for 5 minutes</td><td className={td}>🧘</td><td className={td}>My back decides how the week goes</td></tr>
          <tr><td className={td}>Practise guitar</td><td className={td}>🎸</td><td className={td}>I want to be able to play one song properly</td></tr>
          <tr><td className={td}>No screens after 10</td><td className={td}>📵</td><td className={td}>Sleep is the habit under every other habit</td></tr>
        </tbody>
      </table>

      <p className={prose}>
        The reason column isn&apos;t decoration. In week three you will look at a habit and not remember why you wanted it. One line fixes that.
      </p>

      <p className={prose}>
        Use 15 rows. Name the first 12 and leave three blank at the bottom, so a new habit is a typed name instead of a rebuild.
      </p>

      <p className={prose}>
        This tab is the only place a habit gets named. Every month reads from here, so changing &quot;Stretch&quot; to &quot;Stretch for 5 minutes&quot; updates twelve tabs at once.
      </p>

      <h2 className={h2}>Step 2: one month tab, the skeleton</h2>

      <p className={prose}>
        Put the <Link href="/date-calculator" className="text-accent hover:underline">first of the month</Link> in B2 as a real date, not text. Everything else on the tab points at it.
      </p>

      <p className={prose}>
        Row 4, weekday letters. In B4, then drag right:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF(B$5=\"\",\"\",TEXT($B$2+B$5-1,\"ddd\"))"}</code>
      </pre>

      <p className={prose}>
        Row 5, day numbers. In B5, then drag right across 31 columns:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF(COLUMN()-1<=DAY(EOMONTH($B$2,0)),COLUMN()-1,\"\")"}</code>
      </pre>

      <p className={prose}>
        <code className={code}>{"COLUMN()-1"}</code> gives 1 in column B, 2 in C, and so on, so one formula covers the whole month. <code className={code}>{"EOMONTH($B$2,0)"}</code> returns the last day of that month, so February stops at 28 or 29 and the rest of the row stays empty. That&apos;s what lets one tab be copied twelve times without editing it.
      </p>

      <p className={prose}>
        Rows 6 to 20, the habits. In A6, then drag down:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF(Habits!$A5=\"\",\"\",TRIM(Habits!$B5&\" \"&Habits!$A5))"}</code>
      </pre>

      <p className={prose}>
        That pulls the emoji and the name from the Habits tab, and leaves the row empty where there&apos;s no habit. Blank rows cost nothing.
      </p>

      <p className={prose}>
        Select B6:AF20 and Insert &gt; Checkbox. That&apos;s the grid you&apos;ll use every day.
      </p>

      <p className={prose}>
        Row 21, the mood row. Select it, then Data &gt; Data validation &gt; Dropdown, and add a handful of emojis as the options. A dropdown and not free text, so nothing but an emoji can land in it.
      </p>

      <h2 className={h2}>Step 3: the formulas that make one tick move everything</h2>

      <p className={prose}>
        To the right of the grid, one block per habit row.
      </p>

      <p className={prose}>
        Days ticked, in AG6:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A6=\"\",\"\",COUNTIF($B6:$AF6,TRUE))"}</code>
      </pre>

      <p className={prose}>
        Weekly percentages: paste these five lines into AH6:AL6, one per cell (AH6 through AL6), then fill each column down. Do not drag the first formula across: its columns are fixed.
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A6=\"\",\"\",IFERROR(COUNTIF($B6:$H6,TRUE)/COUNT($B$5:$H$5),\"\"))\n=IF($A6=\"\",\"\",IFERROR(COUNTIF($I6:$O6,TRUE)/COUNT($I$5:$O$5),\"\"))\n=IF($A6=\"\",\"\",IFERROR(COUNTIF($P6:$V6,TRUE)/COUNT($P$5:$V$5),\"\"))\n=IF($A6=\"\",\"\",IFERROR(COUNTIF($W6:$AC6,TRUE)/COUNT($W$5:$AC$5),\"\"))\n=IF($A6=\"\",\"\",IFERROR(COUNTIF($AD6:$AF6,TRUE)/COUNT($AD$5:$AF$5),\"\"))"}</code>
      </pre>

      <p className={prose}>
        These are groups of days 1–7, 8–14, 15–21, 22–28 and 29–31, not <Link href="/tools/week-number-calculator" className="text-accent hover:underline">calendar weeks</Link>. Each divisor counts only actual days in its group. Leave the checkboxes after the last day of shorter months untouched. In a 28-day February, the fifth group is blank; in a 30-day month it divides by two.
      </p>

      <p className={prose}>
        Month percentage, in AM6:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A6=\"\",\"\",IFERROR(COUNTIF($B6:$AF6,TRUE)/COUNT($B$5:$AF$5),\"\"))"}</code>
      </pre>

      <p className={prose}>
        Longest streak in the month, in AN6:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=MAX(SCAN(0,B6:AF6,LAMBDA(a,v,IF(v,a+1,0))))"}</code>
      </pre>

      <p className={prose}>
        SCAN walks the row and keeps a running count, restarting at zero on every empty box. MAX takes the longest run it saw. This needs a Sheets with LAMBDA functions, which any current version has.
      </p>

      <p className={prose}>
        <Link href="/tools/percentage-calc" className="text-accent hover:underline">Month completion</Link>, near the top of the tab:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IFERROR(COUNTIF($B$6:$AF$20,TRUE)/(COUNT($B$5:$AF$5)*COUNTIF($A$6:$A$20,\"?*\")),0)"}</code>
      </pre>

      <p className={prose}>
        The denominator is the real days in the month times the number of named habits. <code className={code}>{"COUNTIF($A$6:$A$20,\"?*\")"}</code> counts only cells with at least one character in them, so the three spare rows don&apos;t drag the percentage down.
      </p>

      <p className={prose}>
        Two helper rows below the mood row, out of the way:
      </p>

      <p className={prose}>
        Row 30, ticks per day: <code className={code}>{"=COUNTIF(B$6:B$20,TRUE)"}</code>
      </p>

      <p className={prose}>
        Row 31, days in a row with anything ticked: <code className={code}>{"=IF(B30>0,1,0)"}</code>, then from C31 onwards <code className={code}>{"=IF(C30>0,B31+1,0)"}</code>
      </p>

      <p className={prose}>
        Back at the top of the tab:
      </p>

      <p className={prose}>
        Days logged: <code className={code}>{"=COUNTIF($B$30:$AF$30,\">0\")"}</code>
      </p>

      <p className={prose}>
        Best streak, in N3: <code className={code}>{"=MAX($B$31:$AF$31)"}</code>
      </p>

      <p className={prose}>
        Two streaks on purpose. The per-habit one tells you which habit is holding. The all-habits one tells you whether the whole system is still alive.
      </p>

      <h2 className={h2}>Step 4: twelve months</h2>

      <p className={prose}>
        Right-click the tab, Duplicate, rename. Change B2 to the first of the new month. The formulas and the checkbox grid come with it and nothing else needs touching.
      </p>

      <p className={prose}>
        Do all twelve before you start ticking. Copying a month you&apos;ve never used is the cheapest way to find the one formula that was quietly hardcoded.
      </p>

      <h2 className={h2}>Step 5: the dashboard</h2>

      <p className={prose}>
        Four cells at the top first.
      </p>

      <p className={prose}>
        Ticks for the year: sum the days-ticked column from all twelve months.
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=SUM('January 2027'!$AG$6:$AG$20,'February 2027'!$AG$6:$AG$20,'March 2027'!$AG$6:$AG$20,'April 2027'!$AG$6:$AG$20,'May 2027'!$AG$6:$AG$20,'June 2027'!$AG$6:$AG$20,'July 2027'!$AG$6:$AG$20,'August 2027'!$AG$6:$AG$20,'September 2027'!$AG$6:$AG$20,'October 2027'!$AG$6:$AG$20,'November 2027'!$AG$6:$AG$20,'December 2027'!$AG$6:$AG$20)"}</code>
      </pre>

      <p className={prose}>
        Habits: <code className={code}>{"=COUNTIF(Habits!$A$5:$A$19,\"?*\")"}</code>
      </p>

      <p className={prose}>
        Year completion: <code className={code}>{"=IFERROR(D5/(365*J5),0)"}</code>, with the ticks in D5 and the habit count in J5. Use 366 in a leap year.
      </p>

      <p className={prose}>
        Best streak: the highest within-month streak of the year. A streak that spans two tabs is not joined here.
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=MAX('January 2027'!$N$3,'February 2027'!$N$3,'March 2027'!$N$3,'April 2027'!$N$3,'May 2027'!$N$3,'June 2027'!$N$3,'July 2027'!$N$3,'August 2027'!$N$3,'September 2027'!$N$3,'October 2027'!$N$3,'November 2027'!$N$3,'December 2027'!$N$3)"}</code>
      </pre>

      <h3 className={h3}>The year at a glance</h3>

      <p className={prose}>
        One row per habit and one column per month. In B9, use this January formula and fill down. For February through December, change the tab name in each column&apos;s first formula before filling down:
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A9=\"\",\"\",'January 2027'!$AM6)"}</code>
      </pre>

      <p className={prose}>
        In N9, calculate Year % as that habit&apos;s ticks across twelve months divided by 365, then fill down. Use 366 in a leap year. These examples assume your tab names are January 2027 through December 2027.
      </p>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A9=\"\",\"\",IFERROR(SUM('January 2027'!AG6,'February 2027'!AG6,'March 2027'!AG6,'April 2027'!AG6,'May 2027'!AG6,'June 2027'!AG6,'July 2027'!AG6,'August 2027'!AG6,'September 2027'!AG6,'October 2027'!AG6,'November 2027'!AG6,'December 2027'!AG6)/365,\"\"))"}</code>
      </pre>

      <p className={prose}>
        Select the twelve month columns, B to M, and use Format &gt; Conditional formatting &gt; Color scale. A habit that&apos;s slipping turns pale long before the number means anything to you.
      </p>

      <h3 className={h3}>The growth column</h3>

      <pre className="bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3">
        <code>{"=IF($A9=\"\",\"\",IF($N9=0,\"·\",IF($N9<0.34,\"🌱\",IF($N9<0.67,\"🌿\",\"🌳\"))))"}</code>
      </pre>

      <p className={prose}>
        Put Year % in column N. This reads the same number a second way. You skim a percentage. You notice a seedling.
      </p>

      <h3 className={h3}>Two charts</h3>

      <p className={prose}>
        Insert &gt; Chart on the month percentages, as a column chart. Insert &gt; Chart on the habit Year % column, as a bar chart. Two is enough: one answers &quot;is this year working&quot;, the other answers &quot;which habit isn&apos;t&quot;.
      </p>

      <h3 className={h3}>The mood overview</h3>

      <p className={prose}>
        One row per month, each cell pulling that day&apos;s emoji out of the month tab. Read down a column and you see a week. Read across and you see the year.
      </p>

      <h2 className={h2}>The things that make it survive week three</h2>

      <p className={prose}>
        <strong className="text-foreground">One action per day.</strong> If a tick needs a second click, it stops happening.
      </p>

      <p className={prose}>
        <strong className="text-foreground">Weekly percentages.</strong> A monthly total hides a lost week. The weekly number is the one that catches you on a Thursday.
      </p>

      <p className={prose}>
        <strong className="text-foreground">The mood row.</strong> Two seconds a day, and it explains the empty weeks later. A bad week with three low emojis is information. A bad week with nothing in it is a mystery.
      </p>

      <p className={prose}>
        <strong className="text-foreground">Freeze the name column and the header rows.</strong> View &gt; Freeze. You&apos;ll be scrolling right by February.
      </p>

      <p className={prose}>
        <strong className="text-foreground">Protect the formula ranges.</strong> Data &gt; Protect sheets and ranges on the percentage and streak columns. One stray keystroke otherwise wipes a column, and you won&apos;t notice until the numbers look odd.
      </p>

      <p className={prose}>
        <strong className="text-foreground">Test it before you trust it.</strong> Tick five boxes in a row and watch what moves: days, week, month, streak, dashboard, chart. If one of them doesn&apos;t move, fix it now. Debugging this in January with an empty sheet takes ten minutes. Debugging it in June with five months of data takes an evening.
      </p>

      <p className={prose}>
        <strong className="text-foreground">Don&apos;t add a 16th habit in February.</strong> Fill one of the three blank rows you left. A row inserted in the middle arrives without the checkboxes and the formulas, and every range around it shifts.
      </p>

      <h2 className={h2}>What it actually costs</h2>

      <p className={prose}>
        A tick a day, and a look on Sunday.
      </p>

      <p className={prose}>
        The sheet won&apos;t make you consistent. It just makes one day&apos;s answer a single click, and refuses to forget the days you&apos;d rather it did.
      </p>
    </div>
  );
}

export const POST_CONTENT: Record<string, React.ReactNode> = {
  "merge-images-side-by-side": <MergeImagesSideBySide />,
  "add-subtract-days-from-date": <AddSubtractDaysFromDate />,
  "cors-explained-for-developers": <CorsExplainedForDevelopers />,
  "websocket-vs-polling": <WebsocketVsPolling />,
  "git-rebase-vs-merge-explained": <GitRebaseVsMergeExplained />,
  "curl-cheat-sheet": <CurlCheatSheet />,
      "dns-record-types-explained": <DnsRecordTypesExplained />,
  "http-status-codes-explained": <HttpStatusCodesExplained />,
  "passport-photo-size-for-online-forms": <PassportPhotoSizeForOnlineForms />,
  "compress-photo-under-50kb-for-forms": <CompressPhotoUnder50KbForForms />,
  "signature-size-for-online-forms": <SignatureSizeForOnlineForms />,
  "government-form-photo-specs-india": <GovernmentFormPhotoSpecsIndia />,
  "choosing-privacy-first-online-developer-tools": <ChoosingPrivacyFirstOnlineDeveloperTools />,
  "browser-code-playground-privacy": <BrowserCodePlaygroundPrivacy />,
  "how-base64-encoding-works-and-when-not-to-use-it": <Base64EncodingExplained />,
  "jwt-security-best-practices-10-things-developers-get-wrong": <JwtSecurityBestPractices />,
  "yaml-vs-json-key-differences-with-real-examples": <YamlVsJsonExplained />,
  "how-to-validate-json-online": <HowToValidateJsonOnline />,
  "jwt-decoder-without-uploading-to-server": <JwtDecoderWithoutUploading />,
  "uuid-vs-ulid-vs-nanoid": <UuidVsUlidVsNanoid />,
  "jwt-explained": <JwtExplained />,
  "px-vs-rem-vs-em": <PxVsRemVsEm />,
  "extract-emails-urls-from-text": <ExtractEmailsUrlsFromText />,
  "json-lines-ndjson-explained": <JsonLinesExplained />,
  "markdown-tables-guide": <MarkdownTablesGuide />,
  "encodeuricomponent-vs-encodeuri": <EncodeUriComponentVsEncodeUri />,
  "common-json-errors": <CommonJsonErrors />,
  "regex-cheat-sheet-javascript": <RegexCheatSheet />,
  "how-to-generate-secure-passwords": <HowToGenerateSecurePasswords />,
  "sha256-vs-md5-hash-functions": <Sha256VsMd5 />,
  "cron-expression-syntax-guide": <CronExpressionSyntaxGuide />,
  "unix-timestamps-explained": <UnixTimestampsExplained />,
  "hex-rgb-hsl-css-colors-explained": <HexRgbHslCssColors />,
  "celsius-to-fahrenheit-converter": <CelsiusToFahrenheit />,
  "morse-code-alphabet-chart": <MorseCodeAlphabetChart />,
  "pythagorean-theorem-examples": <PythagoreanTheoremExamples />,
  "merge-pdf-online": <MergePdfOnline />,
  "image-to-pdf": <ImageToPdfPost />,
  "loan-emi-calculator": <LoanEmiCalculator />,
  "bmi-calculator": <BmiCalculatorPost />,
  "json-to-csv": <JsonToCsvPost />,
  "json-schema-validation": <JsonSchemaValidation />,
  "jsonpath-cheat-sheet": <JsonPathCheatSheet />,
  "url-encoding-explained": <UrlEncodingExplained />,
  "aes-vs-rsa-encryption": <AesVsRsaEncryption />,
  "chmod-permissions-explained": <ChmodPermissionsExplained />,
  "dotenv-best-practices": <DotenvBestPractices />,
  "semantic-versioning-explained": <SemanticVersioningExplained />,
  "sql-formatting-best-practices": <SqlFormattingBestPractices />,
  "markdown-cheat-sheet": <MarkdownCheatSheet />,
  "split-pdf-online": <SplitPdfOnline />,
  "remove-page-from-pdf": <RemovePageFromPdf />,
  "split-pdf-document": <SplitPdfDocument />,
  "timezones-dst-for-developers": <TimezonesDstForDevelopers />,
  "google-sheets-habit-tracker": <GoogleSheetsHabitTracker />,
};
