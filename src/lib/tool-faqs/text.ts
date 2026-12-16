import type { Faq } from "./_types";

export const faqsText: Record<string, Faq[]> = {
  "text-to-handwriting": [
    { q: "Which handwriting fonts are available, and will they look the same everywhere?", a: "There are seven styles built from fonts that ship with Windows, macOS, and mobile devices — Segoe Script, Bradley Hand, Segoe Print, Brush Script MT, Comic Sans MS, Chalkboard, and a generic system cursive. Rendering depends on fonts installed on YOUR device: if a listed font is missing, the browser falls back to its built-in cursive font, so the exact look can differ between operating systems." },
    { q: "Is there a limit to how much text I can convert?", a: "There is no fixed character limit. Text wraps to each page's line width (long words are split safely and blank lines are preserved), and anything that doesn't fit continues onto extra pages automatically. Use the previous/next page buttons to review every page and download them one at a time." },
    { q: "What paper styles and ink colors can I choose from?", a: "Four paper styles — ruled, college ruled, grid, and blank — and three inks: blue, black, and red. The rule and grid lines are actually drawn into the exported PNG, not just the preview. You can also adjust line spacing (18–40px), font size (14–28px), page margins, and add optional Title and Date lines at the top of the first page." },
    { q: "Is my text uploaded or stored anywhere?", a: "No. Wrapping, canvas rendering, and the PNG export all run in your browser — your text never leaves your device, nothing is sent to a server, and nothing is saved after you leave the page." },
  ],

  "case-converter": [
    { q: "What is camelCase and when is it used?", a: "camelCase starts with a lowercase letter and capitalises the first letter of each subsequent word — for example, firstName or getUserById. It is the standard for JavaScript variable names, function names, and JSON property keys in most style guides." },
    { q: "What is the difference between snake_case and kebab-case?", a: "snake_case uses underscores between words (user_first_name) and is standard in Python, Ruby, SQL column names, and environment variables. kebab-case uses hyphens (user-first-name) and is used in CSS class names, HTML attributes, URL slugs, and some CLI flags. Neither allows spaces — both are lowercase by convention." },
    { q: "What is PascalCase used for?", a: "PascalCase capitalises the first letter of every word including the first — UserProfile, HttpRequest. It is the standard naming convention for class names in Java, C#, TypeScript, and Python; React component names; and .NET namespaces." },
    { q: "What is SCREAMING_SNAKE_CASE?", a: "SCREAMING_SNAKE_CASE (also called CONSTANT_CASE or UPPER_SNAKE_CASE) is snake_case with all letters uppercase — MAX_RETRY_COUNT, DATABASE_URL. It is the standard for constants and environment variables in most languages." },
  ],

  "word-counter": [
    { q: "How is a word defined in the counter?", a: "A word is any sequence of non-whitespace characters separated by spaces, tabs, or newlines. Hyphenated words (state-of-the-art) count as one word. Contractions (don't) count as one word. Numbers and punctuation-only tokens count as words." },
    { q: "What is the reading time estimate based on?", a: "The estimate uses an average silent reading speed of 200 words per minute (wpm) for adults — the commonly cited figure for body text. Actual reading speed varies widely (150–350 wpm) based on text complexity and individual reading skill." },
    { q: "How is a sentence counted?", a: "Sentences are delimited by . ! ? followed by whitespace or end of input. Ellipses (…) count as one sentence end. Abbreviations (e.g., U.S.A.) may cause slight over-counting — the counter uses a heuristic that reduces false positives." },
    { q: "Does it count HTML or Markdown formatting?", a: "The counter counts raw characters including tags and markers. If you want to count only visible text, strip the HTML or Markdown first using the Strip Markdown or HTML to Plain Text tools on DevBench, then paste the plain text here." },
    { q: "Is my text safe here?", a: "Yes. Counting runs in your browser. Nothing is sent to a server." },
  ],

  "slug-generator": [
    { q: "What characters are removed from a slug?", a: "All characters except letters, numbers, and hyphens are removed. Spaces and underscores become hyphens, accented characters are transliterated (é→e, ü→u, ç→c), and consecutive hyphens are collapsed to one. The result is lowercase and safe for use in URLs without percent-encoding." },
    { q: "Should a slug end with a hyphen?", a: "No. Trailing and leading hyphens are stripped automatically. A slug like my-blog-post- would become my-blog-post. This is standard behaviour for SEO-friendly URL slugs." },
    { q: "What is the maximum recommended slug length?", a: "Keep slugs under 60–75 characters. Search engines truncate long URLs in their display. Google recommends short, descriptive URLs with 3–5 meaningful keywords. Avoid filler words (the, a, of, and) if the slug becomes too long." },
    { q: "Should I include a date in the slug?", a: "It depends on your content strategy. Date-based slugs (/2024/05/my-post) help with organisation but make evergreen content seem dated. Dateless slugs (/my-post) are cleaner for content you update over time. Most modern blogs and docs use dateless slugs." },
    { q: "Is my text safe here?", a: "Yes. Slug generation runs in your browser. Nothing is sent to a server." },
  ],

  "lorem-ipsum": [
    { q: "What does 'Lorem ipsum' mean?", a: "Lorem ipsum is derived from Cicero's 'de Finibus Bonorum et Malorum' (45 BC), scrambled to produce nonsense text. The phrase 'Lorem ipsum dolor sit amet…' has been used as placeholder text in typesetting since the 1500s. It looks like Latin but is not grammatically correct Latin." },
    { q: "Why use Lorem Ipsum instead of real text?", a: "Placeholder text lets designers evaluate a layout's typography and spacing without the distraction of readable content. Real text draws attention to its meaning; Lorem Ipsum keeps focus on the visual design. It also prevents stakeholders from fixating on unfinished copy." },
    { q: "Can I generate other languages' placeholder text?", a: "This generator produces classical Lorem Ipsum and a randomised Latin-like variant. For designs targeting specific scripts (Arabic, Devanagari, CJK), you should use placeholder text in the target script — classical Lorem Ipsum won't represent text length and line-break behaviour accurately for non-Latin scripts." },
    { q: "Is my generated text safe to use?", a: "Lorem Ipsum is public domain placeholder text and can be used in any project, commercial or otherwise." },
  ],

  "find-replace": [
    { q: "How do I use regex in Find & Replace?", a: "Enable Regex mode and enter a JavaScript regular expression in the Find field (without slashes). The Replace field supports backreferences: $1 for the first capture group, $2 for the second, and $& for the entire match. For example, find (\\w+) and replace with [$1] wraps every word in brackets." },
    { q: "How do I replace a newline character?", a: "In Regex mode, use \\n to match a newline. For Windows CRLF, use \\r\\n. In plain text mode, paste an actual newline into the find field (Shift+Enter in some browsers)." },
    { q: "Can I replace all occurrences at once?", a: "Yes. 'Replace All' replaces every match in the input. 'Replace First' replaces only the first match — useful when you need to verify the replacement looks right before applying it everywhere." },
    { q: "Is my text safe here?", a: "Yes. Find & Replace runs in your browser. Nothing is sent to a server." },
  ],

  "whitespace-normalizer": [
    { q: "What is CRLF and why does it cause problems?", a: "CRLF (carriage return plus line feed) is the Windows line ending. Unix and macOS use LF only. Mixed endings cause noisy git diffs and script errors. This tool works on spaces and blank lines. It does not convert line endings, so use your editor or git settings for that." },
    { q: "Why does pasted text from PDFs have extra spaces?", a: "PDF text extraction often inserts extra spaces and blank lines because it rebuilds text from glyph positions. The All normalizations mode trims every line, drops blank lines and collapses runs of spaces into one." },
    { q: "Will this remove intentional indentation?", a: "Trim lines and All normalizations remove leading spaces on every line, so indentation is lost. Collapse spaces only changes runs of two or more spaces, which also affects indentation made of spaces. Do not run code or Markdown with meaningful indentation through those modes." },
    { q: "Is my text safe here?", a: "Yes. Normalisation runs in your browser. Nothing is sent to a server." },
  ],

  "markdown-table-generator": [
    { q: "How do I turn a spreadsheet into a Markdown table?", a: "Select the cells in Excel or Google Sheets, copy them and paste them into the input. Copied cells are tab separated, which the tool detects. The first row becomes the header row of the table." },
    { q: "Which separators does it understand?", a: "It looks at the first line. If that line contains a tab, tabs are used. Otherwise a comma is used, and a line with only pipes is read as pipe separated. Cells in double quotes can contain the separator, and a doubled quote inside them is read as one quote." },
    { q: "What happens to a pipe character inside a cell?", a: "A pipe would end the cell in a Markdown table, so the tool writes it as a backslash followed by a pipe." },
    { q: "Does it support column alignment?", a: "Yes. Choose left, center or right. This sets the colons in the separator row that GitHub and most renderers use to align columns." },
    { q: "What if some rows have fewer cells than the header?", a: "Missing cells are filled with empty cells so every row has the same number of columns. Rows with extra cells make the table wider." },
    { q: "Does Markdown support multi-line cells or merged cells?", a: "No. Standard Markdown tables have one line per row and no merged cells. For complex layouts use HTML." },
  ],

  "extract-emails-urls": [
    { q: "What can the extractor find?", a: "Three things, chosen with the mode selector: email addresses, web links that start with http:// or https://, and IPv4 addresses written as four numbers from 0 to 255 separated by dots." },
    { q: "Are duplicates removed?", a: "Yes. Each item is listed once, in the order it first appears in your text." },
    { q: "Why was an address I expected not listed?", a: "The tool splits text on spaces and common separators such as brackets, quotes and commas, then checks each piece. An email needs one at sign, a plain local part and a domain with a dot and a letters-only ending. Links must start with http:// or https://. Links without a scheme, such as www.example.com, are not matched." },
    { q: "What happens to punctuation after a link?", a: "A full stop, colon, question mark or exclamation mark at the very end of an item is removed, so a link at the end of a sentence is listed without the full stop. A question mark in the middle of a link is kept." },
    { q: "Does it check that an address really exists?", a: "No. It only checks the shape of the text. It does not contact any server or verify that a mailbox or site is real." },
    { q: "Should I use it to collect addresses for mailing?", a: "Only with permission. Sending marketing email to people who did not agree to it can break anti-spam laws in many countries." },
  ],

  "px-to-rem": [
    { q: "How do I convert px to rem?", a: "Divide the pixel value by the root font size. With the common default of 16px, 24px is 24 divided by 16, which is 1.5rem." },
    { q: "How do I change the root font size?", a: "Put a line such as base=10 at the top of the input. Every value below it is converted with that root size. Without it, 16px is used." },
    { q: "Does a number without a unit work?", a: "Yes. A bare number is read as pixels, so 10 is treated as 10px." },
    { q: "What about em?", a: "A value in em is converted to pixels by multiplying with the base size, the same as rem. Real em units depend on the font size of the parent element, so use the result only when the parent is at the base size." },
    { q: "Why use rem instead of px?", a: "A rem is relative to the root font size, so layouts and text scale when a user changes their browser font size. Pixel values do not scale that way." },
    { q: "How are results rounded?", a: "Results are rounded to four decimal places, and trailing zeros are dropped." },
  ],

  "string-reverse": [
    { q: "Does reversing preserve emoji?", a: "Most of the time. The reversal works on Unicode code points, so a single emoji such as \ud83c\udf89 stays intact. Emoji built from several code points, such as family or flag emoji, can come out broken or reordered." },
    { q: "What does the tool reverse?", a: "It reverses the whole text character by character, including line breaks, so the last character becomes the first. It does not have a separate mode for reversing only the order of lines." },
    { q: "What is a palindrome?", a: "A palindrome is a word, phrase, or sequence that reads the same forwards and backwards — for example, 'racecar', 'level', and 'A man a plan a canal Panama' (ignoring spaces and capitalisation). Use the reverser to check if a string is a palindrome." },
    { q: "Is my text safe here?", a: "Yes. Reversal runs in your browser. Nothing is sent to a server." },
  ],

  "markdown-to-html": [
    { q: "What is GitHub Flavored Markdown (GFM)?", a: "GFM is GitHub's extension of the original Markdown specification. It adds tables (| col1 | col2 |), task lists (- [x] done), fenced code blocks with syntax highlighting hints (```js), strikethrough (~~text~~), and auto-linked URLs. Most modern Markdown tools support GFM." },
    { q: "Can I use the HTML output directly in a web page?", a: "Yes. Copy the HTML output and paste it inside a <body> or a container div. You will need to add your own CSS for styling — the raw HTML output has semantic tags (h1, p, ul, pre, code) but no inline styles." },
    { q: "How do I add a table in Markdown?", a: "Use pipe characters and dashes: | Header 1 | Header 2 | followed by | --- | --- | and then data rows. Alignment can be specified with colons: | :left | center: | :right: |. This converter does not turn table syntax into a table yet: the lines come through as plain text inside a paragraph." },
    { q: "Is my Markdown safe here?", a: "Yes. Rendering runs in your browser. Nothing is sent to a server." },
  ],

  "html-to-markdown": [
    { q: "Why does some HTML not convert cleanly to Markdown?", a: "Markdown is simpler than HTML. Tables, nested lists, inline styles and custom elements have no direct equivalent, so they are reduced to their text. Check those parts by hand after converting." },
    { q: "What HTML elements are converted?", a: "Headings h1 to h6, paragraphs, bold and strong, italic and em, inline code, pre blocks as fenced code, links, images, blockquotes, ordered and unordered lists, line breaks and horizontal rules. Tables are not converted to Markdown tables." },
    { q: "Will inline styles be preserved?", a: "No. Markdown has no syntax for text colour, font size, or other visual styles. The converter strips style attributes and keeps only the structural content." },
    { q: "Is my data safe here?", a: "Yes. Conversion runs in your browser. Nothing is sent to a server." },
  ],

  "html-to-text": [
    { q: "What is the difference between 'strip tags' and 'render then extract'?", a: "Stripping tags removes angle-bracket HTML markup but leaves entities like &amp; encoded. Rendering first then extracting (what browsers do) also decodes entities and applies block-level spacing. This tool strips tags and decodes entities, giving clean readable text." },
    { q: "Are links preserved in the plain text output?", a: "The link text is kept and the URL is dropped. If you need the addresses, convert to Markdown with the HTML to Markdown tool instead." },
    { q: "Why do some emails look garbled after stripping HTML?", a: "HTML emails often have text in a hidden element alongside an HTML version. Email clients show the HTML; the plain text alternative is a separate MIME part. Copy the HTML source of the email (not the plain text fallback) and strip it here for clean output." },
    { q: "Is my data safe here?", a: "Yes. Processing runs in your browser. Nothing is sent to a server." },
  ],

  "strip-markdown": [
    { q: "What Markdown syntax is removed?", a: "All standard Markdown and GitHub Flavored Markdown syntax is removed: headings (#), bold (**), italic (*_), links ([]()), images (![]()), inline code (`), fenced code blocks (```), blockquotes (>), horizontal rules (---), and list markers (-, *, 1.). The link destination URLs are also discarded." },
    { q: "Is code inside code blocks removed?", a: "The code block syntax markers (backticks or tildes) are removed, but the code content itself is preserved in the plain text output. If you want to remove code entirely, filter the output manually." },
    { q: "Why would I strip Markdown?", a: "Common use cases: generating a word count of actual content, creating a plain-text search index, populating a meta description from Markdown body content, and feeding Markdown content to tools that do not understand Markdown syntax." },
    { q: "Is my data safe here?", a: "Yes. Processing runs in your browser. Nothing is sent to a server." },
  ],

  "unicode-checker": [
    { q: "What is a Unicode codepoint?", a: "A Unicode codepoint is a number assigned to each character in the Unicode standard — over 149,000 characters across 154 scripts. Codepoints are written as U+XXXX (e.g. U+0041 for 'A', U+1F600 for 😀). The checker shows the codepoint, official Unicode name, and category for every character in your input." },
    { q: "What are invisible characters and why are they dangerous?", a: "Invisible characters include zero-width space (U+200B), zero-width non-joiner (U+200C), soft hyphen (U+00AD), byte order mark (U+FEFF), and directional marks (U+200E, U+200F). They are invisible in most editors but present in the string. They can cause string comparison failures, security issues (domain homograph attacks), and unexpected word-boundary behaviour." },
    { q: "What is a homoglyph?", a: "A homoglyph is a character that looks visually similar to another — for example, the Cyrillic 'о' (U+043E) looks identical to the Latin 'o' (U+006F). Homoglyphs are used in phishing (substituting Cyrillic letters in domain names) and obfuscation attacks. The checker flags characters from unexpected scripts." },
    { q: "What does UTF-8 bytes show?", a: "For each character, the checker shows the UTF-8 byte sequence — the actual bytes stored on disk or transmitted over the network. 'A' is one byte (0x41). '€' is three bytes (0xE2 0x82 0xAC). Emoji are typically four bytes. This is useful for calculating byte lengths of strings for database varchar limits and HTTP Content-Length." },
    { q: "Is my text safe here?", a: "Yes. Analysis runs in your browser. Nothing is sent to a server." },
  ],

  "string-inspector": [
    { q: "What is the difference between character count and byte count?", a: "Character count counts Unicode codepoints (visible and invisible). Byte count counts the actual bytes in the string's encoding. For ASCII text they are equal, but for strings with accented characters (é = 2 bytes), emoji (😀 = 4 bytes), or CJK characters (Chinese/Japanese/Korean = 3 bytes) the byte count is higher. Database columns, HTTP headers, and file sizes are measured in bytes." },
    { q: "What is Shannon entropy?", a: "Shannon entropy measures the information density of a string — how unpredictable it is. A string of all the same character ('aaaaaaa') has entropy 0. A random password has high entropy. The inspector shows entropy in bits per character — useful for estimating password strength and detecting encoding anomalies." },
    { q: "Why would I need character frequency analysis?", a: "Frequency analysis is the basis of classical cryptography attacks. It is also useful for detecting which language a text is written in, finding unexpected character distributions in data pipelines, and debugging encoding issues where a specific byte appears more than expected." },
    { q: "Is my text safe here?", a: "Yes. Analysis runs in your browser. Nothing is sent to a server." },
  ],

  "markdown-preview": [
    { q: "What Markdown does this preview render?", a: "The preview renders headings, bold, italic, inline code, links and bullet lists, updated as you type. The GitHub Flavored Markdown extensions (tables, task lists, strikethrough, fenced code blocks and auto-linked URLs) are not rendered yet, so they appear as plain text." },
    { q: "Does the preview render Markdown tables?", a: "Not yet. Table syntax appears as plain text in the preview pane. The same applies to task lists, strikethrough, fenced code blocks and bare URLs; headings, bold, italic, inline code, links and bullet lists do render." },
    { q: "Can I export the HTML output?", a: "Yes. Click the 'Copy HTML' button to copy the rendered HTML to your clipboard. You can then paste it into a CMS, email template, or any tool that accepts HTML input." },
    { q: "Is my Markdown safe here?", a: "Yes. Rendering runs in your browser. Nothing is sent to a server." },
  ],

  "text-diff": [
    { q: "What algorithm does the text diff use?", a: "The Myers diff algorithm — the same algorithm used by Git for computing diffs. It finds the shortest edit script (minimum additions and deletions) between two texts. This produces minimal, clean diffs that highlight only genuine changes." },
    { q: "How does the diff handle whitespace-only changes?", a: "By default, whitespace-only changes (extra spaces, blank lines) are shown as additions and deletions. Enable 'Ignore whitespace' to suppress these and see only meaningful text changes." },
    { q: "What is a unified diff?", a: "A unified diff format (used by Git and patch) shows changed lines with context. Added lines are prefixed with +, removed lines with -. It is a compact, standard format readable by most diff tools and code review systems." },
    { q: "Is my data safe here?", a: "Yes. Diff computation runs in your browser. Nothing is sent to a server." },
  ],

  "line-sorter": [
    { q: "What is the difference between sort and deduplicate?", a: "Sort reorders all lines alphabetically (or reverse alphabetically) but keeps duplicates. Deduplicate removes repeated lines while preserving the order of first occurrence. You can combine both — sort first, then deduplicate — to get a sorted unique list." },
    { q: "Is the sort case-sensitive?", a: "By default, sorting is case-insensitive so that 'apple', 'Apple', and 'APPLE' sort together. Enable case-sensitive mode if you need uppercase letters to sort before lowercase (ASCII order: A before a)." },
    { q: "What counts as a line?", a: "A line is any text separated by a newline character (\\n on Unix/macOS, \\r\\n on Windows). Blank lines are treated as empty lines and sorted or deduplicated accordingly. The sorter normalises line endings automatically." },
    { q: "Can I sort numeric values correctly?", a: "Alphabetical sort treats numbers as strings: '10' would sort before '2' (because '1' < '2' as text). Enable numeric sort mode to sort numbers by their actual value so that 2 < 10 < 100." },
  ],

  "diff-checker": [
    { q: "What is a diff and how do I read it?", a: "A diff (difference) highlights what changed between two texts. Lines marked with + exist only in the right/new text (additions); lines marked with - exist only in the left/old text (deletions); unmarked lines are unchanged context. The diff checker shows changes at line level with optional character-level highlighting for precise edit location." },
    { q: "Can I compare code files, not just plain text?", a: "Yes. Paste any text including source code, JSON, YAML, HTML, SQL, or configuration files. The diff is purely text-based — it compares line by line regardless of content type. For structured JSON comparison, the JSON workspace at /json has a dedicated JSON diff mode that understands JSON structure." },
    { q: "What does 'ignore whitespace' do?", a: "When enabled, whitespace-only differences (extra spaces, tab vs space, trailing spaces) are ignored and do not appear as changes. This is useful when comparing code that has been reformatted or when whitespace normalisation differences should not count as meaningful changes." },
    { q: "Is my text private?", a: "Yes. Comparison runs entirely in your browser using JavaScript. Neither the left nor the right text is sent to any server. You can use the diff checker with sensitive content such as config files, credentials, or proprietary code." },
  ],

  "notepad-plus-plus": [
    { q: "Is this the real Notepad++ application?", a: "No — this is a browser-based editor inspired by Notepad++'s layout and features (multi-tab, syntax highlighting, status bar, find/replace). It runs entirely in your browser without installing software. It is not affiliated with the Notepad++ project." },
    { q: "Are my files uploaded to a server?", a: "No. All editing happens locally in your browser. Session state is stored in localStorage on your device. Download, print, and vault save also keep content on your machine — the vault uses IndexedDB and never syncs to DevBench servers." },
    { q: "How do I save my work?", a: "Use Download to save the active tab as a file, Save to vault to store a draft in your local DevBench vault (IndexedDB), or rely on automatic session restore — tabs and content reload when you return on the same browser. Share copies a URL with the document encoded in the link fragment." },
    { q: "Which languages support syntax highlighting?", a: "Over 30 modes including JavaScript, TypeScript, JSON, HTML, CSS, Python, Java, C/C++, Go, Rust, SQL, YAML, Markdown, Shell, PowerShell, and more. Language is auto-detected from the file extension when you open a file, or choose manually from the Language menu." },
    { q: "How do I compare two open tabs?", a: "Open at least two tabs, then use Compare with in the toolbar to pick another tab. DevBench opens Text Diff in a new tab with both documents pre-filled. You can also copy either tab and use the dedicated Diff checker workspace at /diff-checker." },
    { q: "Can I open a vault entry in the editor?", a: "Yes. From the vault page, open a notepad vault entry — it links to /notepad?vault=ENTRY_ID (or the compact tool page). Vault entries saved with tool slug notepad-plus-plus appear when you browse the vault." },
  ],

  "fancy-text": [
    { q: "What is a fancy text generator?", a: "It converts ordinary ASCII characters into styled Unicode equivalents — mathematical bold, italic, script, monospace and dozens of other alphabets — so you can paste stylish text anywhere. The characters are real Unicode codepoints, not images, so they render in Instagram bios, Discord names, WhatsApp messages and gaming tags without any app or font installation." },
    { q: "Which fancy styles can I create?", a: "Fifteen styles: bold, italic, bold italic, script (cursive), bold script, monospace (typewriter), fullwidth, small caps, circled letters, squared letters, strikethrough, underlined, superscript, subscript and upside-down. Each one previews live beside your original text so you can compare them all before copying." },
    { q: "Can I make bold or italic text for Instagram and Discord?", a: "Yes — that is the most common use. Type your text, pick Bold or Italic, then press Copy and paste it into your Instagram bio, Discord username, WhatsApp status, TikTok handle or Twitter/X name. Because the output is plain Unicode, it works in every app that accepts text input." },
    { q: "Why do emoji and Chinese or Hindi characters stay the same?", a: "Those characters have no styled counterpart in the Unicode alphabets the generator uses, so they pass through untouched. That is deliberate: your output never loses content. Latin letters, digits and common punctuation are transformed; everything else is preserved exactly as you typed it." },
    { q: "Is my text uploaded anywhere?", a: "No. Every transformation runs in your browser using local Unicode tables — nothing is sent to a server, nothing is stored and there is no account or signup. You can paste sensitive text and copy the styled result with full confidence it never left your device." },
  ],
};
