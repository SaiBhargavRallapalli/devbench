import Link from "next/link";
import { getToolBySlug, CATEGORIES } from "@/lib/tools-registry";
import IqTestContent from "@/components/tools/IqTestContent";
import ToolExtraGuide from "@/components/tools/ToolExtraGuide";

const prose =
  "text-sm text-muted-foreground leading-relaxed";
const h2 =
  "text-base font-semibold text-foreground mt-6 mb-2";
const ul =
  "list-disc list-inside space-y-1 text-sm text-muted-foreground";

function Section({
  children,
  id = "tool-guide",
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      /* aria-label: this section renders OUTSIDE the tool page's <main> (it lives
         in the route layout), so without a name it isn't a landmark and axe's
         region rule flags it. A named <section> maps to role=region. */
      aria-label="Tool guide"
      className="max-w-6xl mx-auto px-4 pb-4 w-full border-t border-border pt-8 mt-2 space-y-3 scroll-mt-24"
    >
      {children}
    </section>
  );
}

const ol = "list-decimal list-inside space-y-1.5 text-sm text-muted-foreground";

/** ~200+ words when no bespoke CONTENT_MAP — matches DevBench tone (browser-first, no signup). */
function ToolFallbackExplainer({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  const cat = CATEGORIES[tool.category];
  const desc =
    tool.description.endsWith(".") || tool.description.endsWith("…")
      ? tool.description
      : `${tool.description}.`;
  return (
    <Section>
      <h2 className={h2}>What {tool.name} does</h2>
      <p className={prose}>
        <strong className="text-foreground">{tool.name}</strong> {desc}{" "}
        It lives in DevBench&apos;s <strong className="text-foreground">{cat.label}</strong> collection — open it in any modern browser with
        JavaScript enabled. There is no install step and no account wall: you get the UI immediately so you can paste input, tweak options,
        and copy output during real debugging sessions.
      </p>
      <p className={prose}>
        Like the rest of DevBench, this workflow runs <strong className="text-foreground">entirely in your browser</strong> by default.
        Your text and files are processed with client-side JavaScript, which means they are not sent to our servers for routine formatting or
        conversion — open DevTools → Network and you should see no upload when you use the core controls. That makes these tools practical for
        internal payloads, configs, and drafts when you want to avoid unnecessary cloud round-trips.
      </p>
      <p className={prose}>
        Start from the controls above: paste or type into the labelled fields, upload when the tool supports files, and watch results update as
        you work. If output looks unexpected, verify encoding (UTF-8), line endings, and whether the tool expects structured input such as JSON,
        YAML, CSV, or hex. Many utilities include copy buttons or downloadable results so you can drop answers straight back into tickets, CI logs,
        or documentation.
      </p>
      <h2 className={h2}>When to use it</h2>
      <ul className={ul}>
        <li>
          Quick one-off checks during development — faster than spinning up a REPL when you only need a transform or sanity check.
        </li>
        <li>
          Sharing your screen: everything stays local to the browser tab so you can demo without pushing sensitive data through a backend.
        </li>
        <li>
          Pairing with related DevBench tools via the &quot;More {cat.label} tools&quot; links when your task spans encoding, parsing, or formatting.
        </li>
        <li>
          Teaching or documentation walkthroughs where readers can reproduce steps without installing CLI tooling first.
        </li>
      </ul>
      <p className={prose}>
        If you need deterministic automation at scale, shell scripts and CI pipelines still win — use DevBench to prototype the transform and
        validate edge cases, then port the same logic into your stack when you are happy with the behaviour.
      </p>
    </Section>
  );
}

function JsonFormatterContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the JSON Formatter</h2>
      <ol className={ol}>
        <li>Paste your JSON into the left panel, or click <strong>Upload</strong> to load a file from disk.</li>
        <li>Syntax errors are highlighted instantly — the error banner shows the exact line and column.</li>
        <li>Click the <strong>Tree</strong> icon to switch to the interactive tree view and explore nested objects by collapsing and expanding nodes.</li>
        <li>Use the toolbar to <strong>Minify</strong>, convert to <strong>YAML / CSV / TypeScript</strong>, or <strong>Diff</strong> two documents.</li>
        <li>Click <strong>Copy</strong> to copy the formatted JSON, or <strong>Download</strong> to save it as a <code className="font-mono text-xs">.json</code> file.</li>
      </ol>
      <h2 className={h2}>What is a JSON Formatter?</h2>
      <p className={prose}>
        A <strong>JSON formatter</strong> (also called a JSON beautifier or JSON
        pretty-printer) takes minified or unreadable JSON and reformats it with
        consistent indentation so humans can read it. Our online JSON formatter
        and validator checks your JSON for syntax errors at the same time —
        unclosed brackets, trailing commas, unquoted keys, and other common
        mistakes are highlighted instantly.
      </p>

      <h2 className={h2}>Common JSON errors this tool catches</h2>
      <ul className={ul}>
        <li>Trailing commas after the last key or array element</li>
        <li>Single-quoted strings instead of double-quoted</li>
        <li>Unquoted object keys (valid in JS, not in JSON)</li>
        <li>Missing or mismatched curly braces and square brackets</li>
        <li>Control characters and unescaped newlines inside strings</li>
        <li>
          Numbers formatted as <code className="font-mono text-xs">NaN</code>,{" "}
          <code className="font-mono text-xs">Infinity</code>, or hex literals
        </li>
      </ul>

      <h2 className={h2}>JSON vs JavaScript object literals</h2>
      <p className={prose}>
        JSON (JavaScript Object Notation) is a strict subset of JavaScript
        syntax. All keys must be double-quoted strings, values can only be
        strings, numbers, booleans, null, arrays, or objects — functions,
        undefined, and symbols are not valid JSON values. This tool validates
        against the{" "}
        <a
          href="https://www.rfc-editor.org/rfc/rfc8259"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="text-accent hover:underline"
        >
          RFC 8259
        </a>{" "}
        standard, not loose JavaScript object parsing.
      </p>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/json-diff" className="text-accent hover:underline">
          JSON Diff
        </Link>
        {", "}
        <Link href="/yaml" className="text-accent hover:underline">
          JSON → YAML
        </Link>
        {", "}
        <Link
          href="/tools/json-to-typescript"
          className="text-accent hover:underline"
        >
          JSON → TypeScript
        </Link>
        .
      </p>
    </Section>
  );
}

function Base64EncodeContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Base64 Encoder</h2>
      <ol className={ol}>
        <li>Type or paste text into the input field — the Base64 output appears in real time on the right.</li>
        <li>Toggle <strong>URL-safe (Base64URL)</strong> to replace <code className="font-mono text-xs">+</code> with <code className="font-mono text-xs">-</code> and <code className="font-mono text-xs">/</code> with <code className="font-mono text-xs">_</code> — required for JWTs and URLs.</li>
        <li>Switch to the <strong>Decode</strong> tab and paste a Base64 string to reverse-decode it back to text.</li>
        <li>Click <strong>Copy</strong> to copy the encoded output to your clipboard.</li>
      </ol>
      <h2 className={h2}>What is Base64 encoding?</h2>
      <p className={prose}>
        <strong>Base64</strong> is an encoding scheme that converts binary data
        into a sequence of printable ASCII characters. It maps every 3 bytes of
        input into 4 characters chosen from the 64-character alphabet{" "}
        <code className="font-mono text-xs">A–Z a–z 0–9 + /</code>, padded with{" "}
        <code className="font-mono text-xs">=</code> signs to reach a multiple
        of 4 characters. The result is roughly 33% larger than the original
        data.
      </p>

      <h2 className={h2}>Why developers use Base64 encoding</h2>
      <ul className={ul}>
        <li>
          Embedding images, fonts, or files as{" "}
          <code className="font-mono text-xs">data:</code> URIs in CSS or HTML
        </li>
        <li>
          Transmitting binary data through channels that only support text (SMTP
          email attachments, JSON APIs)
        </li>
        <li>
          Encoding the credentials part of HTTP Basic Authentication headers
        </li>
        <li>
          Storing binary values in environment variables or config files
        </li>
        <li>
          JWT tokens use URL-safe Base64 (
          <code className="font-mono text-xs">base64url</code>) for the header
          and payload sections
        </li>
      </ul>

      <h2 className={h2}>Standard Base64 vs URL-safe Base64</h2>
      <p className={prose}>
        Standard Base64 uses <code className="font-mono text-xs">+</code> and{" "}
        <code className="font-mono text-xs">/</code> which are reserved
        characters in URLs. URL-safe Base64 (base64url) replaces them with{" "}
        <code className="font-mono text-xs">-</code> and{" "}
        <code className="font-mono text-xs">_</code> and omits padding. This
        tool encodes standard Base64 with full UTF-8 support — multi-byte
        characters like emoji are handled correctly.
      </p>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/base64-decode" className="text-accent hover:underline">
          Base64 Decode
        </Link>
        {", "}
        <Link href="/tools/base64-image" className="text-accent hover:underline">
          Base64 Image Encoder
        </Link>
        {", "}
        <Link href="/tools/url-encode" className="text-accent hover:underline">
          URL Encode
        </Link>
        .
      </p>
    </Section>
  );
}

function Base64DecodeContent() {
  return (
    <Section>
      <h2 className={h2}>How to decode a Base64 string</h2>
      <p className={prose}>
        Paste any <strong>Base64-encoded string</strong> into the input panel
        and this tool instantly decodes it back to plain text. It handles
        standard Base64 (with <code className="font-mono text-xs">+/=</code>{" "}
        characters) and URL-safe base64url (with{" "}
        <code className="font-mono text-xs">-_</code> and no padding). UTF-8
        multi-byte characters are decoded correctly.
      </p>

      <h2 className={h2}>Common places you'll encounter Base64</h2>
      <ul className={ul}>
        <li>
          JWT tokens — the header and payload are base64url-encoded JSON objects
        </li>
        <li>
          API responses that return file content as a Base64 string (GitHub
          Contents API, AWS S3 presigned responses)
        </li>
        <li>
          SAML assertions and OAuth tokens in SSO flows
        </li>
        <li>
          Email MIME attachments encoded as Base64 blocks
        </li>
        <li>
          <code className="font-mono text-xs">data:</code> URIs for inline
          images in HTML
        </li>
      </ul>

      <h2 className={h2}>What is Base64?</h2>
      <p className={prose}>
        Base64 converts binary data into ASCII text using a 64-character alphabet
        (A–Z, a–z, 0–9, +, /). It adds approximately 33% size overhead. URL-safe
        Base64 (Base64URL) replaces + with - and / with _ for use in URLs and JWTs.
        Base64 is an encoding scheme, NOT encryption — anyone can decode it.
      </p>

      <h2 className={h2}>Example</h2>
      <p className={prose}>
        <strong>Input text:</strong> Hello, DevBench!
        <br />
        <strong>Base64 output:</strong>{" "}
        <code className="font-mono text-xs">SGVsbG8sIERldkJlbmNoIQ==</code>
      </p>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/base64-encode" className="text-accent hover:underline">
          Base64 Encode
        </Link>
        {", "}
        <Link href="/jwt-debugger" className="text-accent hover:underline">
          JWT Debugger
        </Link>
        {", "}
        <Link href="/tools/url-decode" className="text-accent hover:underline">
          URL Decode
        </Link>
        .
      </p>
    </Section>
  );
}

function RegexTesterContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Regex Tester</h2>
      <ol className={ol}>
        <li>Type your regular expression into the <strong>Pattern</strong> field — matches in the test string are highlighted immediately.</li>
        <li>Toggle flags as needed: <code className="font-mono text-xs">g</code> (global), <code className="font-mono text-xs">i</code> (case-insensitive), <code className="font-mono text-xs">m</code> (multiline), <code className="font-mono text-xs">s</code> (dotAll).</li>
        <li>Check the <strong>Match Details</strong> panel to see each match, its index, and every capturing group value.</li>
        <li>Switch to the <strong>Substitution</strong> tab, type a replacement string, and preview the result of <code className="font-mono text-xs">String.replace()</code> in real time.</li>
        <li>Use the <strong>Pattern Library</strong> to load one of 30 built-in example patterns, or the <strong>Code</strong> tab to copy the equivalent JavaScript, Python, Go, or PHP snippet.</li>
      </ol>
      <h2 className={h2}>What is a regular expression?</h2>
      <p className={prose}>
        A <strong>regular expression</strong> (regex) is a sequence of
        characters that defines a search pattern. Regex is built into nearly
        every programming language — JavaScript, Python, Java, Go, Ruby — and
        is used for finding, extracting, validating, and transforming text. Our
        online regex tester gives you a live preview of every match as you type,
        so you can debug patterns without running any code.
      </p>

      <h2 className={h2}>Regex flags explained</h2>
      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">g</code> — global: find all
          matches, not just the first
        </li>
        <li>
          <code className="font-mono text-xs">i</code> — case-insensitive:
          match upper and lower case as equal
        </li>
        <li>
          <code className="font-mono text-xs">m</code> — multiline:{" "}
          <code className="font-mono text-xs">^</code> and{" "}
          <code className="font-mono text-xs">$</code> match start/end of each
          line, not just the whole string
        </li>
        <li>
          <code className="font-mono text-xs">s</code> — dotAll: dot{" "}
          <code className="font-mono text-xs">.</code> matches newline
          characters too
        </li>
        <li>
          <code className="font-mono text-xs">u</code> — unicode: enables full
          Unicode matching including surrogate pairs and{" "}
          <code className="font-mono text-xs">\p{"{...}"}</code> property escapes
        </li>
      </ul>

      <h2 className={h2}>Capture groups and substitution</h2>
      <p className={prose}>
        Wrap part of your pattern in parentheses{" "}
        <code className="font-mono text-xs">(...)</code> to create a capture
        group. The tester shows each group's value separately in the match
        detail panel. Use the substitution field to replace matches — reference
        captured groups with{" "}
        <code className="font-mono text-xs">$1</code>,{" "}
        <code className="font-mono text-xs">$2</code>, etc. Named groups use
        the syntax <code className="font-mono text-xs">(?&lt;name&gt;...)</code>{" "}
        and can be referenced as{" "}
        <code className="font-mono text-xs">$&lt;name&gt;</code>.
      </p>

      <h2 className={h2}>Commonly used regex patterns</h2>
      <ul className={ul}>
        <li>
          Email:{" "}
          <code className="font-mono text-xs break-all">
            [a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{"{2,}"}
          </code>
        </li>
        <li>
          URL:{" "}
          <code className="font-mono text-xs break-all">
            https?://[^\s/$.?#].[^\s]*
          </code>
        </li>
        <li>
          IPv4:{" "}
          <code className="font-mono text-xs break-all">
            (\d{"{1,3}"}\.){"{3}"}\d{"{1,3}"}
          </code>
        </li>
        <li>
          ISO date:{" "}
          <code className="font-mono text-xs break-all">
            \d{"{4}"}-\d{"{2}"}-\d{"{2}"}
          </code>
        </li>
      </ul>
    </Section>
  );
}

function UuidGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the UUID Generator</h2>
      <ol className={ol}>
        <li>Select the ID type: <strong>UUID v4</strong> (random, widely compatible), <strong>ULID</strong> (time-sortable), or <strong>Nano ID</strong> (compact, URL-safe).</li>
        <li>Click <strong>Generate</strong> to produce a single identifier — or enter a number in the <strong>Bulk</strong> field to generate up to 1 000 at once.</li>
        <li>Toggle <strong>Uppercase</strong> or <strong>No hyphens</strong> to change the output format for your use case.</li>
        <li>Click <strong>Copy All</strong> to copy all generated IDs to the clipboard, one per line.</li>
      </ol>
      <h2 className={h2}>What is a UUID?</h2>
      <p className={prose}>
        A <strong>UUID</strong> (Universally Unique Identifier) is a 128-bit
        value formatted as 32 hexadecimal digits in the pattern{" "}
        <code className="font-mono text-xs">xxxxxxxx-xxxx-Mxxx-Nxxx-xxxxxxxxxxxx</code>
        . The most widely used version is{" "}
        <strong>UUID v4</strong>, which is randomly generated — the probability
        of generating two identical UUIDs is astronomically small (1 in 5.3 ×
        10³⁶). UUIDs are used as primary keys in databases, request correlation
        IDs, file names, and anywhere a unique identifier is needed without
        coordination between services.
      </p>

      <h2 className={h2}>UUID v4 vs ULID vs Nano ID</h2>
      <ul className={ul}>
        <li>
          <strong>UUID v4</strong> — widely supported, 36 characters with
          dashes, random. Use when compatibility and ubiquity matter most (e.g.
          PostgreSQL <code className="font-mono text-xs">uuid</code> column type
          with native indexing).
        </li>
        <li>
          <strong>ULID</strong> (Universally Unique Lexicographically Sortable
          Identifier) — 26-character Crockford Base32 string. The first 10
          characters encode a millisecond timestamp making ULIDs sortable by
          creation time — ideal for database primary keys where insertion order
          matters.
        </li>
        <li>
          <strong>Nano ID</strong> — compact, URL-safe, configurable length.
          21 characters by default, uses a 64-character alphabet. Good for
          short IDs in URLs, session tokens, or any place where compact size
          matters over sortability.
        </li>
      </ul>

      <h2 className={h2}>When to use each</h2>
      <p className={prose}>
        Use UUID v4 for interoperability and database-native support. Use ULID
        when you need time-ordered IDs for efficient B-tree indexing. Use Nano
        ID for short identifiers in URLs, API keys, or client-side generated IDs
        where compactness matters.
      </p>
    </Section>
  );
}

function HashGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Hash Generator</h2>
      <ol className={ol}>
        <li>Type or paste text into the input field — the hash is computed in real time as you type.</li>
        <li>Select the algorithm: <strong>MD5</strong>, <strong>SHA-1</strong>, <strong>SHA-256</strong>, <strong>SHA-384</strong>, or <strong>SHA-512</strong>.</li>
        <li>Toggle <strong>Uppercase</strong> to switch the output between lowercase and uppercase hex.</li>
        <li>Paste an expected hash in the <strong>Compare</strong> field to verify whether the input matches — a green checkmark confirms a match.</li>
        <li>Click <strong>Upload file</strong> to hash a file directly — useful for verifying download integrity.</li>
      </ol>
      <h2 className={h2}>What is a cryptographic hash?</h2>
      <p className={prose}>
        A <strong>cryptographic hash function</strong> takes any input and
        produces a fixed-length output (the hash or digest) that appears random.
        The same input always produces the same hash, but even a one-character
        change produces a completely different output. Hashes are one-way —
        you cannot reverse a hash to recover the original input. They are used
        to verify file integrity, store passwords securely, and create digital
        signatures.
      </p>

      <h2 className={h2}>SHA-1 vs SHA-256 vs SHA-512</h2>
      <ul className={ul}>
        <li>
          <strong>SHA-1</strong> — produces a 160-bit (40 hex character) digest.
          Considered cryptographically broken for digital signatures; still used
          in legacy systems and Git commit IDs.
        </li>
        <li>
          <strong>SHA-256</strong> — part of the SHA-2 family, 256-bit (64 hex
          chars). The current standard for most security applications including
          TLS certificates, Bitcoin mining, and HMAC-SHA256 signing in JWTs.
        </li>
        <li>
          <strong>SHA-384</strong> — 384-bit variant of SHA-2, used in some
          TLS cipher suites and Subresource Integrity (SRI) hashes.
        </li>
        <li>
          <strong>SHA-512</strong> — 512-bit (128 hex chars), the strongest
          SHA-2 variant. Preferred where maximum collision resistance is needed.
        </li>
      </ul>

      <h2 className={h2}>This tool runs entirely in your browser</h2>
      <p className={prose}>
        All hashing is computed using the Web Crypto API — your input never
        leaves your device. Suitable for checking file checksums, generating
        content hashes for cache-busting, and verifying data integrity.
      </p>
    </Section>
  );
}

function PasswordGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Password Generator</h2>
      <ol className={ol}>
        <li>Set the <strong>length</strong> using the slider (8–128 characters) — 16+ is recommended for most accounts.</li>
        <li>Toggle character sets: uppercase letters, lowercase letters, digits, and symbols. Disable any that your target system doesn&apos;t allow.</li>
        <li>Enable <strong>Exclude ambiguous</strong> to remove visually similar characters like <code className="font-mono text-xs">0 O l I 1</code> — useful for passwords you&apos;ll type manually.</li>
        <li>Click <strong>Generate</strong> — a new password is produced using <code className="font-mono text-xs">crypto.getRandomValues()</code> for cryptographic strength.</li>
        <li>Click <strong>Copy</strong> to copy to clipboard. Use the entropy bar to gauge crack-resistance before accepting.</li>
      </ol>
      <h2 className={h2}>What makes a strong password?</h2>
      <p className={prose}>
        Password strength is primarily determined by length and character
        variety. The{" "}
        <a
          href="https://pages.nist.gov/800-63-3/sp800-63b.html"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="text-accent hover:underline"
        >
          NIST SP 800-63B guidelines
        </a>{" "}
        recommend passwords of at least 8 characters, but 16+ characters
        dramatically increases resistance to brute-force attacks. Including
        uppercase, lowercase, digits, and symbols maximises entropy per
        character.
      </p>

      <h2 className={h2}>Password entropy explained</h2>
      <p className={prose}>
        Entropy measures unpredictability in bits. A password drawn from a pool
        of 72 characters (26 lowercase + 26 uppercase + 10 digits + 10 symbols)
        has ~6.17 bits of entropy per character. A 16-character password from
        this pool has ~98 bits of entropy — modern computers would take billions
        of years to brute-force at any realistic speed.
      </p>

      <h2 className={h2}>How this generator works</h2>
      <p className={prose}>
        This tool uses{" "}
        <code className="font-mono text-xs">crypto.getRandomValues()</code> —
        the browser's cryptographically secure pseudo-random number generator
        (CSPRNG). Passwords are never transmitted to a server. Choose your
        desired length and character sets, then copy the result directly.
      </p>

      <ul className={ul}>
        <li>Use a different password for every account</li>
        <li>Store passwords in a password manager (1Password, Bitwarden, etc.)</li>
        <li>Enable two-factor authentication where available</li>
        <li>Never use personal information (birthdays, names) in passwords</li>
      </ul>
    </Section>
  );
}

function UrlEncodeContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the URL Encoder</h2>
      <ol className={ol}>
        <li>Paste the text you want to encode — a full URL, a query parameter value, or a path segment.</li>
        <li>Choose the encoding mode: <strong>Component</strong> (encodes everything except <code className="font-mono text-xs">A–Z a–z 0–9 - _ . ! ~ * &apos; ( )</code>) or <strong>Full URL</strong> (preserves <code className="font-mono text-xs">:/?#[]@</code> structural characters).</li>
        <li>The percent-encoded output appears instantly on the right.</li>
        <li>Click <strong>Copy</strong> to copy the result, or click <strong>Decode</strong> to reverse-decode any percent-encoded string.</li>
      </ol>
      <h2 className={h2}>What is URL encoding?</h2>
      <p className={prose}>
        <strong>URL encoding</strong> (also called percent-encoding) converts
        characters that are not allowed or have special meaning in a URL into a{" "}
        <code className="font-mono text-xs">%XX</code> format, where{" "}
        <code className="font-mono text-xs">XX</code> is the character's
        hexadecimal UTF-8 byte value. For example, a space becomes{" "}
        <code className="font-mono text-xs">%20</code> and{" "}
        <code className="font-mono text-xs">&amp;</code> becomes{" "}
        <code className="font-mono text-xs">%26</code>.
      </p>

      <h2 className={h2}>Reserved characters in URLs</h2>
      <p className={prose}>
        RFC 3986 reserves characters like{" "}
        <code className="font-mono text-xs">: / ? # [ ] @ ! $ &amp; ' ( ) * + , ; =</code>{" "}
        for structural use in URLs. If these characters appear in a query
        parameter value, they must be percent-encoded so the URL parser does not
        misinterpret them. Unreserved characters{" "}
        <code className="font-mono text-xs">A–Z a–z 0–9 - _ . ~</code> are safe
        to use as-is.
      </p>

      <h2 className={h2}>encodeURIComponent vs encodeURI</h2>
      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">encodeURIComponent()</code> —
          encodes everything except unreserved characters. Use this for
          individual query parameter values (this tool's behaviour).
        </li>
        <li>
          <code className="font-mono text-xs">encodeURI()</code> — encodes a
          full URL but leaves{" "}
          <code className="font-mono text-xs">: / ? # @ &amp; = + $ ,</code>{" "}
          intact. Use this when encoding a complete URL, not a single parameter.
        </li>
      </ul>
    </Section>
  );
}

function UrlDecodeContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the URL Decoder</h2>
      <ol className={ol}>
        <li>Paste a percent-encoded URL or query string into the input field.</li>
        <li>The decoded output appears instantly — <code className="font-mono text-xs">%20</code> becomes a space, <code className="font-mono text-xs">%3A</code> becomes <code className="font-mono text-xs">:</code>, and so on.</li>
        <li>Toggle <strong>Decode <code className="font-mono text-xs">+</code> as space</strong> if your input is from a form POST (<code className="font-mono text-xs">application/x-www-form-urlencoded</code>) where <code className="font-mono text-xs">+</code> represents a space.</li>
        <li>Click <strong>Copy</strong> to copy the decoded result to your clipboard.</li>
      </ol>
      <h2 className={h2}>What is URL decoding?</h2>
      <p className={prose}>
        <strong>URL decoding</strong> reverses percent-encoding — it converts
        sequences like <code className="font-mono text-xs">%20</code> back to a
        space, <code className="font-mono text-xs">%3A</code> back to{" "}
        <code className="font-mono text-xs">:</code>, and{" "}
        <code className="font-mono text-xs">%2F</code> back to{" "}
        <code className="font-mono text-xs">/</code>. It also handles the{" "}
        <code className="font-mono text-xs">+</code> sign used in{" "}
        <code className="font-mono text-xs">application/x-www-form-urlencoded</code>{" "}
        payloads as a space character.
      </p>

      <h2 className={h2}>When do you need to decode URLs?</h2>
      <ul className={ul}>
        <li>Reading query parameters from a URL copied out of a browser address bar</li>
        <li>Decoding redirect URLs that have been double-encoded</li>
        <li>Inspecting OAuth callback URLs and state parameters</li>
        <li>
          Decoding <code className="font-mono text-xs">Location</code> header values from HTTP
          301/302 responses
        </li>
        <li>Parsing webhook payloads encoded as form data</li>
      </ul>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/url-encode" className="text-accent hover:underline">
          URL Encode
        </Link>
        {", "}
        <Link href="/tools/base64-decode" className="text-accent hover:underline">
          Base64 Decode
        </Link>
        {", "}
        <Link href="/tools/url-parser" className="text-accent hover:underline">
          URL Parser
        </Link>
        .
      </p>
    </Section>
  );
}

function TextDiffContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Text Diff tool</h2>
      <ol className={ol}>
        <li>Paste the original text into the <strong>left panel</strong> and the updated text into the <strong>right panel</strong>.</li>
        <li>Added lines are highlighted in green, deleted lines in red — changed lines show both versions.</li>
        <li>Toggle <strong>Ignore whitespace</strong> to hide formatting-only changes and focus on content differences.</li>
        <li>Toggle <strong>Side-by-side / Unified</strong> to switch between a split view and a single-column diff.</li>
        <li>Click <strong>Copy diff</strong> to copy the unified diff output for use in a patch file or bug report.</li>
      </ol>
      <h2 className={h2}>What is a text diff?</h2>
      <p className={prose}>
        A <strong>text diff</strong> shows exactly what changed between two
        versions of a text. Lines added are highlighted in green, deleted lines
        in red, and unchanged context lines are shown in between. This is the
        same underlying technique used by Git to show commit changes and by code
        review tools like GitHub Pull Requests.
      </p>

      <h2 className={h2}>Diff algorithms: how it works</h2>
      <p className={prose}>
        This tool uses the{" "}
        <strong>Myers diff algorithm</strong> — the same algorithm used by Git.
        It finds the shortest edit script (minimum number of insertions and
        deletions) to transform text A into text B. For JSON comparison, use the{" "}
        <Link href="/tools/json-diff" className="text-accent hover:underline">
          JSON Diff
        </Link>{" "}
        tool which understands JSON structure rather than treating it as plain
        text.
      </p>

      <h2 className={h2}>Common use cases</h2>
      <ul className={ul}>
        <li>Comparing two versions of a configuration file or template</li>
        <li>Reviewing changes to a document before committing</li>
        <li>Checking what a code generator changed between runs</li>
        <li>Verifying that a "find and replace" only changed the intended lines</li>
        <li>Comparing API responses to spot regressions</li>
      </ul>
    </Section>
  );
}

function WordCounterContent() {
  return (
    <Section>
      <h2 className={h2}>What does this word counter measure?</h2>
      <p className={prose}>
        This <strong>online word counter</strong> gives you a complete text
        analysis in one click: word count, character count (with and without
        spaces), sentence count, paragraph count, and estimated reading time
        based on an average reading speed of 200 words per minute.
      </p>

      <h2 className={h2}>Word count vs character count</h2>
      <ul className={ul}>
        <li>
          <strong>Word count</strong> — useful for blog posts, essays, reports.
          Most social media platforms and publishing guidelines specify word
          limits.
        </li>
        <li>
          <strong>Character count (with spaces)</strong> — used by Twitter/X
          (280 chars), SMS (160 chars), and meta description limits (≈155
          chars).
        </li>
        <li>
          <strong>Character count (without spaces)</strong> — relevant for
          database column sizing, file format constraints, and some CMS systems.
        </li>
      </ul>

      <h2 className={h2}>Reading time estimation</h2>
      <p className={prose}>
        The average adult reads prose at 200–250 words per minute. Technical
        content with code snippets is typically read at 100–150 wpm. This tool
        calculates reading time at 200 wpm — a conservative estimate suitable
        for general content.
      </p>
    </Section>
  );
}

function CaseConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Text case formats explained</h2>
      <p className={prose}>
        Different programming languages and style guides use different naming
        conventions. This <strong>case converter</strong> transforms any text
        between eight common formats instantly.
      </p>

      <ul className={ul}>
        <li>
          <strong>camelCase</strong> — first word lowercase, subsequent words
          capitalised with no separators. Standard in JavaScript, Java, Swift
          (variable names).
        </li>
        <li>
          <strong>PascalCase</strong> — every word capitalised, no separators.
          Used for class names in most languages and React component names.
        </li>
        <li>
          <strong>snake_case</strong> — all lowercase, words separated by
          underscores. Standard in Python, Ruby, and SQL column names.
        </li>
        <li>
          <strong>kebab-case</strong> — all lowercase, words separated by
          hyphens. Used in CSS class names, HTML attributes, and URL slugs.
        </li>
        <li>
          <strong>SCREAMING_SNAKE_CASE</strong> — all uppercase with
          underscores. Used for constants and environment variable names.
        </li>
        <li>
          <strong>Title Case</strong> — first letter of each word capitalised.
          Used in headings, titles, and proper nouns.
        </li>
        <li>
          <strong>Sentence case</strong> — only the first letter of the first
          word capitalised. Standard for UI labels and prose.
        </li>
      </ul>
    </Section>
  );
}

function ColorConverterContent() {
  return (
    <Section>
      <h2 className={h2}>HEX, RGB, and HSL color formats</h2>
      <p className={prose}>
        CSS supports multiple color representations, each useful in different
        contexts. This <strong>color converter</strong> translates between HEX,
        RGB, and HSL with a live color preview so you can verify the result
        visually.
      </p>

      <ul className={ul}>
        <li>
          <strong>HEX</strong> (e.g. <code className="font-mono text-xs">#4f46e5</code>) —
          the most compact format, widely used in design tools and CSS. Each
          pair of hex digits encodes one channel (red, green, blue) from 0–255.
        </li>
        <li>
          <strong>RGB</strong> (e.g.{" "}
          <code className="font-mono text-xs">rgb(79, 70, 229)</code>) — directly
          represents the red, green, and blue light intensities from 0 to 255.
          Intuitive for programmatic colour manipulation.
        </li>
        <li>
          <strong>HSL</strong> (e.g.{" "}
          <code className="font-mono text-xs">hsl(243, 75%, 59%)</code>) — Hue
          (0–360°), Saturation (0–100%), Lightness (0–100%). Much easier to
          adjust colours by feel: increase lightness to tint, decrease to shade,
          rotate hue to change the colour family.
        </li>
      </ul>

      <h2 className={h2}>When to use each format</h2>
      <p className={prose}>
        Use HEX for design handoff and static stylesheets. Use RGB when you need
        to manipulate colour values in JavaScript. Use HSL when building dynamic
        colour systems (dark mode, tints, shades) — the lightness axis maps
        directly to human perception of brightness, making it much easier to
        generate accessible colour palettes programmatically.
      </p>
    </Section>
  );
}

function UnixTimestampContent() {
  return (
    <Section>
      <h2 className={h2}>What is a Unix timestamp?</h2>
      <p className={prose}>
        A <strong>Unix timestamp</strong> (also called epoch time or POSIX time)
        is the number of seconds that have elapsed since 00:00:00 UTC on
        Thursday, 1 January 1970 — the "Unix epoch". It is a single integer
        that uniquely represents any moment in time regardless of timezone,
        making it the standard way to store and compare dates in databases, APIs,
        and log files.
      </p>

      <h2 className={h2}>Seconds vs milliseconds</h2>
      <p className={prose}>
        Different systems use different precision. Unix/POSIX timestamps are in
        seconds (10-digit number as of 2025). JavaScript's{" "}
        <code className="font-mono text-xs">Date.now()</code> returns
        milliseconds (13 digits). Always check which unit an API expects —
        passing milliseconds where seconds are expected gives a date 1000× in
        the future.
      </p>

      <h2 className={h2}>Common timestamp values</h2>
      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">0</code> — Unix epoch: 1970-01-01
          00:00:00 UTC
        </li>
        <li>
          <code className="font-mono text-xs">1000000000</code> — 2001-09-09
          01:46:40 UTC (1 billion seconds)
        </li>
        <li>
          <code className="font-mono text-xs">2147483647</code> — 2038-01-19
          03:14:07 UTC (max value for 32-bit signed int — the "Year 2038
          problem")
        </li>
        <li>
          <code className="font-mono text-xs">4102444800</code> — 2100-01-01
          00:00:00 UTC (common sentinel for "no expiry" in JWT{" "}
          <code className="font-mono text-xs">exp</code> claims)
        </li>
      </ul>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/epoch" className="text-accent hover:underline">
          Epoch Converter workspace
        </Link>
        {", "}
        <Link href="/jwt-debugger" className="text-accent hover:underline">
          JWT Debugger
        </Link>
        .
      </p>
    </Section>
  );
}

function CronParserContent() {
  return (
    <Section>
      <h2 className={h2}>What is a cron expression?</h2>
      <p className={prose}>
        A <strong>cron expression</strong> is a five-field (or six-field, with
        seconds) string that defines a recurring schedule. Cron originated in
        Unix systems and is now used everywhere — GitHub Actions, AWS EventBridge,
        Kubernetes CronJobs, Vercel scheduled functions, and most CI/CD platforms.
      </p>

      <h2 className={h2}>Cron field order</h2>
      <ul className={ul}>
        <li>
          Field 1: <strong>Minute</strong> — 0–59
        </li>
        <li>
          Field 2: <strong>Hour</strong> — 0–23
        </li>
        <li>
          Field 3: <strong>Day of month</strong> — 1–31
        </li>
        <li>
          Field 4: <strong>Month</strong> — 1–12 (or JAN–DEC)
        </li>
        <li>
          Field 5: <strong>Day of week</strong> — 0–7 (0 and 7 are both Sunday;
          or SUN–SAT)
        </li>
      </ul>

      <h2 className={h2}>Common cron patterns</h2>
      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">* * * * *</code> — every minute
        </li>
        <li>
          <code className="font-mono text-xs">0 * * * *</code> — at the start
          of every hour
        </li>
        <li>
          <code className="font-mono text-xs">0 9 * * 1-5</code> — 9:00 AM
          every weekday
        </li>
        <li>
          <code className="font-mono text-xs">0 0 * * 0</code> — midnight every
          Sunday
        </li>
        <li>
          <code className="font-mono text-xs">*/15 * * * *</code> — every 15
          minutes
        </li>
        <li>
          <code className="font-mono text-xs">0 0 1 * *</code> — midnight on
          the first of every month
        </li>
      </ul>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/cron-editor" className="text-accent hover:underline">
          Cron Editor workspace
        </Link>
        {" "}for a visual schedule builder with next-run preview.
      </p>
    </Section>
  );
}

function HtmlToJsxContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the HTML to JSX converter</h2>
      <ol className={ol}>
        <li>Paste raw HTML (from a web page, design tool export, or email template) into the input field.</li>
        <li>The converted JSX appears on the right — <code className="font-mono text-xs">class</code> becomes <code className="font-mono text-xs">className</code>, <code className="font-mono text-xs">for</code> becomes <code className="font-mono text-xs">htmlFor</code>, and inline styles are converted to objects.</li>
        <li>Review the output for any <code className="font-mono text-xs">style</code> attributes — camelCased property names are used automatically.</li>
        <li>Click <strong>Copy</strong> and paste directly into your React component.</li>
      </ol>
      <h2 className={h2}>HTML to JSX conversion — what changes?</h2>
      <p className={prose}>
        React JSX is almost identical to HTML but has several important
        differences that cause syntax errors if you paste raw HTML into a
        component. This tool automatically handles all the necessary
        transformations.
      </p>

      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">class</code> →{" "}
          <code className="font-mono text-xs">className</code> (
          <code className="font-mono text-xs">class</code> is a reserved word in
          JavaScript)
        </li>
        <li>
          <code className="font-mono text-xs">for</code> →{" "}
          <code className="font-mono text-xs">htmlFor</code> (same reason —
          reserved word)
        </li>
        <li>
          Void elements self-closed:{" "}
          <code className="font-mono text-xs">&lt;br&gt;</code> →{" "}
          <code className="font-mono text-xs">&lt;br /&gt;</code>,{" "}
          <code className="font-mono text-xs">&lt;input&gt;</code> →{" "}
          <code className="font-mono text-xs">&lt;input /&gt;</code>
        </li>
        <li>
          Inline style strings converted to objects:{" "}
          <code className="font-mono text-xs">style=&quot;color: red&quot;</code>{" "}
          → <code className="font-mono text-xs">style={`{{ color: "red" }}`}</code>
        </li>
        <li>
          Event attributes camelCased:{" "}
          <code className="font-mono text-xs">onclick</code> →{" "}
          <code className="font-mono text-xs">onClick</code>
        </li>
        <li>
          HTML comments converted to JSX comment syntax{" "}
          <code className="font-mono text-xs">{`{/* */}`}</code>
        </li>
      </ul>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/html-entity-encode" className="text-accent hover:underline">
          HTML Entity Encode
        </Link>
        {", "}
        <Link href="/tools/html-preview" className="text-accent hover:underline">
          HTML Preview
        </Link>
        .
      </p>
    </Section>
  );
}

function MarkdownToHtmlContent() {
  return (
    <Section>
      <h2 className={h2}>Markdown to HTML conversion</h2>
      <p className={prose}>
        This tool converts <strong>Markdown</strong> syntax to clean HTML in your
        browser using GitHub Flavored Markdown (GFM), the dialect GitHub uses for
        README files, issues and pull requests. It handles the basics and the GFM
        extensions: tables, task lists, strikethrough, fenced code blocks and
        auto-linked URLs.
      </p>

      <h2 className={h2}>GFM extensions over standard Markdown</h2>
      <ul className={ul}>
        <li>
          <strong>Tables</strong> — pipe-separated columns, with colons in the
          separator row setting left, centre or right alignment per column
        </li>
        <li>
          <strong>Task lists</strong> —{" "}
          <code className="font-mono text-xs">- [x] done</code> and{" "}
          <code className="font-mono text-xs">- [ ] todo</code> become a checked
          or empty box
        </li>
        <li>
          <strong>Strikethrough</strong> —{" "}
          <code className="font-mono text-xs">~~text~~</code> becomes a{" "}
          <code className="font-mono text-xs">del</code> element
        </li>
        <li>
          <strong>Fenced code blocks</strong> — triple backticks with an optional
          language, which becomes a{" "}
          <code className="font-mono text-xs">language-</code> class on the code
          element
        </li>
        <li>
          <strong>Autolinks</strong> — bare URLs are converted to clickable links
        </li>
      </ul>

      <h2 className={h2}>The basics</h2>
      <ul className={ul}>
        <li>
          <strong>Headings</strong> — <code className="font-mono text-xs">#</code>,{" "}
          <code className="font-mono text-xs">##</code> and{" "}
          <code className="font-mono text-xs">###</code> become h1, h2 and h3
        </li>
        <li>
          <strong>Emphasis</strong> — <code className="font-mono text-xs">**bold**</code>{" "}
          becomes <strong>strong</strong> and{" "}
          <code className="font-mono text-xs">*italic*</code> becomes <em>em</em>
        </li>
        <li>
          <strong>Inline code</strong> — single backticks become a{" "}
          <code className="font-mono text-xs">code</code> element
        </li>
        <li>
          <strong>Links</strong> —{" "}
          <code className="font-mono text-xs">[text](url)</code> becomes an anchor
        </li>
        <li>
          <strong>Lists</strong> — lines starting with{" "}
          <code className="font-mono text-xs">- </code> become list items in an
          unordered list
        </li>
      </ul>

      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/markdown-preview" className="text-accent hover:underline">
          Markdown Preview
        </Link>
        {" "}for a live side-by-side editor,{" "}
        <Link href="/tools/html-to-markdown" className="text-accent hover:underline">
          HTML → Markdown
        </Link>
        {" "}to reverse the conversion.
      </p>
    </Section>
  );
}

// ── JSON conversions ────────────────────────────────────────────────────────

function JsonDiffContent() {
  return (
    <Section>
      <h2 className={h2}>JSON Diff — structural comparison</h2>
      <p className={prose}>
        This tool compares two JSON documents and highlights every added, removed,
        or changed key using a color-coded diff. Unlike a plain text diff, it
        understands JSON structure — key order differences in objects are ignored
        because JSON objects are unordered by definition.
      </p>
      <ul className={ul}>
        <li>Spot renamed or moved keys in API response changes</li>
        <li>Verify config file migrations preserved all values</li>
        <li>Compare two database record exports to find divergence</li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/json" className="text-accent hover:underline">JSON Workspace</Link>
        {", "}
        <Link href="/diff-checker" className="text-accent hover:underline">Text Diff</Link>.
      </p>
    </Section>
  );
}

function JsonToYamlContent() {
  return (
    <Section>
      <h2 className={h2}>JSON to YAML conversion</h2>
      <p className={prose}>
        <strong>YAML</strong> (YAML Ain&apos;t Markup Language) is a
        human-friendly superset of JSON used widely in config files — Kubernetes
        manifests, GitHub Actions workflows, Docker Compose, Ansible playbooks,
        and most CI/CD platforms. This tool converts JSON to YAML instantly with
        proper indentation and quoting of values that require it.
      </p>
      <ul className={ul}>
        <li>YAML uses indentation instead of curly braces and brackets</li>
        <li>Strings usually don&apos;t need quotes — except when containing special chars</li>
        <li>YAML supports comments (<code className="font-mono text-xs">#</code>) — JSON does not</li>
        <li>Multi-line strings use block scalars (<code className="font-mono text-xs">|</code> or <code className="font-mono text-xs">&gt;</code>)</li>
      </ul>
    </Section>
  );
}

function YamlToJsonContent() {
  return (
    <Section>
      <h2 className={h2}>YAML to JSON conversion</h2>
      <p className={prose}>
        Converts YAML configuration files and data to strict JSON. Useful when
        you need to pass YAML-authored config to a JSON-only API, or validate a
        Kubernetes/Docker Compose manifest against a JSON Schema. YAML comments
        are stripped during conversion since JSON has no comment syntax.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/yaml" className="text-accent hover:underline">JSON → YAML</Link>
        {", "}
        <Link href="/json" className="text-accent hover:underline">JSON Formatter</Link>.
      </p>
    </Section>
  );
}

function JsonToCsvContent() {
  return (
    <Section>
      <h2 className={h2}>JSON to CSV conversion</h2>
      <p className={prose}>
        Converts a JSON array of objects to a CSV spreadsheet. Column headers
        are extracted automatically from the object keys. Use this to export
        API responses to Excel, Google Sheets, or any tool that accepts CSV.
      </p>
      <ul className={ul}>
        <li>Input must be a JSON array of flat objects (top-level keys become columns)</li>
        <li>Nested objects are serialised to a string in the cell</li>
        <li>Values containing commas or quotes are automatically escaped</li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/csv-to-json" className="text-accent hover:underline">CSV → JSON</Link>
        {", "}
        <Link href="/json" className="text-accent hover:underline">JSON Workspace</Link>.
      </p>
    </Section>
  );
}

function CsvToJsonContent() {
  return (
    <Section>
      <h2 className={h2}>CSV to JSON conversion</h2>
      <p className={prose}>
        Parses a CSV file (with or without a header row) and converts it to a
        JSON array of objects. Values are kept as strings, so numbers and{" "}
        <code className="font-mono text-xs">true</code>/<code className="font-mono text-xs">false</code> stay as text until your own code converts them. Useful for
        importing spreadsheet exports into a JavaScript application or MongoDB.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/json-to-csv" className="text-accent hover:underline">JSON → CSV</Link>
        {", "}
        <Link href="/json" className="text-accent hover:underline">JSON Formatter</Link>.
      </p>
    </Section>
  );
}

function JsonToTsvContent() {
  return (
    <Section>
      <h2 className={h2}>JSON to TSV conversion</h2>
      <p className={prose}>
        Converts a JSON array of objects to tab-separated values. Tabs rarely appear inside spreadsheet cells, so TSV often avoids the heavy quoting CSV needs when your data contains commas.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/tsv-to-json" className="text-accent hover:underline">TSV → JSON</Link>
        {", "}
        <Link href="/compare/csv-vs-tsv" className="text-accent hover:underline">CSV vs TSV</Link>.
      </p>
    </Section>
  );
}

function TsvToJsonContent() {
  return (
    <Section>
      <h2 className={h2}>TSV to JSON conversion</h2>
      <p className={prose}>
        Parses a header row and body rows split by tabs into a JSON array of objects. Cells may be quoted if they contain tabs or newlines.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/json-to-tsv" className="text-accent hover:underline">JSON → TSV</Link>
        {", "}
        <Link href="/tools/csv-to-json" className="text-accent hover:underline">CSV → JSON</Link>.
      </p>
    </Section>
  );
}

function LogParserContent() {
  return (
    <Section>
      <h2 className={h2}>Structured log parsing in the browser</h2>
      <p className={prose}>
        Paste unstructured application or container logs; each non-empty line becomes a JSON object with optional timestamp, log level, and remaining message text. ISO timestamps and bracketed timestamps are recognised; common levels include ERROR, WARN, INFO, and DEBUG.
      </p>
      <p className={prose}>
        Output is JSON you can pipe into other DevBench tools or download for ticketing systems — processing stays local.
      </p>
    </Section>
  );
}

function JsonToTypescriptContent() {
  return (
    <Section>
      <h2 className={h2}>Generate TypeScript interfaces from JSON</h2>
      <p className={prose}>
        Paste any JSON object and this tool generates TypeScript{" "}
        <code className="font-mono text-xs">interface</code> declarations with
        inferred property types. Nested objects produce nested interfaces. Arrays
        are typed with their element type. Speeds up the repetitive task of
        manually writing types for API responses.
      </p>
      <ul className={ul}>
        <li>
          <code className="font-mono text-xs">null</code> values produce{" "}
          <code className="font-mono text-xs">T | null</code> union types
        </li>
        <li>Mixed-type arrays produce union element types</li>
        <li>Property names with special characters are quoted</li>
      </ul>
    </Section>
  );
}

function JsonToXmlContent() {
  return (
    <Section>
      <h2 className={h2}>JSON to XML conversion</h2>
      <p className={prose}>
        Converts a JSON object to an XML document. JSON keys become XML element
        names, arrays become repeated sibling elements. Useful for interoperating
        with legacy systems, SOAP services, or document databases that use XML.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/xml-to-json" className="text-accent hover:underline">XML → JSON</Link>
        {", "}
        <Link href="/json" className="text-accent hover:underline">JSON Workspace</Link>.
      </p>
    </Section>
  );
}

function XmlToJsonContent() {
  return (
    <Section>
      <h2 className={h2}>XML to JSON conversion</h2>
      <p className={prose}>
        Parses an XML document and converts it to a JSON object. Attributes are
        mapped to <code className="font-mono text-xs">@attr</code> keys, text
        content to <code className="font-mono text-xs">#text</code>. Useful for
        consuming RSS feeds, SOAP responses, or legacy enterprise APIs in a
        modern JavaScript application.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/json-to-xml" className="text-accent hover:underline">JSON → XML</Link>
        {", "}
        <Link href="/json" className="text-accent hover:underline">JSON Workspace</Link>.
      </p>
    </Section>
  );
}

function TomlToJsonContent() {
  return (
    <Section>
      <h2 className={h2}>TOML to JSON conversion</h2>
      <p className={prose}>
        <strong>TOML</strong> (Tom&apos;s Obvious Minimal Language) is an
        INI-style config format used by Rust (Cargo.toml), Hugo, and many other
        tools. It is strongly typed and more readable than JSON for config files.
        This tool converts TOML to JSON for use in tools and APIs that expect
        JSON input.
      </p>
    </Section>
  );
}

// ── Encoding ────────────────────────────────────────────────────────────────

function Base64ImageContent() {
  return (
    <Section>
      <h2 className={h2}>Base64 image encoder / decoder</h2>
      <p className={prose}>
        Converts image files (PNG, JPEG, GIF, WebP, SVG) to Base64{" "}
        <code className="font-mono text-xs">data:</code> URI strings, or decodes
        a Base64 data URI back to a viewable image. Data URIs let you embed
        images directly in HTML or CSS without a separate HTTP request — useful
        for small icons and critical above-the-fold images.
      </p>
      <ul className={ul}>
        <li>
          Drag-and-drop an image file or paste a Base64 string
        </li>
        <li>
          Outputs a full data URI:{" "}
          <code className="font-mono text-xs break-all">data:image/png;base64,...</code>
        </li>
        <li>
          Data URIs increase HTML/CSS size by ~33% — only use for images under
          ~5 KB
        </li>
      </ul>
    </Section>
  );
}

function HtmlEntityEncodeContent() {
  return (
    <Section>
      <h2 className={h2}>HTML entity encoding</h2>
      <p className={prose}>
        Converts reserved and special characters to their HTML entity
        equivalents — for example{" "}
        <code className="font-mono text-xs">&lt;</code> →{" "}
        <code className="font-mono text-xs">&amp;lt;</code> and{" "}
        <code className="font-mono text-xs">&amp;</code> →{" "}
        <code className="font-mono text-xs">&amp;amp;</code>. This prevents
        browser misinterpretation of content as markup and is an essential step
        in preventing Cross-Site Scripting (XSS) vulnerabilities.
      </p>
      <ul className={ul}>
        <li>Always encode user-supplied content before inserting it into HTML</li>
        <li>Named entities: <code className="font-mono text-xs">&amp;amp; &amp;lt; &amp;gt; &amp;quot; &amp;apos;</code></li>
        <li>Numeric entities work for any Unicode character: <code className="font-mono text-xs">&amp;#8364;</code> → €</li>
      </ul>
    </Section>
  );
}

function HtmlEntityDecodeContent() {
  return (
    <Section>
      <h2 className={h2}>HTML entity decoding</h2>
      <p className={prose}>
        Converts HTML entities back to their original characters.{" "}
        <code className="font-mono text-xs">&amp;amp;</code> →{" "}
        <code className="font-mono text-xs">&amp;</code>,{" "}
        <code className="font-mono text-xs">&amp;lt;</code> →{" "}
        <code className="font-mono text-xs">&lt;</code>, and so on. Useful when
        reading HTML source, scraping web pages, or debugging escaped API
        responses.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/html-entity-encode" className="text-accent hover:underline">
          HTML Entity Encode
        </Link>
        {", "}
        <Link href="/tools/html-to-text" className="text-accent hover:underline">
          HTML → Plain Text
        </Link>.
      </p>
    </Section>
  );
}

function TextToHexContent() {
  return (
    <Section>
      <h2 className={h2}>Text to hexadecimal encoding</h2>
      <p className={prose}>
        Converts each character of a string to its hexadecimal byte
        representation. Each character becomes two hex digits separated by a
        space — for example <code className="font-mono text-xs">&quot;Hi&quot;</code> →{" "}
        <code className="font-mono text-xs">48 69</code>. Used in networking,
        cryptography, and low-level debugging to inspect raw byte values.
      </p>
      <ul className={ul}>
        <li>ASCII characters map to single bytes (00–7F)</li>
        <li>UTF-8 multi-byte characters (emoji, non-Latin scripts) produce 2–4 hex byte pairs</li>
        <li>Commonly used when inspecting binary protocols, TLS handshakes, or raw socket data</li>
      </ul>
    </Section>
  );
}

function HexToTextContent() {
  return (
    <Section>
      <h2 className={h2}>Hexadecimal to text decoding</h2>
      <p className={prose}>
        Converts a hex byte sequence back to a readable string. Input can be
        space-separated, colon-separated, or a continuous hex string (e.g.{" "}
        <code className="font-mono text-xs">48656c6c6f</code> → "Hello"). The
        decoder handles UTF-8 multi-byte sequences for non-ASCII characters.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/text-to-hex" className="text-accent hover:underline">Text → Hex</Link>
        {", "}
        <Link href="/tools/base64-decode" className="text-accent hover:underline">Base64 Decode</Link>.
      </p>
    </Section>
  );
}

function TextToBinaryContent() {
  return (
    <Section>
      <h2 className={h2}>Text to binary representation</h2>
      <p className={prose}>
        Converts each character to its 8-bit binary (base-2) representation,
        space-separated. For example <code className="font-mono text-xs">&quot;A&quot;</code> →{" "}
        <code className="font-mono text-xs">01000001</code>. Useful for
        educational purposes, computer science coursework, and visualising how
        text is stored as bits.
      </p>
    </Section>
  );
}

function BinaryToTextContent() {
  return (
    <Section>
      <h2 className={h2}>Binary to text decoding</h2>
      <p className={prose}>
        Interprets a sequence of 8-bit binary numbers as ASCII/UTF-8 characters.
        Accepts space-separated groups of 8 bits. For example{" "}
        <code className="font-mono text-xs">01001000 01101001</code> → "Hi".
      </p>
    </Section>
  );
}

function Rot13Content() {
  return (
    <Section>
      <h2 className={h2}>What is ROT13?</h2>
      <p className={prose}>
        <strong>ROT13</strong> is a simple substitution cipher that replaces
        each letter with the letter 13 positions later in the alphabet. Because
        the alphabet has 26 letters, applying ROT13 twice returns the original
        text — encoding and decoding use the same operation. Non-alphabetic
        characters (digits, punctuation, spaces) pass through unchanged.
      </p>
      <ul className={ul}>
        <li>ROT13 is not encryption — it provides no security</li>
        <li>Historically used on Usenet to hide spoilers and puzzle answers</li>
        <li>Still used in some programming puzzles and CTF challenges</li>
        <li>Example: &quot;Hello&quot; → &quot;Uryyb&quot; → &quot;Hello&quot;</li>
      </ul>
    </Section>
  );
}

function MorseCodeContent() {
  return (
    <Section>
      <h2 className={h2}>Morse code encoder / decoder</h2>
      <p className={prose}>
        <strong>Morse code</strong> represents letters and digits as sequences
        of dots (<code className="font-mono text-xs">·</code>) and dashes (
        <code className="font-mono text-xs">−</code>). Developed in the 1830s
        for telegraph communication, it is still used in amateur radio, aviation
        (VOR/NDB beacons), and emergency signalling. This tool converts plain
        text to Morse code and back.
      </p>
      <ul className={ul}>
        <li>Letters are separated by a single space</li>
        <li>Words are separated by a forward slash or double space</li>
        <li>
          SOS in Morse: <code className="font-mono text-xs">··· −−− ···</code>
        </li>
      </ul>
    </Section>
  );
}

function StringInspectorContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the String Inspector</h2>
      <ol className={ol}>
        <li>Paste or type any string into the input — metrics update in real time.</li>
        <li>Check <strong>Character length</strong> vs <strong>Byte length</strong> — they differ for emoji and non-ASCII characters.</li>
        <li>Scroll the <strong>Codepoints</strong> table to see every Unicode character with its U+ code and name — invisible characters are revealed here.</li>
        <li>Check the <strong>Shannon entropy</strong> value — values above 3.9 suggest random or compressed data; low values indicate repetitive patterns.</li>
      </ol>
      <h2 className={h2}>Deep string inspection and analysis</h2>
      <p className={prose}>
        The <strong>String Inspector</strong> analyses any input string and
        reports: length in characters, length in bytes (UTF-8), Unicode
        codepoints with their names, character frequency distribution, Shannon
        entropy, and line/word counts. Useful for debugging encoding issues,
        analysing passwords, and understanding non-ASCII content.
      </p>
      <ul className={ul}>
        <li>
          <strong>Shannon entropy</strong> — measures randomness in bits per
          character. High entropy (~3.9+) indicates random or compressed data;
          low entropy indicates repetitive or predictable text.
        </li>
        <li>
          <strong>Byte length vs character length</strong> — differs for
          multi-byte Unicode characters like emoji or CJK ideographs.
        </li>
        <li>
          <strong>Invisible characters</strong> — zero-width spaces, soft
          hyphens, and BOM markers are revealed in the codepoint view.
        </li>
      </ul>
    </Section>
  );
}

// ── Dev tools ────────────────────────────────────────────────────────────────

function AesEncryptContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the AES Encrypt / Decrypt tool</h2>
      <ol className={ol}>
        <li>Select <strong>Encrypt</strong>, type or paste the plaintext you want to protect.</li>
        <li>Enter a strong password — the longer and more random, the better. The tool derives a 256-bit key using PBKDF2.</li>
        <li>Click <strong>Encrypt</strong> — copy the Base64 ciphertext output and store or transmit it safely.</li>
        <li>To decrypt, select the <strong>Decrypt</strong> tab, paste the ciphertext, enter the same password, and click <strong>Decrypt</strong>.</li>
        <li>Keep your password separate from the ciphertext — anyone with both can decrypt your data.</li>
      </ol>
      <h2 className={h2}>AES-256-GCM encryption — how it works</h2>
      <p className={prose}>
        This tool encrypts and decrypts text using{" "}
        <strong>AES-256-GCM</strong> — the same algorithm used by TLS 1.3,
        Signal, and most modern security systems. A 256-bit key is derived from
        your password using <strong>PBKDF2</strong> with 310,000 iterations and
        a random salt. GCM (Galois/Counter Mode) provides both confidentiality
        and authenticated integrity — any tampering with the ciphertext is
        detected on decryption. Everything runs in your browser via the Web
        Crypto API; your data and password never leave your device.
      </p>
      <ul className={ul}>
        <li>
          <strong>AES-256</strong> — 256-bit key, 128-bit block size. Brute
          force is computationally infeasible with current hardware.
        </li>
        <li>
          <strong>GCM mode</strong> — authenticated encryption; decryption
          fails if the ciphertext is altered.
        </li>
        <li>
          <strong>PBKDF2</strong> — key derivation with high iteration count
          makes dictionary attacks against the password slow.
        </li>
        <li>
          A unique random salt and IV are generated for every encryption — the
          same plaintext encrypted twice produces different ciphertexts.
        </li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/hash-generator" className="text-accent hover:underline">Hash Generator</Link>
        {", "}
        <Link href="/tools/password-generator" className="text-accent hover:underline">Password Generator</Link>.
      </p>
    </Section>
  );
}

function QrCodeContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the QR Code Generator</h2>
      <ol className={ol}>
        <li>Type or paste any text or URL into the input field — the QR code renders instantly.</li>
        <li>Optional: click <strong>Add logo</strong> to composite your own image inside the code. Pick one of the <strong>nine positions</strong> and drag the size slider; error correction switches to <strong>H (30%)</strong> automatically so the code still scans.</li>
        <li>Keep the logo between <strong>10–25%</strong> — bigger overlays can cover too many modules. If the code is small, the logo is clamped to the scannable area with a &quot;Shrunk to fit&quot; hint.</li>
        <li>Click <strong>Download PNG</strong> for a crisp 1024 px raster image ready for web, print, or slides.</li>
      </ol>
      <h2 className={h2}>QR code generator</h2>
      <p className={prose}>
        Generates a <strong>QR code</strong> from any text or URL. QR (Quick
        Response) codes are 2D barcodes that can encode up to ~4,000 characters.
        They are scanned by smartphone cameras to open URLs, share contact info
        (vCard), connect to Wi-Fi networks, or trigger any action without typing.
      </p>
      <ul className={ul}>
        <li>
          <strong>Error correction levels:</strong> L (7%), M (15%), Q (25%), H
          (30%) — higher levels make the code larger but scannable even if
          partially obscured. This tool uses M normally and switches to H
          whenever a logo is present.
        </li>
        <li>
          For URLs, keep them short — longer content requires a denser QR code
          which is harder to scan at small sizes.
        </li>
        <li>
          Everything is generated on a canvas in your browser and downloaded as
          a 1024 px PNG — nothing is uploaded to a server.
        </li>
      </ul>
    </Section>
  );
}

function UrlParserContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the URL Parser</h2>
      <ol className={ol}>
        <li>Paste any URL — including complex ones with query strings, ports, and fragments — into the input field.</li>
        <li>The tool breaks it into labelled parts: scheme, host, port, path, query parameters, and fragment.</li>
        <li>Query parameters are listed as individual key-value pairs, percent-decoded for readability.</li>
        <li>Click any value in the table to copy it directly to the clipboard.</li>
      </ol>
      <h2 className={h2}>URL components explained</h2>
      <p className={prose}>
        Breaks a URL into its constituent parts and displays them in a structured
        table. Understanding URL anatomy is essential when debugging redirects,
        OAuth flows, webhook configurations, and API endpoint construction.
      </p>
      <ul className={ul}>
        <li>
          <strong>Scheme</strong> — <code className="font-mono text-xs">https://</code> or <code className="font-mono text-xs">http://</code>
        </li>
        <li>
          <strong>Authority</strong> — hostname + optional port, e.g.{" "}
          <code className="font-mono text-xs">api.example.com:8443</code>
        </li>
        <li>
          <strong>Path</strong> — <code className="font-mono text-xs">/v2/users/123</code>
        </li>
        <li>
          <strong>Query string</strong> — key-value pairs after{" "}
          <code className="font-mono text-xs">?</code>, percent-decoded
        </li>
        <li>
          <strong>Fragment</strong> — the hash part (<code className="font-mono text-xs">#section</code>),
          never sent to the server
        </li>
        <li>
          <strong>Credentials</strong> — optional user:password embedded in the
          URL (deprecated for security reasons)
        </li>
      </ul>
    </Section>
  );
}

function BaseConverterContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Number Base Converter</h2>
      <ol className={ol}>
        <li>Type a number into any field — decimal, hex, binary, or octal — and all other bases update instantly.</li>
        <li>For hexadecimal input, use standard digits <code className="font-mono text-xs">0–9</code> and letters <code className="font-mono text-xs">A–F</code> (case-insensitive).</li>
        <li>For binary input, use only <code className="font-mono text-xs">0</code> and <code className="font-mono text-xs">1</code>. Spaces between groups of 4 bits are ignored.</li>
        <li>Click <strong>Copy</strong> next to any field to copy that representation to the clipboard.</li>
      </ol>
      <h2 className={h2}>Number base conversion</h2>
      <p className={prose}>
        Converts integers between <strong>decimal</strong> (base 10),{" "}
        <strong>hexadecimal</strong> (base 16),{" "}
        <strong>binary</strong> (base 2), and <strong>octal</strong> (base 8).
      </p>
      <ul className={ul}>
        <li>
          <strong>Binary (base 2)</strong> — how computers store data. Each bit
          is 0 or 1. Used in bitwise operations, subnet masks, and hardware
          registers.
        </li>
        <li>
          <strong>Octal (base 8)</strong> — digits 0–7. Historically used in
          Unix file permissions (
          <code className="font-mono text-xs">chmod 755</code>).
        </li>
        <li>
          <strong>Hexadecimal (base 16)</strong> — digits 0–9 and A–F. Used for
          memory addresses, colour codes, SHA hashes, and byte-level data.
        </li>
      </ul>
    </Section>
  );
}

function CssMinifierContent() {
  return (
    <Section>
      <h2 className={h2}>CSS minification</h2>
      <p className={prose}>
        Removes whitespace, comments, and redundant characters from CSS to
        reduce file size. A minified CSS file loads faster and reduces bandwidth
        cost. For production, CSS is typically minified as part of the build
        pipeline (webpack, Vite, esbuild) — this tool is for quick manual
        minification or understanding what a bundler produces.
      </p>
      <ul className={ul}>
        <li>Strips all comments and unnecessary whitespace</li>
        <li>Collapses shorthand properties where possible</li>
        <li>Removes trailing semicolons and redundant units on zero values</li>
      </ul>
    </Section>
  );
}

function HtmlMinifierContent() {
  return (
    <Section>
      <h2 className={h2}>HTML minification</h2>
      <p className={prose}>
        Removes whitespace between HTML tags, HTML comments, and optional closing
        tags to reduce page size. Smaller HTML means faster initial server
        response and less data transferred. Modern HTTP/2 with gzip/Brotli
        compression reduces the benefit, but minification still helps for
        uncached responses and data-metered connections.
      </p>
    </Section>
  );
}

function SqlFormatterContent() {
  return (
    <Section>
      <h2 className={h2}>SQL formatter and beautifier</h2>
      <p className={prose}>
        Reformats SQL queries with consistent keyword casing, indentation, and
        line breaks. Makes long, minified, or AI-generated SQL queries readable.
        Supports standard SQL and common dialects (PostgreSQL, MySQL, SQLite,
        SQL Server). Useful for code reviews, documentation, and understanding
        ORM-generated queries.
      </p>
      <ul className={ul}>
        <li>Keywords capitalised (SELECT, FROM, WHERE, JOIN, etc.)</li>
        <li>Each clause on its own line with aligned indentation</li>
        <li>Nested subqueries indented correctly</li>
        <li>All formatting is client-side — your queries never leave your browser</li>
      </ul>
    </Section>
  );
}

function CurlToFetchContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the cURL to Fetch converter</h2>
      <ol className={ol}>
        <li>In Chrome or Firefox DevTools → Network tab, right-click any request and choose <strong>Copy → Copy as cURL</strong>.</li>
        <li>Paste the copied command into the input field.</li>
        <li>The equivalent <code className="font-mono text-xs">fetch()</code> call is generated — headers, method, body, and auth all converted.</li>
        <li>Click <strong>Copy</strong> and paste it into your JavaScript or TypeScript file.</li>
      </ol>
      <h2 className={h2}>Convert cURL commands to JavaScript fetch</h2>
      <p className={prose}>
        Pastes a <code className="font-mono text-xs">curl</code> command (e.g.
        from browser DevTools → Copy as cURL) and converts it to a JavaScript{" "}
        <code className="font-mono text-xs">fetch()</code> call with the same
        headers, method, and body. Saves time when implementing API calls in a
        frontend or Node.js application.
      </p>
      <ul className={ul}>
        <li>Handles <code className="font-mono text-xs">-H</code> headers, <code className="font-mono text-xs">-d</code> data, <code className="font-mono text-xs">-X</code> method flags</li>
        <li>JSON bodies are kept as-is and passed to <code className="font-mono text-xs">JSON.stringify()</code></li>
        <li>Basic auth (<code className="font-mono text-xs">-u user:pass</code>) becomes an Authorization header</li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/curl-formatter" className="text-accent hover:underline">cURL Formatter</Link>
        {", "}
        <Link href="/api-tester" className="text-accent hover:underline">API Tester</Link>.
      </p>
    </Section>
  );
}

function CurlFormatterContent() {
  return (
    <Section>
      <h2 className={h2}>cURL command formatter</h2>
      <p className={prose}>
        Reformats a cURL command from a single long line to multi-line with each
        flag on its own line (POSIX backslash continuation), or collapses a
        multi-line cURL to a single line. Makes long cURL commands readable for
        documentation and sharing.
      </p>
    </Section>
  );
}

function StringEscapeContent() {
  return (
    <Section>
      <h2 className={h2}>String escaping</h2>
      <p className={prose}>
        Escapes special characters in a string for safe embedding in different
        contexts. The wrong escaping (or missing escaping) causes syntax errors,
        broken output, or security vulnerabilities.
      </p>
      <ul className={ul}>
        <li>
          <strong>JSON</strong> — escapes quotes, backslashes, and control
          characters. Required before embedding strings in JSON values.
        </li>
        <li>
          <strong>JavaScript</strong> — similar to JSON but also handles
          template literal backticks and script-end sequences.
        </li>
        <li>
          <strong>SQL</strong> — escapes single quotes to prevent SQL injection
          (always prefer parameterised queries in production code).
        </li>
        <li>
          <strong>Regex</strong> — escapes metacharacters (
          <code className="font-mono text-xs">. * + ? ^ $ [ ] ( ) | { } \</code>)
          so a literal string can be used as a regex pattern.
        </li>
      </ul>
    </Section>
  );
}

function MimeLookupContent() {
  return (
    <Section>
      <h2 className={h2}>MIME type lookup</h2>
      <p className={prose}>
        Looks up the MIME type (Content-Type) for a given file extension, or
        maps a MIME type back to its common file extension. MIME types are sent
        in HTTP{" "}
        <code className="font-mono text-xs">Content-Type</code> headers to tell
        browsers how to handle a response — for example{" "}
        <code className="font-mono text-xs">application/json</code>,{" "}
        <code className="font-mono text-xs">image/svg+xml</code>, or{" "}
        <code className="font-mono text-xs">text/css</code>.
      </p>
      <ul className={ul}>
        <li>Essential when configuring web server MIME types (Nginx, Apache, Caddy)</li>
        <li>Needed when building file upload handlers that validate by content type</li>
        <li>Useful for setting correct Content-Type on S3 object uploads</li>
      </ul>
    </Section>
  );
}

function SemverCompareContent() {
  return (
    <Section>
      <h2 className={h2}>Semantic versioning (SemVer)</h2>
      <p className={prose}>
        Compare two versions using the same rules as npm, Yarn, and pnpm:
        major.minor.patch with optional prerelease tags (
        <code className="font-mono text-xs">-alpha.1</code>,
        <code className="font-mono text-xs">-rc.0</code>). The comparator
        validates each string, normalizes values like{" "}
        <code className="font-mono text-xs">v1.0.0</code>, and reports{" "}
        <code className="font-mono text-xs">semver.compare</code> and{" "}
        <code className="font-mono text-xs">semver.diff</code> so you can see
        whether a bump is major, minor, or patch — exactly what you need when
        reviewing dependency upgrades or release tags in CI.
      </p>
    </Section>
  );
}

function ChmodCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Unix file permissions</h2>
      <p className={prose}>
        Converts between numeric octal modes (
        <code className="font-mono text-xs">755</code>,{" "}
        <code className="font-mono text-xs">0644</code>) and symbolic notation (
        <code className="font-mono text-xs">rwxr-xr-x</code>). Paste output from{" "}
        <code className="font-mono text-xs">ls -l</code> (optional leading file-type
        letter) or a stat-style four-digit octal value to see setuid, setgid, and
        sticky bits. All processing runs in your browser — ideal when writing
        Dockerfiles, Ansible tasks, Terraform{" "}
        <code className="font-mono text-xs">file</code> resources, or shell scripts
        that set ownership and mode.
      </p>
    </Section>
  );
}

function DotenvParserContent() {
  return (
    <Section>
      <h2 className={h2}>Dotenv (.env) files</h2>
      <p className={prose}>
        Parses KEY=value lines from a{" "}
        <code className="font-mono text-xs">.env</code> file into JSON, skips
        comments and blank lines, understands optional{" "}
        <code className="font-mono text-xs">export</code>, and warns when the same
        key appears twice (later assignments win, matching typical dotenv loaders).
        Use it to sanity-check secrets before committing example env files,
        compare staging vs production blocks, or convert a pasted env snippet into
        structured data for documentation — without uploading anything to a server.
      </p>
    </Section>
  );
}

function HtmlPreviewContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the HTML Preview tool</h2>
      <ol className={ol}>
        <li>Type or paste HTML into the editor on the left — the rendered result appears in the preview pane on the right instantly.</li>
        <li>Include <code className="font-mono text-xs">&lt;style&gt;</code> tags to test CSS, or a full <code className="font-mono text-xs">&lt;!DOCTYPE html&gt;</code> document for a complete page preview.</li>
        <li>Toggle <strong>JS off</strong> to disable script execution for safe previewing of untrusted HTML snippets.</li>
        <li>Resize the preview pane to check responsive layouts at different widths.</li>
      </ol>
      <h2 className={h2}>Live HTML preview — sandboxed browser</h2>
      <p className={prose}>
        Renders HTML in a sandboxed iframe so you can preview markup, CSS, and
        (optionally) JavaScript without running a local dev server. The sandbox
        attribute prevents the preview from accessing parent window context or
        cookies, making it safe to test untrusted HTML snippets.
      </p>
      <ul className={ul}>
        <li>Instant render on every keystroke — no build step</li>
        <li>JavaScript execution can be toggled off for safe static previews</li>
        <li>Useful for testing email HTML, widget embeds, and documentation snippets</li>
      </ul>
    </Section>
  );
}

function MarkdownPreviewContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Markdown Preview editor</h2>
      <ol className={ol}>
        <li>Type Markdown syntax in the left editor pane — the rendered output updates in the right pane in real time.</li>
        <li>Use the toolbar shortcuts for common formatting: bold, italic, links, code blocks, and lists.</li>
        <li>Click <strong>Copy HTML</strong> to copy the rendered HTML output — useful for pasting into a CMS or email builder.</li>
        <li>Click <strong>Download</strong> to save the Markdown source as a <code className="font-mono text-xs">.md</code> file.</li>
      </ol>
      <h2 className={h2}>Live Markdown preview editor</h2>
      <p className={prose}>
        A split-pane editor that renders your Markdown in real time alongside
        the source. Uses <strong>GitHub Flavored Markdown</strong> (GFM), the
        same dialect GitHub uses for README files and issues. Write Markdown on
        the left, see the rendered result on the right instantly.
      </p>
      <ul className={ul}>
        <li>Tables with per-column alignment, task lists, strikethrough, fenced code blocks and auto-linked URLs</li>
        <li>Headings, bold, italic, inline code, links and bullet lists</li>
        <li>Copy the rendered HTML with one click for pasting into a CMS</li>
        <li>Great for drafting README files, blog posts, and API documentation</li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/markdown-to-html" className="text-accent hover:underline">Markdown → HTML</Link>
        {", "}
        <Link href="/tools/html-to-markdown" className="text-accent hover:underline">HTML → Markdown</Link>.
      </p>
    </Section>
  );
}

// ── Text tools ───────────────────────────────────────────────────────────────

function SlugGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>What is a URL slug?</h2>
      <p className={prose}>
        A <strong>URL slug</strong> is the human-readable part of a URL that
        identifies a page — for example, in{" "}
        <code className="font-mono text-xs">devbench.co.in/tools/slug-generator</code>,
        the slug is <code className="font-mono text-xs">slug-generator</code>.
        Slugs are lowercase, hyphen-separated, and contain only ASCII
        alphanumeric characters. Good slugs improve SEO and readability.
      </p>
      <ul className={ul}>
        <li>Non-ASCII characters (accents, CJK) are transliterated to ASCII</li>
        <li>Spaces and underscores are replaced with hyphens</li>
        <li>Consecutive hyphens are collapsed to a single hyphen</li>
        <li>Common stop words can optionally be removed</li>
      </ul>
    </Section>
  );
}

function LoremIpsumContent() {
  return (
    <Section>
      <h2 className={h2}>Lorem Ipsum — placeholder text generator</h2>
      <p className={prose}>
        <strong>Lorem ipsum</strong> is standard placeholder text used in
        graphic design, web design, and publishing to fill layouts before real
        content is available. The text is derived from Cicero&apos;s{" "}
        <em>de Finibus Bonorum et Malorum</em> (45 BC) and has been the
        industry standard dummy text since the 1500s.
      </p>
      <p className={prose}>
        Generate any number of paragraphs, sentences, or individual words.
        Using non-sensical placeholder text (rather than real copy) prevents
        readers from focusing on content instead of layout during design review.
      </p>
    </Section>
  );
}

function LineSorterContent() {
  return (
    <Section>
      <h2 className={h2}>Sort, deduplicate, and shuffle lines</h2>
      <p className={prose}>
        Sorts lines alphabetically (A→Z or Z→A), reverses line order, removes
        duplicate lines, or shuffles them randomly. Useful for cleaning up
        import lists, alphabetising glossaries, deduplicating CSV columns, and
        randomising quiz questions.
      </p>
    </Section>
  );
}

function FindReplaceContent() {
  return (
    <Section>
      <h2 className={h2}>Find and replace with optional regex</h2>
      <p className={prose}>
        Performs find-and-replace on text, with support for regular expressions
        and case-insensitive matching. Use regex capture groups to rearrange
        matched content in the replacement — for example, swap{" "}
        <code className="font-mono text-xs">(\w+), (\w+)</code> to{" "}
        <code className="font-mono text-xs">$2 $1</code> to convert
        &quot;Last, First&quot; to &quot;First Last&quot;.
      </p>
    </Section>
  );
}

function WhitespaceNormalizerContent() {
  return (
    <Section>
      <h2 className={h2}>Whitespace normalisation modes</h2>
      <ul className={ul}>
        <li>
          <strong>Collapse spaces</strong> — reduces multiple consecutive spaces
          to a single space
        </li>
        <li>
          <strong>Trim lines</strong> — removes leading and trailing whitespace
          from every line
        </li>
        <li>
          <strong>Remove blank lines</strong> — deletes empty or whitespace-only
          lines
        </li>
        <li>
          <strong>All normalisations</strong> — applies all of the above in one
          pass
        </li>
      </ul>
      <p className={prose}>
        Useful for cleaning up copy-pasted text, normalising log files, and
        preparing input for parsers that are sensitive to whitespace.
      </p>
    </Section>
  );
}

function StringReverseContent() {
  return (
    <Section>
      <h2 className={h2}>String reversal with Unicode support</h2>
      <p className={prose}>
        Reverses a string character by character with full Unicode support —
        emoji, multi-byte characters, and combining diacritics are handled as
        single units using Unicode grapheme segmentation, so{" "}
        <code className="font-mono text-xs">Hello 👋</code> reverses to{" "}
        <code className="font-mono text-xs">👋 olleH</code> rather than
        producing garbled output from naive byte reversal.
      </p>
    </Section>
  );
}

function HtmlToMarkdownContent() {
  return (
    <Section>
      <h2 className={h2}>HTML to Markdown conversion</h2>
      <p className={prose}>
        Converts HTML markup back to Markdown syntax. Useful when migrating
        content from a CMS or rich-text editor (which stores HTML) to a
        Markdown-based documentation system, static site generator, or
        version-controlled text files.
      </p>
      <ul className={ul}>
        <li>Headings → <code className="font-mono text-xs"># ## ###</code></li>
        <li>Bold/italic → <code className="font-mono text-xs">**bold** *italic*</code></li>
        <li>Links → <code className="font-mono text-xs">[text](url)</code></li>
        <li>Unordered and ordered lists preserved</li>
        <li>Code blocks and inline code preserved</li>
      </ul>
    </Section>
  );
}

function HtmlToTextContent() {
  return (
    <Section>
      <h2 className={h2}>Strip HTML tags — extract plain text</h2>
      <p className={prose}>
        Removes all HTML tags and returns just the plain text content. Useful
        for indexing web page content, generating email plain-text fallbacks,
        extracting readable text from scraped HTML, and feeding HTML content
        into text-analysis or NLP pipelines.
      </p>
    </Section>
  );
}

function StripMarkdownContent() {
  return (
    <Section>
      <h2 className={h2}>Remove Markdown formatting</h2>
      <p className={prose}>
        Strips all Markdown syntax characters and returns plain text. Useful
        for feeding Markdown content into word counters, search indexes, or
        text-to-speech systems that should not read out formatting symbols.
      </p>
    </Section>
  );
}

// ── Conversion ───────────────────────────────────────────────────────────────

function TemperatureConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Celsius, Fahrenheit, and Kelvin conversion</h2>
      <p className={prose}>
        Converts temperatures between Celsius (°C), Fahrenheit (°F), and Kelvin
        (K). Kelvin is the SI base unit of temperature used in science and
        engineering — 0 K is absolute zero, the coldest possible temperature (
        −273.15 °C). Fahrenheit is used primarily in the United States; Celsius
        is the standard everywhere else.
      </p>
      <ul className={ul}>
        <li>Water freezes at 0 °C / 32 °F / 273.15 K</li>
        <li>Water boils at 100 °C / 212 °F / 373.15 K</li>
        <li>Body temperature ≈ 37 °C / 98.6 °F</li>
        <li>Absolute zero = −273.15 °C / −459.67 °F / 0 K</li>
      </ul>
    </Section>
  );
}

function UnitConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Unit converter — length, weight, area, volume, speed</h2>
      <p className={prose}>
        Converts between metric and imperial units across multiple categories.
        The metric system (SI) is the international standard used in science and
        most countries. Imperial/US customary units (inches, pounds, gallons,
        mph) are still used in the United States and some other contexts.
      </p>
      <ul className={ul}>
        <li><strong>Length:</strong> mm, cm, m, km, inch, ft, yd, mile, nautical mile</li>
        <li><strong>Weight:</strong> mg, g, kg, tonne, oz, lb, stone</li>
        <li><strong>Area:</strong> m², km², ft², acre, hectare</li>
        <li><strong>Volume:</strong> ml, l, m³, tsp, tbsp, fl oz, cup, pint, quart, gallon</li>
        <li><strong>Speed:</strong> m/s, km/h, mph, knot, Mach</li>
      </ul>
    </Section>
  );
}

function ByteConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Data size conversion</h2>
      <p className={prose}>
        Converts between byte, kilobyte, megabyte, gigabyte, terabyte, and
        petabyte. Useful when comparing storage capacities, API rate limits,
        file size constraints, and network throughput values.
      </p>
      <ul className={ul}>
        <li>
          <strong>SI prefixes</strong> (powers of 1000): 1 KB = 1,000 bytes —
          used by hard drive manufacturers and network speeds.
        </li>
        <li>
          <strong>IEC prefixes</strong> (powers of 1024): 1 KiB = 1,024 bytes
          — used by operating systems for RAM and file sizes.
        </li>
      </ul>
    </Section>
  );
}

function NumberToWordsContent() {
  return (
    <Section>
      <h2 className={h2}>Number to words conversion</h2>
      <p className={prose}>
        Converts any integer to its English word representation — for example{" "}
        <code className="font-mono text-xs">1,234,567</code> → &quot;one million
        two hundred and thirty-four thousand five hundred and sixty-seven&quot;.
        Whole numbers up to 21 digits and decimal fractions are supported.
      </p>
      <p className={prose}>
        Three output formats cover the common uses: plain words for documents
        and accessibility labels, cheque-style currency wording (&quot;One
        Million Two Hundred and Thirty-Four Thousand Five Hundred and
        Sixty-Seven Rupees Only&quot;, also available in dollars and cents),
        and ordinals (&quot;twenty-first&quot;, &quot;one hundredth&quot;).
        The numbering can follow the international system (million, billion)
        or the Indian system — the same number in Indian mode reads
        &quot;twelve lakh thirty-four thousand five hundred and
        sixty-seven&quot;.
      </p>
    </Section>
  );
}

function RomanNumeralsContent() {
  return (
    <Section>
      <h2 className={h2}>Roman numerals — conversion and reference</h2>
      <p className={prose}>
        Converts integers to Roman numerals and vice versa. Paste a number like
        <code className="font-mono text-xs"> 2024</code> to get{" "}
        <code className="font-mono text-xs">MMXXIV</code>, or paste a Roman
        numeral to decode it. Roman numerals are still used for book chapters,
        film sequels, clock faces, and year designations.
      </p>
    </Section>
  );
}

function DurationConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Duration conversion</h2>
      <p className={prose}>
        Converts a duration value between seconds, minutes, hours, days, and
        weeks, outputting a full breakdown. Useful when working with API
        timeouts, JWT expiry values, cache TTLs, and rate limit windows.
      </p>
    </Section>
  );
}

function PercentageCalcContent() {
  return (
    <Section>
      <h2 className={h2}>Percentage calculator</h2>
      <p className={prose}>
        Calculates percentages for common operations: &quot;What is X% of Y?&quot;,
        &quot;X is what % of Y?&quot;, and &quot;What is the % change from X to Y?&quot;.
        Useful for business metrics, financial analysis, test scores, and
        discount calculations.
      </p>
    </Section>
  );
}

function AspectRatioContent() {
  return (
    <Section>
      <h2 className={h2}>Aspect ratio calculator</h2>
      <p className={prose}>
        Enter any two dimensions (width × height) to calculate the simplified
        aspect ratio and find equivalent dimensions at different sizes. Essential
        for responsive image sizing, video embeds, viewport calculations, and
        maintaining proportions when resizing assets.
      </p>
      <ul className={ul}>
        <li>16:9 — widescreen video standard (1920×1080, 2560×1440, 3840×2160)</li>
        <li>4:3 — traditional TV and monitor format</li>
        <li>1:1 — square; used for social media profile images</li>
        <li>21:9 — ultrawide monitor format</li>
      </ul>
    </Section>
  );
}

function TimezoneConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Timezone converter</h2>
      <p className={prose}>
        Converts a time from one timezone to all major world timezones
        simultaneously. Useful for scheduling meetings across regions,
        understanding API timestamp values, and working with distributed teams.
        All conversions are computed client-side using the browser&apos;s
        Intl.DateTimeFormat API.
      </p>
    </Section>
  );
}

// ── Finance ──────────────────────────────────────────────────────────────────

function SimpleInterestContent() {
  return (
    <Section>
      <h2 className={h2}>Simple interest formula</h2>
      <p className={prose}>
        Simple interest is calculated as <strong>P × R × T</strong> — principal
        × annual rate × time in years. Unlike compound interest, simple interest
        does not add earned interest back to the principal. Used for short-term
        loans, treasury bills, and fixed deposits in some countries.
      </p>
    </Section>
  );
}

function GstCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>GST calculator — add or extract GST</h2>
      <p className={prose}>
        Calculates Goods and Services Tax (GST) in India for all standard rates:
        0%, 5%, 12%, 18%, and 28%. Switch between exclusive (add GST to net
        price) and inclusive (extract GST from gross price) modes. Also shows
        the CGST and SGST/UTGST split for intra-state transactions.
      </p>
    </Section>
  );
}

function DiscountCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Discount calculator</h2>
      <p className={prose}>
        Calculates the discounted price, savings amount, and effective discount
        percentage from an original price and discount rate — or works backwards
        to find what discount percentage was applied given original and sale
        prices.
      </p>
    </Section>
  );
}

function TipCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Tip calculator with bill splitting</h2>
      <p className={prose}>
        Calculates the tip amount and total bill for a given tip percentage, and
        optionally splits the total between multiple people. Common tip
        percentages are 15% (standard), 18% (good service), and 20–25%
        (excellent service).
      </p>
    </Section>
  );
}

function RoiCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Return on Investment (ROI) calculator</h2>
      <p className={prose}>
        ROI = (Net Profit / Cost of Investment) × 100. Enter your initial
        investment cost and final value (or net gain) to calculate the ROI
        percentage and annualised return. Useful for comparing investment
        options, marketing campaign performance, and business project viability.
      </p>
    </Section>
  );
}

function ProfitLossContent() {
  return (
    <Section>
      <h2 className={h2}>Profit and loss calculator</h2>
      <p className={prose}>
        Calculates profit or loss amount and percentage given cost price and
        selling price. Essential for retail pricing, trading, and financial
        reporting. Also shows break-even selling price for a target profit
        percentage.
      </p>
    </Section>
  );
}

function CompoundInterestContent() {
  return (
    <Section>
      <h2 className={h2}>Compound interest calculator</h2>
      <p className={prose}>
        Compound interest grows faster than simple interest because earned
        interest is reinvested. The formula is{" "}
        <strong>A = P(1 + r/n)^(nt)</strong> — principal × (1 + rate/periods)
        raised to (periods × time). Small differences in rate or compounding
        frequency have a large effect over long time horizons.
      </p>
    </Section>
  );
}

function LoanEmiContent() {
  return (
    <Section>
      <h2 className={h2}>Loan EMI calculator</h2>
      <p className={prose}>
        Calculates the Equated Monthly Instalment (EMI) for a loan given
        principal, annual interest rate, and tenure in months. Also shows the
        total interest paid over the loan period and a full amortisation
        breakdown. Used for home loans, car loans, and personal loans.
      </p>
      <p className={prose}>
        EMI formula: <strong>E = P × r × (1+r)^n / ((1+r)^n − 1)</strong> where
        P = principal, r = monthly rate, n = number of months.
      </p>
    </Section>
  );
}

function SalaryHikeContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Salary Hike calculator</h2>
      <ol className={ol}>
        <li>Choose whether your numbers are <strong>annual</strong> (CTC per year) or <strong>monthly</strong> (gross or take-home per month).</li>
        <li>Enter your <strong>old</strong> salary and <strong>new</strong> salary in the same units.</li>
        <li>Read the percentage change, absolute difference, and estimated monthly bump.</li>
      </ol>
      <h2 className={h2}>What is a salary hike percentage?</h2>
      <p className={prose}>
        The hike percentage is <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">(new − old) / old × 100</code>. It
        describes how much larger the new package is relative to the old one — useful for comparing offers, promotions, and inflation
        adjustments. This tool does not model tax, bonus, stock, or deductions; it only compares the two numbers you enter.
      </p>
    </Section>
  );
}

// ── Health ───────────────────────────────────────────────────────────────────

function BmiCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Body Mass Index (BMI) calculator</h2>
      <p className={prose}>
        BMI = weight (kg) / height² (m²). The WHO classification: underweight
        &lt;18.5, normal weight 18.5–24.9, overweight 25–29.9, obese ≥30. BMI
        is a screening tool, not a diagnostic measure — it does not account for
        muscle mass, bone density, age, or fat distribution.
      </p>
    </Section>
  );
}

function BmrCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Basal Metabolic Rate (BMR) calculator</h2>
      <p className={prose}>
        BMR is the number of calories your body burns at rest to maintain basic
        functions (breathing, circulation, organ function). Calculated using the
        Mifflin–St Jeor equation — the most accurate formula for the general
        population. Multiply BMR by your activity factor (TDEE) to estimate
        daily caloric needs.
      </p>
    </Section>
  );
}

function CalorieCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Daily calorie needs (TDEE calculator)</h2>
      <p className={prose}>
        Total Daily Energy Expenditure (TDEE) = BMR × activity multiplier.
        Activity levels: sedentary (×1.2), light exercise (×1.375), moderate
        (×1.55), very active (×1.725), extra active (×1.9). Consume at TDEE to
        maintain weight; subtract 500 kcal/day for ~0.5 kg/week loss.
      </p>
    </Section>
  );
}

function WaterIntakeContent() {
  return (
    <Section>
      <h2 className={h2}>Daily water intake calculator</h2>
      <p className={prose}>
        General guidelines recommend 35 ml of water per kg of body weight per
        day, adjusted for climate and physical activity. Exercise adds
        approximately 500–1000 ml per hour of moderate activity. This calculator
        gives a personalised baseline — individual needs vary.
      </p>
    </Section>
  );
}

function BodyFatContent() {
  return (
    <Section>
      <h2 className={h2}>Body fat percentage estimator</h2>
      <p className={prose}>
        Estimates body fat percentage from BMI, age, and sex using the
        Deurenberg formula. A rough estimate — accurate body fat measurement
        requires DEXA scan or hydrostatic weighing. Essential fat: 2–5% (men),
        10–13% (women); athletic range: 6–13% (men), 14–20% (women).
      </p>
    </Section>
  );
}

// ── Math ─────────────────────────────────────────────────────────────────────

function QuadraticSolverContent() {
  return (
    <Section>
      <h2 className={h2}>Quadratic equation solver</h2>
      <p className={prose}>
        Solves equations of the form <strong>ax² + bx + c = 0</strong> using
        the quadratic formula: <strong>x = (−b ± √(b² − 4ac)) / 2a</strong>.
        The discriminant b² − 4ac determines the nature of the roots: positive
        → two real roots, zero → one repeated root, negative → two complex
        conjugate roots.
      </p>
    </Section>
  );
}

function PythagoreanContent() {
  return (
    <Section>
      <h2 className={h2}>Pythagorean theorem calculator</h2>
      <p className={prose}>
        The Pythagorean theorem states that in a right-angled triangle,{" "}
        <strong>a² + b² = c²</strong> where c is the hypotenuse. Enter any two
        sides to calculate the third. Used in geometry, construction,
        navigation, and 2D/3D vector calculations.
      </p>
    </Section>
  );
}

function GcdLcmContent() {
  return (
    <Section>
      <h2 className={h2}>GCD and LCM calculator</h2>
      <p className={prose}>
        The <strong>Greatest Common Divisor</strong> (GCD, also called HCF) is
        the largest integer that divides both numbers without remainder.
        The <strong>Least Common Multiple</strong> (LCM) is the smallest integer
        divisible by both numbers. Computed using the Euclidean algorithm.
        Used for simplifying fractions, scheduling problems, and number theory.
      </p>
    </Section>
  );
}

// ── DateTime ─────────────────────────────────────────────────────────────────

function AgeCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Age calculator</h2>
      <p className={prose}>
        Calculates exact age in years, months, and days from a birth date to
        today (or any target date). Also shows the next birthday, total days
        lived, and day of the week you were born. Handles leap years and
        month-length differences correctly.
      </p>
    </Section>
  );
}

function DaysBetweenContent() {
  return (
    <Section>
      <h2 className={h2}>Days between dates</h2>
      <p className={prose}>
        Calculates the exact number of days, weeks, months, and years between
        two dates. Optionally excludes weekends to count working days. Useful
        for project planning, contract durations, SLA calculations, and deadline
        tracking.
      </p>
    </Section>
  );
}

function CountdownContent() {
  return (
    <Section>
      <h2 className={h2}>Countdown calculator</h2>
      <p className={prose}>
        Shows the time remaining until a future date in years, months, weeks,
        days, hours, minutes, and seconds. Useful for tracking product launch
        dates, conference deadlines, subscription renewals, and personal
        milestones.
      </p>
    </Section>
  );
}

function WeekNumberContent() {
  return (
    <Section>
      <h2 className={h2}>ISO week number calculator</h2>
      <p className={prose}>
        Returns the ISO 8601 week number for any date. ISO weeks start on Monday
        and week 1 is the week containing the first Thursday of the year.
        Week numbers are widely used in manufacturing, logistics, and project
        management — especially in Europe and for fiscal calendars.
      </p>
    </Section>
  );
}

function DueDateContent() {
  return (
    <Section>
      <h2 className={h2}>Pregnancy due date calculator</h2>
      <p className={prose}>
        Estimates the expected due date from the last menstrual period (LMP)
        using Naegele&apos;s rule: LMP + 280 days (40 weeks). Also shows the
        current gestational week. Note: this is an estimate — actual due dates
        are confirmed by ultrasound measurement.
      </p>
    </Section>
  );
}

function StopwatchContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the online stopwatch</h2>
      <ol className={ol}>
        <li>
          Press <strong className="text-foreground">Start</strong> — the display
          counts in MM:SS.cs (minutes, seconds, centiseconds) using the
          browser&apos;s performance clock.
        </li>
        <li>
          Press <strong className="text-foreground">Lap</strong> while running to
          record a checkpoint. Every row shows the split since the previous lap
          and the total elapsed time, with the fastest lap highlighted in green.
        </li>
        <li>
          <strong className="text-foreground">Pause</strong> freezes the clock at
          the exact millisecond and{" "}
          <strong className="text-foreground">Resume</strong> continues from
          there; <strong className="text-foreground">Reset</strong> clears both
          the time and the lap list.
        </li>
      </ol>
      <h2 className={h2}>Why it stays accurate in background tabs</h2>
      <p className={prose}>
        The display is computed from timestamps (performance.now()) rather than
        by counting timer ticks, so a throttled or backgrounded tab does not
        slow the count — when you return, the stopwatch shows the true elapsed
        time. That makes it trustworthy for lab timings, workout laps, and
        anything where interval drift would matter.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/timer" className="text-accent hover:underline">
          Online Timer
        </Link>
        {", "}
        <Link href="/tools/countdown-creator" className="text-accent hover:underline">
          Countdown Creator
        </Link>
        {", and "}
        <Link href="/tools/world-clock" className="text-accent hover:underline">
          World Clock
        </Link>
        .
      </p>
    </Section>
  );
}

function TimerContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the countdown timer</h2>
      <ol className={ol}>
        <li>
          Pick a preset — 1, 3, 5, 10 or 25 minutes (the last one is the
          pomodoro focus length) — or type exact minutes (0–999) and seconds
          (0–59) in the fields.
        </li>
        <li>
          Press <strong className="text-foreground">Start</strong>. The progress
          bar drains as the MM:SS (or H:MM:SS) display counts down;{" "}
          <strong className="text-foreground">Pause</strong> and{" "}
          <strong className="text-foreground">Resume</strong> hold and continue
          the countdown, and <strong className="text-foreground">Reset</strong>{" "}
          returns it to the full duration.
        </li>
        <li>
          At zero the display turns red, a Time&apos;s up! message appears, and
          a three-beep alarm sounds — the audio starts from your Start click,
          which is what browsers require before a page may play sound.
        </li>
      </ol>
      <h2 className={h2}>Why the countdown never drifts</h2>
      <p className={prose}>
        Remaining time is recomputed from an end timestamp minus the current
        clock on every tick, instead of decrementing a counter. A backgrounded
        or throttled tab therefore resumes at exactly the right value — switch
        away mid-cook, come back, and the timer still knows the truth.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/stopwatch" className="text-accent hover:underline">
          Stopwatch
        </Link>
        {", "}
        <Link href="/tools/countdown-creator" className="text-accent hover:underline">
          Countdown Creator
        </Link>
        {", and "}
        <Link href="/tools/countdown-calculator" className="text-accent hover:underline">
          Countdown Calculator
        </Link>
        .
      </p>
    </Section>
  );
}

function CountdownCreatorContent() {
  return (
    <Section>
      <h2 className={h2}>How to create a countdown</h2>
      <ol className={ol}>
        <li>
          Give the countdown a label (for example Diwali, launch day or exam
          day), then pick the target date and time — both are interpreted in
          your local timezone.
        </li>
        <li>
          The four cards tick down live: days, hours, minutes and seconds until
          the moment. Once the target passes, the cards are replaced by a green
          banner announcing that the moment has arrived.
        </li>
        <li>
          Press <strong className="text-foreground">Copy share link</strong> to
          capture a URL with the target and label encoded in it — anyone who
          opens it lands on the same countdown, already running.
        </li>
      </ol>
      <h2 className={h2}>Creator or calculator?</h2>
      <p className={prose}>
        Use the <strong className="text-foreground">Countdown Creator</strong>{" "}
        when you want a ticking display and a link to share. Use the{" "}
        <Link href="/tools/countdown-calculator" className="text-accent hover:underline">
          Countdown Calculator
        </Link>{" "}
        when you want the arithmetic instead — a one-off breakdown of the
        remaining time in years, months, weeks, days, hours and minutes.
        Everything runs in your browser: the link contains your target and
        label because you chose to share it, and nothing else is transmitted.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/timer" className="text-accent hover:underline">
          Online Timer
        </Link>
        {", "}
        <Link href="/tools/days-between-dates" className="text-accent hover:underline">
          Days Between Dates
        </Link>
        {", and "}
        <Link href="/tools/world-clock" className="text-accent hover:underline">
          World Clock
        </Link>
        .
      </p>
    </Section>
  );
}

function CalendarGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>How to generate a printable calendar</h2>
      <ol className={ol}>
        <li>
          Enter a year (1900–2200) and pick the range: a full twelve-month
          sheet, or a single month with the month dropdown.
        </li>
        <li>
          Choose whether weeks start on{" "}
          <strong className="text-foreground">Sunday</strong> or{" "}
          <strong className="text-foreground">Monday</strong> — every date
          re-aligns to the right column instantly — and optionally give the
          calendar a title that prints above the grid.
        </li>
        <li>
          Press <strong className="text-foreground">Print calendar</strong>.
          The print layout excludes the site navigation, form fields and
          buttons, so the paper (or PDF, from the same dialog) carries only the
          grid and your title, with each month kept intact across pages.
        </li>
      </ol>
      <h2 className={h2}>Leap years and weekday alignment</h2>
      <p className={prose}>
        Each month is laid out from the date itself using full Gregorian rules:
        February holds 29 days in 2024, 2028 and 2000, but not in 1900 or 2100,
        and the first of every month lands in the correct weekday column
        whatever week start you choose. Today&apos;s date is highlighted in the
        grid when the visible year matches.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/custom-calendar" className="text-accent hover:underline">
          Custom Calendar
        </Link>
        {", "}
        <Link href="/tools/countdown-creator" className="text-accent hover:underline">
          Countdown Creator
        </Link>
        {", and "}
        <Link href="/tools/days-between-dates" className="text-accent hover:underline">
          Days Between Dates
        </Link>
        .
      </p>
    </Section>
  );
}

function CustomCalendarContent() {
  return (
    <Section>
      <h2 className={h2}>How to build your own calendar</h2>
      <ol className={ol}>
        <li>
          Click any day in the month grid — the date picker jumps to it — type
          a name in{" "}
          <strong className="text-foreground">Event name</strong> and press{" "}
          <strong className="text-foreground">Add event</strong>. The date
          picker also works directly if you prefer typing the date.
        </li>
        <li>
          Events show up twice: as an accent dot on the date in the grid, and
          as a row under the calendar with its distance from today — today,
          tomorrow, in 12 days, or 3 days ago. A per-cell label counts events
          when a date holds more than one.
        </li>
        <li>
          Move between months with the arrows, jump back with{" "}
          <strong className="text-foreground">Today</strong>, and print the
          grid plus its event list — navigation, forms and delete buttons stay
          off the paper.
        </li>
      </ol>
      <h2 className={h2}>Where your events live</h2>
      <p className={prose}>
        Events are kept in this browser&apos;s local storage under a
        DevBench-specific key and never leave your device — there is no account
        and no sync, so clearing site data for devbench.co.in removes them.
        Everything else (weekday alignment, days-until labels, print layout)
        runs in the page.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/calendar-generator" className="text-accent hover:underline">
          Calendar Generator
        </Link>
        {", "}
        <Link href="/date-calculator" className="text-accent hover:underline">
          Date Calculator
        </Link>
        {", and "}
        <Link href="/tools/countdown-creator" className="text-accent hover:underline">
          Countdown Creator
        </Link>
        .
      </p>
    </Section>
  );
}

function OnThisDayContent() {
  return (
    <Section>
      <h2 className={h2}>How to use On This Day</h2>
      <ol className={ol}>
        <li>
          The date defaults to today — change it with the picker to look up any
          other day, or press{" "}
          <strong className="text-foreground">Today</strong> to jump back.
        </li>
        <li>
          Switch between the four tabs:{" "}
          <strong className="text-foreground">Events</strong>,{" "}
          <strong className="text-foreground">Births</strong>,{" "}
          <strong className="text-foreground">Deaths</strong> and{" "}
          <strong className="text-foreground">Holidays</strong>. Each shows its
          entry count as soon as that section has loaded.
        </li>
        <li>
          Entries appear oldest first with the year badged beside them. Thirty
          rows show at a time — press{" "}
          <strong className="text-foreground">Show more</strong> to page through
          the rest, and follow any Wikipedia link for the full article.
        </li>
      </ol>
      <h2 className={h2}>Where the entries come from</h2>
      <p className={prose}>
        Everything is served by Wikipedia&apos;s On This Day API: events,
        births, deaths and holidays recorded against the selected date, with
        thumbnails and article links where Wikipedia has them. Sections fetch on
        demand and cache in memory per date, so a date with two hundred births
        never blocks the event list, and flipping between dates is instant.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/date-pattern" className="text-accent hover:underline">
          Date Pattern Checker
        </Link>
        {", "}
        <Link href="/tools/calendar-generator" className="text-accent hover:underline">
          Calendar Generator
        </Link>
        {", and "}
        <Link href="/tools/days-between-dates" className="text-accent hover:underline">
          Days Between Dates
        </Link>
        .
      </p>
    </Section>
  );
}

function DatePatternContent() {
  return (
    <Section>
      <h2 className={h2}>How to check a date for patterns</h2>
      <ol className={ol}>
        <li>
          Pick a date — it defaults to today. The first panel renders it in
          five numeric formats (MM/DD/YYYY, DD/MM/YYYY, YYYYMMDD and the two
          two-digit-year forms), with matching formats highlighted and badged.
        </li>
        <li>
          The <strong className="text-foreground">Patterns found</strong> panel
          explains every match in plain words: a palindrome reads the same
          backwards, repeating digits means one digit fills the whole string,
          and ascending or descending runs step by one each position.
        </li>
        <li>
          The calendar facts strip shows the weekday, day of the year, ISO week
          number, leap-year status and the days until this date comes round
          again — then the scanner lists the next five palindrome dates with
          the formats they match in.
        </li>
      </ol>
      <h2 className={h2}>Why palindrome dates are rare but predictable</h2>
      <p className={prose}>
        In DD/MM/YYYY the digits are day, month, then year — so the date is a
        palindrome exactly when the day mirrors the end of the year and the
        month mirrors the start. That constraint is solvable, which is why the
        tool can scan forward and hand you the next match (for a date in 2026
        the next one is 3 February 2030) instead of guessing. Each format is
        tested independently, so one calendar date can be a palindrome in one
        order and ordinary in another.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/on-this-day" className="text-accent hover:underline">
          On This Day
        </Link>
        {", "}
        <Link href="/tools/unix-timestamp" className="text-accent hover:underline">
          Unix Timestamp Converter
        </Link>
        {", and "}
        <Link href="/tools/week-number-calculator" className="text-accent hover:underline">
          ISO Week Number Calculator
        </Link>
        .
      </p>
    </Section>
  );
}

function MoonPhasesContent() {
  return (
    <Section>
      <h2 className={h2}>How to read the Moon phase display</h2>
      <ol className={ol}>
        <li>
          The tool opens on the current instant. The disc shows exactly how
          much of the Moon&apos;s face is lit — a slim crescent near new
          moon, a full circle at full moon — with the phase name,
          illuminated percentage, waxing or waning direction, moon age and
          distance beside it.
        </li>
        <li>
          The <strong className="text-foreground">Next phases</strong> list
          gives the next six principal instants (new, first quarter, full,
          last quarter) with local date, time and a live countdown from the
          selected moment. The highlighted full-moon row answers the
          question everyone actually has.
        </li>
        <li>
          Change the date and time to look at any moment — past or future —
          and the disc, statistics and event list all recompute. Press{" "}
          <strong className="text-foreground">Now</strong> to jump back to
          the present.
        </li>
      </ol>
      <h2 className={h2}>Where the phase times come from</h2>
      <p className={prose}>
        The instants are solved from the Moon&apos;s ecliptic longitude
        crossing the Sun&apos;s — conjunction for new moon, opposition for
        full, quadrature for the quarters — using the truncated lunar theory
        of Meeus chapters 47–48, the same mathematics behind official
        almanac phase times. A bracketed binary search pins each crossing to
        about a millisecond, so the times you see typically sit within a
        minute or two of the published ones. Illumination comes from the
        Sun–Moon–Earth angle, which is why it rarely lands on exactly 0% or
        100%: the Moon&apos;s orbit is tilted, so perfect alignment only
        happens during eclipses.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/date-pattern" className="text-accent hover:underline">
          Date Pattern Checker
        </Link>
        {", "}
        <Link href="/tools/on-this-day" className="text-accent hover:underline">
          On This Day
        </Link>
        {", and "}
        <Link href="/tools/timezone-converter" className="text-accent hover:underline">
          Time Zone Converter
        </Link>
        .
      </p>
    </Section>
  );
}

function FunHolidaysContent() {
  return (
    <Section>
      <h2 className={h2}>How to find today&apos;s fun holiday</h2>
      <ol className={ol}>
        <li>
          The tool opens on today&apos;s date: if the collection has an entry
          for it, the holiday name and a one-line primer appear immediately —
          otherwise you get the next three holidays coming up instead.
        </li>
        <li>
          Press <strong className="text-foreground">Surprise me</strong> for a
          random holiday from the whole collection, then jump the date picker
          to it with one click. Every entry in the month list does the same.
        </li>
        <li>
          The <strong className="text-foreground">Every holiday in [month]</strong>{" "}
          panel lists the month&apos;s entries in date order with the selected
          date highlighted — handy for planning themed days, parties or
          classroom events.
        </li>
      </ol>
      <h2 className={h2}>Fixed dates only — so nothing is ever wrong</h2>
      <p className={prose}>
        The collection deliberately contains only observances that fall on the
        same date every year: Star Wars Day on 4 May, Pi Day on 14 March,
        Halloween on 31 October. Floating days — Mother&apos;s Day, Thanksgiving,
        Diwali — move with the calendar and would be wrong in most years if
        hard-coded, so they are left out. Everything is a plain bundled dataset
        read locally: no requests, no accounts, nothing stored.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/on-this-day" className="text-accent hover:underline">
          On This Day
        </Link>
        {", "}
        <Link href="/tools/spin-wheel" className="text-accent hover:underline">
          Spin Wheel
        </Link>
        {", and "}
        <Link href="/tools/countdown-creator" className="text-accent hover:underline">
          Countdown Creator
        </Link>
        .
      </p>
    </Section>
  );
}

function CoinFlipContent() {
  return (
    <Section>
      <h2 className={h2}>How to flip the coin</h2>
      <ol className={ol}>
        <li>
          Press <strong className="text-foreground">Flip coin</strong> — the
          coin spins once and lands on heads or tails, announced to screen
          readers as it changes.
        </li>
        <li>
          The tally underneath counts heads versus tails across your session,
          and the chip strip keeps the last twenty flips (newest first) so a
          best-of-three or best-of-five keeps its score without a
          notepad. <strong className="text-foreground">Clear</strong> resets
          the strip for the next match.
        </li>
        <li>
          Flip as often as you like — every result is a fresh independent
          draw, so a run of tails tells you nothing about the next flip.
        </li>
      </ol>
      <h2 className={h2}>Why the coin is genuinely fair</h2>
      <p className={prose}>
        Each flip takes one value from your browser&apos;s random number
        generator: the lower half of the range becomes heads, the upper half
        tails — an even split with no weighting and no memory of previous
        results. Nothing is sent to a server, nothing is stored, and the
        animation is a single 380&nbsp;ms spin that disappears entirely when
        your system requests reduced motion. For decisions with more than two
        outcomes, the Spin Wheel is the same idea with slices.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/dice-roller" className="text-accent hover:underline">
          Dice Roller
        </Link>
        {", "}
        <Link href="/tools/spin-wheel" className="text-accent hover:underline">
          Spin Wheel
        </Link>
        {", and "}
        <Link href="/tools/magic-8-ball" className="text-accent hover:underline">
          Magic 8-Ball
        </Link>
        .
      </p>
    </Section>
  );
}

function DiceRollerContent() {
  return (
    <Section>
      <h2 className={h2}>How to roll the dice</h2>
      <ol className={ol}>
        <li>
          Pick how many dice you need — one to six — then press{" "}
          <strong className="text-foreground">Roll</strong>. The dice pop in
          with their pips and the total appears beside them, announced live
          for screen readers.
        </li>
        <li>
          The breakdown under the dice shows the arithmetic (4 + 1 + 6 = 11),
          and the history keeps the last ten rolls newest-first with each
          roll&apos;s full set of faces — handy for settling who rolled what
          in a long game.
        </li>
        <li>
          Switching the dice count never re-rolls: the current result stays
          until you press Roll again, and{" "}
          <strong className="text-foreground">Clear</strong> empties the
          history whenever the table wants a fresh start.
        </li>
      </ol>
      <h2 className={h2}>Fair dice, no server</h2>
      <p className={prose}>
        Every face is an independent uniform draw from 1 to 6 straight out of
        your browser&apos;s random number generator — rolling six at once is
        exactly equivalent to rolling one die six times, and no die can
        influence another. The pips follow the standard layout (opposite faces
        on a real die sum to seven), the roll animation is a single sub-second
        pop that honours reduced-motion settings, and no roll ever leaves the
        page.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/coin-flip" className="text-accent hover:underline">
          Coin Flip
        </Link>
        {", "}
        <Link href="/tools/spin-wheel" className="text-accent hover:underline">
          Spin Wheel
        </Link>
        {", and "}
        <Link href="/tools/uuid-generator" className="text-accent hover:underline">
          UUID Generator
        </Link>
        .
      </p>
    </Section>
  );
}

function Magic8BallContent() {
  return (
    <Section>
      <h2 className={h2}>How to ask the 8-Ball</h2>
      <ol className={ol}>
        <li>
          Type a yes-or-no question and press{" "}
          <strong className="text-foreground">Ask</strong> (or hit Enter). The
          answer appears in the ball&apos;s white window, colour-coded:
          green-leaning for yes, red for no, amber for the hazy replies.
        </li>
        <li>
          The last eight exchanges stay listed below the ball so you can look
          back at its guidance, and{" "}
          <strong className="text-foreground">Clear</strong> forgets
          everything. Each draw is independent — asking twice changes nothing
          about the deck.
        </li>
        <li>
          The ball answers only within its fixed deck of twenty, so it will
          never say anything it has not said since 1950 — and never anything
          useful it has not said either.
        </li>
      </ol>
      <h2 className={h2}>The twenty-answer deck</h2>
      <p className={prose}>
        The canonical Magic 8-Ball deck splits ten affirmative answers
        (&ldquo;It is certainly so&rdquo;, &ldquo;Yes&rdquo;,
        &ldquo;Signs point to yes&rdquo;), five negative (&ldquo;Don&apos;t
        count on it&rdquo;, &ldquo;Very doubtful&rdquo;) and five deliberate
        non-answers that bounce the decision back to you (&ldquo;Reply hazy
        — try again&rdquo;, &ldquo;Concentrate and ask again&rdquo;). One is
        drawn uniformly at random per question, in your browser, with nothing
        stored — the ball is a toy, and it behaves like one.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/coin-flip" className="text-accent hover:underline">
          Coin Flip
        </Link>
        {", "}
        <Link href="/tools/dice-roller" className="text-accent hover:underline">
          Dice Roller
        </Link>
        {", and "}
        <Link href="/tools/spin-wheel" className="text-accent hover:underline">
          Spin Wheel
        </Link>
        .
      </p>
    </Section>
  );
}

// ── Design ───────────────────────────────────────────────────────────────────

function ContrastCheckerContent() {
  return (
    <Section>
      <h2 className={h2}>WCAG color contrast checker</h2>
      <p className={prose}>
        Calculates the contrast ratio between a foreground and background colour
        and checks it against <strong>WCAG 2.1</strong> accessibility guidelines.
        Sufficient contrast is essential for users with low vision and in bright
        ambient light conditions.
      </p>
      <ul className={ul}>
        <li>
          <strong>AA standard</strong> — minimum 4.5:1 for normal text, 3:1 for
          large text (18pt+ or 14pt+ bold)
        </li>
        <li>
          <strong>AAA standard</strong> — enhanced 7:1 for normal text, 4.5:1
          for large text
        </li>
        <li>
          <strong>UI components and graphics</strong> — minimum 3:1 under WCAG
          2.1 SC 1.4.11
        </li>
      </ul>
    </Section>
  );
}

function GradientGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>CSS gradient generator</h2>
      <p className={prose}>
        Generates CSS <code className="font-mono text-xs">linear-gradient</code> and{" "}
        <code className="font-mono text-xs">radial-gradient</code> declarations
        with a live preview. Adjust colours, stops, and angle, then copy the
        ready-to-use CSS. Modern CSS gradients support multiple colour stops,
        transparent values, and the full <code className="font-mono text-xs">hsl()</code> colour
        space for perceptually uniform transitions.
      </p>
    </Section>
  );
}

function CurrencyConverterContent() {
  return (
    <Section>
      <h2 className={h2}>Currency converter</h2>
      <p className={prose}>
        Converts between major world currencies using exchange rates. Note that
        exchange rates fluctuate continuously — rates shown are indicative and
        may differ from rates offered by banks and foreign exchange services,
        which include a spread (margin). Always check with your bank or broker
        for live transactional rates.
      </p>
    </Section>
  );
}

function SpeedTestContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Internet Speed Test</h2>
      <ol className={ol}>
        <li>Pause heavy downloads and uploads, then click <strong>Start speed test</strong> — nothing runs until you do.</li>
        <li>Watch the <strong>ping</strong> phase (ten small samples), then the live graph during <strong>download</strong> and <strong>upload</strong>.</li>
        <li>Read the final cards: ping, jitter, download, upload, plus your nearest Cloudflare edge location.</li>
        <li>Click <strong>Test again</strong> for another run, <strong>Stop</strong> to cancel mid-test, or <strong>Copy results</strong> to share them.</li>
      </ol>
      <h2 className={h2}>Internet speed test</h2>
      <p className={prose}>
        Measures your connection&apos;s <strong>latency, jitter, download
        throughput and upload throughput</strong> against Cloudflare&apos;s
        public speed endpoints — the same edge network serving a large share
        of the web. The final number is the steady-state average (best
        consecutive one-second window), so connection ramp-up never distorts
        the result.
      </p>
      <ul className={ul}>
        <li>
          <strong>Ping vs jitter:</strong> ping is the round-trip time to the
          nearest server; jitter is how much it varies between samples. Low,
          stable numbers matter for gaming and video calls.
        </li>
        <li>
          <strong>Why results differ from other speed sites:</strong> each site
          tests different servers and connection counts — run any test two or
          three times with other traffic paused for a fair comparison.
        </li>
        <li>
          Upload is usually much slower than download on home connections —
          that asymmetry is normal.
        </li>
      </ul>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/dns-lookup" className="text-accent hover:underline">DNS Lookup</Link>
        {", "}
        <Link href="/tools/ip-info" className="text-accent hover:underline">IP Info</Link>
        {", "}
        <Link href="/tools/websocket-tester" className="text-accent hover:underline">WebSocket Tester</Link>.
      </p>
    </Section>
  );
}

function SpinWheelContent() {
  return (
    <Section>
      <h2 className={h2}>How to use the Spin Wheel</h2>
      <ol className={ol}>
        <li>Pick a preset (Yes/No, 1–10, colours, food, icebreaker) or type your own options — one per row.</li>
        <li>Set a <strong>weight</strong> per option to grow its slice: weight 3 wins three times as often as weight 1.</li>
        <li>Press <strong>SPIN</strong> — or focus the button and hit Space/Enter. The pointer ticks as the wheel slows and the winner is announced.</li>
        <li>Enable <strong>elimination mode</strong> for tournaments: each winner leaves the wheel until one remains, then start a <strong>New round</strong>.</li>
        <li>Export the wheel as a <strong>PNG</strong> to share the result.</li>
      </ol>
      <h2 className={h2}>Spin wheel</h2>
      <p className={prose}>
        A customizable <strong>weighted random picker</strong> for fair, fun
        decisions: parties, giveaways, game nights, classrooms, and team
        icebreakers. Slice size and odds come from the same weights, so what
        you see is exactly what you get.
      </p>
      <ul className={ul}>
        <li>
          <strong>Presets</strong> cover common lists; add up to 40 options with
          labels up to 60 characters each.
        </li>
        <li>
          <strong>Sound</strong> plays a tick on every slice crossing and a
          chime on the winner — toggle it off any time.
        </li>
        <li>
          Your options, weights, sound preference, duration and the last 30
          results are saved in this browser&apos;s storage only — nothing is
          uploaded. Reduced-motion users get an instant result with no spin.
        </li>
      </ul>
    </Section>
  );
}

// ── Randomness & text ───────────────────────────────────────────────────────

