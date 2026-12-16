// Copyright (c) 2026 DevBench contributors. MIT License.
export interface Tool {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: ToolCategory;
  icon: string;
  inputLabel?: string;
  outputLabel?: string;
}

export type ToolCategory =
  | "encoding"
  | "json"
  | "text"
  | "dev"
  | "image"
  | "pdf"
  | "conversion"
  | "finance"
  | "health"
  | "math"
  | "datetime"
  | "fun";

export const CATEGORIES: Record<
  ToolCategory,
  { label: string; color: string }
> = {
  json: { label: "JSON", color: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  encoding: { label: "Encoding", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  text: { label: "Text", color: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-400" },
  dev: { label: "Dev", color: "bg-amber-500/10 text-amber-800 dark:text-amber-400" },
  image: { label: "Image", color: "bg-rose-500/10 text-rose-800 dark:text-rose-400" },
  pdf: { label: "PDF", color: "bg-orange-500/10 text-orange-800 dark:text-orange-300" },
  conversion: { label: "Conversion", color: "bg-cyan-500/10 text-cyan-800 dark:text-cyan-400" },
  finance: { label: "Finance", color: "bg-green-500/10 text-green-700 dark:text-green-400" },
  health: { label: "Health", color: "bg-red-500/10 text-red-600 dark:text-red-400" },
  math: { label: "Math", color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
  datetime: { label: "Date & time", color: "bg-sky-500/10 text-sky-800 dark:text-sky-400" },
  fun: { label: "Fun", color: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-400" },
};

export const TOOLS: Tool[] = [
  // JSON Tools
  { slug: "json-formatter", name: "JSON Formatter & Validator", shortName: "Format JSON", description: "Format, validate, and minify JSON with error highlighting and tree view", category: "json", icon: "{ }", inputLabel: "Paste JSON", outputLabel: "Formatted" },
  { slug: "json-diff", name: "JSON Diff", shortName: "JSON Diff", description: "Compare two JSON objects with color-coded diff visualization", category: "json", icon: "⇄", inputLabel: "JSON A", outputLabel: "JSON B" },
  { slug: "json-to-yaml", name: "JSON to YAML Converter", shortName: "JSON → YAML", description: "Convert JSON to YAML format — paste JSON, get clean YAML instantly", category: "json", icon: "→Y" },
  { slug: "yaml-to-json", name: "YAML to JSON Converter", shortName: "YAML → JSON", description: "Convert YAML to JSON — supports anchors, aliases, multi-document streams", category: "json", icon: "Y→" },
  { slug: "yaml-formatter", name: "YAML Formatter, Validator & Auto-Fix", shortName: "YAML", description: "Format, validate and auto-fix YAML — detects tabs, bad indentation, syntax errors with line numbers", category: "json", icon: "YML" },
  { slug: "jsonl-converter", name: "JSON Lines Converter", shortName: "JSONL", description: "Convert a JSON array to JSON Lines (NDJSON) and back, one record per line", category: "json", icon: "{}", inputLabel: "JSON array or JSON Lines", outputLabel: "Converted output" },
  { slug: "json-to-csv", name: "JSON → CSV", shortName: "JSON → CSV", description: "Convert JSON arrays to CSV with automatic header extraction", category: "json", icon: "→C" },
  { slug: "csv-to-json", name: "CSV → JSON", shortName: "CSV → JSON", description: "Convert CSV to JSON with automatic type inference and header detection. Free online CSV to JSON converter", category: "json", icon: "C→" },
  { slug: "json-to-tsv", name: "JSON → TSV", shortName: "JSON → TSV", description: "Convert JSON arrays to tab-separated values for Excel & Sheets", category: "json", icon: "⇥" },
  { slug: "tsv-to-json", name: "TSV → JSON", shortName: "TSV → JSON", description: "Parse tab-separated spreadsheet data into JSON arrays, quoted cells supported. Free online TSV to JSON converter", category: "json", icon: "⇤" },
  { slug: "json-to-typescript", name: "JSON → TypeScript", shortName: "JSON → TS", description: "Generate TypeScript interfaces from JSON data", category: "json", icon: "→T" },
  { slug: "json-to-xml", name: "JSON → XML", shortName: "JSON → XML", description: "Convert JSON to XML with clean element names and attributes. Free online JSON to XML converter", category: "json", icon: "→X" },
  { slug: "xml-to-json", name: "XML → JSON", shortName: "XML → JSON", description: "Convert XML to JSON, preserving attributes and text nodes. Free online XML to JSON converter", category: "json", icon: "X→" },

  // Encoding Tools
  { slug: "base64-image", name: "Base64 Image", shortName: "B64 Img", description: "Encode images to Base64 data URIs or decode a Base64 string back to a viewable image", category: "encoding", icon: "🖼" },
  { slug: "base64-encode", name: "Base64 Encode", shortName: "Text → B64", description: "Encode text to Base64 with full UTF-8 support and URL-safe output. Free online Base64 encoder", category: "encoding", icon: "B64" },
  { slug: "base64-decode", name: "Base64 Decode", shortName: "B64 → Text", description: "Decode Base64 strings back to plain text — UTF-8 aware. Free online Base64 decoder", category: "encoding", icon: "←B64" },
  { slug: "url-encode", name: "URL Encode", shortName: "Text → URL", description: "URL-encode text with percent-encoding — safe for query strings and paths. Free online URL encoder", category: "encoding", icon: "%" },
  { slug: "url-decode", name: "URL Decode", shortName: "URL → Text", description: "Decode URL-encoded strings back to readable text — %XX and + handling. Free online URL decoder", category: "encoding", icon: "←%" },
  { slug: "html-entity-encode", name: "HTML Entity Encode", shortName: "Text → HTML", description: "Encode special characters to HTML entities", category: "encoding", icon: "&amp;" },
  { slug: "html-entity-decode", name: "HTML Entity Decode", shortName: "HTML → Text", description: "Decode HTML entities back to plain text", category: "encoding", icon: "←&" },
  { slug: "text-to-hex", name: "Text → Hex", shortName: "Text → Hex", description: "Convert text to hexadecimal bytes — UTF-8 or ASCII, spaced or contiguous. Free online text to hex converter", category: "encoding", icon: "0x" },
  { slug: "hex-to-text", name: "Hex → Text", shortName: "Hex → Text", description: "Convert hexadecimal bytes back to text — accepts 0x prefixes and spaces. Free online hex to text decoder", category: "encoding", icon: "←0x" },
  { slug: "text-to-binary", name: "Text → Binary", shortName: "Text → Bin", description: "Convert text to binary code — 8-bit groups with full Unicode support. Free online text to binary converter", category: "encoding", icon: "01" },
  { slug: "binary-to-text", name: "Binary → Text", shortName: "Bin → Text", description: "Convert binary code back to plain text — 8-bit groups with Unicode support. Free online binary to text decoder", category: "encoding", icon: "←01" },
  { slug: "rot13", name: "ROT13", shortName: "ROT13", description: "Encode or decode text with the ROT13 Caesar cipher shift. Free online ROT13 encoder and decoder", category: "encoding", icon: "R13" },
  { slug: "morse-code", name: "Morse Code", shortName: "Morse", description: "Convert text to Morse code and back — dot-dash reference included. Free online Morse code translator", category: "encoding", icon: "·−" },

  // Text Tools
  { slug: "string-inspector", name: "String Inspector", shortName: "Inspect", description: "Deep-inspect any string — length, bytes, Unicode codepoints, char frequency, entropy", category: "text", icon: "🔬" },
  { slug: "markdown-preview", name: "Markdown Preview", shortName: "MD Live", description: "Live side-by-side Markdown editor and rendered HTML preview with GFM support", category: "text", icon: "MD" },
  { slug: "regex-tester", name: "Regex Tester", shortName: "Regex", description: "Test regular expressions with live match highlighting, group capture view, and substitution", category: "text", icon: "/.*/", },
  { slug: "case-converter", name: "Case Converter", shortName: "Cases", description: "Convert text to camelCase, PascalCase, snake_case, kebab-case, and more", category: "text", icon: "Aa" },
  { slug: "text-diff", name: "Text Diff", shortName: "Text Diff", description: "Compare two texts and highlight differences line by line. Free online text diff checker", category: "text", icon: "±" },
  { slug: "word-counter", name: "Word Counter", shortName: "Words", description: "Count words, characters, sentences and paragraphs with reading time. Free online word counter", category: "text", icon: "#" },
  { slug: "slug-generator", name: "Slug Generator", shortName: "Slug", description: "Generate URL-friendly slugs from any text — lowercase and SEO-ready. Free online slug generator", category: "text", icon: "—" },
  { slug: "lorem-ipsum", name: "Lorem Ipsum", shortName: "Lorem", description: "Generate placeholder text in paragraphs, sentences, or words", category: "text", icon: "Lrm" },
  { slug: "line-sorter", name: "Line Sorter", shortName: "Sort", description: "Sort, reverse, deduplicate or shuffle lines of text — alphabetical and numeric. Free online line sorter", category: "text", icon: "↕" },
  { slug: "find-replace", name: "Find & Replace", shortName: "Find", description: "Find and replace with plain text or regular expressions, with match counts. Free online find and replace tool", category: "text", icon: "🔍" },
  { slug: "whitespace-normalizer", name: "Whitespace Normalizer", shortName: "Trim", description: "Trim lines, collapse spaces, remove blank lines", category: "text", icon: "⎵" },
  { slug: "markdown-table-generator", name: "Markdown Table Generator", shortName: "MD Table", description: "Turn CSV, TSV or pipe-separated rows into an aligned Markdown table for GitHub READMEs and docs", category: "text", icon: "▦", inputLabel: "CSV or TSV (first row is the header)", outputLabel: "Markdown table" },
  { slug: "extract-emails-urls", name: "Email, URL and IP Extractor", shortName: "Extract", description: "Pull email addresses, web links or IPv4 addresses out of any pasted text, with duplicates removed", category: "text", icon: "@", inputLabel: "Text to search", outputLabel: "Extracted items" },
  { slug: "px-to-rem", name: "PX to REM Converter", shortName: "px/rem", description: "Convert CSS pixels to rem and rem or em back to pixels, with a custom root font size", category: "dev", icon: "px", inputLabel: "One value per line, e.g. 24px or 1.5rem (optional first line: base=16)", outputLabel: "Converted values" },
  { slug: "string-reverse", name: "String Reverse", shortName: "Reverse", description: "Reverse any string with full Unicode support — emoji stay intact. Free online text reverser", category: "text", icon: "↔" },
  { slug: "markdown-to-html", name: "Markdown → HTML", shortName: "MD → HTML", description: "Convert Markdown to HTML with GFM support", category: "text", icon: "M→" },
  { slug: "html-to-markdown", name: "HTML → Markdown", shortName: "HTML → MD", description: "Convert HTML back to Markdown — headings, lists, links and code blocks preserved. Free online HTML to Markdown converter", category: "text", icon: "←M" },
  { slug: "html-to-text", name: "HTML → Plain Text", shortName: "HTML → Text", description: "Strip all HTML tags and return plain text", category: "text", icon: "←H" },
  { slug: "strip-markdown", name: "Strip Markdown", shortName: "Strip MD", description: "Remove all Markdown formatting and keep the plain text. Free online Markdown stripper", category: "text", icon: "✕M" },
  { slug: "unicode-checker", name: "Unicode Checker", shortName: "Unicode", description: "Inspect every character: codepoint, name, category, script, UTF-8 bytes, HTML entity — highlights invisible and dangerous characters", category: "text", icon: "U+" },
  {
    slug: "notepad-plus-plus",
    name: "Notepad++ Editor",
    shortName: "Notepad++",
    description:
      "Full-featured text editor — multi-tab, syntax highlighting, find/replace, go to line, download, print, vault save, compare tabs, and session restore. 100% in your browser.",
    category: "text",
    icon: "NP++",
  },

  // Dev Tools
  { slug: "aes-encrypt-decrypt", name: "AES-256-GCM Encryptor", shortName: "AES", description: "Encrypt and decrypt text with AES-256-GCM — password-based, client-side only", category: "dev", icon: "🔐" },
  { slug: "hash-generator", name: "Hash Generator", shortName: "Hash", description: "Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes from text. Free online hash generator", category: "dev", icon: "##" },
  { slug: "uuid-generator", name: "UUID / ULID / Nano ID", shortName: "UUID", description: "Generate UUID v4, ULID or Nano ID values with one click — copy or bulk. Free online UUID generator", category: "dev", icon: "ID" },
  { slug: "html-to-jsx", name: "HTML → JSX", shortName: "HTML→JSX", description: "Convert HTML to React JSX — class→className, self-closing void elements, camelCase events", category: "dev", icon: "⚛" },
  { slug: "html-preview", name: "HTML Preview", shortName: "Preview", description: "Live-render HTML in a sandboxed iframe with optional JavaScript execution", category: "dev", icon: "🖥" },
  { slug: "color-converter", name: "Color Converter", shortName: "Color", description: "Convert colors between HEX, RGB, HSL and HSV formats with a live preview", category: "dev", icon: "🎨" },
  { slug: "unix-timestamp", name: "Unix Timestamp", shortName: "Time", description: "Convert Unix timestamps to readable dates and back — seconds or milliseconds. Free online epoch converter", category: "dev", icon: "⏱" },
  { slug: "cron-parser", name: "Cron Parser", shortName: "Cron", description: "Parse cron expressions into plain-English schedules with next run times. Free online cron expression parser", category: "dev", icon: "⏰" },
  { slug: "password-generator", name: "Password Generator", shortName: "Pass", description: "Generate secure random passwords with length, symbol and number controls. Free online password generator", category: "dev", icon: "🔑" },
  { slug: "qr-code", name: "QR Code Generator", shortName: "QR", description: "Generate QR codes from text or URLs, with custom logo overlay and position control", category: "dev", icon: "▣" },
  { slug: "speed-test", name: "Internet Speed Test", shortName: "Speed Test", description: "Measure ping, jitter, download and upload speed against Cloudflare's nearest edge — live graph, honest ratings", category: "dev", icon: "📶" },
  { slug: "down-detector", name: "Down Detector", shortName: "Is It Down?", description: "Check if Jio, Swiggy, IRCTC, WhatsApp, GitHub and 90+ popular sites are down right now — live reachability from India and worldwide", category: "dev", icon: "📡" },
  { slug: "url-parser", name: "URL Parser", shortName: "URL", description: "Parse a URL into protocol, host, port, path, query and hash components. Free online URL parser", category: "dev", icon: "🔗" },
  { slug: "base-converter", name: "Base Converter", shortName: "Base", description: "Convert between decimal, hexadecimal, binary and octal with a bit view. Free online number base converter", category: "dev", icon: "N" },
  { slug: "css-minifier", name: "CSS Minifier", shortName: "CSS Min", description: "Minify and compress CSS — strip comments and whitespace to shrink stylesheets. Free online CSS minifier", category: "dev", icon: "CSS" },
  { slug: "html-minifier", name: "HTML Minifier", shortName: "HTML Min", description: "Minify and compress HTML — remove optional whitespace for smaller pages. Free online HTML minifier", category: "dev", icon: "HTML" },
  { slug: "sql-formatter", name: "SQL Formatter", shortName: "SQL", description: "Format and pretty-print SQL queries with keyword casing and indentation. Free online SQL formatter and beautifier", category: "dev", icon: "SQL" },
  { slug: "toml-to-json", name: "TOML → JSON", shortName: "TOML → JSON", description: "Convert TOML to JSON format", category: "dev", icon: "T→J" },
  { slug: "curl-to-fetch", name: "cURL → Fetch", shortName: "cURL", description: "Convert cURL commands to JavaScript fetch()", category: "dev", icon: "→JS" },
  { slug: "curl-formatter", name: "cURL Formatter", shortName: "cURL fmt", description: "Normalize messy cURL into clean, copy-pasteable commands (quotes, flags, line breaks)", category: "dev", icon: "⌘", inputLabel: "Messy cURL", outputLabel: "Formatted cURL" },
  { slug: "string-escape", name: "String Escape", shortName: "Escape", description: "Escape and unescape strings for JSON, JavaScript, SQL and Regex. Free online string escape tool", category: "dev", icon: "\\\\" },
  { slug: "mime-lookup", name: "MIME Type Lookup", shortName: "MIME", description: "Look up MIME types by file extension — with content-type headers. Free online MIME type lookup", category: "dev", icon: "📋" },
  { slug: "semver-compare", name: "SemVer Comparator", shortName: "SemVer", description: "Compare npm-style semantic versions, validate, and see major/minor/patch diff", category: "dev", icon: "ⓥ", inputLabel: "Version A", outputLabel: "Version B" },
  { slug: "chmod-calculator", name: "chmod Calculator", shortName: "chmod", description: "Convert Unix permission octals (755) ↔ symbolic (rwxr-xr-x), including setuid bits", category: "dev", icon: "rwx", inputLabel: "Octal or symbolic (e.g. 755 or rwxr-xr-x)", outputLabel: "Converted" },
  { slug: "dotenv-parser", name: ".env Parser", shortName: ".env", description: "Parse .env files to JSON and flag duplicate keys — Docker & CI friendly", category: "dev", icon: "⚙", inputLabel: ".env contents", outputLabel: "Parsed output" },
  { slug: "log-parser", name: "Log Line Parser", shortName: "Log parser", description: "Turn plain-text logs into structured JSON — timestamps, levels, messages", category: "dev", icon: "⌁", inputLabel: "Log lines", outputLabel: "Structured JSON" },
  { slug: "lambda-sandbox", name: "AWS Lambda Sandbox", shortName: "Lambda", description: "Run Node.js Lambda handlers against API Gateway, SQS, S3, EventBridge events — sandboxed in your browser", category: "dev", icon: "λ" },
  { slug: "webhook-simulator", name: "Webhook Payload Simulator", shortName: "Webhook", description: "Generate, send, and verify signed webhook payloads — GitHub, Stripe, Slack, Shopify, or generic HMAC", category: "dev", icon: "🪝" },
  { slug: "mermaid-editor", name: "Mermaid Diagram Editor", shortName: "Mermaid", description: "Live editor for Mermaid.js flowcharts, sequence diagrams, ER diagrams, Gantt charts — export SVG or PNG", category: "dev", icon: "◈" },
  { slug: "timezone-converter", name: "Timezone Converter", shortName: "Timezone", description: "Convert a moment in time across multiple time zones with DST handling, shareable links, and 600+ IANA zones", category: "datetime", icon: "🌐" },
  { slug: "websocket-tester", name: "WebSocket Tester", shortName: "WS", description: "Open a WebSocket to any ws:// or wss:// endpoint, send messages, watch frames in real time, export the session log", category: "dev", icon: "⇄" },
  {
    slug: "code-playground",
    name: "Code playground",
    shortName: "Playground",
    description:
      "Monaco editor with JavaScript, TypeScript, Node-style snippets, Python (Pyodide), Go, and notebook cells — output and stdin tabs, runs mostly in your browser",
    category: "dev",
    icon: "▶",
  },

  // Conversion Tools
  { slug: "temperature-converter", name: "Temperature Converter", shortName: "Temp", description: "Convert Celsius, Fahrenheit, and Kelvin", category: "conversion", icon: "°" },
  { slug: "byte-converter", name: "Byte Converter", shortName: "Bytes", description: "Convert B, KB, MB, GB, TB, PB", category: "conversion", icon: "💾" },
  { slug: "unit-converter", name: "Unit Converter", shortName: "Units", description: "Convert length, weight, area, volume, speed and more — dozens of units. Free online unit converter", category: "conversion", icon: "📐" },
  { slug: "number-to-words", name: "Number → Words", shortName: "Num→Words", description: "Convert numbers to English words", category: "conversion", icon: "123" },
  { slug: "roman-numerals", name: "Roman Numerals", shortName: "Roman", description: "Convert between Roman numerals and decimal", category: "conversion", icon: "IV" },
  { slug: "duration-converter", name: "Duration Converter", shortName: "Duration", description: "Convert seconds to HH:MM:SS with a days, hours and minutes breakdown. Free online duration converter", category: "conversion", icon: "⏳" },
  { slug: "percentage-calc", name: "Percentage Calculator", shortName: "%", description: "Calculate percentages — X% of Y, percentage change, increase and decrease. Free online percentage calculator", category: "conversion", icon: "%" },
  { slug: "aspect-ratio", name: "Aspect Ratio Calculator", shortName: "Ratio", description: "Calculate aspect ratio from dimensions", category: "conversion", icon: "⊞" },
  { slug: "world-clock", name: "World Clock", shortName: "Clock", description: "Current time across major cities (same grid as timezone tool)", category: "datetime", icon: "🌍", inputLabel: "Optional ISO date/time (blank = now)", outputLabel: "Times" },

  // Finance calculators
  { slug: "simple-interest", name: "Simple Interest", shortName: "SI", description: "Calculate simple interest from principal, rate and time — total amount with a yearly breakdown. Free online calculator", category: "finance", icon: "💵", inputLabel: "Values (key=value lines)", outputLabel: "Result" },
  { slug: "gst-calculator", name: "GST / VAT Calculator", shortName: "GST", description: "Calculate GST — add tax to an exclusive amount or extract it from an inclusive one, at any rate. Free online GST calculator", category: "finance", icon: "🧾", inputLabel: "amount=… rate=…", outputLabel: "Breakdown" },
  { slug: "discount-calculator", name: "Discount Calculator", shortName: "−%", description: "Calculate the sale price from a list price and discount percentage — final price and amount saved. Free discount calculator", category: "finance", icon: "🏷", inputLabel: "Values", outputLabel: "Sale price" },
  { slug: "tip-calculator", name: "Tip Calculator", shortName: "Tip", description: "Calculate the tip and split the bill between any number of people, with tip presets. Free online tip calculator", category: "finance", icon: "🍽", inputLabel: "Values", outputLabel: "Totals" },
  { slug: "roi-calculator", name: "ROI Calculator", shortName: "ROI", description: "Calculate ROI from cost and gain, or cost and profit — return on investment as a percentage. Free online ROI calculator", category: "finance", icon: "📈", inputLabel: "Values", outputLabel: "ROI %" },
  { slug: "profit-loss-calculator", name: "Profit & Loss", shortName: "P&L", description: "Calculate profit, loss, gross margin and markup from revenue and cost. Free online profit and loss calculator", category: "finance", icon: "📊", inputLabel: "Values", outputLabel: "Analysis" },
  { slug: "compound-interest", name: "Compound Interest", shortName: "Compound", description: "Future value with compounding frequency — interactive form", category: "finance", icon: "📉" },
  { slug: "loan-emi-calculator", name: "Loan EMI Calculator", shortName: "EMI", description: "Monthly EMI, total interest, amortization-style summary", category: "finance", icon: "🏦" },
  { slug: "sip-calculator", name: "SIP Calculator", shortName: "SIP", description: "SIP maturity: invested amount, gains, and corpus for monthly mutual fund SIPs", category: "finance", icon: "📊" },
  { slug: "fd-calculator", name: "FD Calculator", shortName: "FD", description: "Fixed deposit maturity and interest with quarterly compounding", category: "finance", icon: "🏧" },
  { slug: "salary-hike-calculator", name: "Salary Hike Calculator", shortName: "Hike %", description: "Old vs new salary — percent raise, absolute bump, monthly difference", category: "finance", icon: "📈", inputLabel: "Salaries", outputLabel: "Hike %" },

  // Health & fitness
  { slug: "bmi-calculator", name: "BMI Calculator", shortName: "BMI", description: "Body mass index from height & weight with WHO-style bands", category: "health", icon: "⚖" },
  { slug: "bmr-calculator", name: "BMR Calculator", shortName: "BMR", description: "Basal metabolic rate (Mifflin–St Jeor); key=value lines", category: "health", icon: "🔥", inputLabel: "weight, height, age, sex", outputLabel: "BMR" },
  { slug: "calorie-calculator", name: "Calorie Calculator (TDEE)", shortName: "kcal", description: "Estimate TDEE and daily calorie needs from BMR and activity level, with a macro split. Free online calorie calculator", category: "health", icon: "🥗", inputLabel: "See placeholder", outputLabel: "TDEE" },
  { slug: "water-intake-calculator", name: "Water Intake", shortName: "H₂O", description: "Rough daily fluid estimate from weight (+ exercise)", category: "health", icon: "💧", inputLabel: "weight=… exercise=…", outputLabel: "Estimate" },
  { slug: "body-fat-calculator", name: "Body Fat Estimator", shortName: "BF%", description: "Deurenberg formula from BMI, age, sex — estimate only", category: "health", icon: "❤", inputLabel: "weight, height, age, sex", outputLabel: "Estimate %" },

  // Math solvers
  { slug: "quadratic-solver", name: "Quadratic Solver", shortName: "x²", description: "Solve quadratic equations ax²+bx+c=0 for real or complex roots, with the working shown. Free online quadratic solver", category: "math", icon: "∆", inputLabel: "a= b= c=", outputLabel: "Roots" },
  { slug: "pythagorean-theorem", name: "Pythagorean Theorem", shortName: "△", description: "Find the missing side of a right triangle using the Pythagorean theorem, with steps. Free online Pythagorean calculator", category: "math", icon: "📐", inputLabel: "Two sides", outputLabel: "Third side" },
  { slug: "gcd-lcm-calculator", name: "GCD & LCM", shortName: "GCD", description: "Calculate the greatest common divisor and least common multiple of two or more numbers. Free online GCD and LCM calculator", category: "math", icon: "🔢", inputLabel: "a= b= or two integers", outputLabel: "GCD / LCM" },
  { slug: "cgpa-to-percentage", name: "CGPA to Percentage Converter", shortName: "CGPA to %", description: "Convert CGPA to percentage (x9.5 CBSE rule) and back, custom multiplier supported", category: "math", icon: "🎓" },

  // Date & time utilities
  { slug: "age-calculator", name: "Age Calculator", shortName: "Age", description: "Exact age from a birth date — years, months and days, plus next birthday and day count. Free online age calculator", category: "datetime", icon: "🎂" },
  { slug: "days-between-dates", name: "Days Between Dates", shortName: "Days", description: "Count the days between two dates — calendar days, weeks and months apart. Free online date difference calculator, no signup", category: "datetime", icon: "📅", inputLabel: "Date range", outputLabel: "Days" },
  { slug: "countdown-calculator", name: "Countdown", shortName: "⏳", description: "Time remaining until a target date — days, hours, minutes and seconds in a live countdown. Free online countdown timer", category: "datetime", icon: "⏳", inputLabel: "target=YYYY-MM-DD", outputLabel: "Remaining" },
  { slug: "week-number-calculator", name: "ISO Week Number", shortName: "Wk", description: "ISO week number and week year for any date, plus the dates that week spans. Free online week number calculator", category: "datetime", icon: "📆", inputLabel: "date=YYYY-MM-DD", outputLabel: "Week" },
  { slug: "due-date-calculator", name: "Due Date (pregnancy)", shortName: "EDD", description: "Estimated due date from LMP using Naegele's rule (+280 days), with conception date and weeks pregnant. Free EDD calculator", category: "datetime", icon: "🍼", inputLabel: "lmp=YYYY-MM-DD", outputLabel: "EDD" },
  { slug: "business-day-calculator", name: "Business Day Calculator", shortName: "Workdays", description: "Count and add business days between dates — skip weekends and holidays, configurable Fri–Sat or Sun–Thu weekends", category: "datetime", icon: "💼", inputLabel: "date range", outputLabel: "Working days" },

  // Standalone workspace tools (routes live outside /tools/[slug])
  { slug: "epoch", name: "Unix Timestamp Converter", shortName: "Epoch", description: "Convert Unix timestamps (seconds or milliseconds) to human-readable dates — live clock, timezone support", category: "dev", icon: "⏱" },
  { slug: "graph-calculator", name: "Graph Calculator", shortName: "Graph", description: "Plot and visualize math functions interactively — multi-function graphs, scientific calculator, matrix math", category: "math", icon: "∫" },
  { slug: "linux-cheatsheet", name: "Linux Cheatsheet", shortName: "Linux", description: "Searchable Linux command reference — file ops, processes, networking, Docker, Kubernetes, permissions", category: "dev", icon: "$_" },
  { slug: "date-calculator", name: "Date Calculator", shortName: "Date", description: "Add or subtract years, months, weeks, and days from any date — calendar-safe arithmetic", category: "datetime", icon: "📅" },
  { slug: "stopwatch", name: "Stopwatch", shortName: "Stopwatch", description: "Centisecond lap stopwatch with split times and fastest-lap highlighting — stays accurate in background tabs", category: "datetime", icon: "⏱" },
  { slug: "timer", name: "Online Timer", shortName: "Timer", description: "Countdown timer with presets, live progress bar and an audible alert — cooking, workouts, exams", category: "datetime", icon: "⏲" },
  { slug: "countdown-creator", name: "Countdown Creator", shortName: "Countdown", description: "Live countdown to any date and time with a custom label and a shareable link — events, launches, milestones", category: "datetime", icon: "⌛" },
  { slug: "calendar-generator", name: "Calendar Generator", shortName: "Calendar", description: "Printable calendar for any month or year — choose the first weekday, add a title, today highlighted", category: "datetime", icon: "🗓" },
  { slug: "custom-calendar", name: "Custom Calendar", shortName: "My Calendar", description: "Personal calendar with your own events — mark dates, see days until each one, stored in your browser", category: "datetime", icon: "📋" },
  { slug: "on-this-day", name: "On This Day", shortName: "On This Day", description: "What happened on this date in history — events, births and deaths from Wikipedia, plus holidays", category: "datetime", icon: "📜" },
  { slug: "date-pattern", name: "Date Pattern Checker", shortName: "Patterns", description: "See your date as digits — palindrome, repeating and sequential patterns, calendar facts and the next palindrome dates", category: "datetime", icon: "🔢" },
  { slug: "moon-phases", name: "Moon Phases", shortName: "Moon Phase", description: "Current moon phase and illumination with the next new, first quarter, full and last quarter times — accurate phase disc", category: "datetime", icon: "🌙" },
  { slug: "jwt-debugger", name: "JWT Debugger", shortName: "JWT", description: "Decode, inspect, and verify JSON Web Tokens — header, payload, signature, expiry check", category: "dev", icon: "JWT" },

  // Dev / design extras
  { slug: "contrast-checker", name: "Contrast Checker (WCAG)", shortName: "AA", description: "Check colors against WCAG contrast ratios — AA and AAA, with fixes. Free online contrast checker", category: "dev", icon: "👁" },
  { slug: "gradient-generator", name: "CSS Gradient Generator", shortName: "CSS ∇", description: "Design linear, radial and conic gradients with a copyable CSS snippet. Free online CSS gradient generator", category: "dev", icon: "🌈" },
  { slug: "color-palette", name: "Color Palette Generator", shortName: "Palette", description: "Generate complementary, analogous, triadic and other palettes from any seed color — export as CSS vars, Tailwind or array", category: "dev", icon: "🖌" },
  { slug: "currency-converter", name: "Currency Converter", shortName: "FX", description: "Live exchange rates (ECB reference) — amount & currency pair", category: "conversion", icon: "💱" },

  // Browser-based files & XML suite
  {
    slug: "background-remover",
    name: "Background Remover",
    shortName: "BG Remove",
    description: "Remove image backgrounds instantly with AI — runs 100% in your browser, no uploads, no API key",
    category: "image",
    icon: "✂️",
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    shortName: "Resize",
    description: "Resize JPG, PNG, or WebP in the browser — set width & height, optional aspect lock, download result",
    category: "image",
    icon: "🖼",
  },
  {
    slug: "image-merger",
    name: "Image Merger",
    shortName: "Merge",
    description: "Combine multiple images into one — side by side, stacked, or 2-column grid. Reorder, set gap & background, download PNG/JPEG/WebP",
    category: "image",
    icon: "🧩",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    shortName: "Compress",
    description: "Reduce file size with quality control — JPEG / WebP, same dimensions (browser-side)",
    category: "image",
    icon: "🗜",
  },
  {
    slug: "video-converter",
    name: "Video Converter",
    shortName: "Convert Video",
    description: "Convert video files between MP4, WebM, MOV, AVI, and MKV — 100% client-side, no uploads needed",
    category: "image",
    icon: "🎬",
  },
  {
    slug: "gif-maker",
    name: "GIF Maker",
    shortName: "GIF Maker",
    description: "Turn any video clip into a high-quality animated GIF — set start time, duration, FPS, and width. Runs entirely in your browser.",
    category: "image",
    icon: "🎞️",
  },
  // PDF suite — order matches /pdf hub (organize → optimize → convert → review)
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    shortName: "Merge",
    description:
      "Combine multiple PDFs in the order you choose — drag to reorder files, one merged download",
    category: "pdf",
    icon: "📎",
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    shortName: "Split",
    description:
      "Split a PDF into separate files — one PDF per page, packaged in a ZIP",
    category: "pdf",
    icon: "✂️",
  },
  {
    slug: "organize-pdf",
    name: "Organize PDF",
    shortName: "Organize",
    description:
      "Reorder pages — move pages up or down, then export a new PDF",
    category: "pdf",
    icon: "📋",
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    shortName: "Rotate",
    description:
      "Rotate every page by 90°, 180°, or 270° — useful for scanned uploads",
    category: "pdf",
    icon: "↻",
  },
  {
    slug: "pdf-page-numbers",
    name: "PDF Page Numbers",
    shortName: "Page #",
    description:
      "Add centered footer page numbers — optional “Page X of Y” format",
    category: "pdf",
    icon: "#",
  },
  {
    slug: "pdf-page-editor",
    name: "PDF Page Editor",
    shortName: "PDF",
    description: "Remove pages or extract selected pages into a new PDF — 100% client-side in your browser",
    category: "pdf",
    icon: "📄",
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    shortName: "Compress",
    description:
      "Shrink PDF file size with object streams — best for mostly digital PDFs",
    category: "pdf",
    icon: "🗜",
  },
  {
    slug: "watermark-pdf",
    name: "Watermark PDF",
    shortName: "Watermark",
    description:
      "Add a diagonal text watermark across all pages — opacity control",
    category: "pdf",
    icon: "💧",
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    shortName: "IMG→PDF",
    description:
      "Combine JPG, PNG, WebP, and more into one A4 PDF — reorder pages, drag-and-drop, download instantly in your browser",
    category: "pdf",
    icon: "📑",
  },
  {
    slug: "text-to-pdf",
    name: "Text to PDF",
    shortName: "TXT→PDF",
    description:
      "Turn plain text into a downloadable A4 PDF — automatic line wrap and page breaks",
    category: "pdf",
    icon: "¶",
  },
  {
    slug: "html-to-pdf",
    name: "HTML to PDF",
    shortName: "HTML→PDF",
    description:
      "Preview HTML and save as PDF via your browser print dialog — no upload",
    category: "pdf",
    icon: "⟨⟩",
  },
  {
    slug: "ipynb-to-pdf",
    name: "Jupyter Notebook to PDF",
    shortName: "IPYNB→PDF",
    description:
      "Convert a .ipynb notebook to a printable PDF — markdown, code cells, stream output, and PNG outputs preserved, runs in your browser",
    category: "pdf",
    icon: "📓",
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    shortName: "PDF→JPG",
    description:
      "Export each page as a JPEG — adjustable quality and scale, packed in a ZIP",
    category: "pdf",
    icon: "🖼",
  },
  {
    slug: "pdf-compare",
    name: "Compare PDF",
    shortName: "Compare",
    description:
      "Extract text from two PDFs and show a unified diff — works best with digital (non-scanned) files",
    category: "pdf",
    icon: "⚖",
  },
  {
    slug: "xml-suite",
    name: "XML Tools Suite",
    shortName: "XML",
    description: "Validate XML, pretty-print & minify, run XPath queries, and search for strings — all in one place",
    category: "text",
    icon: "〈/",
    inputLabel: "XML document",
    outputLabel: "Result",
  },
  {
    slug: "image-format-converter",
    name: "Image Format Converter",
    shortName: "Img Convert",
    description: "Convert HEIC, SVG, PNG, JPEG, WebP, BMP, GIF, AVIF, and TIFF to PNG, JPEG, WebP, or SVG — quality slider, trace detail, size comparison. 100% client-side.",
    category: "image",
    icon: "🔄",
  },
  {
    slug: "svg-optimizer",
    name: "SVG Optimizer",
    shortName: "SVG Opt",
    description: "Paste or upload an SVG — strip Inkscape/Illustrator bloat, comments, and whitespace. Shows size savings.",
    category: "image",
    icon: "✦",
  },
  {
    slug: "exif-viewer",
    name: "EXIF Viewer",
    shortName: "EXIF",
    description: "Upload a JPEG or TIFF photo to read camera model, lens, exposure, GPS coordinates, and all embedded EXIF data.",
    category: "image",
    icon: "📷",
  },
  {
    slug: "http-status-reference",
    name: "HTTP Status Reference",
    shortName: "HTTP Codes",
    description: "Searchable reference for all HTTP status codes — 1xx to 5xx — with descriptions and when to use each.",
    category: "dev",
    icon: "🌐",
  },
  {
    slug: "css-box-shadow",
    name: "CSS Box Shadow Builder",
    shortName: "Box Shadow",
    description: "Build layered box-shadow CSS visually — adjust x/y/blur/spread/color with sliders and copy the CSS.",
    category: "dev",
    icon: "🎨",
  },

  // Finance utilities
  {
    slug: "expense-splitter",
    name: "Expense Splitter",
    shortName: "Split Bill",
    description: "Split group expenses and calculate who owes whom — add participants, log expenses, get minimum transactions to settle up. 100% client-side.",
    category: "finance",
    icon: "÷",
  },

  // Developer utilities (new)
  {
    slug: "gitignore-generator",
    name: "Gitignore Generator",
    shortName: "Gitignore",
    description: "Generate .gitignore files for 20+ languages, frameworks, editors, and OSes — combine multiple templates instantly",
    category: "dev",
    icon: "git",
  },
  {
    slug: "license-generator",
    name: "License Generator",
    shortName: "License",
    description: "Generate MIT, Apache 2.0, GPL 3.0, BSD, ISC, Unlicense, and MPL 2.0 license files with your name and year",
    category: "dev",
    icon: "📄",
  },
  {
    slug: "env-validator",
    name: ".env Validator",
    shortName: ".env",
    description: "Parse and validate .env files — catch duplicates, empty values, weak secrets, and invalid key names",
    category: "dev",
    icon: ".env",
  },
  {
    slug: "har-analyzer",
    name: "HAR Performance Analyzer",
    shortName: "HAR",
    description: "Analyze a browser HAR capture locally - request waterfall, slowest and failed requests, bytes by domain and type, plus a shareable summary",
    category: "dev",
    icon: "HAR",
  },
  {
    slug: "dns-lookup",
    name: "DNS Lookup",
    shortName: "DNS",
    description: "Query DNS records (A, AAAA, MX, TXT, CNAME, NS, SOA) for any domain via Cloudflare DoH",
    category: "dev",
    icon: "DNS",
  },
  {
    slug: "ip-info",
    name: "IP Info",
    shortName: "IP Info",
    description: "Look up geolocation, ISP, timezone, ASN, and currency for any IP address — or check your own",
    category: "dev",
    icon: "IP",
  },
  {
    slug: "npm-compare",
    name: "npm Package Compare",
    shortName: "npm",
    description: "Compare up to 3 npm packages side-by-side: weekly downloads, bundle size, dependencies, license, last publish",
    category: "dev",
    icon: "npm",
  },
  {
    slug: "html-formatter",
    name: "HTML Formatter",
    shortName: "HTML ↑↓",
    description: "Beautify or minify HTML — pretty-print markup with 2 or 4 space indentation, collapse tags for production, side-by-side preview",
    category: "dev",
    icon: "HTML",
    inputLabel: "Paste HTML",
    outputLabel: "Formatted",
  },
  {
    slug: "meta-tag-generator",
    name: "Meta Tag Generator",
    shortName: "Meta",
    description: "Generate SEO meta tags for any page — title, description, Open Graph, Twitter Card and canonical links with live length guidance",
    category: "dev",
    icon: "<meta>",
    inputLabel: "Page details",
    outputLabel: "Head tags",
  },

  // ── Code execution ──
  {
    slug: "code-runner",
    name: "Multi-Language Code Runner",
    shortName: "Code Runner",
    description: "Compile and run code in 30+ languages — C, C++, Java, Python, Rust, Go, PHP, Ruby, TypeScript and more — right in your browser. No install, instant output.",
    category: "dev",
    icon: "▶",
  },

  // ── Image gap-fillers (crop/rotate/physical-units/target-size/ID/EXIF/favicon — verified absent vs pi7.org & toolfk.com) ──
  {
    slug: "image-compress-target",
    name: "Compress Image to Exact Size",
    shortName: "Compress to KB",
    description: "Shrink a JPG, PNG, or WebP to an exact target size like 50KB or 100KB — perfect for upload limits on forms and portals",
    category: "image",
    icon: "KB",
  },
  {
    slug: "image-crop",
    name: "Crop Image",
    shortName: "Crop",
    description: "Crop images with free, aspect-ratio, or circle presets — precise pixel control with instant preview, all in your browser",
    category: "image",
    icon: "✂",
  },
  {
    slug: "image-rotate",
    name: "Rotate & Flip Image",
    shortName: "Rotate",
    description: "Rotate an image by any angle or exact 90° steps, and flip it horizontally or vertically — with background fill options",
    category: "image",
    icon: "↻",
  },
  {
    slug: "image-resize-units",
    name: "Resize Image in cm, mm & Inches",
    shortName: "Resize Units",
    description: "Resize images by physical dimensions — centimeters, millimeters, or inches at any DPI (72–600) — for print-perfect output",
    category: "image",
    icon: "cm",
  },
  {
    slug: "passport-photo",
    name: "Passport & ID Photo Maker",
    shortName: "ID Photo",
    description: "Create passport, visa, and ID photos in official sizes (US, India, UK, Schengen and more) with exact DPI and background fill",
    category: "image",
    icon: "🪪",
  },
  {
    slug: "remove-image-metadata",
    name: "Remove Image Metadata (EXIF)",
    shortName: "Strip EXIF",
    description: "Strip GPS location, camera model, and timestamps from photos before sharing — see exactly what's hidden in your images",
    category: "image",
    icon: "EXIF",
  },
  {
    slug: "favicon-generator",
    name: "Favicon Generator",
    shortName: "Favicon",
    description: "Turn any image into a favicon — generates 16px, 32px, 48px PNGs plus a multi-size favicon.ico you can download instantly",
    category: "image",
    icon: "ICO",
  },
  {
    slug: "signature-maker",
    name: "Signature Maker",
    shortName: "Signature",
    description: "Draw or type a signature, trim it to content, and export a transparent PNG at standard document sizes like 60×20mm",
    category: "image",
    icon: "✒",
  },
  {
    slug: "barcode-generator",
    name: "Barcode Generator",
    shortName: "Barcode",
    description: "Generate scannable Code 128 and EAN-13 barcodes from text or a 12/13-digit number — live preview, human-readable caption, PNG and SVG download. 100% in your browser.",
    category: "image",
    icon: "BAR",
  },
  {
    slug: "image-watermark",
    name: "Image Watermark",
    shortName: "Watermark",
    description: "Stamp text onto any photo — tiled diagonal or single placement with position presets, color, opacity and rotation. PNG, JPEG or WebP export, no upload.",
    category: "image",
    icon: "WM",
  },
  {
    slug: "image-filters",
    name: "Image Filters",
    shortName: "Filters",
    description: "Apply grayscale, sepia, invert, blur, pixelate, brightness, contrast and saturation — hold to compare, download at full resolution. Runs in your browser.",
    category: "image",
    icon: "FX",
  },
  {
    slug: "image-to-text",
    name: "Image to Text (OCR)",
    shortName: "OCR",
    description: "Extract text from photos, screenshots and scanned PDFs with OCR — English, Hindi, Telugu and 11 more languages, copy or download as .txt. 100% in your browser, nothing uploaded",
    category: "image",
    icon: "OCR",
  },

  // ── Documents & text-to-image ──
  {
    slug: "pdf-to-text",
    name: "PDF to Text Extractor",
    shortName: "PDF → Text",
    description: "Extract all text from any PDF — choose page ranges, copy or download as .txt — 100% in your browser, nothing uploaded",
    category: "pdf",
    icon: "TXT",
  },
  {
    slug: "text-to-handwriting",
    name: "Text to Handwriting",
    shortName: "Handwriting",
    description: "Convert typed text into realistic handwriting on ruled paper — choose fonts, ink colors, and paper styles, then download",
    category: "text",
    icon: "✍",
  },
  {
    slug: "fancy-text",
    name: "Fancy Text Generator",
    shortName: "Fancy Text",
    description: "Turn plain text into bold, italic, script, monospace and 15+ fancy Unicode styles — copy for Instagram, Discord, WhatsApp and gaming bios",
    category: "text",
    icon: "𝓐",
    inputLabel: "Plain text",
    outputLabel: "Fancy text",
  },

  // ── Fun ──
  {
    slug: "spin-wheel",
    name: "Spin Wheel",
    shortName: "Spin Wheel",
    description: "Customizable weighted spin wheel — presets, elimination mode, tick sound and PNG export for fair, fun decisions",
    category: "fun",
    icon: "🎡",
  },
  {
    slug: "fun-holidays",
    name: "Fun Holidays",
    shortName: "Fun Days",
    description: "What's today's fun holiday? Browse quirky, cultural and international fixed-date days with a surprise button",
    category: "fun",
    icon: "🎉",
  },
  {
    slug: "coin-flip",
    name: "Coin Flip",
    shortName: "Coin Flip",
    description: "Flip a virtual coin for heads or tails — instant result, session stats and the last 20 flips for best-of challenges",
    category: "fun",
    icon: "🪙",
  },
  {
    slug: "dice-roller",
    name: "Dice Roller",
    shortName: "Dice",
    description: "Roll 1 to 6 fair six-sided dice with one click — totals, per-die pips and roll history for board games and D&D",
    category: "fun",
    icon: "🎲",
  },
  {
    slug: "magic-8-ball",
    name: "Magic 8-Ball",
    shortName: "8-Ball",
    description: "Ask the Magic 8-Ball a yes-or-no question — the classic 20-answer deck with question history, free online",
    category: "fun",
    icon: "🔮",
  },
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    shortName: "RNG",
    description: "Generate random numbers in any range — pick one or many, no repeats, sorted output, presets from 1–10 to 1–1000, draw history",
    category: "fun",
    icon: "🔢",
    inputLabel: "min=… max=…",
    outputLabel: "Numbers",
  },
  {
    slug: "iq-test",
    name: "IQ Test",
    shortName: "IQ Test",
    description: "Free timed IQ practice test with 40 pattern, number, verbal and spatial questions - get an estimated IQ, percentile and skill breakdown. Runs in your browser, nothing uploaded",
    category: "fun",
    icon: "IQ",
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return TOOLS.filter((t) => t.category === category);
}
