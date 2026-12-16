import type { ToolPageContent } from "./_types";

export const pageContentText: Record<string, ToolPageContent> = {
  "text-to-handwriting": {
    title: "Text to Handwriting Converter — Write Text in Cursive",
    metaDescription:
      "Turn typed text into realistic handwriting online. Choose fonts, ink, ruled or grid paper, add a date, and download a PNG — free, no upload.",
    openingParagraph:
      "Turn any typed text into a handwritten page in seconds — paste your notes, letter, or assignment, pick a handwriting style, ink color, and paper, and watch the preview fill up as you type. Everything runs locally in your browser, so your words are never uploaded anywhere. When you're happy with the look, download the current page as a crisp PNG ready for printing or submitting.",
  },

  "text-diff": {
    title: "Text Diff Checker — Compare Text Online",
    metaDescription:
      "Compare two text blocks side by side online. Added and deleted lines highlighted instantly using the Myers diff algorithm. No signup, 100% in your browser.",
    openingParagraph:
      "Text Diff compares two blocks of text and highlights every addition and deletion using the Myers diff algorithm — the same algorithm Git uses. Paste the original text on the left and the updated text on the right, and changes appear instantly with added lines in green and deleted lines in red. Toggle whitespace-only changes, switch between side-by-side and unified views, and copy the diff output as a standard patch.",
  },

  "string-inspector": {
    title: "String Inspector — Analyse Text Online",
    metaDescription:
      "Inspect any string: character count, byte length, Unicode points, line count, entropy, and invisible characters. No signup. Runs 100% in your browser.",
    openingParagraph:
      "String Inspector analyses any text and reports character count, byte length (UTF-8 / UTF-16), word count, line count, unique character count, and Shannon entropy. It lists every Unicode code point with its name, category, and script — making it easy to spot invisible characters, zero-width spaces, or mixed-script homoglyphs that could cause subtle bugs in password or URL handling.",
  },

  "markdown-preview": {
    title: "Markdown Preview Editor — Live GFM Renderer",
    metaDescription:
      "Live side-by-side Markdown editor with GitHub Flavored Markdown rendering: tables, task lists, strikethrough, fenced code blocks and auto-linked URLs. Copy HTML output. No signup.",
    openingParagraph:
      "Markdown Preview is a split-pane editor that renders GitHub Flavored Markdown (GFM) in real time alongside the source. Write on the left, see the rendered result on the right as you type: headings, bold, italic, inline code, links and lists, plus tables with per-column alignment, task lists with checked and unchecked boxes, strikethrough, fenced code blocks tagged with their language, and bare URLs turned into links. Copy the rendered HTML output for pasting into a CMS, or download the Markdown source as a .md file.",
  },

  "case-converter": {
    title: "Case Converter — camelCase, snake_case, PascalCase Online",
    metaDescription:
      "Convert text between UPPER CASE, lower case, camelCase, PascalCase, snake_case, kebab-case, and Title Case instantly online. Free case conversion tool. No signup.",
    openingParagraph:
      "Case Converter transforms any text between all common naming conventions and text cases — UPPER CASE and lower case for quick text formatting, camelCase for JavaScript variables, PascalCase for class names, snake_case for Python and database columns, kebab-case for CSS and URLs, CONSTANT_CASE for environment variables, and Title Case for headings. Paste a phrase and toggle between all formats in one click. Runs entirely in your browser.",
  },

  "word-counter": {
    title: "Word Counter — Count Words, Characters & Reading Time",
    metaDescription:
      "Count words, characters, sentences, and paragraphs online. Shows reading time and speaking time estimate. Instant. No signup, 100% in your browser.",
    openingParagraph:
      "Word Counter analyses any text and reports word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time at an average 200 words per minute. Useful for checking essay length, social media character limits, SEO meta description length, and speech duration. Paste your text and all stats update in real time. Runs entirely in your browser.",
  },

  "slug-generator": {
    title: "Slug Generator — URL-Friendly Slugs Online",
    metaDescription:
      "Generate URL-friendly slugs from any text — lowercase, hyphens, accent removal, no special characters. For blog posts, product URLs, IDs. No signup, browser-only.",
    openingParagraph:
      "Slug Generator converts any text to a clean URL-friendly slug by lowercasing, replacing spaces with hyphens, removing special characters and accents, and collapsing multiple hyphens to one. Handles accented characters (é→e, ü→u) for multilingual inputs. Useful for blog post permalinks, product page URLs, database record IDs, and Git branch names. Runs entirely in your browser.",
  },

  "lorem-ipsum": {
    title: "Lorem Ipsum Generator — Placeholder Text Free",
    metaDescription:
      "Generate Lorem Ipsum placeholder text online — choose paragraphs, sentences, or words. Classic or randomised variant. Copy instantly. No signup, browser-only.",
    openingParagraph:
      "Lorem Ipsum Generator creates placeholder text for mockups, wireframes, and design prototypes in seconds. Choose how many paragraphs, sentences, or individual words you need and copy the classical Lorem Ipsum text or a randomised variant. Useful for filling UI layouts before real content is ready, testing typography, and seeding databases. Runs entirely in your browser.",
  },

  "line-sorter": {
    title: "Line Sorter — Sort, Deduplicate & Shuffle Lines Online",
    metaDescription:
      "Sort lines A–Z or Z–A, reverse order, remove duplicates, shuffle randomly, or number lines online. Instant. No signup, 100% in your browser.",
    openingParagraph:
      "Line Sorter processes any block of text line by line — sort alphabetically ascending or descending, reverse the current order, remove duplicate lines, shuffle randomly, or add sequential line numbers. Handles any plain-text list: file paths, names, keywords, CSV rows, or log lines. Paste your list and the result updates instantly. Runs entirely in your browser with no data sent anywhere.",
  },

  "find-replace": {
    title: "Find and Replace Online — Like Word's Ctrl+H, with Regex",
    metaDescription:
      "Find and replace text online — works like Word's Ctrl+H in your browser. Plain text or regex mode, case-sensitive toggle, replace all or first match. No signup.",
    openingParagraph:
      "Find & Replace works like Ctrl+H in Word or Notepad but runs entirely in your browser — no software needed. Search any pasted text for a plain string or regular expression and replace matches with your substitution text. Toggle case-sensitivity, replace the first match or all occurrences, and preview the result before copying. Useful for bulk-editing config files, renaming variables in a pasted code block, and normalising text data.",
  },

  "whitespace-normalizer": {
    title: "Whitespace Normalizer — Clean Up Text Online",
    metaDescription:
      "Trim trailing spaces, collapse multiple spaces, remove blank lines, and normalise line endings online. Clean up copied text instantly. No signup, browser-only.",
    openingParagraph:
      "Whitespace Normalizer cleans up messy text by trimming leading and trailing spaces from each line, collapsing multiple consecutive spaces to one, removing blank lines, and normalising Windows CRLF and mixed line endings to Unix LF. Paste text copied from PDFs, web pages, or legacy tools and get consistently formatted output in one click. Runs entirely in your browser.",
  },

  "markdown-table-generator": {
    title: "Markdown Table Generator: CSV to Markdown Table",
    metaDescription:
      "Turn CSV, TSV or pipe-separated rows into an aligned GitHub Markdown table. Left, center or right alignment. Free, no signup, runs in your browser.",
    openingParagraph:
      "Markdown Table Generator converts rows you copy from a spreadsheet or CSV file into a clean, aligned Markdown table. Paste the data with a header row, pick left, center or right alignment, and copy the result into a README, pull request or documentation page. Tabs, commas and quoted cells are handled, and pipe characters inside cells are escaped for you.",
  },

  "extract-emails-urls": {
    title: "Extract Emails, URLs and IPs from Text Online",
    metaDescription:
      "Pull email addresses, http and https links or IPv4 addresses out of any pasted text. Duplicates removed, one result per line. Free, no signup, in your browser.",
    openingParagraph:
      "Email, URL and IP Extractor scans pasted text and lists every email address, web link or IPv4 address it finds, one per line, with duplicates removed and the original order kept. Use it on log files, exported pages, meeting notes or support threads when you need a clean list. The text stays in your browser while the tool reads it.",
  },

  "px-to-rem": {
    title: "PX to REM Converter: Pixels to rem and Back",
    metaDescription:
      "Convert CSS pixels to rem and rem or em back to pixels. Set your own root font size, convert many values at once. Free, no signup, runs in your browser.",
    openingParagraph:
      "PX to REM Converter turns CSS pixel values into rem and rem or em values back into pixels. Paste one value per line, such as 24px or 1.5rem. The root font size defaults to 16px, and you can change it with a first line like base=10. Use it when you move a design from pixel sizes to scalable units, or when you need to check what a rem value comes to.",
  },

  "string-reverse": {
    title: "String Reverse — Reverse Any Text Online",
    metaDescription:
      "Reverse any string online — character by character with full Unicode and emoji support. Optionally reverse line order. No signup, 100% in your browser.",
    openingParagraph:
      "String Reverse reverses any text character by character, preserving full Unicode including emoji and combined characters. Toggle between reversing characters within each line and reversing the order of lines. Useful for checking palindromes, manipulating encoded strings, and quick text experiments. Runs entirely in your browser — no data is sent to any server.",
  },

  "markdown-to-html": {
    title: "Markdown to HTML Converter — Free Online Tool",
    metaDescription:
      "Convert Markdown to HTML online with GitHub Flavored Markdown: tables, task lists, strikethrough, fenced code blocks and auto-linked URLs. Copy the HTML output. No signup, 100% in your browser.",
    openingParagraph:
      "Markdown to HTML converts a Markdown document to HTML in your browser: headings, bold, italic, inline code, links and bullet lists, plus tables with per-column alignment, task lists with checked and unchecked boxes, strikethrough, fenced code blocks tagged with their language, and bare URLs turned into links. Copy the raw HTML output for pasting into CMS platforms, email templates, or static site generators.",
  },

  "html-to-markdown": {
    title: "HTML to Markdown Converter — Free Online Tool",
    metaDescription:
      "Convert HTML to Markdown online — headings, lists, links, bold, italic, code blocks preserved. Clean output. No signup, 100% in your browser.",
    openingParagraph:
      "HTML to Markdown converts any HTML document or fragment back to clean Markdown — preserving headings, bold, italic, inline code, fenced code blocks, ordered and unordered lists, links, images, and blockquotes. Useful for migrating content from HTML-based CMS platforms to Markdown-based documentation systems. Paste HTML and get ready-to-edit Markdown in seconds. Runs in your browser.",
  },

  "html-to-text": {
    title: "HTML to Plain Text — Strip HTML Tags Online",
    metaDescription:
      "Strip all HTML tags from any HTML document online and get clean readable plain text. Preserves paragraph breaks. No signup, 100% in your browser.",
    openingParagraph:
      "HTML to Plain Text removes all HTML tags, attributes, and comments from any HTML document, leaving only the readable text content. Block elements are converted to line breaks to preserve text flow. Useful for extracting readable content from emails, web scraping output, CMS exports, and email template HTML. Paste HTML and copy clean text in one click. Runs entirely in your browser.",
  },

  "strip-markdown": {
    title: "Strip Markdown — Remove Text Formatting Online Free",
    metaDescription:
      "Remove Markdown text formatting online — strip headers, bold, italic, links, code blocks, and lists to get clean plain text instantly. No signup, 100% in your browser.",
    openingParagraph:
      "Strip Markdown removes all Markdown and text formatting syntax from any document — headings (#), bold (**), italic (*_), links, images, inline code, fenced code blocks, blockquotes, and list markers — leaving only the plain text content. Use it to remove formatting before pasting into tools that don't support Markdown, extract readable text for word count or SEO meta descriptions, or feed clean text to search indexes. Runs entirely in your browser.",
  },

  "unicode-checker": {
    title: "Unicode Checker — Inspect Characters & Codepoints (Free)",
    metaDescription:
      "Inspect every character: Unicode codepoint, name, category, script, UTF-8 bytes, HTML entity. Detects invisible and dangerous characters. No signup, browser-only.",
    openingParagraph:
      "Unicode Checker breaks any string into individual characters and shows each one's Unicode codepoint (U+xxxx), official name, general category, script, UTF-8 byte sequence, and HTML entity. It highlights invisible characters (zero-width space, soft hyphen, directional marks), homoglyph lookalikes, and unexpected scripts — essential for security auditing and debugging encoding issues.",
  },

  "notepad-plus-plus": {
    title: "Notepad++ Editor Online — Multi-Tab Text Editor Free",
    metaDescription:
      "Notepad++-style editor in your browser — multi-tab, syntax highlighting, find/replace, go to line, download, print, vault save, compare tabs. Session restore. No signup.",
    openingParagraph:
      "Notepad++ Editor replicates the core Notepad++ experience in your browser: multiple document tabs, 30+ syntax highlighting modes, split editor, side panels (documents, outline, bookmarks, character map), macro record/playback, named sessions, line numbers, minimap, word wrap, find and replace, go to line, UTF-8/UTF-16 encoding on save, EOL conversion (LF/CRLF), text transforms, download, print, share via URL, compare two tabs in Text Diff, and save drafts to your local DevBench vault. Open the full workspace at /notepad or use this compact tool page. Your session auto-restores from this device — nothing is uploaded to a server.",
  },

  "fancy-text": {
    title: "Fancy Text Generator — Bold, Italic & Stylish Fonts",
    metaDescription:
      "Turn plain text into bold, italic, script, monospace and 15+ fancy Unicode styles. Copy stylish text for Instagram, Discord and WhatsApp — free, no signup.",
    openingParagraph:
      "Fancy Text Generator converts ordinary words into eye-catching Unicode styles — bold, italic, bold italic, script, monospace, fullwidth, small caps, circled, squared, strikethrough, underlined, superscript, subscript and upside-down. Type or paste any text and every style previews live side by side, so you can compare them instantly before copying the one you like. It works for Instagram bios, Discord usernames, WhatsApp messages, gaming tags and social posts, runs entirely in your browser, and never loses emoji or non-Latin characters.",
  },
};