function RandomNumberContent() {
  return (
    <Section>
      <h2 className={h2}>How to generate random numbers</h2>
      <ol className={ol}>
        <li>
          Set the <strong className="text-foreground">min</strong> and{" "}
          <strong className="text-foreground">max</strong> bounds — any integers
          work, including negative ranges and single-value ranges like 42–42.
        </li>
        <li>
          Choose <strong className="text-foreground">how many</strong> numbers
          you want (up to 100), then press{" "}
          <strong className="text-foreground">Generate</strong>. Presets cover
          the common 1–10, 1–50, 1–100 and 1–1000 spans for one-click draws.
        </li>
        <li>
          Toggle <strong className="text-foreground">No repeats</strong> for
          raffles and giveaways — the draw becomes a unique sample of the range —
          and <strong className="text-foreground">Sort ascending</strong> when
          you want ordered output instead of draw order.
        </li>
        <li>
          Copy the whole set to your clipboard as a comma-separated list, and
          keep an eye on the twelve most recent draws in the history panel
          below, each with its lowest, highest and total.
        </li>
      </ol>
      <h2 className={h2}>Are the numbers actually random?</h2>
      <p className={prose}>
        Yes — every value in your range is equally likely, and draws are
        independent of each other. The generator uses your browser&apos;s
        built-in random source, the same one that backs session tokens, so there
        is no visible pattern to exploit and nothing to seed. That makes it
        fair enough for raffles, group draws, lottery picks and game night, as
        well as for sampling test data, picking a winner or assigning tasks to a
        team.
      </p>
      <p className={prose}>
        When <strong className="text-foreground">No repeats</strong> is on, the
        tool uses a partial Fisher–Yates shuffle: instead of building every
        number in the range, it swaps in place for just the count you asked for,
        so even a 1–1,000,000 draw stays instant. If you request more unique
        numbers than the range holds, it says so plainly rather than quietly
        duplicating values.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/coin-flip" className="text-accent hover:underline">
          Coin Flip
        </Link>
        {", "}
        <Link href="/tools/dice-roller" className="text-accent hover:underline">
          Dice Roller
        </Link>
        {", "}
        <Link href="/tools/spin-wheel" className="text-accent hover:underline">
          Spin Wheel
        </Link>
        {", and "}
        <Link
          href="/tools/password-generator"
          className="text-accent hover:underline"
        >
          Password Generator
        </Link>
        {" — the same fair-random idea for decisions, games and secrets."}
      </p>
    </Section>
  );
}

function FancyTextContent() {
  return (
    <Section>
      <h2 className={h2}>How to make fancy text</h2>
      <ol className={ol}>
        <li>
          Type or paste your plain text into the box — a name, a bio line, a
          Discord username, a gaming tag.
        </li>
        <li>
          Every style previews live in the grid below, so you can compare{" "}
          <strong className="text-foreground">bold</strong>,{" "}
          <strong className="text-foreground">italic</strong>,{" "}
          <strong className="text-foreground">script</strong>,{" "}
          <strong className="text-foreground">monospace</strong> and the rest
          side by side before committing to one.
        </li>
        <li>
          Click a style to select it, then press{" "}
          <strong className="text-foreground">Copy</strong> and paste the result
          anywhere text input is accepted.
        </li>
      </ol>
      <h2 className={h2}>The fifteen styles</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">Bold, Italic, Bold Italic</strong>{" "}
          — the mathematical alphabets (𝐀 𝑏 𝒸), the classic social-media
          stand-ins for real bold and italic.
        </li>
        <li>
          <strong className="text-foreground">Script</strong> and{" "}
          <strong className="text-foreground">Bold Script</strong> — cursive
          letterforms for an elegant, handwritten look.
        </li>
        <li>
          <strong className="text-foreground">Monospace</strong> and{" "}
          <strong className="text-foreground">Fullwidth</strong> — typewriter
          spacing, and the wide CJK-style glyphs used in pixel-art names.
        </li>
        <li>
          <strong className="text-foreground">Small Caps, Circled, Squared</strong>{" "}
          — ᴄᴀᴛ, Ⓐⓑ, 🄰🄱 for badges and headers.
        </li>
        <li>
          <strong className="text-foreground">Strikethrough, Underlined,
          Superscript, Subscript</strong> — combining marks and raised/lowered
          digits for annotations and math.
        </li>
        <li>
          <strong className="text-foreground">Upside Down</strong> — the whole
          line rotated 180° for a playful twist.
        </li>
      </ul>
      <p className={prose}>
        Everything is plain Unicode — no images, no custom fonts, no signup —
        so the output renders in Instagram bios, Discord names, WhatsApp
        statuses, TikTok handles and gaming profiles alike. Characters a style
        cannot map (emoji, CJK, other scripts) pass through untouched, so you
        never lose content when transforming a mixed-language line. Nothing is
        uploaded: the conversion happens entirely in your browser.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link
          href="/tools/case-converter"
          className="text-accent hover:underline"
        >
          Case Converter
        </Link>
        {", "}
        <Link
          href="/tools/string-inspector"
          className="text-accent hover:underline"
        >
          String Inspector
        </Link>
        {", and "}
        <Link
          href="/tools/word-counter"
          className="text-accent hover:underline"
        >
          Word Counter
        </Link>
        {" for the rest of your text-mangling session."}
      </p>
    </Section>
  );
}

// ── HTML & SEO ──────────────────────────────────────────────────────────────

function HtmlFormatterContent() {
  return (
    <Section>
      <h2 className={h2}>How to format HTML</h2>
      <ol className={ol}>
        <li>
          Paste your markup — a fragment, a template, or a whole document
          including the doctype.
        </li>
        <li>
          Keep <strong className="text-foreground">Beautify</strong> mode and
          pick 2 or 4 space indentation to pretty-print the structure; input and
          output sit side by side with live character counts so you can see what
          changed.
        </li>
        <li>
          Switch to <strong className="text-foreground">Minify</strong> when you
          need the compact version back: whitespace between tags collapses and
          the counts show how many bytes you saved.
        </li>
        <li>
          Press <strong className="text-foreground">Copy output</strong> to take
          the result into your editor, template or deploy pipeline.
        </li>
      </ol>
      <h2 className={h2}>Formatting that cannot corrupt your code</h2>
      <p className={prose}>
        The formatter is deliberately conservative. Content inside{" "}
        <code className="rounded bg-muted px-1">&lt;pre&gt;</code>,{" "}
        <code className="rounded bg-muted px-1">&lt;script&gt;</code>,{" "}
        <code className="rounded bg-muted px-1">&lt;style&gt;</code> and{" "}
        <code className="rounded bg-muted px-1">&lt;textarea&gt;</code> is
        passed through byte-for-byte, because re-indenting JavaScript or CSS can
        change how it behaves — and collapsing whitespace inside a pre block
        would destroy the very layout it exists to preserve. Comments and the
        doctype keep their own lines, void tags like{" "}
        <code className="rounded bg-muted px-1">&lt;br&gt;</code> and{" "}
        <code className="rounded bg-muted px-1">&lt;img&gt;</code> never push
        the indentation depth, and an element whose content is only text and
        inline tags collapses onto a single line instead of exploding into five.
      </p>
      <p className={prose}>
        That means the output is safe to commit: the document tree is identical,
        only the whitespace between tags differs. Use Beautify to review
        unfamiliar markup or paste a minified landing page you need to edit, and
        Minify to trim a template before shipping. Everything runs locally —
        your HTML never leaves the browser.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link
          href="/tools/html-preview"
          className="text-accent hover:underline"
        >
          HTML Preview
        </Link>
        {", "}
        <Link
          href="/tools/html-minifier"
          className="text-accent hover:underline"
        >
          HTML Minifier
        </Link>
        {", "}
        <Link
          href="/tools/css-minifier"
          className="text-accent hover:underline"
        >
          CSS Minifier
        </Link>
        {", and "}
        <Link
          href="/tools/markdown-preview"
          className="text-accent hover:underline"
        >
          Markdown Preview
        </Link>
        {"."}
      </p>
    </Section>
  );
}

function MetaTagGeneratorContent() {
  return (
    <Section>
      <h2 className={h2}>How to generate meta tags</h2>
      <ol className={ol}>
        <li>
          Fill in the <strong className="text-foreground">page title</strong> and{" "}
          <strong className="text-foreground">meta description</strong> — the two
          fields Google most often shows in search results. Live counters track
          the ~60 and ~160 character limits so neither gets truncated.
        </li>
        <li>
          Add the <strong className="text-foreground">page URL</strong> (it also
          becomes the canonical link), the{" "}
          <strong className="text-foreground">share image</strong>, site name,
          og:type and an optional Twitter/X handle.
        </li>
        <li>
          Pick the <strong className="text-foreground">twitter:card</strong>{" "}
          layout — <code className="rounded bg-muted px-1">summary</code> for a
          small card, <code className="rounded bg-muted px-1">summary_large_image</code>{" "}
          for the wide one — and set the robots directive.
        </li>
        <li>
          Copy the finished block and paste it inside your page&apos;s{" "}
          <code className="rounded bg-muted px-1">&lt;head&gt;</code>. Empty
          optional fields are skipped, so the output never contains blank tags.
        </li>
      </ol>
      <h2 className={h2}>What each group of tags is for</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">Search</strong> — the title tag
          and meta description control the headline and snippet you get in
          Google; the robots directive says whether to index and follow links.
        </li>
        <li>
          <strong className="text-foreground">Social previews</strong> —
          og:title, og:description, og:image and og:url decide how the link
          looks when shared on Facebook, LinkedIn, Slack and iMessage, while
          twitter:card and twitter:image do the same for X.
        </li>
        <li>
          <strong className="text-foreground">Duplicate control</strong> — the
          canonical link tells search engines which URL is authoritative when
          the same page is reachable several ways, concentrating ranking signals
          instead of splitting them.
        </li>
      </ul>
      <p className={prose}>
        All values are HTML-escaped automatically, so quotes and angle brackets
        in a title cannot break out of the attribute, and a single @ on your
        handle is normalised rather than doubled. The tool runs entirely in the
        browser: your draft copy and URLs are never sent anywhere, which makes it
        safe to prototype metadata for client or internal pages before they
        exist.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link
          href="/tools/word-counter"
          className="text-accent hover:underline"
        >
          Word Counter
        </Link>
        {", "}
        <Link href="/tools/slug-generator" className="text-accent hover:underline">
          Slug Generator
        </Link>
        {", and "}
        <Link
          href="/json"
          className="text-accent hover:underline"
        >
          JSON Formatter
        </Link>
        {" for structured-data and sitemap work."}
      </p>
    </Section>
  );
}

// ── Dates ───────────────────────────────────────────────────────────────────

function BusinessDayContent() {
  return (
    <Section>
      <h2 className={h2}>How to count business days</h2>
      <ol className={ol}>
        <li>
          Enter the <strong className="text-foreground">start date</strong> and{" "}
          <strong className="text-foreground">end date</strong> — order does not
          matter, and both endpoints count when they fall on working days.
        </li>
        <li>
          Choose which days are your{" "}
          <strong className="text-foreground">weekend</strong>: the standard
          Saturday–Sunday, or the Friday–Saturday and Sunday–Thursday patterns
          used across the Middle East and elsewhere. Pick{" "}
          <strong className="text-foreground">None</strong> if your team works
          every day.
        </li>
        <li>
          Optionally list <strong className="text-foreground">holidays</strong>{" "}
          as YYYY-MM-DD dates, one per line or comma-separated, to exclude them
          from the count.
        </li>
        <li>
          Read the four stats: business days, weekend days off, holidays off and
          the total non-working days skipped.
        </li>
      </ol>
      <h2 className={h2}>Adding working days to a date</h2>
      <p className={prose}>
        The lower panel does the inverse — give it a count of working days and it
        returns the date you land on, skipping weekends and holidays along the
        way. That is how you find a deadline N business days out, work out when
        a contract term ends, or count backwards to see when a task had to
        start. Negative numbers count in the other direction, and the result is
        printed as a readable weekday date so you can sanity-check it at a
        glance.
      </p>
      <p className={prose}>
        Everything is computed from plain calendar arithmetic at UTC midnight,
        so daylight-saving transitions never push a day across the boundary, and
        no holiday calendar is hard-coded — you list the dates your organisation
        actually observes. The whole workflow runs in your browser, which makes
        it practical for HR, payroll, project planning and SLA calculations
        where the dates involved are commercially sensitive.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link
          href="/tools/days-between-dates"
          className="text-accent hover:underline"
        >
          Days Between Dates
        </Link>
        {", "}
        <Link href="/date-calculator" className="text-accent hover:underline">
          Date Calculator
        </Link>
        {", "}
        <Link
          href="/tools/countdown-calculator"
          className="text-accent hover:underline"
        >
          Countdown
        </Link>
        {", and "}
        <Link
          href="/tools/week-number-calculator"
          className="text-accent hover:underline"
        >
          ISO Week Number
        </Link>
        {"."}
      </p>
    </Section>
  );
}

const HarAnalyzerContent: React.FC = () => (
  <Section>
    <h2 className={h2}>How to analyze a HAR file</h2>
    <ol className={ol}>
      <li>Open your browser DevTools, go to the Network panel and export the capture as HAR.</li>
      <li>Drop the .har file onto the tool, or choose it. It is read in your browser and not uploaded.</li>
      <li>Check the waterfall for long waits and large downloads, then the slowest and failed request lists.</li>
      <li>Copy or download the summary. It leaves out query strings, but paths can still contain IDs, so review it before sharing.</li>
    </ol>
  </Section>
);

function SipCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>How SIP returns compound</h2>
      <p className={prose}>
        A Systematic Investment Plan invests a fixed amount every month, and
        each installment compounds for the months it stays invested. The
        maturity value follows FV = P × [((1+i)^n − 1) / i] × (1+i) — for
        example ₹5,000 a month at 12% for 10 years grows to about ₹11.62
        lakh on ₹6 lakh invested. The estimate is pre-tax and ignores fund
        expense ratios; treat it as planning math, not a promise.
      </p>
    </Section>
  );
}

function FdCalculatorContent() {
  return (
    <Section>
      <h2 className={h2}>Fixed deposit maturity, the Indian bank way</h2>
      <p className={prose}>
        Indian banks compound fixed deposits quarterly, so maturity =
        P × (1 + r/400)^(4t). A ₹1,00,000 deposit at 7% for 5 years matures
        to about ₹1,41,478 — ₹41,478 of interest. The calculator shows the
        pre-tax value; FD interest is taxed at your slab rate and banks
        deduct TDS once annual interest crosses the threshold.
      </p>
    </Section>
  );
}

function CgpaToPercentageContent() {
  return (
    <Section>
      <h2 className={h2}>The CGPA multiplier</h2>
      <p className={prose}>
        CBSE and most Indian 10-point systems convert CGPA to percentage by
        multiplying by 9.5 — an 8.2 CGPA is 77.9%. Some universities publish
        their own factor (a few use 10), so the multiplier is adjustable.
        Always use the rule printed on your transcript when a form asks for
        an official conversion.
      </p>
    </Section>
  );
}

export const CONTENT_MAP: Record<string, React.FC> = {
  "json-formatter": JsonFormatterContent,
  "random-number-generator": RandomNumberContent,
  "fancy-text": FancyTextContent,
  "html-formatter": HtmlFormatterContent,
  "meta-tag-generator": MetaTagGeneratorContent,
  "iq-test": IqTestContent,
  "business-day-calculator": BusinessDayContent,
  "base64-encode": Base64EncodeContent,
  "base64-decode": Base64DecodeContent,
  "regex-tester": RegexTesterContent,
  "uuid-generator": UuidGeneratorContent,
  "hash-generator": HashGeneratorContent,
  "password-generator": PasswordGeneratorContent,
  "url-encode": UrlEncodeContent,
  "url-decode": UrlDecodeContent,
  "text-diff": TextDiffContent,
  "word-counter": WordCounterContent,
  "case-converter": CaseConverterContent,
  "color-converter": ColorConverterContent,
  "unix-timestamp": UnixTimestampContent,
  "cron-parser": CronParserContent,
  "html-to-jsx": HtmlToJsxContent,
  "markdown-to-html": MarkdownToHtmlContent,
  // JSON conversions
  "json-diff": JsonDiffContent,
  "json-to-yaml": JsonToYamlContent,
  "yaml-to-json": YamlToJsonContent,
  "json-to-csv": JsonToCsvContent,
  "csv-to-json": CsvToJsonContent,
  "json-to-tsv": JsonToTsvContent,
  "tsv-to-json": TsvToJsonContent,
  "json-to-typescript": JsonToTypescriptContent,
  "json-to-xml": JsonToXmlContent,
  "xml-to-json": XmlToJsonContent,
  "toml-to-json": TomlToJsonContent,
  // Encoding
  "base64-image": Base64ImageContent,
  "html-entity-encode": HtmlEntityEncodeContent,
  "html-entity-decode": HtmlEntityDecodeContent,
  "text-to-hex": TextToHexContent,
  "hex-to-text": HexToTextContent,
  "text-to-binary": TextToBinaryContent,
  "binary-to-text": BinaryToTextContent,
  "rot13": Rot13Content,
  "morse-code": MorseCodeContent,
  "string-inspector": StringInspectorContent,
  // Dev
  "aes-encrypt-decrypt": AesEncryptContent,
  "qr-code": QrCodeContent,
  "speed-test": SpeedTestContent,
  "down-detector": (() => (
    <Section>
      <h2 className={h2}>How to check if a site is down</h2>
      <ol className={ol}>
        <li>
          The tool auto-checks the full catalog the moment it opens — 108 services
          across telecom, social, streaming, food, shopping, banking, travel,
          government, cloud/dev and gaming, Indian services first in each category.
        </li>
        <li>
          Narrow the view with a category chip (for example{" "}
          <strong className="text-foreground">Food &amp; Grocery</strong>) and the
          region toggle (<strong className="text-foreground">India</strong> or{" "}
          <strong className="text-foreground">Worldwide</strong>), then press{" "}
          <strong className="text-foreground">Check now</strong> to re-probe just
          what is on screen.
        </li>
        <li>
          Every card shows a status pill — Up (green), Degraded (amber), Down
          (red) — plus the HTTP status code and the response time in milliseconds.
          The summary line above the grid totals the results and stamps the time
          of the last check.
        </li>
        <li>
          Filters, results and the last-checked time persist in local storage, so
          a re-visit during an outage opens on the same view with the previous
          statuses still visible while the refresh runs.
        </li>
      </ol>
      <h2 className={h2}>What the statuses actually mean</h2>
      <p className={prose}>
        Each probe is a HEAD request with a three-second timeout that follows no
        redirects. <strong className="text-foreground">Up</strong> means the host
        answered with anything below 500 — including 403 and 405, which many
        sites deliberately return to datacenter requests; a response is still a
        response, and treating it as an outage would produce false alarms.
        <strong className="text-foreground"> Degraded</strong> means a 5xx answer:
        reachable, but the origin is erroring, which is the classic
        partially-down state. <strong className="text-foreground">Down</strong>{" "}
        means nothing came back at all — timeout, DNS failure or refused
        connection, which are indistinguishable to the caller and all count as
        unreachable.
      </p>
      <h2 className={h2}>Reading a check honestly</h2>
      <p className={prose}>
        The probe runs from DevBench&apos;s servers, so it answers &quot;is this
        service reachable from the internet?&quot; — not &quot;is my connection
        working?&quot;. If every card is green but one site fails for you, look
        local first: your ISP, DNS resolver, VPN or the site blocking your
        network. If a service flips between Degraded and Up across a few checks,
        an incident is likely in progress — re-check in a minute to watch it
        settle. Results cache in this browser only, and the request allowlist is
        fixed: the tool probes exactly these well-known public hostnames and
        nothing else.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/dns-lookup" className="text-accent hover:underline">
          DNS Lookup
        </Link>
        {", "}
        <Link href="/tools/ip-info" className="text-accent hover:underline">
          IP Info
        </Link>
        {", and "}
        <Link href="/tools/http-status-reference" className="text-accent hover:underline">
          HTTP Status Reference
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "spin-wheel": SpinWheelContent,
  "fun-holidays": FunHolidaysContent,
  "coin-flip": CoinFlipContent,
  "dice-roller": DiceRollerContent,
  "magic-8-ball": Magic8BallContent,
  "url-parser": UrlParserContent,
  "base-converter": BaseConverterContent,
  "css-minifier": CssMinifierContent,
  "html-minifier": HtmlMinifierContent,
  "sql-formatter": SqlFormatterContent,
  "curl-to-fetch": CurlToFetchContent,
  "curl-formatter": CurlFormatterContent,
  "string-escape": StringEscapeContent,
  "mime-lookup": MimeLookupContent,
  "semver-compare": SemverCompareContent,
  "chmod-calculator": ChmodCalculatorContent,
  "dotenv-parser": DotenvParserContent,
  "log-parser": LogParserContent,
  "har-analyzer": HarAnalyzerContent,
  "html-preview": HtmlPreviewContent,
  "markdown-preview": MarkdownPreviewContent,
  // Text
  "slug-generator": SlugGeneratorContent,
  "lorem-ipsum": LoremIpsumContent,
  "line-sorter": LineSorterContent,
  "find-replace": FindReplaceContent,
  "whitespace-normalizer": WhitespaceNormalizerContent,
  "string-reverse": StringReverseContent,
  "html-to-markdown": HtmlToMarkdownContent,
  "html-to-text": HtmlToTextContent,
  "strip-markdown": StripMarkdownContent,
  // Conversion
  "temperature-converter": TemperatureConverterContent,
  "unit-converter": UnitConverterContent,
  "byte-converter": ByteConverterContent,
  "number-to-words": NumberToWordsContent,
  "roman-numerals": RomanNumeralsContent,
  "duration-converter": DurationConverterContent,
  "percentage-calc": PercentageCalcContent,
  "aspect-ratio": AspectRatioContent,
  "timezone-converter": TimezoneConverterContent,
  // Finance
  "simple-interest": SimpleInterestContent,
  "gst-calculator": GstCalculatorContent,
  "discount-calculator": DiscountCalculatorContent,
  "tip-calculator": TipCalculatorContent,
  "roi-calculator": RoiCalculatorContent,
  "profit-loss-calculator": ProfitLossContent,
  "compound-interest": CompoundInterestContent,
  "loan-emi-calculator": LoanEmiContent,
  "salary-hike-calculator": SalaryHikeContent,
  "sip-calculator": SipCalculatorContent,
  "fd-calculator": FdCalculatorContent,
  "cgpa-to-percentage": CgpaToPercentageContent,
  // Health
  "bmi-calculator": BmiCalculatorContent,
  "bmr-calculator": BmrCalculatorContent,
  "calorie-calculator": CalorieCalculatorContent,
  "water-intake-calculator": WaterIntakeContent,
  "body-fat-calculator": BodyFatContent,
  // Math
  "quadratic-solver": QuadraticSolverContent,
  "pythagorean-theorem": PythagoreanContent,
  "gcd-lcm-calculator": GcdLcmContent,
  // DateTime
  "age-calculator": AgeCalculatorContent,
  "days-between-dates": DaysBetweenContent,
  "countdown-calculator": CountdownContent,
  "week-number-calculator": WeekNumberContent,
  "due-date-calculator": DueDateContent,
  "stopwatch": StopwatchContent,
  "timer": TimerContent,
  "countdown-creator": CountdownCreatorContent,
  "calendar-generator": CalendarGeneratorContent,
  "custom-calendar": CustomCalendarContent,
  "on-this-day": OnThisDayContent,
  "date-pattern": DatePatternContent,
  "moon-phases": MoonPhasesContent,
  "world-clock": TimezoneConverterContent,
  // Image / file tools
  "background-remover": (() => (
    <Section>
      <h2 className={h2}>AI background remover — browser-based</h2>
      <p className={prose}>
        Removes the background from any image entirely in the browser using a
        machine-learning segmentation model — no upload to a server, no account
        required. The result is a PNG with a transparent background ready for
        use in presentations, product photos, social media graphics, and design
        assets.
      </p>
    </Section>
  )) as React.FC,
  "image-resizer": (() => (
    <Section>
      <h2 className={h2}>Online image resizer</h2>
      <p className={prose}>
        Resizes images to exact pixel dimensions or a percentage scale, with
        optional aspect-ratio lock. Supports PNG, JPEG, WebP, and GIF.
        Processing happens in the browser using the Canvas API — your images
        are never uploaded. Useful for resizing profile pictures, thumbnails,
        and assets to specific size constraints.
      </p>
    </Section>
  )) as React.FC,
  "image-merger": (() => (
    <Section>
      <h2 className={h2}>Merge multiple images into one</h2>
      <p className={prose}>
        Combines two or more photos into a single PNG, JPEG, or WebP file
        entirely in your browser. Choose side-by-side, vertical stack, or a
        two-column grid; reorder thumbnails; adjust gap and background color;
        preview before download. Ideal for before/after collages, comparison
        shots, and flattening a sequence of screenshots into one shareable image.
      </p>
    </Section>
  )) as React.FC,
  "image-compressor": (() => (
    <Section>
      <h2 className={h2}>Image compressor — reduce file size</h2>
      <p className={prose}>
        Reduces image file size by adjusting JPEG quality or PNG compression
        level. Smaller images mean faster page loads and lower storage costs.
        All compression runs client-side in the browser — no file is uploaded.
        Typical JPEG quality of 80% retains near-lossless visual quality at 50–70%
        smaller file size.
      </p>
    </Section>
  )) as React.FC,
  "pdf-page-editor": (() => (
    <Section>
      <h2 className={h2}>PDF page editor</h2>
      <p className={prose}>
        Extract pages from a PDF, reorder them, remove specific pages, or merge
        multiple PDFs into one — entirely in your browser. No file is sent to a
        server. Useful for splitting large PDFs, removing confidential pages before
        sharing, and reorganising document sections.
      </p>
    </Section>
  )) as React.FC,
  "image-to-pdf": (() => (
    <Section>
      <h2 className={h2}>Image to PDF — private & fast</h2>
      <p className={prose}>
        Combines raster images into a single PDF where each picture becomes its own
        A4-sized page. PNG and JPEG embed directly; formats like WebP and GIF are
        rasterized in the canvas API first so they can be embedded reliably in the
        PDF. Nothing is uploaded — generation happens entirely in your tab.
      </p>
      <p className={prose}>
        Use it for scanned receipts, screenshot packs, design boards, or exporting a
        slide deck from still frames. Reorder thumbnails before download so the PDF
        matches your narrative.
      </p>
    </Section>
  )) as React.FC,
  "xml-suite": (() => (
    <Section>
      <h2 className={h2}>XML tools — format, validate, transform</h2>
      <p className={prose}>
        A workspace for working with XML: format and indent XML with configurable
        indentation, validate well-formedness, convert between XML and JSON, and
        apply XPath queries. Used for working with SOAP APIs, RSS/Atom feeds,
        SVG files, Maven/Gradle build files, and configuration XML.
      </p>
    </Section>
  )) as React.FC,
  // 2026-10 expansion: dev runner, image editing, documents
  "code-runner": (() => (
    <Section>
      <h2 className={h2}>How to use the Code Runner</h2>
      <ol className={ol}>
        <li>
          Choose a language, then a compiler or runtime version from the second dropdown — the
          catalog loads from the execution engine when the tool opens.
        </li>
        <li>
          Paste your program and press{" "}
          <kbd className="font-mono text-xs bg-muted px-1 rounded">Ctrl</kbd>+
          <kbd className="font-mono text-xs bg-muted px-1 rounded">Enter</kbd> (or{" "}
          <kbd className="font-mono text-xs bg-muted px-1 rounded">Cmd</kbd>+
          <kbd className="font-mono text-xs bg-muted px-1 rounded">Enter</kbd> on macOS) to run it;
          Tab inserts two spaces in the editor.
        </li>
        <li>
          Open <strong className="text-foreground">Standard input (stdin)</strong> below the editor
          when the program should read lines — contest input, test fixtures, pipe-style data.
        </li>
        <li>
          Read the panels: <strong className="text-foreground">Output</strong> for stdout,{" "}
          <strong className="text-foreground">Errors</strong> for stderr (tracebacks, stack traces),
          a separate compile-error block for build failures, and an exit-code badge where{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">0</code> means success.
        </li>
      </ol>
      <h2 className={h2}>What the Multi-Language Code Runner does</h2>
      <p className={prose}>
        Compiles and runs code in <strong className="text-foreground">30+ languages</strong> — C, C++,
        C#, Java, Python, JavaScript, TypeScript, Rust, Go, PHP, Ruby, Swift, Lua, Perl, Haskell,
        Scala, R, Julia, Zig and Bash — with nothing to install. The language and version lists are
        fetched live from the engine, so new runtimes appear as soon as they are added. Compiled
        languages report build failures in their own section before any program output, which keeps
        a compiler diagnostic from hiding behind a runtime stack trace.
      </p>
      <h2 className={h2}>Trying a language without installing it</h2>
      <p className={prose}>
        Want to know how a snippet from a forum behaves before pulling it into your project? Paste
        it, pick the language and version, and run — no toolchain downloads, no project scaffolding,
        no IDE. It is equally handy for checking what an unfamiliar one-liner actually prints, or
        reproducing a bug report&apos;s sample code exactly as reported. Runs are capped at 24
        seconds and 100,000 characters, so this is a scratchpad for small programs and test inputs,
        not a replacement for a long local build.
      </p>
      <h2 className={h2}>Where your code runs</h2>
      <p className={prose}>
        This is one of the few DevBench tools that uses the network: your source code is sent to the{" "}
        <strong className="text-foreground">Wandbox public compiler cloud</strong> to be compiled and
        executed — don&apos;t enter secrets, API keys or personal data. Runs are rate-limited to
        about 10 per minute to keep the shared engine healthy, and only the code you submit is sent;
        nothing is stored by this site.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/json" className="text-accent hover:underline">
          JSON Formatter
        </Link>
        {", "}
        <Link href="/tools/regex-tester" className="text-accent hover:underline">
          Regex Tester
        </Link>
        {", and "}
        <Link href="/playground" className="text-accent hover:underline">
          Code Playground
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-compress-target": (() => (
    <Section>
      <h2 className={h2}>How to compress to an exact size</h2>
      <ol className={ol}>
        <li>Upload a JPG, PNG or WebP — it is read in your browser and never uploaded.</li>
        <li>
          Pick a preset target — 50KB, 100KB, 200KB, 500KB, 1MB or 2MB — or type a custom KB/MB
          number. The search starts automatically as you change inputs.
        </li>
        <li>
          Choose JPEG or WebP output. JPEG flattens transparency onto white first, so a
          transparent PNG never turns into a black background.
        </li>
        <li>
          Read the status line: &quot;Reached X of Y target&quot; means the file landed under your
          limit; &quot;Closest achievable&quot; reports the smallest safe size when your number is
          out of reach.
        </li>
        <li>Download the result — the achieved size and saving percentage are shown next to it.</li>
      </ol>
      <h2 className={h2}>How the target-size search works</h2>
      <p className={prose}>
        The tool bisects encoder quality — about 7 attempts bracket the quality that hits your
        target — and if quality alone cannot get there it downscales the image once and resumes the
        search. A hard cap of 12 encode attempts per run keeps the loop quick, and within that
        budget the closest result under the target wins; when nothing fits under, the smallest
        over-target file is kept. The report stays honest: an image that is already smaller than the
        target is offered unchanged rather than re-encoded for nothing. All of it runs in a Web
        Worker on an OffscreenCanvas — no upload, no signup.
      </p>
      <h2 className={h2}>Uploading within a 50KB portal limit</h2>
      <p className={prose}>
        Government and recruitment portals commonly cap photos at 50KB or 100KB and reject anything
        larger with a generic error. The manual workaround — export at a guessed quality, check the
        size, repeat — is exactly what this tool automates: choose the 50KB preset, let the search
        land under the cap, and upload on the first try. When the form also demands exact pixel
        dimensions, resize first and then compress; when it wants a single attachment, send the
        result through Image to PDF.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        {", "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        {", and "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>
        .
      </p>
      <p className={prose}>
        Step-by-step walkthrough:{" "}
        <Link href="/blog/compress-photo-under-50kb-for-forms" className="text-accent hover:underline">
          compressing a photo under 50KB for SSC, UPSC and banking forms
        </Link>
        , including why quality beats resolution when the cap is tight.
      </p>
    </Section>
  )) as React.FC,
  "image-crop": (() => (
    <Section>
      <h2 className={h2}>How to crop an image</h2>
      <ol className={ol}>
        <li>Upload a JPG, PNG or WebP — the preview renders locally, nothing is uploaded.</li>
        <li>
          Drag a marquee on the image to select the area, drag inside it to move it, or pull the
          corner handles to resize.
        </li>
        <li>
          Fine-tune with exact X, Y, Width and Height pixel fields — they are fully
          keyboard-operable, so the same crop is reachable without a pointer.
        </li>
        <li>
          Download as PNG, JPEG or WebP; the quality slider applies to the lossy formats only.
        </li>
      </ol>
      <h2 className={h2}>Aspect-ratio presets</h2>
      <p className={prose}>
        Presets cover <strong className="text-foreground">Free</strong> (no constraint),{" "}
        <strong className="text-foreground">Original</strong> (the source image&apos;s own ratio),
        1:1, 4:3, 3:4, 16:9, 9:16, 3:2 and 2:3. Choosing one snaps the selection to that ratio
        while you drag, so thumbnails, video-style frames and phone-format crops stay exact; Free is
        the default and leaves both dimensions independent.
      </p>
      <h2 className={h2}>Circle crop and output formats</h2>
      <p className={prose}>
        The circle toggle masks the selection into a perfect round avatar. A mask needs an alpha
        channel, so circle mode forces PNG output regardless of the format dropdown — the corners
        stay transparent instead of turning white. For ordinary rectangular crops, JPEG or WebP
        keeps files smaller. Everything runs in your browser; the image is never sent anywhere.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        {", "}
        <Link href="/tools/image-rotate" className="text-accent hover:underline">
          Rotate &amp; Flip Image
        </Link>
        {", and "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-rotate": (() => (
    <Section>
      <h2 className={h2}>How to rotate or flip an image</h2>
      <ol className={ol}>
        <li>Upload a JPG, PNG or WebP — the rotation preview is rendered in your browser.</li>
        <li>
          Use the 90° buttons for quarter turns. They wrap instead of dead-ending at ±180°, so 270°
          and −90° are the same position.
        </li>
        <li>
          For fine tilts, drag the slider or type an exact angle between −180° and 180°.
        </li>
        <li>
          Flip horizontally or vertically with one click — the preview shows exactly the orientation
          that exports (WYSIWYG).
        </li>
        <li>Download as PNG, JPEG or WebP.</li>
      </ol>
      <h2 className={h2}>Background fill for non-right angles</h2>
      <p className={prose}>
        A 15° tilt grows the canvas to the rotated bounding box, which leaves empty corners.
        Background fill paints them: <strong className="text-foreground">Transparent</strong> (for
        PNG and WebP), <strong className="text-foreground">White</strong>, or{" "}
        <strong className="text-foreground">Black</strong>. JPEG has no transparency, so transparent
        fill with JPEG output falls back to white automatically — pick PNG if you need the corners
        to stay see-through. Quarter turns of exactly 90° never need a fill at all.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-crop" className="text-accent hover:underline">
          Crop Image
        </Link>
        {", "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        {", and "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-resize-units": (() => (
    <Section>
      <h2 className={h2}>How to resize in cm, mm or inches</h2>
      <ol className={ol}>
        <li>Upload a JPG, PNG or WebP and pick a unit — px, cm, mm or inches.</li>
        <li>
          Type the target width or height; the other dimension follows the aspect lock unless you
          switch it off.
        </li>
        <li>
          Choose a DPI preset — 72, 96, 150, 300 or 600 — or type any custom value between 10 and
          1200.
        </li>
        <li>
          Check the cross-unit readout: the target size is listed in every unit at once (px, cm, mm
          and inches), so the conversion is visible before you commit.
        </li>
        <li>
          Download as PNG, JPEG or WebP — the resize itself runs in a worker, off the main thread.
        </li>
      </ol>
      <h2 className={h2}>Which DPI should I use?</h2>
      <p className={prose}>
        DPI is a print concept: it maps pixels to physical size and never changes how sharp an image
        looks on screen. 96 DPI is the screen standard, 300 DPI the safe default for photo prints
        and ID documents, 150–200 DPI for large formats and posters, 600 DPI for very fine detail.
        The tool repeats the rule of thumb under the fields — screen 96, print 300 — and since DPI
        does not affect on-screen quality, leaving it at the default is fine for web use. Enlarging
        beyond the source resolution cannot invent detail, so very large upscales come out soft.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        {", "}
        <Link href="/tools/passport-photo" className="text-accent hover:underline">
          Passport Photo Maker
        </Link>
        {", and "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>
        .
      </p>
      <p className={prose}>
        Every mm-to-pixel spec for Indian government portals, in one table:{" "}
        <Link href="/blog/government-form-photo-specs-india" className="text-accent hover:underline">
          photo &amp; signature size cheat sheet
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "passport-photo": (() => (
    <Section>
      <h2 className={h2}>How to make a passport or ID photo</h2>
      <ol className={ol}>
        <li>Upload a portrait and pick a country preset — or Custom for your own millimetre size.</li>
        <li>
          DPI defaults to 300 with a live pixel readout: India&apos;s 35×45mm at 300 DPI is
          413×531px.
        </li>
        <li>
          Choose <strong className="text-foreground">Fit</strong> (whole photo visible, background
          colour fills the rest) or <strong className="text-foreground">Fill</strong> (photo covers
          the frame, edges cropped).
        </li>
        <li>
          Pick the background — White, Red, Blue, Green or a custom colour — then download the photo
          as PNG or JPEG, optionally alongside an A4 print sheet.
        </li>
      </ol>
      <h2 className={h2}>Official sizes included</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">US and Canada</strong> — 2×2 in (50.8×50.8 mm)
        </li>
        <li>
          <strong className="text-foreground">India, Schengen/EU, UK, Japan, Australia, Russia</strong>{" "}
          — 35×45 mm
        </li>
        <li>
          <strong className="text-foreground">China</strong> — 33×48 mm;{" "}
          <strong className="text-foreground">Pakistan</strong> — 35×45 mm;{" "}
          <strong className="text-foreground">Bangladesh</strong> — 45×55 mm
        </li>
        <li>
          <strong className="text-foreground">Custom</strong> — any width × height in mm, editable
          yourself
        </li>
      </ul>
      <h2 className={h2}>Background fill is not background removal</h2>
      <p className={prose}>
        The colour picker fills the frame behind your photo with a solid colour — it does not cut
        you out of the original scene. For a proper cut-out subject, run the photo through{" "}
        <Link href="/tools/background-remover" className="text-accent hover:underline">
          Background Remover
        </Link>{" "}
        first, then place the transparent PNG here. The optional print sheet packs copies onto A4 at
        200 DPI with 4mm gaps and a white surround; print at 100% / actual size with no scaling, then
        cut along the edges.
      </p>
      <h2 className={h2}>Photo sizes for Indian government forms — 35×45mm and 60×20mm signature boxes</h2>
      <p className={prose}>
        Indian application portals and printed forms almost always ask for a 35×45mm photo — the
        India preset matches it exactly (413×531px at 300 DPI) — plus a signature box around 60×20mm,
        which the{" "}
        <Link href="/tools/signature-maker" className="text-accent hover:underline">
          Signature Maker
        </Link>{" "}
        exports at the same exact 300 DPI. Fill with white for most portals, stay inside the
        declared KB cap (see{" "}
        <Link href="/tools/image-compress-target" className="text-accent hover:underline">
          Compress to KB
        </Link>
        ), and use{" "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>{" "}
        when the form wants one combined upload. Always check the latest official requirements
        before printing.
      </p>
      <p className={prose}>
        Everything runs in your browser — nothing is uploaded, and no account is needed. Also
        useful:{" "}
        <Link href="/tools/image-resize-units" className="text-accent hover:underline">
          Resize in cm / mm / Inches
        </Link>
        .
      </p>
      <p className={prose}>
        Country-by-country sizes and the DPI math:{" "}
        <Link href="/blog/passport-photo-size-for-online-forms" className="text-accent hover:underline">
          passport photo sizes for online forms
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "remove-image-metadata": (() => (
    <Section>
      <h2 className={h2}>How to strip metadata from a photo</h2>
      <ol className={ol}>
        <li>Upload a JPG, PNG or WebP — the file is read in your browser.</li>
        <li>
          Review the tags that were found before anything is removed: camera make and model, capture
          date, lens, software — and, when present, a prominent 📍 Location row with the GPS
          coordinates.
        </li>
        <li>Choose the output: keep the original format, or switch to PNG or JPEG.</li>
        <li>
          Download the cleaned image. If there was nothing to remove, the tool reports the file as
          already clean instead of re-encoding it.
        </li>
      </ol>
      <h2 className={h2}>What EXIF can reveal</h2>
      <p className={prose}>
        Cameras and phones write EXIF at capture time: the exact device and settings, the timestamp,
        sometimes the software that edited the file — and GPS latitude and longitude, which can
        place a photo on a street-level map. A casual photo shared online can quietly hand over
        where you live, where you work, or a route you ran. Screenshots and PNGs are usually clean
        already; JPEGs straight from a phone rarely are.
      </p>
      <h2 className={h2}>What re-encoding does to the file</h2>
      <p className={prose}>
        Stripping works by re-encoding the pixels through a canvas, which drops every metadata block
        — EXIF, IPTC, XMP and ICC alike — in one pass. The picture looks the same to you, but the
        bytes change: the output is a freshly encoded file with a different size (shown as
        before/after), not the original with lines deleted. That trade-off is inherent to how these
        formats store metadata; the tool is upfront about it rather than pretending the file is
        untouched.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/exif-viewer" className="text-accent hover:underline">
          EXIF Viewer
        </Link>
        {", "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        {", and "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "favicon-generator": (() => (
    <Section>
      <h2 className={h2}>How to generate a favicon</h2>
      <ol className={ol}>
        <li>
          Upload any logo or icon — non-square art is padded onto a square canvas, transparent by
          default or with a fill colour you pick.
        </li>
        <li>
          The tool renders 16×16, 32×32 and 48×48 versions and previews each at native size and 4×
          zoom, so you can check legibility before committing.
        </li>
        <li>Download the individual PNGs, or the combined multi-size favicon.ico.</li>
        <li>Copy the ready-made link tag and paste it into your page&apos;s head.</li>
      </ol>
      <h2 className={h2}>How the .ico is built</h2>
      <p className={prose}>
        The download packs all three PNGs into one favicon.ico. PNG-in-ICO is a valid encoding for
        16, 32 and 48 pixel icons, supported by every modern browser and by Windows Vista and later,
        and it preserves transparency and antialiasing exactly as they appear in the individual
        PNGs — no lossy re-compression. The copyable snippet is{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">
          &lt;link rel=&quot;icon&quot; href=&quot;/favicon.ico&quot;&gt;
        </code>
        ; save the file at your site root and modern browsers pick it up from there.
      </p>
      <h2 className={h2}>Why padding matters at 16px</h2>
      <p className={prose}>
        Favicons render tiny, so a wide or tall source would be distorted to fit a square. Padding it
        onto a square canvas keeps circles and tall logos proportional; the fill colour toggle is
        there when you want an opaque tile behind the icon instead of transparency. Preview at 4×
        zoom to confirm the shape still reads when the detail is gone.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        {", "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        {", and "}
        <Link href="/tools/base64-image" className="text-accent hover:underline">
          Base64 Image
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "signature-maker": (() => (
    <Section>
      <h2 className={h2}>How to create a signature</h2>
      <ol className={ol}>
        <li>
          <strong className="text-foreground">Draw mode</strong> captures pointer strokes with your
          mouse, trackpad or finger — strokes are smoothed as you go, and Undo or Clear fix slips.
        </li>
        <li>
          <strong className="text-foreground">Type mode</strong> is fully keyboard-operable: tab
          into the fields and the preview updates live as you type.
        </li>
        <li>
          The preview sits on a transparent checkerboard so you see exactly what will export, and{" "}
          <strong className="text-foreground">Trim to content</strong> stays on by default — it
          crops the empty margin around the ink.
        </li>
        <li>Pick a size preset (or Custom PNG) and download the transparent PNG.</li>
      </ol>
      <h2 className={h2}>Standard sizes at 300 DPI</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">Standard 60×20mm</strong> — 709×236px, the typical
          signature box on contracts, bank forms and applications
        </li>
        <li>
          <strong className="text-foreground">Compact 50×20mm</strong> — for tighter fields
        </li>
        <li>
          <strong className="text-foreground">Narrow 70×15mm</strong> — wide, short fields
        </li>
        <li>
          <strong className="text-foreground">Small 40×15mm</strong> — tiny fields
        </li>
        <li>
          <strong className="text-foreground">Custom PNG</strong> — your own pixel dimensions
        </li>
      </ul>
      <p className={prose}>
        Presets export at exact 300 DPI pixel dimensions, so inserting the PNG into a document at
        100% scale reproduces the intended physical size. Output is always a transparent PNG — no
        white box behind the strokes — and everything happens locally in your browser.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>
        {", "}
        <Link href="/tools/image-crop" className="text-accent hover:underline">
          Crop Image
        </Link>
        {", and "}
        <Link href="/tools/text-to-pdf" className="text-accent hover:underline">
          Text to PDF
        </Link>
        .
      </p>
      <p className={prose}>
        Why forms specify 60×20mm and how scanning compares to drawing:{" "}
        <Link href="/blog/signature-size-for-online-forms" className="text-accent hover:underline">
          the signature size standard, explained
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "barcode-generator": (() => (
    <Section>
      <h2 className={h2}>How to make a barcode online</h2>
      <ol className={ol}>
        <li>
          Type your content — or exactly 13 digits for EAN-13. Twelve-digit numbers are accepted too
          and encoded with a leading zero, the UPC-A equivalent.
        </li>
        <li>
          Leave the format on <strong className="text-foreground">Auto</strong> — 12/13 digits become
          EAN-13, anything else Code 128 — or force a symbology yourself.
        </li>
        <li>
          Set scale (pixels per module), bar height, and the human-readable caption.
        </li>
        <li>Download a PNG for print and documents, or an SVG for design tools and the web.</li>
      </ol>
      <h2 className={h2}>Will this barcode scan?</h2>
      <p className={prose}>
        The encoders follow the published specs: Code 128 uses Start B, one symbol per ASCII
        character, a modulo-103 checksum and the Stop pattern; EAN-13 uses the official L/G/R code
        tables, guard bars and the standard check digit, which the tool validates as you type and
        fixes with one click when it is wrong. Scanners read the output like any other barcode.
        Whether it scans in the real world also depends on print size, contrast and the quiet zone —
        print at a sensible size, keep black bars on a light background, and never crop the margins.
      </p>
      <h2 className={h2}>Which format should I pick, and what is not supported?</h2>
      <p className={prose}>
        Code 128 carries text, URLs and SKU codes of almost any length — the workhorse for labels
        and inventory; EAN-13 is numeric-only and fixed at 13 digits, as retail product codes
        require. Only these two symbologies are implemented — there is no QR, ITF,
        Code 39 or standalone UPC-E here. Code 128 Subset B covers ASCII 32–126, so emoji and
        accented characters are refused with a clear message instead of being silently mangled.
        Encoding and rendering happen 100% in your browser; your text is never uploaded.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/qr-code" className="text-accent hover:underline">
          QR Code Generator
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-watermark": (() => (
    <Section>
      <h2 className={h2}>How do I watermark an image online?</h2>
      <ol className={ol}>
        <li>Upload a PNG, JPEG or WebP photo — it is decoded locally and never uploaded.</li>
        <li>
          Type the watermark text, then set font size (in pixels at full resolution), colour with
          its own alpha slider, overall opacity, and rotation.
        </li>
        <li>
          Pick a layout: <strong className="text-foreground">Tile (diagonal)</strong> repeats the
          text across the whole picture, or <strong className="text-foreground">Single</strong> places
          one stamp using the nine-position grid — centre, corners, edges.
        </li>
        <li>Choose PNG, JPEG or WebP output (quality slider for the lossy two) and download.</li>
      </ol>
      <h2 className={h2}>How do I keep a watermark readable?</h2>
      <p className={prose}>
        Busy photos swallow flat text. Turn on the outline-and-shadow toggle: it strokes each letter
        with the contrasting colour — white over dark text, near-black over bright text — and adds a
        soft shadow, so the credit stays legible without cranking opacity. For subtle watermarks,
        leave colour alpha at full and dial the overall opacity down instead; for deterrents, tile
        at higher opacity so the image cannot simply be cropped free of the mark.
      </p>
      <h2 className={h2}>What are the limits?</h2>
      <p className={prose}>
        Input images are capped at 16,384px per side and roughly 50 megapixels, the same safe canvas
        limits as the other image tools. The preview is capped at 1,000px on its longest side so
        slider changes stay smooth — downloads always render at your image&apos;s original
        dimensions. PNG and WebP keep transparency; JPEG has none, so transparent areas composite
        onto white. Text is the only watermark type: there is no image or logo stamp here. Everything
        runs 100% in your browser.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-filters": (() => (
    <Section>
      <h2 className={h2}>How do I filter a photo online?</h2>
      <ol className={ol}>
        <li>Upload a PNG, JPEG or WebP image — it stays on your device throughout.</li>
        <li>
          Move the sliders: grayscale, sepia, invert and blur start at zero, while brightness,
          contrast and saturation sit at a neutral 100% and move either way.
        </li>
        <li>
          Pixelate sets a pixel block size — useful for redacting names, faces, or serial numbers
          before sharing a screenshot.
        </li>
        <li>
          Hold the compare button to flash the untouched original, reset when you overshoot, then
          download as PNG, JPEG or WebP.
        </li>
      </ol>
      <h2 className={h2}>Will my browser support all the filters?</h2>
      <p className={prose}>
        Blur, brightness, contrast, saturation, grayscale, sepia and invert are drawn through the
        Canvas filter property, available in Chrome, Edge, Firefox and Safari 16.4 and later. On an
        older browser the tool tells you plainly that those filters are skipped rather than quietly
        ignoring them; pixelate uses plain canvas scaling and works everywhere. Pixelate itself is a
        downscale followed by a nearest-neighbour upscale, so the blocks are deliberately square and
        hard-edged instead of blurred.
      </p>
      <h2 className={h2}>What should I know before downloading?</h2>
      <p className={prose}>
        The preview renders at up to 1,000px on the longest side to keep slider drags responsive —
        the download re-renders at your image&apos;s full original dimensions, up to the tool&apos;s
        16,384px / 50-megapixel safety cap. PNG output is lossless and keeps transparency; JPEG and
        WebP are lossy with a quality slider, and JPEG is composited onto white because it has no
        alpha channel, so each export is a fresh encode. All processing runs 100% in your browser —
        nothing is uploaded.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-to-text": (() => (
    <Section>
      <h2 className={h2}>How to extract text from an image or scanned PDF</h2>
      <ol className={ol}>
        <li>
          Drop in a photo, screenshot or scanned PDF — the file is read locally and never
          uploaded to a server.
        </li>
        <li>
          Select the language (or languages) in the document — English, Hindi, Telugu, Tamil and
          ten more are supported, and mixed-language pages can be selected together.
        </li>
        <li>
          For a PDF, optionally enter a page range (e.g. 1-3,5); each page is rendered as an
          image, so scans with no text layer work too. OCR is capped at 20 pages per run.
        </li>
        <li>
          Press Extract text, watch the progress bar, then copy the result or download it as a
          .txt file.
        </li>
      </ol>
      <h2 className={h2}>How OCR here works</h2>
      <p className={prose}>
        The tool runs the Tesseract OCR engine compiled to WebAssembly, downloaded on first use
        from the same CDN the site already trusts for its video tools. Small images are upscaled
        before recognition because OCR accuracy climbs with resolution, and oversized photos are
        scaled down to keep memory use in check. The result is plain text: words in reading
        order, without fonts, colours or layout.
      </p>
      <h2 className={h2}>Getting the best results</h2>
      <p className={prose}>
        Sharp, straight-on, high-contrast images read best. Blur, shadows, heavy compression and
        skewed pages are the usual causes of misread characters — re-shooting a photo flat-on
        helps more than any setting. Screenshots of digital text come out near-perfect; fancy
        display fonts and handwriting are the hardest cases. When the output comes back empty,
        the tool says so plainly instead of pretending nothing was there.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-to-text" className="text-accent hover:underline">
          PDF to Text
        </Link>
        {", "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>
        {", and "}
        <Link href="/tools/exif-viewer" className="text-accent hover:underline">
          EXIF Viewer
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "pdf-to-text": (() => (
    <Section>
      <h2 className={h2}>How to extract text from a PDF</h2>
      <ol className={ol}>
        <li>
          Drop in a PDF (up to 50MB) — it is parsed in your browser and never uploaded to a server.
        </li>
        <li>Optionally enter a page range; leave the field empty to take every page.</li>
        <li>Check the stats: pages extracted, word count and character count.</li>
        <li>Copy the text to the clipboard, or download it as a ready-to-use .txt file.</li>
      </ol>
      <h2 className={h2}>Page ranges</h2>
      <p className={prose}>
        Type ranges and single pages together, e.g. 1-3,5,7-9. Blank means all pages, numbers past
        the end are clamped to the real page count (1-99 on a ten-page file still means pages 1-10),
        duplicates collapse, and a reversed range like 5-3 is rejected with a friendly error instead
        of silently returning nothing. Pages are joined with a blank line between them, so the
        result pastes cleanly into an editor.
      </p>
      <h2 className={h2}>Scanned, locked and damaged PDFs</h2>
      <p className={prose}>
        The tool reads the embedded text layer only. When a file is a scan — no text layer at all —
        it says so and points you at OCR instead of handing you an empty result. Password-protected
        or damaged files get a plain-language message rather than a stack trace. Your document stays
        on the device throughout.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        {", "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">
          PDF Page Editor
        </Link>
        {", and "}
        <Link href="/tools/pdf-to-jpg" className="text-accent hover:underline">
          PDF to JPG
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "text-to-handwriting": (() => (
    <Section>
      <h2 className={h2}>How to turn text into handwriting</h2>
      <ol className={ol}>
        <li>
          Paste or type your text — lines wrap onto the paper rules and long text flows onto extra
          pages.
        </li>
        <li>
          Pick one of the seven handwriting styles, an ink colour (Blue, Black or Red), and a paper
          style (Ruled, College ruled, Grid or Blank) — the rules are painted into the PNG itself,
          not overlaid at screen time.
        </li>
        <li>
          Tune line spacing, font size and page margin, and optionally add Title and Date lines at
          the top of the page.
        </li>
        <li>
          Step through pages with the previous/next controls, then download the current page as a
          PNG.
        </li>
      </ol>
      <h2 className={h2}>Handwriting styles and font availability</h2>
      <p className={prose}>
        The seven styles are built from fonts that commonly ship with Windows, macOS and mobile
        devices — Segoe Script, Bradley Hand, Segoe Print, Brush Script MT, Comic Sans MS,
        Chalkboard — plus a generic system cursive fallback. Be aware that rendering depends on the
        fonts installed on the viewer&apos;s device: if a listed font is missing, the browser falls
        back to its built-in cursive, so the same text can look slightly different across operating
        systems. What you download is rendered on your machine, so the PNG matches the preview you
        approved.
      </p>
      <h2 className={h2}>Paper, pages and export</h2>
      <p className={prose}>
        Pages are A4-sized (794px wide at 96 DPI), and the paper, header lines and ink are all drawn
        into the exported canvas — the PNG is self-contained and ready to print or attach. The whole
        pipeline runs locally in your browser: your words are never uploaded anywhere, and you can
        review each page with the pagination controls before downloading.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/text-to-pdf" className="text-accent hover:underline">
          Text to PDF
        </Link>
        {", "}
        <Link href="/tools/word-counter" className="text-accent hover:underline">
          Word Counter
        </Link>
        {", and "}
        <Link href="/tools/signature-maker" className="text-accent hover:underline">
          Signature Maker
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  // 2026-10 backfill: legacy custom tools
  "merge-pdf": (() => (
    <Section>
      <h2 className={h2}>How to merge PDF files</h2>
      <ol className={ol}>
        <li>
          Click <strong className="text-foreground">Choose PDFs (multiple)</strong> and
          select two or more files at once — or come back later and add another batch;
          every upload is appended to the list.
        </li>
        <li>
          Check the numbered rows: order top → bottom is the order of pages in the
          merged file.
        </li>
        <li>
          Fix mistakes with the up/down arrows on each row, or remove a file with the
          trash button.
        </li>
        <li>
          Press <strong className="text-foreground">Merge PDF</strong> (enabled from two
          files upwards) and the combined document downloads as{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">merged.pdf</code>.
        </li>
      </ol>
      <h2 className={h2}>One file, assembled in order</h2>
      <p className={prose}>
        Each source contributes its pages in sequence, so the result behaves like a
        single ordinary PDF — exactly what a portal wants when it accepts one
        attachment but your paperwork arrives as five separate scans. The work happens
        in your browser; the files are never uploaded to a server, which makes this
        safe for contracts, ID documents and internal material. An encrypted or
        damaged file stops the merge with a plain-language error rather than producing
        a corrupt output.
      </p>
      <h2 className={h2}>Getting the order right</h2>
      <p className={prose}>
        Order matters most when each file is a single page — application form plus
        annexures, a signed page plus supporting documents. Set the sequence before
        merging instead of fixing it afterwards: if pages inside one file are also out
        of order, run the merged result through Organize PDF, or split first and merge
        the pieces in the sequence you want. A merge is also a handy first step before
        Compress PDF when many small files need to land under a portal’s upload cap as
        one combined document.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/split-pdf" className="text-accent hover:underline">
          Split PDF
        </Link>
        {", "}
        <Link href="/tools/organize-pdf" className="text-accent hover:underline">
          Organize PDF
        </Link>
        {", and "}
        <Link href="/tools/compress-pdf" className="text-accent hover:underline">
          Compress PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "split-pdf": (() => (
    <Section>
      <h2 className={h2}>How to split a PDF</h2>
      <ol className={ol}>
        <li>
          Choose a PDF — the page count is read in your browser and shown before
          anything is produced.
        </li>
        <li>
          Press <strong className="text-foreground">Split into ZIP</strong>. There are
          no range fields: this tool splits every page into its own single-page PDF.
        </li>
        <li>
          Unzip the download — pages are named like{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">report-page-3.pdf</code>,
          so order survives the trip to disk.
        </li>
        <li>
          Rebuilding a document (or any subset) from the parts takes seconds with
          Merge PDF.
        </li>
      </ol>
      <h2 className={h2}>One file per page, in one download</h2>
      <p className={prose}>
        The most common split need is “give each page of this scan its own file” for
        portals that accept one page per upload. Packaging every result into a single
        ZIP keeps it to one click, and the base name keeps pages traceable to their
        source document. Each output is a real one-page PDF with the original page
        content — not a screenshot — so text stays selectable and print quality is
        untouched. Everything runs locally; the document never leaves your device, and
        an encrypted file gets a clear error instead of a broken archive.
      </p>
      <h2 className={h2}>When you want ranges instead</h2>
      <p className={prose}>
        Extracting pages 4–8 into one new PDF, deleting a stray page, or duplicating a
        cover page is not this tool’s job — that is PDF Page Editor. For text-only
        extraction with custom ranges such as 1-3,5,7-9, PDF to Text Extractor does
        it without producing any files at all. Use this tool when the goal is truly
        “one page, one file”. A hundred-page scan becomes a hundred named files,
        each ready for a portal that rejects multi-page uploads.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">
          PDF Page Editor
        </Link>
        {", "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        {", and "}
        <Link href="/tools/pdf-to-text" className="text-accent hover:underline">
          PDF to Text Extractor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "compress-pdf": (() => (
    <Section>
      <h2 className={h2}>How to compress a PDF</h2>
      <ol className={ol}>
        <li>Choose a PDF — the original size in KB is shown immediately.</li>
        <li>
          Press <strong className="text-foreground">Download optimized PDF</strong>.
          The re-save happens in your browser and downloads the result in the same
          step.
        </li>
        <li>
          Compare the report: original size, optimized size and the change as a
          percentage, shown with a minus or plus so an increase is never hidden.
        </li>
      </ol>
      <h2 className={h2}>What the optimization actually does</h2>
      <p className={prose}>
        The file is re-saved with object streams enabled, which repacks the PDF’s
        internal structure more tightly. That is compression of the file format, not
        of your images: text-heavy documents, forms and exports with redundant object
        data usually shrink noticeably, while files that were already tightly encoded
        may barely move. The tool is upfront about the outcome either way. Scanned
        PDFs are essentially photographs of paper — the images inside them are already
        compressed, so meaningful reduction there means downsampling the images, which
        this structural pass deliberately does not attempt. No upload, no signup;
        encrypted files are reported rather than silently mangled.
      </p>
      <h2 className={h2}>Getting under a tight upload cap</h2>
      <p className={prose}>
        When a portal enforces a hard KB limit and the structural saving is not
        enough, combine tools: convert the pages with PDF to JPG at a lower quality,
        then rebuild a smaller document from those images with Image to PDF. For
        mostly-digital PDFs, though, this one-click re-save is usually the right
        first move — try it before anything more involved. The original file is never
        modified either way: the optimized version always arrives as a fresh
        download, so you can compare results freely.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-to-jpg" className="text-accent hover:underline">
          PDF to JPG
        </Link>
        {", "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        {", and "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "pdf-to-jpg": (() => (
    <Section>
      <h2 className={h2}>How to convert a PDF to JPG</h2>
      <ol className={ol}>
        <li>Choose a PDF — the page count is detected in your browser.</li>
        <li>
          Set <strong className="text-foreground">JPEG quality</strong> (0.50–0.98,
          default 0.88) and{" "}
          <strong className="text-foreground">Render scale</strong> (1×–3×, default
          2×).
        </li>
        <li>
          Press <strong className="text-foreground">Download ZIP (JPGs)</strong> and
          unzip to get one image per page:{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">deck-page-1.jpg</code>,
          <code className="font-mono text-xs bg-muted px-1 rounded">deck-page-2.jpg</code>,
          and so on.
        </li>
      </ol>
      <h2 className={h2}>Quality and scale explained</h2>
      <p className={prose}>
        Quality controls JPEG compression on each page — 0.88 suits general sharing,
        while 0.95+ is worth it when the pages carry fine print. Scale controls pixel
        resolution rather than compression: 2× doubles each dimension and quadruples
        the pixel count, which is what you want for print or zooming into diagrams;
        1× is enough for quick on-screen previews. Text-heavy pages start to lose
        crispness below about 0.70, so stay toward the top of the range when the
        words matter more than the file size. Because JPEG has no alpha channel,
        any transparency in the page is flattened to white.
      </p>
      <h2 className={h2}>Rendering happens on your machine</h2>
      <p className={prose}>
        Pages are drawn to a canvas with PDF.js entirely in the browser, then packed
        into a ZIP — nothing is uploaded. Every page exports; there is no page-range
        picker here (combine with PDF Page Editor when you only need a few pages).
        Image-heavy PDFs take longer to render, which is the honest trade-off of
        doing the work locally. Output files keep the source name as a prefix, so
        pages from different documents never collide in your downloads folder. The
        result is useful anywhere a JPG is accepted but a
        PDF is not: slide decks, form uploads, doc previews and quick shares.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-to-pdf" className="text-accent hover:underline">
          Image to PDF
        </Link>
        {", "}
        <Link href="/tools/pdf-to-text" className="text-accent hover:underline">
          PDF to Text Extractor
        </Link>
        {", and "}
        <Link href="/tools/compress-pdf" className="text-accent hover:underline">
          Compress PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "rotate-pdf": (() => (
    <Section>
      <h2 className={h2}>How to rotate a PDF</h2>
      <ol className={ol}>
        <li>
          Choose a PDF — the page count is reported before any change is made.
        </li>
        <li>
          Pick one of the three options:{" "}
          <strong className="text-foreground">90° clockwise</strong>,{" "}
          <strong className="text-foreground">180°</strong>, or{" "}
          <strong className="text-foreground">90° counter-clockwise</strong>.
        </li>
        <li>
          Press <strong className="text-foreground">Download rotated PDF</strong> and
          the new file arrives as{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">name-rotated.pdf</code>.
        </li>
      </ol>
      <h2 className={h2}>Applied to every page, relative to current rotation</h2>
      <p className={prose}>
        The chosen angle is added to each page’s existing rotation rather than
        replacing it, which is exactly what you want for the classic problem: a
        document scanned from a landscape booklet where every page lies sideways in
        the viewer. One pass of 90° fixes the whole file, and applying 90° clockwise
        followed by 90° counter-clockwise returns to the original orientation — the
        three buttons wrap around instead of dead-ending at ±180°. The page count and
        the “relative to each page’s current rotation” note stay visible so there are
        no surprises about what will change.
      </p>
      <h2 className={h2}>What this tool does not do</h2>
      <p className={prose}>
        Rotation is uniform: there is no per-page angle control here, so a
        mixed-orientation file (some pages portrait, some landscape) needs its pages
        handled individually. Reordering pages belongs to Organize PDF, and removing
        or extracting pages to PDF Page Editor. All rotation work happens locally in
        your browser with no upload, and the original file is untouched — the output
        is always a new download. Rotation is stored as a page property rather than
        by re-drawing pixels, so no quality is lost in the process: only the
        orientation flag of each page changes, never the content underneath.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/organize-pdf" className="text-accent hover:underline">
          Organize PDF
        </Link>
        {", "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">
          PDF Page Editor
        </Link>
        {", and "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "watermark-pdf": (() => (
    <Section>
      <h2 className={h2}>How to watermark a PDF</h2>
      <ol className={ol}>
        <li>Choose a PDF — the page count is shown once it loads.</li>
        <li>
          Type the watermark text — the field starts at{" "}
          <strong className="text-foreground">CONFIDENTIAL</strong>, and any short
          phrase works.
        </li>
        <li>
          Adjust <strong className="text-foreground">Opacity</strong> between 0.08 and
          0.45 (default 0.18). Lower is subtler; higher is more legible over busy
          pages.
        </li>
        <li>
          Press <strong className="text-foreground">Download watermarked PDF</strong>.
        </li>
      </ol>
      <h2 className={h2}>How the watermark is drawn</h2>
      <p className={prose}>
        Every page gets the same treatment: your text in bold gray Helvetica, tilted
        −35° and centred, so it reads across the middle of the content without
        hiding it. Opacity is the one style control — there is a single watermark
        look per run, chosen to stay readable yet unobtrusive. The text is drawn with
        the PDF’s built-in font, which covers Latin letters, digits and common
        punctuation; emoji and non-Latin scripts fall back to a “?” placeholder
        rather than crashing the download. Everything runs locally in your browser —
        your document is never uploaded.
      </p>
      <h2 className={h2}>A marking, not a lock</h2>
      <p className={prose}>
        Be clear about what a watermark is: a visual label that travels with printed
        and digital copies, telling readers a contract is a draft, a document is
        confidential, or a form is a specimen copy. It does not encrypt the file or
        stop anyone from copying or extracting the text underneath, so treat it as
        communication rather than protection. For drafts that circulate internally
        before signing, combine it with page numbers so reviewers can quote exact
        pages, then merge the approved pages into the final document.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-page-numbers" className="text-accent hover:underline">
          PDF Page Numbers
        </Link>
        {", "}
        <Link href="/tools/compress-pdf" className="text-accent hover:underline">
          Compress PDF
        </Link>
        {", and "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "organize-pdf": (() => (
    <Section>
      <h2 className={h2}>How to reorder PDF pages</h2>
      <ol className={ol}>
        <li>
          Choose a PDF — every page is listed as a row, in the current order.
        </li>
        <li>
          Each row shows where it will land in the output (
          <strong className="text-foreground">Out #1</strong>,{" "}
          <strong className="text-foreground">Out #2</strong>, …) alongside its
          original page number, so position and origin are never confused.
        </li>
        <li>
          Move rows with the up/down buttons until the sequence matches what you want.
        </li>
        <li>
          Press <strong className="text-foreground">Download organized PDF</strong> to
          export a new document in the new order.
        </li>
      </ol>
      <h2 className={h2}>Reordering only — by design</h2>
      <p className={prose}>
        This tool does one job well: it changes page order. It does not delete pages
        or duplicate them; removing unwanted pages, extracting a selection into a new
        file, or splitting a range belongs to PDF Page Editor. Keeping the scope narrow
        makes the safe path obvious — nothing is discarded by accident, and the
        original file is never modified because the output is always a fresh download.
        Pages are copied with their content intact, entirely in your browser.
      </p>
      <h2 className={h2}>Typical workflows</h2>
      <p className={prose}>
        Scanners often spit pages out in the wrong order, especially when scanning a
        booklet or a pile of receipts; this fixes the sequence before the document is
        shared. It is also the polite pre-step to Merge PDF: reorder the pages inside
        each part first, then combine, and the final file needs no post-production.
        For a scanned file with a stray blank or upside-down page, remove or rotate
        that page first, then arrange the rest here. The export is a brand-new PDF
        containing exactly the pages, in exactly the order, you approved on screen.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">
          PDF Page Editor
        </Link>
        {", "}
        <Link href="/tools/merge-pdf" className="text-accent hover:underline">
          Merge PDF
        </Link>
        {", and "}
        <Link href="/tools/split-pdf" className="text-accent hover:underline">
          Split PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "pdf-page-numbers": (() => (
    <Section>
      <h2 className={h2}>How to add page numbers to a PDF</h2>
      <ol className={ol}>
        <li>Choose a PDF — the page count is read before any change.</li>
        <li>
          Leave <strong className="text-foreground">Show “Page X of Y”</strong> ticked
          for labels like “Page 3 of 12”, or untick it for the bare page number.
        </li>
        <li>
          Press <strong className="text-foreground">Download PDF with page numbers</strong>.
        </li>
      </ol>
      <h2 className={h2}>What the numbering looks like</h2>
      <p className={prose}>
        Numbers are drawn at the bottom centre of every page in small gray Helvetica —
        the same discreet style on all pages, including the first. The “of Y” total
        is useful when reviewers need to know they have the complete document; the
        bare number keeps the footer minimal. Position and typeface are fixed rather
        than configurable: this is a quick, consistent stamp, not a layout editor. The
        whole pass happens locally with pdf-lib — the file stays on your machine and
        the result is always a new download, leaving the original untouched. The
        numbers are drawn as new text on each page, so they survive printing,
        copying and any later conversion of the document.
      </p>
      <h2 className={h2}>When page numbers help</h2>
      <p className={prose}>
        Printed reports, tender and legal bundles, academic drafts and any document
        that will be discussed over email all benefit: “see page 7” only works if
        pages are numbered. Number the file after the final order is settled — after
        Organize PDF if pages moved — because reordering a numbered document leaves
        labels that no longer match. If you need numbering anywhere other than the
        bottom centre (or a different font), build the page in HTML and print it to
        PDF instead.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/watermark-pdf" className="text-accent hover:underline">
          Watermark PDF
        </Link>
        {", "}
        <Link href="/tools/organize-pdf" className="text-accent hover:underline">
          Organize PDF
        </Link>
        {", and "}
        <Link href="/tools/pdf-page-editor" className="text-accent hover:underline">
          PDF Page Editor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "pdf-compare": (() => (
    <Section>
      <h2 className={h2}>How to compare two PDFs</h2>
      <ol className={ol}>
        <li>
          Load <strong className="text-foreground">PDF A</strong> (the earlier or
          reference version) and{" "}
          <strong className="text-foreground">PDF B</strong> (the newer one) into the
          two slots.
        </li>
        <li>
          Press <strong className="text-foreground">Compare extracted text</strong> —
          both files are parsed in your browser.
        </li>
        <li>
          Read the unified diff below: lines prefixed with a minus are removals, lines
          prefixed with a plus are additions.
        </li>
      </ol>
      <h2 className={h2}>It compares text, not pixels</h2>
      <p className={prose}>
        The tool extracts the text of each page — grouped under{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">--- Page N ---</code>{" "}
        markers — and diffs the two extracts. That makes it ideal for revisions of
        contracts, policies and reports where wording is what changed. It will not
        flag a re-laid-out page, a changed font colour or a swapped logo, because
        those are not text changes. Scanned documents have no text layer at all: for
        those, the tool says so plainly — run OCR elsewhere first if you need a
        comparison. The output is capped at 500,000 characters for very large files.
      </p>
      <h2 className={h2}>Typical uses</h2>
      <p className={prose}>
        Checking what actually changed between two exports of the same report,
        verifying that a redacted draft really dropped the sensitive clauses, or
        confirming a vendor sent a revised rather than identical agreement. Both
        extractions and the diff run entirely client-side, so confidential drafts
        stay on your machine. When you then need to act on the result — removing the
        changed pages, or re-ordering the final set — the rest of the PDF suite picks
        up where this leaves off. The diff itself is plain text in a scrollable
        panel, so copying a hunk into a review comment or a ticket is trivial.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/pdf-to-text" className="text-accent hover:underline">
          PDF to Text Extractor
        </Link>
        {", "}
        <Link href="/tools/text-diff" className="text-accent hover:underline">
          Text Diff
        </Link>
        {", and "}
        <Link href="/tools/organize-pdf" className="text-accent hover:underline">
          Organize PDF
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "text-to-pdf": (() => (
    <Section>
      <h2 className={h2}>How to turn plain text into a PDF</h2>
      <ol className={ol}>
        <li>
          Paste or type your text into the editor — it starts with a small example you
          can simply overwrite.
        </li>
        <li>
          Press <strong className="text-foreground">Download PDF</strong> and the file
          arrives as{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">document-from-text.pdf</code>.
        </li>
      </ol>
      <h2 className={h2}>Layout happens automatically</h2>
      <p className={prose}>
        Output is A4 with 11pt Helvetica and comfortable margins. Long lines wrap at
        the measured page width — no manual line breaks needed — blank lines open
        paragraph gaps, and content that runs past the bottom flows onto additional
        pages until it is finished. The result prints and reads like a normal
        document, which is the point: this is the fastest route from a block of text
        to something you can attach to an application or hand in. The conversion runs
        entirely in your browser with pdf-lib; nothing is uploaded anywhere. Wrapping
        is measured against the real font metrics rather than a character count, so a
        long unbroken token such as a URL is broken mid-word instead of pushing past
        the margin.
      </p>
      <h2 className={h2}>Plain text means plain — and what that means for Unicode</h2>
      <p className={prose}>
        There is no Markdown or rich-text styling here; if you need headings and bold,
        build the page as HTML and print it with HTML to PDF instead. Character
        coverage follows the PDF’s built-in Latin font: letters, digits, common
        punctuation and typographic quotes are safe, while emoji and non-Latin scripts
        (CJK, Devanagari, and so on) are replaced with a “?” so the download never
        crashes. For documents that must keep those scripts, route the text through a
        browser-rendered page instead of this generator.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/html-to-pdf" className="text-accent hover:underline">
          HTML to PDF
        </Link>
        {", "}
        <Link href="/tools/word-counter" className="text-accent hover:underline">
          Word Counter
        </Link>
        {", and "}
        <Link href="/tools/text-to-handwriting" className="text-accent hover:underline">
          Text to Handwriting
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "html-to-pdf": (() => (
    <Section>
      <h2 className={h2}>How to save HTML as a PDF</h2>
      <ol className={ol}>
        <li>
          Paste your HTML into the editor — a full document with its own{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">&lt;style&gt;</code>{" "}
          block works, and so does a bare fragment, which gets wrapped with sensible
          default styling.
        </li>
        <li>
          Watch the live preview below: it re-renders as you type, so the print output
          is never a mystery.
        </li>
        <li>
          Press <strong className="text-foreground">Print / Save as PDF</strong> and
          pick <strong className="text-foreground">Save as PDF</strong> as the
          destination in the dialog.
        </li>
        <li>
          Set margins to “Default” or “Minimum” for a cleaner page, then save.
        </li>
      </ol>
      <h2 className={h2}>Powered by your browser’s print pipeline</h2>
      <p className={prose}>
        This tool does not run a headless converter — it prints the sandboxed preview
        frame through the browser’s own print dialog, which is why the PDF matches
        what you saw on screen. That also means print headers, footers and margin
        behaviour follow your browser’s options, and both Chrome and Safari support
        the Save as PDF destination. It is the right choice when the layout matters:
        newsletters, one-pagers, invoice templates, or any HTML with fonts and colours
        that a plain-text generator cannot express. Nothing is uploaded — the HTML
        never leaves the tab.
      </p>
      <h2 className={h2}>Paste HTML you trust</h2>
      <p className={prose}>
        The preview runs in a sandboxed iframe, but the usual caution still applies:
        only paste markup you wrote or copied from a source you trust. If you are
        starting from Markdown, convert it to HTML first; if you are starting from
        plain notes, Text to PDF is the quicker path with no styling decisions at
        all. The editor is plain text with no auto-formatting, so what you paste is
        exactly what prints.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/text-to-pdf" className="text-accent hover:underline">
          Text to PDF
        </Link>
        {", "}
        <Link href="/tools/html-preview" className="text-accent hover:underline">
          HTML Preview
        </Link>
        {", and "}
        <Link href="/tools/markdown-to-html" className="text-accent hover:underline">
          Markdown → HTML
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "http-status-reference": (() => (
    <Section>
      <h2 className={h2}>What the HTTP status reference covers</h2>
      <p className={prose}>
        Every status code you meet in real work — 100 through 511 — grouped into
        colour-coded bands for 1xx Informational, 2xx Success, 3xx Redirection,
        4xx Client Error and 5xx Server Error. Each row carries the code badge, its
        official name and a one-line description; click any row to expand a fuller
        explanation of when servers send it and what the client should do. Alongside
        the everyday codes sit the ones people look up twice a year: 206 for range
        requests, 304 caching, 413 payload size, 422 validation failures, 429 rate
        limits, 503 maintenance windows — and 418, for completeness.
      </p>
      <h2 className={h2}>Search by number, name or idea</h2>
      <p className={prose}>
        The search box filters as you type and matches on the number, the name, or any
        phrase in the description — “redirect”, “rate limit”, “authentication”. Only
        the matching groups remain, so a query like 307 shows the permanent/temporary
        redirect family without scrolling. It is a quick way to settle the distinctions
        that bit you: 401 versus 403, 301 versus 308, why a POST became a GET after a
        302.
      </p>
      <h2 className={h2}>A reference that stays out of the way</h2>
      <p className={prose}>
        The whole catalogue is embedded in the page — no fetches happen while you
        browse it, so it is just as fast on a plane as in the office, and nothing about
        your lookup leaves the browser. Keep the tab open next to your logs: matching a
        raw status number to its meaning is usually the first step in diagnosing an API
        failure, and the expandable detail is there when one line is not enough.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/curl-formatter" className="text-accent hover:underline">
          cURL Formatter
        </Link>
        {", "}
        <Link href="/webhook-simulator" className="text-accent hover:underline">
          Webhook Payload Simulator
        </Link>
        {", and "}
        <Link href="/json" className="text-accent hover:underline">
          JSON Formatter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "css-box-shadow": (() => (
    <Section>
      <h2 className={h2}>How to build a box-shadow visually</h2>
      <ol className={ol}>
        <li>
          Start with the default layer and move the sliders: X and Y offset
          (−100 to 100px), blur (0–200px), spread (−100 to 100px) and opacity (0–1).
        </li>
        <li>
          Pick a colour with the swatch or type a hex value; tick{" "}
          <strong className="text-foreground">inset</strong> for an inner shadow that
          presses the surface in rather than lifting it out.
        </li>
        <li>
          Press <strong className="text-foreground">Add layer</strong> to stack a
          second shadow on top — layered shadows are how polished “soft UI” cards are
          built in real CSS.
        </li>
        <li>
          Adjust the preview background and box colours so the shadow is judged
          against the surface it will live on, then Copy CSS.
        </li>
      </ol>
      <h2 className={h2}>Reading the output</h2>
      <p className={prose}>
        The CSS panel shows the complete declaration, with multiple layers joined by
        commas in the order CSS expects, ready to paste into a stylesheet. A hint
        below reminds Tailwind users how to carry the value over: either a{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">boxShadow</code> entry
        in the theme config or the arbitrary{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">[box-shadow:…]</code>{" "}
        syntax. The preview square updates on every slider tick, so the number and the
        eye stay in sync — far quicker than editing hex values and refreshing a page.
      </p>
      <h2 className={h2}>Tips for natural-looking shadows</h2>
      <p className={prose}>
        Real light rarely makes one hard shadow: a large soft blur at low opacity
        underneath, plus a tight low-blur layer close to the box, reads as depth
        rather than a sticker. Keep the colour slightly tinted toward the background
        instead of pure black, and check the result on both light and dark surfaces
        using the preview pickers. Everything runs locally in the browser.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/gradient-generator" className="text-accent hover:underline">
          CSS Gradient Generator
        </Link>
        {", "}
        <Link href="/tools/color-palette" className="text-accent hover:underline">
          Color Palette Generator
        </Link>
        {", and "}
        <Link href="/tools/contrast-checker" className="text-accent hover:underline">
          Contrast Checker (WCAG)
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "image-format-converter": (() => (
    <Section>
      <h2 className={h2}>Which formats are supported</h2>
      <p className={prose}>
        Uploads accepted: HEIC (the iPhone default), SVG, PNG, JPEG, WebP, BMP, GIF,
        AVIF and TIFF — drop the file or click to browse. Output choices: PNG, JPEG,
        WebP, or SVG. HEIC files are decoded in your browser by a WebAssembly codec,
        which is why a photo straight off a phone converts without any desktop
        software. SVG sources are measured from their viewBox so the raster output
        lands at the right pixel size.
      </p>
      <h2 className={h2}>How the conversion works</h2>
      <ol className={ol}>
        <li>
          Pick the output format; a quality slider (10–100) appears for lossy targets
          and stays hidden for lossless PNG.
        </li>
        <li>
          Press <strong className="text-foreground">Convert</strong> — the re-encode
          runs on a canvas in your browser.
        </li>
        <li>
          Compare the result panel: format, size, and the change versus the original
          as “% smaller” or “% larger”, then download.
        </li>
      </ol>
      <h2 className={h2}>Two conversions worth knowing about</h2>
      <p className={prose}>
        Choosing JPEG paints a white background under any transparency first, so a
        transparent PNG never turns into a black rectangle. Choosing SVG does
        something different from the others: it traces the pixels into vector paths,
        which can shrink flat graphics like logos and icons to a fraction of their
        raster size — but it is not magic, and photographs become stylised artwork
        rather than faithful copies. Sizes are compared before and after, so a WebP
        that comes out larger than its PNG source is visible immediately instead of
        being assumed smaller — a common surprise when converting already-compressed
        formats. Extreme dimensions are rejected with a clear
        message instead of freezing the tab. No file is ever uploaded; the whole
        pipeline is client-side.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        {", "}
        <Link href="/tools/svg-optimizer" className="text-accent hover:underline">
          SVG Optimizer
        </Link>
        {", and "}
        <Link href="/tools/image-resizer" className="text-accent hover:underline">
          Image Resizer
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "svg-optimizer": (() => (
    <Section>
      <h2 className={h2}>How to minify an SVG</h2>
      <ol className={ol}>
        <li>
          Upload an SVG file or paste its markup — either works, and the file never
          leaves your browser.
        </li>
        <li>
          Seven cleanup toggles are on by default: XML comments; metadata, title and
          desc elements; Inkscape/Sodipodi editor data; hidden elements; excess
          whitespace; empty groups; and default attribute values such as{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">x=&quot;0&quot;</code>.
        </li>
        <li>
          Read the report: original size, optimized size, percentage saved, and a list
          of exactly what was stripped.
        </li>
        <li>Copy the cleaned markup or download the optimized file.</li>
      </ol>
      <h2 className={h2}>Where the bloat comes from</h2>
      <p className={prose}>
        SVGs exported by design tools carry luggage the browser ignores: editor
        namespaces, layer metadata, comments from whoever drew it, and verbose
        attributes for values that are already the default. Stripping them rarely
        changes the rendered result but often changes the file size noticeably —
        useful when the SVG is inlined in a stylesheet or shipped in a bundle where
        every KB counts. Inline SVGs benefit twice: fewer bytes in the markup, and
        fewer nodes for the browser to walk when it lays out the page. The removal
        list tells you what actually went, so a file that barely shrank is
        diagnosable rather than mysterious.
      </p>
      <h2 className={h2}>One accessibility trade-off</h2>
      <p className={prose}>
        The metadata toggle also removes <code className="font-mono text-xs bg-muted px-1 rounded">title</code> and{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">desc</code> elements —
        the accessible names screen readers announce for standalone SVGs. If your icon
        is a meaningful image rather than decoration, turn that toggle off and keep
        them. This is a text-level optimizer rather than a rendering engine, so give
        complex artwork a quick visual check afterwards; the copy-and-download loop is
        fast enough to make that trivial.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        {", "}
        <Link href="/tools/css-minifier" className="text-accent hover:underline">
          CSS Minifier
        </Link>
        {", and "}
        <Link href="/tools/html-minifier" className="text-accent hover:underline">
          HTML Minifier
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "exif-viewer": (() => (
    <Section>
      <h2 className={h2}>How to inspect a photo’s EXIF data</h2>
      <ol className={ol}>
        <li>
          Upload a photo — the file is parsed in your browser and shown with a
          preview.
        </li>
        <li>
          Read the grouped fields: <strong className="text-foreground">Camera</strong>{" "}
          (make, model, lens),{" "}
          <strong className="text-foreground">Settings</strong> (exposure, aperture,
          ISO, flash, white balance),{" "}
          <strong className="text-foreground">Time</strong> (capture and digitisation
          timestamps),{" "}
          <strong className="text-foreground">Image</strong> (dimensions, resolution,
          orientation) and{" "}
          <strong className="text-foreground">Other</strong> (artist, copyright,
          comments).
        </li>
        <li>
          When GPS coordinates are present, a location row includes a Google Maps link
          computed in-page — one click opens the spot where the photo was taken.
        </li>
      </ol>
      <h2 className={h2}>What EXIF tells you — and what it leaks</h2>
      <p className={prose}>
        EXIF is written by the camera or phone at capture time: which device took the
        picture, with which lens and settings, at exactly what moment — and sometimes
        where. That is a gift for photographers auditing their technique or
        archivists identifying unknown hardware, and a liability for anyone sharing
        photos publicly, because the same rows can hand over a home address or a
        running route. Screenshots, PNGs and images that have been through a social
        network are usually clean already; JPEGs straight from the camera rarely are.
        A file with nothing to show reports that honestly instead of guessing.
      </p>
      <h2 className={h2}>The companion to stripping</h2>
      <p className={prose}>
        This tool reads; Remove Image Metadata writes. The natural workflow is inspect
        first — confirm what is actually attached to a specific photo — then run that
        file through the remover before it goes online. Parsing uses a client-side
        library, so the photo itself is never uploaded anywhere; the preview is a
        local object URL that disappears when you clear the file. It is the quickest
        answer to “what is hidden in this image?”.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/remove-image-metadata" className="text-accent hover:underline">
          Remove Image Metadata (EXIF)
        </Link>
        {", "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        {", and "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "mermaid-editor": (() => (
    <Section>
      <h2 className={h2}>How to edit Mermaid diagrams</h2>
      <ol className={ol}>
        <li>
          Start from one of the seven built-in examples — flowchart, sequence, class,
          ER, Gantt, state or pie — or paste your own Mermaid source.
        </li>
        <li>
          Edit on the left; the preview re-renders about a quarter of a second after
          you stop typing. Syntax errors appear as a clear message instead of a blank
          panel, so the offending line is easy to find.
        </li>
        <li>
          Switch themes between default, dark, neutral and forest — the preview and
          exports follow the theme.
        </li>
        <li>
          Download the diagram as SVG or as a PNG rendered at 2× with a
          theme-matching background, or copy the SVG/code straight into a document.
        </li>
      </ol>
      <h2 className={h2}>Safe by construction</h2>
      <p className={prose}>
        Mermaid runs with its antiscript security level, and the rendered SVG is
        sanitized again before it is displayed, so diagram text cannot smuggle
        scripts into the page. The Mermaid library itself is roughly 1.5MB and is
        downloaded on demand only when this page opens — the rest of DevBench does not
        pay for it. All rendering is local: your diagram source never leaves the
        browser, which makes this a comfortable place to sketch systems that are
        still confidential.
      </p>
      <h2 className={h2}>Why text diagrams beat drawing tools here</h2>
      <p className={prose}>
        A Mermaid source is diffable, reviewable in a pull request and editable
        without nudging arrows back into place — the preview handles layout. That
        makes this editor useful for README diagrams, architecture docs and API
        walkthroughs: iterate on the source until the picture reads right, then export
        the SVG for the docs site or the PNG for a slide. For documentation pipelines,
        the same source can live in the repo while this page serves as the preview
        loop.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/markdown-to-html" className="text-accent hover:underline">
          Markdown → HTML
        </Link>
        {", "}
        <Link href="/tools/markdown-preview" className="text-accent hover:underline">
          Markdown Preview
        </Link>
        {", and "}
        <Link href="/tools/html-preview" className="text-accent hover:underline">
          HTML Preview
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "websocket-tester": (() => (
    <Section>
      <h2 className={h2}>How to test a WebSocket endpoint</h2>
      <ol className={ol}>
        <li>
          Enter the endpoint — it must start with{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">ws://</code> or{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">wss://</code> —
          and, when the server requires them, comma-separated subprotocols such as{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">graphql-ws</code>.
        </li>
        <li>
          Press <strong className="text-foreground">Connect</strong>. The log shows
          the attempt, the negotiated protocol on success, and every message after
          that with a timestamp, direction and byte size.
        </li>
        <li>
          Type a payload and send it — or press Ctrl/Cmd+Enter from the box. The{" "}
          <strong className="text-foreground">Format</strong> and{" "}
          <strong className="text-foreground">Minify</strong> buttons tidy JSON
          first, with the parser error shown inline when the text is not valid
          JSON. Watch replies arrive in real time; sent and received counters
          track the session.
        </li>
        <li>
          Open another tab with <strong className="text-foreground">New</strong>{" "}
          to run up to four connections at once — each keeps its own URL, frame
          log, composer and settings, so a producer and a consumer can be
          watched side by side.
        </li>
        <li>
          Filter the log before exporting — direction buttons (Sent, Recv, Info
          and Error, each with its live count) or a text search over every
          frame — then export the whole log as a text file when you need it in
          a bug report.
        </li>
      </ol>
      <h2 className={h2}>Keeping the connection alive</h2>
      <p className={prose}>
        Servers often drop sockets that sit idle, so the tool can send a
        heartbeat: a small payload — ping by default, editable to whatever the
        protocol expects — every 5 to 60 seconds, logged as INFO frames so the
        sent counter only counts messages you actually wrote. When a
        connection does drop, tick{" "}
        <strong className="text-foreground">Auto-reconnect</strong> and it
        comes back with exponential backoff (1s doubling to a 15s cap, eight
        attempts), every retry logged with its countdown. Disconnects you
        request yourself are never retried, and pending retries cancel the
        moment you switch the toggle off.
      </p>
      <h2 className={h2}>Reading binary and close events</h2>
      <p className={prose}>
        Text frames appear as-is, truncated in the log past 5,000 characters to keep
        the panel usable. Blobs are decoded as text when they look like text;
        ArrayBuffers are shown as a hex dump of the first 64 bytes with the full
        length. Closing reports the numeric code, the reason string and whether the
        close was clean — often the most useful clue a server left behind.
      </p>
      <h2 className={h2}>Where the connection comes from</h2>
      <p className={prose}>
        Your browser connects directly to the URL you enter — DevBench is not a proxy
        and stores no traffic. The last URL is remembered in local storage only, for
        convenience. Two practical notes: a page served over https cannot open a plain{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">ws://</code> endpoint
        (mixed-content rules), so most real services need{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">wss://</code>; and
        browsers deliberately hide low-level failure details, so an error line without
        specifics usually means the connection was refused or the handshake failed.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/http-status-reference" className="text-accent hover:underline">
          HTTP Status Reference
        </Link>
        {", "}
        <Link href="/webhook-simulator" className="text-accent hover:underline">
          Webhook Payload Simulator
        </Link>
        {", and "}
        <Link href="/json" className="text-accent hover:underline">
          JSON Formatter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "ipynb-to-pdf": (() => (
    <Section>
      <h2 className={h2}>How to convert a Jupyter notebook to PDF</h2>
      <ol className={ol}>
        <li>
          Drag in a <code className="font-mono text-xs bg-muted px-1 rounded">.ipynb</code>{" "}
          file — or press Try Sample to see the pipeline on a demo notebook before
          trusting it with your own.
        </li>
        <li>
          Review the rendered preview, and optionally switch off{" "}
          <strong className="text-foreground">code cells</strong> or{" "}
          <strong className="text-foreground">outputs</strong> to produce a
          narrative-only document.
        </li>
        <li>
          Adjust the scale slider (it controls page density — the tool shows an
          estimated page count) and edit the document title.
        </li>
        <li>
          Use <strong className="text-foreground">Generate PDF</strong> to print the
          preview via your browser’s Save as PDF, or{" "}
          <strong className="text-foreground">Download PDF</strong> for a direct file.
          There is also a Copy HTML button for embedding the rendered notebook.
        </li>
      </ol>
      <h2 className={h2}>What gets preserved</h2>
      <p className={prose}>
        Markdown formatting (headings, lists, bold, code), code cells with execution
        counts, stdout/stderr stream output, HTML tables from pandas DataFrames,
        embedded PNG/JPEG/SVG figures from matplotlib or seaborn, and error tracebacks
        with ANSI colour codes stripped. That covers what a shareable notebook export
        actually needs: the reader sees the same story they would in Jupyter.
      </p>
      <h2 className={h2}>Where the conversion runs — stated plainly</h2>
      <p className={prose}>
        Preview, Copy HTML and the Generate PDF print path are entirely local. The
        Download PDF button is different: it first posts the notebook to DevBench’s
        own conversion endpoint (size-capped at 4.5MB), which renders it with
        server-side Chromium for maximum HTML fidelity — this is the one round-trip
        this tool makes, and it is disclosed on our privacy page. If the server is
        slow, unavailable, or the file is larger than the cap, it silently falls back
        to an in-browser build, so a PDF always comes out either way. If your
        notebook contains secrets or private data, skip Download and use the local
        print path instead.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/text-to-pdf" className="text-accent hover:underline">
          Text to PDF
        </Link>
        {", "}
        <Link href="/tools/html-to-pdf" className="text-accent hover:underline">
          HTML to PDF
        </Link>
        {", and "}
        <Link href="/tools/markdown-to-html" className="text-accent hover:underline">
          Markdown → HTML
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "gitignore-generator": (() => (
    <Section>
      <h2 className={h2}>How to generate a .gitignore file</h2>
      <ol className={ol}>
        <li>
          Tick the templates that match your project — every checkbox appends its
          section to the output immediately.
        </li>
        <li>
          Read the combined result below, with one commented heading per template so
          it stays readable in the repo.
        </li>
        <li>
          Press <strong className="text-foreground">Copy</strong> or{" "}
          <strong className="text-foreground">Download as .gitignore</strong> and drop
          it at the repository root.
        </li>
      </ol>
      <h2 className={h2}>What is inside</h2>
      <p className={prose}>
        Five groups cover the usual suspects. Languages and runtimes: Node.js, Python,
        Java, Go, Rust, Ruby, PHP, C/C++, Swift and Kotlin — virtualenvs,
        <code className="font-mono text-xs bg-muted px-1 rounded">node_modules/</code>,
        build outputs and debug logs. Frameworks: React, Next.js, Vue, Angular,
        Django, Laravel and Spring. Editors: VS Code, JetBrains IDEs, Vim/Neovim and
        Eclipse, so personal workspace files never land in a shared repo. Operating
        systems: macOS, Windows and Linux. Tools: Docker, Terraform and Vagrant.
      </p>
      <h2 className={h2}>Combine, then review</h2>
      <p className={prose}>
        Real projects stack patterns — a Next.js app on a Mac might tick Node.js,
        Next.js, VS Code and macOS at once, and the output merges them without
        duplicate blocks. Before the first commit, skim the result: no template list
        can know your custom build directory or a one-off data folder, and those are
        added by hand underneath the generated sections. The templates deliberately
        err towards including too much — dependencies, build output, caches and logs
        are safe to ignore, and a missing ignore rule is what actually pollutes a
        commit history. Because the output is plain gitignore syntax, the same file
        can be copied into any new repository as a starting point. The generator
        itself runs entirely in the browser; the templates are embedded, so it works
        offline and nothing is sent anywhere.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/license-generator" className="text-accent hover:underline">
          License Generator
        </Link>
        {", and "}
        <Link href="/tools/env-validator" className="text-accent hover:underline">
          .env Validator
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "license-generator": (() => (
    <Section>
      <h2 className={h2}>How to generate an open-source license</h2>
      <ol className={ol}>
        <li>
          Pick from the seven licenses: MIT, Apache 2.0, GPL 3.0, BSD 2-Clause, ISC,
          The Unlicense and Mozilla Public License 2.0 — each card summarises its
          character in one line.
        </li>
        <li>
          The year is filled in for you; type your name (and, for GPL, the project
          name) into the fields and the text updates live.
        </li>
        <li>
          Copy the result, or download it as a file named{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">LICENSE</code> for
          the repository root.
        </li>
      </ol>
      <h2 className={h2}>Choosing between the families</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">MIT, BSD 2-Clause, ISC</strong> — short
          permissive licenses that allow almost anything, including commercial reuse.
          ISC is functionally equivalent to MIT and popular on npm.
        </li>
        <li>
          <strong className="text-foreground">Apache 2.0</strong> — permissive like
          MIT but with an explicit patent grant, common in larger corporate projects.
        </li>
        <li>
          <strong className="text-foreground">GPL 3.0</strong> — copyleft: derivative
          works must ship under the same license.
        </li>
        <li>
          <strong className="text-foreground">MPL 2.0</strong> — weak, file-level
          copyleft; modified files must be shared, but linking to permissive code is
          fine.
        </li>
        <li>
          <strong className="text-foreground">The Unlicense</strong> — dedicates the
          work to the public domain with no conditions.
        </li>
      </ul>
      <h2 className={h2}>Full text versus header — an honest note</h2>
      <p className={prose}>
        The MIT, BSD, ISC, Unlicense and MPL outputs are complete texts you can publish
        as-is. The GPL 3.0 output is the standard short notice that points readers to
        gnu.org for the full license, and the Apache 2.0 output is the conventional
        file header that points to apache.org — attach those full licenses alongside
        your source when you use them. Because the fields update live, you can also
        preview the text before committing to a choice. Generation happens entirely
        in your browser; nothing about your project is sent anywhere.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/gitignore-generator" className="text-accent hover:underline">
          Gitignore Generator
        </Link>
        {", and "}
        <Link href="/tools/env-validator" className="text-accent hover:underline">
          .env Validator
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "env-validator": (() => (
    <Section>
      <h2 className={h2}>How to validate a .env file</h2>
      <ol className={ol}>
        <li>
          Paste your <code className="font-mono text-xs bg-muted px-1 rounded">.env</code>{" "}
          contents into the left panel — results appear as you type, with no submit
          button.
        </li>
        <li>
          Errors (unparseable lines, invalid key names) and warnings (empty values,
          duplicates, weak secrets) are listed with their line numbers in the right
          panel.
        </li>
        <li>
          Values are masked by default so a screen-share stays safe; toggle{" "}
          <strong className="text-foreground">Show values</strong> when you need to
          check them yourself.
        </li>
      </ol>
      <h2 className={h2}>What the checks catch</h2>
      <ul className={ul}>
        <li>
          Lines with no <code className="font-mono text-xs bg-muted px-1 rounded">=</code>{" "}
          at all — usually a stray line break inside a quoted value.
        </li>
        <li>
          Key names that won’t load: everything must match{" "}
          <code className="font-mono text-xs bg-muted px-1 rounded">/^[A-Z_][A-Z0-9_]*$/i</code>.
        </li>
        <li>
          Duplicate keys, with every line they appear on — dotenv keeps the last one,
          which is a classic source of “my config is ignored” bugs.
        </li>
        <li>
          Empty values, and stray whitespace around keys or values that changes the
          string you think you set.
        </li>
        <li>
          Weak secrets: values under 16 characters on keys that look sensitive
          (SECRET, PASSWORD, TOKEN, KEY, AUTH, CREDENTIAL).
        </li>
      </ul>
      <h2 className={h2}>Comments, blanks and privacy</h2>
      <p className={prose}>
        Comment lines and blanks are skipped the same way a real dotenv loader skips
        them, and quotes are stripped from values for display, so what you see is
        close to what your app will receive. Only a matching pair of outer quotes is
        removed, so an intentional quote inside a value is left alone. The
        parsed-variable list with line
        numbers makes long files searchable at a glance. All parsing happens in the
        tab — your keys and values are never uploaded, which is the only acceptable
        way to check files that are full of credentials.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/dotenv-parser" className="text-accent hover:underline">
          .env Parser
        </Link>
        {", "}
        <Link href="/tools/gitignore-generator" className="text-accent hover:underline">
          Gitignore Generator
        </Link>
        {", and "}
        <Link href="/jwt-debugger" className="text-accent hover:underline">
          JWT Debugger
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "dns-lookup": (() => (
    <Section>
      <h2 className={h2}>How to look up DNS records</h2>
      <ol className={ol}>
        <li>
          Enter a domain, or click one of the popular-domain chips (github.com,
          google.com, cloudflare.com, npmjs.com) to see a live example.
        </li>
        <li>
          Pick a record type: A, AAAA, MX, TXT, CNAME, NS, SOA, PTR or CAA — then
          press <strong className="text-foreground">Look up</strong>.
        </li>
        <li>
          Results arrive as a table of name, type, TTL and value, with a copy button
          that formats the whole set as plain text for tickets and chats.
        </li>
        <li>
          After an A lookup, one extra button fetches AAAA, MX and TXT together, which
          covers most “is this domain set up properly?” checks in a single click.
        </li>
      </ol>
      <h2 className={h2}>Common checks this answers</h2>
      <p className={prose}>
        MX records after configuring email — mail breaks silently when the priority is
        wrong. TXT records for SPF, DKIM and domain-verification tokens that hosting
        platforms ask you to paste. NS records after moving a registrar, where
        propagation delays make it hard to tell “still waiting” from “misconfigured”.
        CAA records before certificate issuance, and SOA/TTL values when diagnosing
        refresh behaviour. Errors are reported plainly: “no records found” is a real
        answer, not a failure screen.
      </p>
      <h2 className={h2}>Where the query goes</h2>
      <p className={prose}>
        Browsers cannot resolve arbitrary DNS questions on their own, so this tool
        sends each query to Cloudflare’s public DNS-over-HTTPS endpoint
        (cloudflare-dns.com) using the standard JSON wire format. That is a genuine
        network call: Cloudflare sees the domain and record type being queried, and
        your internet provider sees the connection to the resolver. TTLs and values
        are returned as the resolver saw them, so results reflect public DNS rather
        than your machine’s cache.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/ip-info" className="text-accent hover:underline">
          IP Info
        </Link>
        {", "}
        <Link href="/tools/http-status-reference" className="text-accent hover:underline">
          HTTP Status Reference
        </Link>
        {", and "}
        <Link href="/tools/curl-formatter" className="text-accent hover:underline">
          cURL Formatter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "ip-info": (() => (
    <Section>
      <h2 className={h2}>What appears when you open the tool</h2>
      <p className={prose}>
        The page immediately asks two public services a question each: api.ipify.org
        for your current public IP address, then ipapi.co for that address’s details.
        The result card shows the IP (with a copy button), city, region and country
        with a flag, approximate coordinates with a Google Maps link, timezone and UTC
        offset, the network operator (organisation and ASN), local currency and
        languages. An input field looks up any other IP address or domain instead, and
        a button re-runs the “what’s my IP” flow — useful after switching networks or
        connecting a VPN.
      </p>
      <h2 className={h2}>How accurate to expect it to be</h2>
      <p className={prose}>
        Geolocation comes from the ISP’s registration of the address block, not from
        GPS. Country and region are usually dependable; city-level results are
        approximate at best and often point at the nearest network hub. VPN and
        hosting ranges resolve to the provider’s location, not a person’s — which is
        exactly what makes this tool handy for checking what your VPN exit node
        claims, but a poor basis for anything security-critical.
      </p>
      <h2 className={h2}>The network calls, stated plainly</h2>
      <p className={prose}>
        This is a network tool: unlike most of DevBench, it cannot work offline.
        ipify necessarily learns the IP your browser is connecting from, and ipapi.co
        learns whichever IP or domain you query — those are third-party services with
        their own policies and rate limits, and a “could not fetch” message usually
        means one of them is throttling. Nothing else is transmitted: no account, no
        history, and this site stores none of it. For the addresses behind a domain
        rather than the domain itself, pair it with the DNS lookup.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/dns-lookup" className="text-accent hover:underline">
          DNS Lookup
        </Link>
        {", "}
        <Link href="/tools/curl-formatter" className="text-accent hover:underline">
          cURL Formatter
        </Link>
        {", and "}
        <Link href="/tools/http-status-reference" className="text-accent hover:underline">
          HTTP Status Reference
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "npm-compare": (() => (
    <Section>
      <h2 className={h2}>How to compare npm packages</h2>
      <ol className={ol}>
        <li>
          Type package names into the fields — there are two to start and you can add
          more rows — or click a preset such as React vs Vue vs Svelte, axios vs
          node-fetch, lodash vs ramda, or moment vs date-fns vs dayjs.
        </li>
        <li>
          Press <strong className="text-foreground">Compare</strong>; each package
          resolves independently, so slow registries don’t hold the rest hostage.
        </li>
        <li>
          Read the side-by-side metrics: latest version, weekly downloads, license,
          dependency and dev-dependency counts of that latest release, unpacked size,
          last published (as relative time) and a homepage link. The best value in
          each numeric row is highlighted.
        </li>
      </ol>
      <h2 className={h2}>Choosing with the numbers in view</h2>
      <p className={prose}>
        Downloads signal ecosystem weight, dependency count hints at supply-chain
        surface and install cost, unpacked size approximates what you are inviting
        into node_modules, and last-published tells you whether a package is actively
        maintained or a zombie. No single column decides anything — moment’s
        downloads dwarf dayjs while the comparison explains why many projects moved
        anyway — but the table puts the trade-offs in one glance instead of four
        browser tabs.
      </p>
      <h2 className={h2}>Where the data comes from</h2>
      <p className={prose}>
        Each compare sends parallel requests to the public npm registry
        (registry.npmjs.org) and npm’s downloads API — a genuine network lookup, so
        package names are visible to npm and unavailable offline. Only public
        packages resolve: a typo or a private package returns “Package not found”
        rather than an empty row, and missing fields (some packages declare no
        license) show as a dash instead of being guessed. Nothing about your query is
        stored by this site.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/semver-compare" className="text-accent hover:underline">
          SemVer Comparator
        </Link>
        {", "}
        <Link href="/tools/gitignore-generator" className="text-accent hover:underline">
          Gitignore Generator
        </Link>
        {", and "}
        <Link href="/json" className="text-accent hover:underline">
          JSON Formatter
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "color-palette": (() => (
    <Section>
      <h2 className={h2}>How to generate a colour palette</h2>
      <ol className={ol}>
        <li>
          Choose a seed colour with the picker or by typing a hex value — the palette
          regenerates on every change.
        </li>
        <li>
          Pick one of the six harmony types and read the labelled swatches; click any
          hex to copy it.
        </li>
        <li>
          Export the set in the format you need — CSS custom properties, a Tailwind
          theme JSON fragment, or a plain JSON array — with one copy button.
        </li>
      </ol>
      <h2 className={h2}>The six harmony types</h2>
      <ul className={ul}>
        <li>
          <strong className="text-foreground">Complementary</strong> — the seed plus
          its opposite hue, for bold contrast.
        </li>
        <li>
          <strong className="text-foreground">Analogous</strong> — five swatches
          stepping ±30° and ±60° around the seed, for a natural, harmonious feel.
        </li>
        <li>
          <strong className="text-foreground">Triadic</strong> and{" "}
          <strong className="text-foreground">Tetradic</strong> — three or four hues
          equally spaced on the wheel, vibrant but balanced.
        </li>
        <li>
          <strong className="text-foreground">Split-complementary</strong> — the
          complement split into two neighbours: most of the contrast, less of the
          tension.
        </li>
        <li>
          <strong className="text-foreground">Monochromatic</strong> — one hue across
          five lightness steps from darkest to lightest.
        </li>
      </ul>
      <h2 className={h2}>From swatch to stylesheet</h2>
      <p className={prose}>
        The colours are computed deterministically from the seed’s hue, saturation and
        lightness, so tweaking the seed never reshuffles the relationship — the
        complement stays the complement. That makes it a quick loop for theming:
        generate, copy the CSS variables straight into{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">:root</code>, and
        adjust individual hexes later without losing the system. Because the math is
        all local, the tool doubles as an offline companion to the palette work in
        CSS Gradient Generator and the shadow builder — and once you have candidate
        colours, checking text/background pairs against WCAG is the step that keeps
        the result accessible.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/gradient-generator" className="text-accent hover:underline">
          CSS Gradient Generator
        </Link>
        {", "}
        <Link href="/tools/contrast-checker" className="text-accent hover:underline">
          Contrast Checker (WCAG)
        </Link>
        {", and "}
        <Link href="/tools/css-box-shadow" className="text-accent hover:underline">
          CSS Box Shadow Builder
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "notepad-plus-plus": (() => (
    <Section>
      <h2 className={h2}>What the Notepad++ editor includes</h2>
      <p className={prose}>
        A full in-browser editor rather than a textarea: multiple tabs side by side,
        syntax highlighting, find and replace (plain text or regex), go to line with{" "}
        <kbd className="font-mono text-xs bg-muted px-1 rounded">Ctrl</kbd>+
        <kbd className="font-mono text-xs bg-muted px-1 rounded">G</kbd>, and
        bookmarks with next/previous navigation for jumping between anchors in long
        files. The View options toggle word wrap, a minimap, line numbers, whitespace
        rendering, a side panel, full screen (F11) and zoom. Indentation settings
        switch tab width between two and four spaces or hard tabs.
      </p>
      <h2 className={h2}>Tabs, diffs and sessions</h2>
      <p className={prose}>
        Open a second tab and the Tools menu offers a text diff between it and the
        active one — handy for comparing two versions of a config without leaving the
        editor. Sessions can be saved under a name and reset entirely. Session
        restore works through your browser’s local storage: your files come back next
        time you open the page on the same browser and profile, and they never sync
        anywhere else or leave the machine. Printing and downloading go through the
        browser as usual, so getting text back out is one click.
      </p>
      <h2 className={h2}>When to reach for it</h2>
      <p className={prose}>
        Cleaning up pasted text, scrubbing a config before it goes into a repo,
        jotting multi-file notes, or editing on a locked-down machine where installing
        a desktop editor is not an option. It is deliberately local: no cloud save, no
        login, no sync — which also means clearing browser data clears unsaved
        sessions, so download anything important. For surgical edits across large
        text, the standalone Find & Replace tool covers the same ground without the
        chrome.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/word-counter" className="text-accent hover:underline">
          Word Counter
        </Link>
        {", "}
        <Link href="/tools/text-diff" className="text-accent hover:underline">
          Text Diff
        </Link>
        {", and "}
        <Link href="/tools/find-replace" className="text-accent hover:underline">
          Find &amp; Replace
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "expense-splitter": (() => (
    <Section>
      <h2 className={h2}>How to split a group expense</h2>
      <ol className={ol}>
        <li>
          On the <strong className="text-foreground">Participants</strong> tab, add
          everyone’s names; a currency selector (USD, EUR, GBP, INR, JPY, AUD, CAD,
          SGD) sets the symbols used throughout.
        </li>
        <li>
          On the <strong className="text-foreground">Expenses</strong> tab, log each
          item: description, amount, who paid, and which participants share it — the
          checkbox list lets one dinner exclude whoever was not there.
        </li>
        <li>
          The <strong className="text-foreground">Settle Up</strong> tab shows
          everyone’s balance, the total spent, and the list of transfers that clears
          the debt — with a copy button for the summary you can paste into the group
          chat.
        </li>
      </ol>
      <h2 className={h2}>How the settlement is computed</h2>
      <p className={prose}>
        Each expense is split evenly among the participants selected for it. A
        person’s balance is what they paid minus what they owed; positive balances are
        owed money, negative ones owe it. The settle-up list matches debtors to
        creditors greedily so the number of transfers is as small as possible — in a
        group of six, three payments usually clear everything instead of the fifteen
        pairwise transfers people work out by hand. Differences below half a cent are
        treated as settled, so rounding never produces a phantom ₹0.01 debt.
      </p>
      <h2 className={h2}>Trip-ready and private</h2>
      <p className={prose}>
        The whole calculation runs in your browser; the amounts and names you enter
        are never uploaded, which matters for a tool that ends up holding everyone’s
        spending. It is built for the common case of equal shares among whoever
        attended — holidays, flatmate bills, group dinners. Unequal shares (half for
        the kid, double for the room with the balcony) are handled by logging two
        entries rather than a percentage field. When the trip crosses currencies, the
        Currency Converter fixes each bill into one shared currency first, then split
        it here.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/currency-converter" className="text-accent hover:underline">
          Currency Converter
        </Link>
        {", "}
        <Link href="/tools/gst-calculator" className="text-accent hover:underline">
          GST / VAT Calculator
        </Link>
        {", and "}
        <Link href="/tools/tip-calculator" className="text-accent hover:underline">
          Tip Calculator
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "video-converter": (() => (
    <Section>
      <h2 className={h2}>How to convert a video file</h2>
      <ol className={ol}>
        <li>
          Drop a video — MP4, WebM, MOV, AVI or MKV are supported (MTS/M2TS too) — or
          browse to it. A player preview confirms you picked the right clip.
        </li>
        <li>
          Choose the output: <strong className="text-foreground">MP4</strong> (H.264
          video + AAC audio, with faststart so it streams while downloading) or{" "}
          <strong className="text-foreground">WebM</strong> (VP9 + Opus).
        </li>
        <li>
          Set quality on the CRF slider (18–35): labelled High, Medium or Low —
          lower CRF is better quality and a bigger file; 23 is the balanced default.
        </li>
        <li>
          Press Convert and watch the progress bar; download when it finishes.
        </li>
      </ol>
      <h2 className={h2}>Where the encoding happens</h2>
      <p className={prose}>
        FFmpeg — the industry-standard converter — runs here compiled to WebAssembly,
        inside your tab. The engine is about 25MB and is fetched once from a public
        CDN (jsDelivr) on first use, then cached by your browser; the status line says
        so rather than leaving you wondering. Crucially, your video file itself is
        never uploaded anywhere: it is handed straight to the in-page engine and the
        result is downloaded from memory. That makes it safe for unreleased footage
        and internal recordings, and it works with no account on any machine with a
        modern browser.
      </p>
      <h2 className={h2}>Practical limits</h2>
      <p className={prose}>
        Encoding in the browser costs memory and time in proportion to clip length
        and resolution — keep the tab open while the progress bar runs, and expect a
        phone-sized minute-long clip to take roughly that long to re-encode. MOV and
        MKV containers convert cleanly because FFmpeg rewrites the streams
        regardless of the wrapper. When the goal is a shareable still or a looping
        clip rather than a video file, the GIF Maker tab on the same tool handles
        short segments.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/gif-maker" className="text-accent hover:underline">
          GIF Maker
        </Link>
        {", "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        {", and "}
        <Link href="/tools/mime-lookup" className="text-accent hover:underline">
          MIME Type Lookup
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  "gif-maker": (() => (
    <Section>
      <h2 className={h2}>How to make an animated GIF from a video</h2>
      <ol className={ol}>
        <li>
          Drop a clip — MP4, WebM or MOV; segments under 30 seconds work best.
        </li>
        <li>
          Set the start time (in half-second steps) and the duration (1–30 seconds) to
          carve out the moment you want to loop.
        </li>
        <li>
          Choose the frame rate — 5, 10, 15 or 20 FPS — and the output width: 240,
          320, 480 or 640 pixels; the height follows the aspect ratio.
        </li>
        <li>
          Create, then download the GIF; a preview plays before you commit.
        </li>
      </ol>
      <h2 className={h2}>Two passes for clean colours</h2>
      <p className={prose}>
        GIF’s 256-colour palette is where naive conversions turn skies into bands.
        This tool avoids that with the standard two-pass technique: first an analysis
        pass builds an optimal palette from the actual frames (only the ones in your
        selected range), then a second pass maps every frame through that palette with
        ordered dithering to smooth the transitions. It takes marginally longer than a
        single pass and looks markedly better — the same method you would otherwise
        script with FFmpeg flags by hand.
      </p>
      <h2 className={h2}>Sizing expectations, and where it runs</h2>
      <p className={prose}>
        GIF bytes grow fast: doubling FPS roughly doubles the size, and width counts
        twice because both dimensions scale. Start at 10 FPS and 480px for
        documentation-friendly clips; go lower for text-heavy screen recordings where
        fewer, sharper frames read better. Encoding runs entirely in your browser via
        the same FFmpeg.wasm engine as the Video Converter — the ~25MB engine downloads
        once from a CDN and is cached afterwards, while your video never leaves the
        device.
      </p>
      <p className={prose}>
        Also useful:{" "}
        <Link href="/tools/video-converter" className="text-accent hover:underline">
          Video Converter
        </Link>
        {", "}
        <Link href="/tools/image-format-converter" className="text-accent hover:underline">
          Image Format Converter
        </Link>
        {", and "}
        <Link href="/tools/image-compressor" className="text-accent hover:underline">
          Image Compressor
        </Link>
        .
      </p>
    </Section>
  )) as React.FC,
  // Design
  "contrast-checker": ContrastCheckerContent,
  "gradient-generator": GradientGeneratorContent,
  "currency-converter": CurrencyConverterContent,
  // Text analysis
  "unicode-checker": (() => (
    <Section>
      <h2 className={h2}>Unicode Checker — inspect every character</h2>
      <p className={prose}>
        The Unicode Checker analyses text character by character, showing the
        Unicode code point (U+XXXX), UTF-8 byte sequence, Unicode category
        (letter, digit, punctuation, symbol, etc.), script (Latin, Cyrillic,
        Arabic, etc.), and HTML entity for each character. It also flags
        invisible and potentially dangerous characters such as zero-width joiners,
        right-to-left overrides, bidirectional control characters, and the BOM
        (byte order mark).
      </p>
      <h2 className={h2}>Why check for invisible Unicode characters?</h2>
      <p className={prose}>
        Invisible Unicode characters — zero-width spaces (U+200B), zero-width
        non-joiners (U+200C), soft hyphens (U+00AD), right-to-left overrides
        (U+202E) — are often copy-pasted from untrusted sources and can cause
        subtle bugs: password mismatches, URL spoofing, broken string comparisons,
        and hidden Trojan-source attacks in code. The checker highlights all
        suspicious code points in red.
      </p>
      <h2 className={h2}>UTF-8 byte sequences</h2>
      <p className={prose}>
        UTF-8 is a variable-length encoding: ASCII characters (U+0000–U+007F)
        use one byte, characters up to U+07FF use two bytes, up to U+FFFF use
        three bytes, and characters above U+FFFF (emoji, rare CJK extensions)
        use four bytes. Knowing the byte length is important when allocating
        storage (e.g. MySQL&apos;s utf8mb4 charset is required for four-byte
        characters) and when calculating byte offsets in binary protocols.
      </p>
    </Section>
  )) as React.FC,
  "code-playground": (() => (
    <Section>
      <h2 className={h2}>Languages and runtimes</h2>
      <p className={prose}>
        The playground groups modes behind tabs at the top: <strong className="text-foreground">JavaScript</strong> and{" "}
        <strong className="text-foreground">TypeScript</strong> execute transpiled code inside a dedicated sandbox iframe that forwards{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">console.log</code> output back to the parent page.{" "}
        <strong className="text-foreground">Node.js</strong> reuses the same engine with a small compatibility layer so simple{" "}
        <code className="font-mono text-xs bg-muted px-1 rounded">readline</code> examples can read lines from the Stdin tab — it is still not a full Node install.{" "}
        <strong className="text-foreground">Python</strong> and the <strong className="text-foreground">Notebook</strong> mode load Pyodide on first use; subsequent runs reuse the interpreter.{" "}
        <strong className="text-foreground">Go</strong> sends your <code className="font-mono text-xs bg-muted px-1 rounded">main</code> package to the official Go Playground API and prints compiler and program output in the Output tab.
      </p>
      <h2 className={h2}>Output and standard input</h2>
      <p className={prose}>
        The right column switches between <strong className="text-foreground">Output</strong> (stdout, stderr, or console capture) and{" "}
        <strong className="text-foreground">Stdin</strong>. For Python, lines from Stdin are fed to <code className="font-mono text-xs bg-muted px-1 rounded">sys.stdin</code> in order; notebooks share one Stdin buffer across Run and Run all. This matches how developers test CLIs locally without juggling separate windows.
      </p>
      <h2 className={h2}>Keyboard shortcuts</h2>
      <p className={prose}>
        Press <kbd className="font-mono text-xs bg-muted px-1 rounded">Ctrl</kbd>+<kbd className="font-mono text-xs bg-muted px-1 rounded">Enter</kbd> (or{" "}
        <kbd className="font-mono text-xs bg-muted px-1 rounded">Cmd</kbd>+<kbd className="font-mono text-xs bg-muted px-1 rounded">Enter</kbd> on macOS) to run the active editor or cell. The shortcut is scoped to the playground page so it does not steal focus from other inputs unintentionally.
      </p>
    </Section>
  )) as React.FC,
};

export default function ToolSeoContent({ slug }: { slug: string }) {
  const Content = CONTENT_MAP[slug];
  return (
    <>
      {Content ? <Content /> : <ToolFallbackExplainer slug={slug} />}
      <ToolExtraGuide slug={slug} />
    </>
  );
}
