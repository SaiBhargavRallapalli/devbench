export interface ToolExtraContent {
  howTo: string[];
  example: { input: string; output: string; caption: string };
  notes: string[];
}

/**
 * Hand-written how-to, worked example and edge cases per tool.
 * Every example output below was produced by the real engine in src/lib/engines.
 */
export const TOOL_EXTRA_CONTENT: Record<string, ToolExtraContent> = {
  "csv-to-json": {
    "howTo": [
      "Paste CSV into the input panel. The first row is read as the header and becomes the JSON keys.",
      "Run the conversion. Each following row becomes one object in a JSON array.",
      "Copy the result or download it as a .json file.",
      "If a key looks wrong, check that your file uses commas as separators and that the header row has no stray spaces."
    ],
    "example": {
      "input": "name,age,active\nAda,36,true\nLin,29,false",
      "output": "[\n  {\n    \"name\": \"Ada\",\n    \"age\": \"36\",\n    \"active\": \"true\"\n  },\n  {\n    \"name\": \"Lin\",\n    \"age\": \"29\",\n    \"active\": \"false\"\n  }\n]",
      "caption": "Every value comes out as a JSON string, including numbers and true/false. Convert types in your own code after parsing if you need real numbers or booleans."
    },
    "notes": [
      "The separator is a comma. Semicolon, tab and pipe separated files are not auto-detected, so the whole header line becomes a single key. Convert those files to commas first, or use the TSV to JSON tool for tab-separated data.",
      "Quoted fields work: a field wrapped in double quotes can contain commas, and a doubled quote inside it is read as one quote character.",
      "Quoted fields that span several lines are not supported. A line break inside quotes starts a new row, so strip embedded newlines first.",
      "Empty cells become empty strings, and a row with fewer cells than the header gets empty strings for the missing columns."
    ]
  },
  "json-to-csv": {
    "howTo": [
      "Paste a JSON array of objects into the input panel.",
      "Run the conversion. The keys become the header row and each object becomes one CSV row.",
      "Copy the CSV or download it, then open it in Excel, Google Sheets or any spreadsheet tool.",
      "If you see an error, check that the top level of your JSON is an array, not a single object."
    ],
    "example": {
      "input": "[{\"id\":1,\"name\":\"Ada, L.\",\"tags\":[\"a\",\"b\"]},{\"id\":2,\"name\":\"Lin\"}]",
      "output": "\"id\",\"name\",\"tags\"\n\"1\",\"Ada, L.\",\"[\"\"a\"\",\"\"b\"\"]\"\n\"2\",\"Lin\",",
      "caption": "Every value is wrapped in double quotes, so the comma inside Ada, L. stays in its own cell. The nested array is written as JSON text in one cell."
    },
    "notes": [
      "The input must be an array of objects. A single object is rejected with the message that JSON must be an array of objects.",
      "Nested arrays and objects are not flattened into extra columns. They are written as JSON text inside one cell, so flatten your data first if you want one column per nested field.",
      "A key that is missing from some objects leaves an empty cell in those rows.",
      "Quote characters inside values are doubled, which is the standard CSV escape that Excel and Sheets read back correctly."
    ]
  },
  "json-to-tsv": {
    "howTo": [
      "Paste a JSON array of objects into the input panel.",
      "Run the conversion to get a header row and one tab-separated line per object.",
      "Copy the output and paste it straight into a spreadsheet. Tabs map to cells, so no import wizard is needed."
    ],
    "example": {
      "input": "[{\"id\":1,\"name\":\"Ada\"},{\"id\":2,\"name\":\"Lin\"}]",
      "output": "id\tname\n1\tAda\n2\tLin",
      "caption": "Values are not quoted. Tab separated text pastes cleanly into Google Sheets and Excel as separate columns."
    },
    "notes": [
      "Use TSV instead of CSV when your values contain commas, because a tab is rarely part of normal text.",
      "The input must be an array of objects, the same rule as the JSON to CSV tool.",
      "Values that contain a tab character will shift columns, so clean those first."
    ]
  },
  "tsv-to-json": {
    "howTo": [
      "Paste tab separated text into the input panel. Copying a range of cells from a spreadsheet gives you exactly this format.",
      "Run the conversion. The first line is read as the header.",
      "Copy or download the JSON array."
    ],
    "example": {
      "input": "id\tname\n1\tAda\n2\tLin",
      "output": "[\n  {\n    \"id\": \"1\",\n    \"name\": \"Ada\"\n  },\n  {\n    \"id\": \"2\",\n    \"name\": \"Lin\"\n  }\n]",
      "caption": "Values stay as strings. Numbers such as 1 come out as the string \"1\"."
    },
    "notes": [
      "Only tabs split columns. If your text is separated by spaces or commas the whole line becomes one key.",
      "Spreadsheets add a tab for each cell, so an empty cell at the end of a row still counts as a column.",
      "Convert types in your own code after parsing if you need numbers or booleans."
    ]
  },
  "xml-to-json": {
    "howTo": [
      "Paste an XML document into the input panel.",
      "Run the conversion to get the same data as JSON.",
      "Copy the result, or download it as a .json file."
    ],
    "example": {
      "input": "<user id=\"7\"><name>Ada</name><tag>a</tag><tag>b</tag></user>",
      "output": "{\n  \"@id\": \"7\",\n  \"name\": \"Ada\",\n  \"tag\": [\n    \"a\",\n    \"b\"\n  ]\n}",
      "caption": "Attributes get an @ prefix, and repeated child elements with the same name become an array."
    },
    "notes": [
      "An element that appears once is a plain value, but the same element appearing twice becomes an array. Code that reads the result should handle both shapes.",
      "Attribute names start with @ so they never clash with child element names.",
      "The XML must be well formed. A missing closing tag or an unescaped ampersand produces a parse error."
    ]
  },
  "json-to-xml": {
    "howTo": [
      "Paste a JSON object into the input panel.",
      "Run the conversion to get an XML document with an XML declaration and a root element.",
      "Copy or download the result."
    ],
    "example": {
      "input": "{\"user\":{\"name\":\"Ada\",\"tags\":[\"a\",\"b\"]}}",
      "output": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<root>\n  <user>\n    <name>Ada</name>\n    <item>a</item>\n    <item>b</item>\n  </user>\n</root>",
      "caption": "The output is wrapped in a root element, and the items of an array are written as item elements."
    },
    "notes": [
      "JSON has no root element, so one is added. Rename it in the output if your consumer expects a specific name.",
      "Array entries become item elements because XML has no array type.",
      "Check the output against the schema your target system expects. Different systems model lists and attributes in different ways."
    ]
  },
  "string-reverse": {
    "howTo": [
      "Type or paste text into the input panel.",
      "Run the tool to get the characters in reverse order.",
      "Copy the result."
    ],
    "example": {
      "input": "Hello, 世界",
      "output": "界世 ,olleH",
      "caption": "The comma and space move too, because every character is reversed, not every word."
    },
    "notes": [
      "Reversing the characters is different from reversing the word order. To reverse only the words, split on spaces in your own code.",
      "Letters from other scripts such as 世界 reverse correctly.",
      "Combining marks and some emoji are made of several code points, so reversing them can detach an accent from its letter."
    ]
  },
  "slug-generator": {
    "howTo": [
      "Type or paste a title into the input panel.",
      "Run the tool to get a lowercase, hyphenated slug.",
      "Copy the slug into your URL, file name or CMS field."
    ],
    "example": {
      "input": "Café Crème: 10 Tips & Tricks!",
      "output": "caf-crme-10-tips-tricks",
      "caption": "Punctuation is removed and spaces become hyphens. Accented letters such as é are dropped rather than converted to e."
    },
    "notes": [
      "Characters outside a to z and 0 to 9 are removed, so accented and non-Latin letters disappear. If your title relies on them, replace them with plain letters before you run the tool.",
      "Short slugs usually read better in search results. Remove filler words such as a, the and of by hand when the title is long.",
      "Do not change a slug after the page is live unless you add a redirect, or old links and search rankings will break."
    ]
  },
  "morse-code": {
    "howTo": [
      "Type or paste text into the input panel.",
      "Run the tool to get dots and dashes. Letters are separated by a space and words by a slash.",
      "Copy the result."
    ],
    "example": {
      "input": "SOS HELP",
      "output": "... --- ... / .... . .-.. .--.",
      "caption": "SOS is three dots, three dashes, three dots. The slash marks the gap between the two words."
    },
    "notes": [
      "Case does not matter, so sos and SOS give the same result.",
      "Letters, digits and common punctuation are encoded. Characters outside that set, such as accented letters, are left out of the output.",
      "To read Morse back, the dots, dashes, spaces and slashes must follow the same pattern as the output above."
    ]
  },
  "roman-numerals": {
    "howTo": [
      "Type a whole number to convert it to Roman numerals, or type Roman numerals to convert them to a number.",
      "The tool decides the direction from what you type: digits only are treated as a number.",
      "Copy the result."
    ],
    "example": {
      "input": "1994",
      "output": "MCMXCIV",
      "caption": "1994 is 1000 (M) plus 900 (CM) plus 90 (XC) plus 4 (IV). Typing MCMXCIV returns 1994."
    },
    "notes": [
      "The supported range is 1 to 3999. Standard Roman numerals have no symbol for 5000 or zero, so numbers outside the range return an error.",
      "Subtractive pairs such as IV for 4, IX for 9, XL for 40 and CM for 900 are used, so 4 is IV and not IIII.",
      "Input is read in upper case, so typing mcmxciv works too."
    ]
  },
  "byte-converter": {
    "howTo": [
      "Enter a number and choose its unit.",
      "The tool shows the same size in bytes, KB, MB, GB, TB and PB.",
      "Copy the line you need."
    ],
    "example": {
      "input": "1.5 GB",
      "output": "B:  1,610,612,736\nKB:  1,572,864\nMB:  1,536\nGB:  1.5\nTB:  1.46e-3\nPB:  1.43e-6",
      "caption": "1.5 GB is 1,610,612,736 bytes, because each step is a factor of 1,024."
    },
    "notes": [
      "Units step by 1,024, not 1,000. Drive makers and some operating systems use 1,000, so a 500 GB drive can show as about 465 GB on a system that counts in 1,024.",
      "Very small or very large values switch to scientific notation, such as 1.46e-3 TB.",
      "Use this when you are checking upload limits, storage quotas or file size budgets."
    ]
  },
  "percentage-calc": {
    "howTo": [
      "Type one question per line, in one of three forms: 15% of 240, 15 is what % of 60, or two numbers such as 50 80 to get the percent change.",
      "Run the tool to see one answer line per question.",
      "Change the numbers and run again, or add more lines to calculate several cases at once."
    ],
    "example": {
      "input": "15% of 240\n15 is what % of 60\n50 80",
      "output": "15% of 240 = 36\n15 is 25.00% of 60\n50 → 80: 60.00% change",
      "caption": "15% of 240 is 240 times 0.15, which is 36. 15 out of 60 is 25 percent. Going from 50 to 80 is a 60 percent increase."
    },
    "notes": [
      "To find a percentage of a number, multiply the number by the percentage divided by 100.",
      "With two plain numbers, the first is the starting value and the second is the new value. A negative result means a decrease.",
      "A line the tool cannot read returns a message saying it could not parse that line.",
      "Round at the end, not before, so small errors do not pile up."
    ]
  },
  "duration-converter": {
    "howTo": [
      "Enter a number of seconds.",
      "The tool shows the time as HH:MM:SS with a plain-language breakdown, plus totals in seconds, minutes, hours and days.",
      "Copy the line you need."
    ],
    "example": {
      "input": "5400",
      "output": "HH:MM:SS:   01:30:00\nBreakdown:   1 hour, 30 minutes\n\nTotal seconds:      5,400\nTotal minutes:      90.00\nTotal hours:        1.5000\nTotal days:         0.062500",
      "caption": "5,400 seconds is exactly 1 hour 30 minutes."
    },
    "notes": [
      "The input is in seconds. To convert minutes, multiply by 60 first.",
      "This is useful for video lengths, timeouts, cache TTLs and cron intervals.",
      "A day is counted as 24 hours, so the result ignores daylight saving changes."
    ]
  },
  "aspect-ratio": {
    "howTo": [
      "Enter the width and height, for example 1920x1080.",
      "The tool shows the reduced ratio, the decimal value and the closest common ratio.",
      "Use the ratio to size images, video or CSS boxes."
    ],
    "example": {
      "input": "1920x1080",
      "output": "Dimensions:     1920 × 1080\nAspect Ratio:   16:9\nDecimal:        1.7778\nClosest Common: 16:9",
      "caption": "1920 and 1080 both divide by 120, which leaves 16 and 9."
    },
    "notes": [
      "You can separate the numbers with x, a colon, a comma or a space.",
      "To scale to a new width, multiply the new width by height divided by width. For 1280 wide at 16:9 the height is 720.",
      "The closest common ratio helps when your size is a little off, for example 1366x768, which is close to 16:9 but not exact."
    ]
  },
  "html-to-text": {
    "howTo": [
      "Paste HTML into the input panel.",
      "Run the tool to remove the tags and keep the visible text.",
      "Copy the plain text."
    ],
    "example": {
      "input": "<h1>Hi</h1><p>A <b>bold</b> <a href='x'>link</a></p><ul><li>one</li></ul>",
      "output": "Hi\nA bold link\none",
      "caption": "Tags are removed and block elements such as headings, paragraphs and list items each start on a new line."
    },
    "notes": [
      "Link addresses are dropped. Only the link text stays.",
      "Use this to pull readable text out of an email template or scraped page, for example to count words or to write a plain-text email version.",
      "Scripts and styles should not be pasted in, because their contents are not text for readers."
    ]
  },
  "strip-markdown": {
    "howTo": [
      "Paste Markdown into the input panel.",
      "Run the tool to remove the formatting symbols.",
      "Copy the plain text."
    ],
    "example": {
      "input": "# Title\n**bold** and [link](https://x.com)\n- item\n`code`",
      "output": "Title\nbold and link\nitem\ncode",
      "caption": "The heading mark, bold markers, link address, list dash and backticks are removed. The words stay."
    },
    "notes": [
      "The words inside bold, links and code are kept. Only the symbols and link addresses are removed.",
      "Use it to prepare a meta description or a plain-text preview from a Markdown file.",
      "Check the result when your text has tables or nested lists, because the layout of those can change."
    ]
  },
  "json-to-typescript": {
    "howTo": [
      "Paste a JSON object into the input panel.",
      "Run the tool to get TypeScript interfaces.",
      "Copy them into your project and rename the Root interface."
    ],
    "example": {
      "input": "{\"id\":1,\"name\":\"Ada\",\"tags\":[\"a\"],\"profile\":{\"age\":36,\"admin\":false},\"nick\":null}",
      "output": "interface Profile {\n  age: number;\n  admin: boolean;\n}\n\ninterface Root {\n  id: number;\n  name: string;\n  tags: string[];\n  profile: Profile;\n  nick: null;\n}",
      "caption": "The nested profile object gets its own interface, and the array of strings becomes string[]."
    },
    "notes": [
      "The types come from one sample. A field that is null in the sample is typed as null, so widen it by hand, for example string | null, if other responses can have a value.",
      "Fields that are sometimes missing need a question mark, which a single sample cannot show.",
      "Treat the output as a starting point, and compare it with the API documentation."
    ]
  },
  "whitespace-normalizer": {
      "howTo": [
          "Paste the text you want to clean into the input panel.",
          "Pick a mode: Collapse spaces, Trim lines, Remove blank lines, Single space between words, or All normalizations.",
          "Run the tool and copy the cleaned text.",
          "Start with All normalizations for pasted text from PDFs or emails. Use a single mode when you only want one kind of change."
      ],
      "example": {
          "input": "  hello    world  \n\n\n   second   line\t \n",
          "output": "hello world\nsecond line",
          "caption": "The All normalizations mode trims each line, drops empty lines and collapses runs of spaces into one."
      },
      "notes": [
          "Collapse spaces only touches runs of two or more plain spaces. It leaves line breaks and tabs alone.",
          "Trim lines removes spaces at the start and end of each line but keeps the blank lines.",
          "Single space between words turns every run of whitespace, including line breaks and tabs, into one space. The result is a single line.",
          "Source code and Markdown rely on indentation, so run this on code only if you want the indentation gone."
      ]
  },
  "curl-formatter": {
      "howTo": [
          "Paste a cURL command, including ones copied from browser DevTools with line continuations.",
          "Choose a layout: Multi-line for readable shell output, or Single line for a compact command.",
          "Run the tool and copy the result into a terminal, a README or a ticket.",
          "Check any secrets in headers before you share the output."
      ],
      "example": {
          "input": "curl   -X POST https://api.example.com/v1/users -H 'Content-Type: application/json' -H 'Authorization: Bearer TOKEN' -d '{\"name\":\"Ada\"}'",
          "output": "curl \\\n  -X \\\n  POST \\\n  -H \\\n  'Content-Type: application/json' \\\n  -H \\\n  'Authorization: Bearer TOKEN' \\\n  --data-raw \\\n  '{\"name\":\"Ada\"}' \\\n  'https://api.example.com/v1/users'",
          "caption": "Each flag and value goes on its own line, the -d flag is written as --data-raw, and the URL moves to the end."
      },
      "notes": [
          "The tool formats the text only. It does not send any request.",
          "Extra spaces are removed and values are re-quoted so the command can be pasted into a POSIX shell.",
          "Single line mode keeps the same flags and quoting but joins them with spaces.",
          "Replace tokens and passwords with placeholders before you post a command in public."
      ]
  },
  "lorem-ipsum": {
      "howTo": [
          "Set how many items you want and choose paragraphs, sentences or words.",
          "Run the generator.",
          "Copy the placeholder text into your design or template.",
          "Replace it with real copy before you publish."
      ],
      "example": {
          "input": "1 sentence",
          "output": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
          "caption": "Words and sentences always start from the classic opening, so the same settings give the same text."
      },
      "notes": [
          "The generator caps the count at 50.",
          "Output is deterministic. It cycles through a fixed word and sentence list, so it is not random.",
          "Paragraphs contain between four and six sentences.",
          "Placeholder text left on a live page can look like unfinished content, so remove it before launch."
      ]
  },
  "html-to-markdown": {
      "howTo": [
          "Paste an HTML snippet into the input panel.",
          "Run the conversion.",
          "Copy the Markdown into your README, docs or static site.",
          "Read the result once, because complex HTML such as tables and nested lists is not fully converted."
      ],
      "example": {
          "input": "<h2>Hi</h2>\n<p>A <b>bold</b> <a href=\"https://x.com\">link</a></p>\n<ul><li>one</li><li>two</li></ul>",
          "output": "## Hi\n\nA **bold** [link](https://x.com)\n\n- one\n- two",
          "caption": "Headings, paragraphs and list items each land on their own line."
      },
      "notes": [
          "Supported: headings h1 to h6, bold, italic, inline code, pre blocks as fenced code, links, images, blockquotes, ordered and unordered lists, line breaks and horizontal rules.",
          "Script and style blocks are removed.",
          "Tables, nested lists and other tags are stripped to their text, so check those parts by hand.",
          "Common entities such as &amp; and &lt; are decoded."
      ]
  },
  "image-resizer": {
      "howTo": [
          "Choose a PNG, JPEG or WebP image from your device.",
          "Enter a width or a height. With Lock aspect ratio on, the other side updates for you.",
          "Pick the output format. For JPEG and WebP you can also set the quality.",
          "Download the resized image."
      ],
      "example": {
          "input": "1600 x 900 px photo, width set to 800",
          "output": "800 x 450 px",
          "caption": "With the aspect ratio locked, the height is the new width divided by the original ratio, rounded to the nearest pixel."
      },
      "notes": [
          "Width and height accept values from 1 to 16000 pixels.",
          "PNG output is lossless. The quality setting only applies to JPEG and WebP.",
          "Making an image much larger than the original cannot add detail, so it will look soft.",
          "The image is processed in your browser."
      ]
  },
  "currency-converter": {
      "howTo": [
          "Enter an amount.",
          "Choose the currency to convert from and the currency to convert to.",
          "The result updates after a short pause and shows the date of the rate.",
          "Check the rate date before using the number for anything that matters."
      ],
      "example": {
          "input": "100 USD to EUR",
          "output": "The converted amount in EUR, with the date of the rate",
          "caption": "The amount depends on the day's published rate, so this page does not show a fixed number."
      },
      "notes": [
          "Rates come from the Frankfurter API, which republishes European Central Bank reference rates. The tool sends your amount and currency pair to that service.",
          "ECB reference rates are published once per working day, so they are not live market prices.",
          "Banks and card providers add a margin, so the amount you actually receive will differ.",
          "If the request fails, the tool shows an error. Try again or pick another currency."
      ]
  },
  "world-clock": {
      "howTo": [
          "Leave the input empty to see the current time, or enter an ISO date and time such as 2026-12-01T09:00:00Z.",
          "Run the tool.",
          "Read the time in each listed city zone.",
          "Use an explicit offset or Z in your input so the starting time is clear."
      ],
      "example": {
          "input": "2026-12-01T09:00:00Z",
          "output": "UTC, America/New_York, Europe/London, Asia/Kolkata and 10 more zones, each with weekday, date and time",
          "caption": "One moment in time is shown in 14 zones, including Kolkata at UTC+5:30."
      },
      "notes": [
          "The zones are UTC, New York, Chicago, Denver, Los Angeles, London, Paris, Berlin, Tokyo, Shanghai, Kolkata, Dubai, Sydney and Auckland.",
          "Daylight saving time is applied for the date you enter, using your browser's time zone data.",
          "An input without an offset is read in your browser's own time zone.",
          "An invalid date shows an error instead of a list."
      ]
  },
  "gradient-generator": {
      "howTo": [
          "Pick the start and end colors.",
          "Move the angle slider to change the direction.",
          "Watch the preview update.",
          "Copy the CSS line and paste it into your stylesheet."
      ],
      "example": {
          "input": "Angle 135, colors #6366f1 and #ec4899",
          "output": "background: linear-gradient(135deg, #6366f1, #ec4899);",
          "caption": "This is the CSS the tool copies for its default settings."
      },
      "notes": [
          "The generator builds a two-color linear gradient.",
          "Angle 0 points up, 90 points right, 180 points down.",
          "Keep enough contrast between a gradient background and any text on top of it.",
          "Add more color stops by hand in the copied CSS if you need them."
      ]
  },
  "base64-image": {
      "howTo": [
          "On the Encode tab, drop an image or choose a file.",
          "Copy the data URI or the raw Base64 string.",
          "On the Decode tab, paste a Base64 string or data URI to see the image.",
          "Use the data URI directly in an img src or a CSS url()."
      ],
      "example": {
          "input": "A small PNG file",
          "output": "data:image/png;base64,iVBORw0KGgo...",
          "caption": "A data URI starts with the media type, then the Base64 text of the file."
      },
      "notes": [
          "Base64 makes the data about one third larger than the file.",
          "Data URIs suit small icons. Large images are better served as normal files.",
          "Encoding and decoding happen in your browser.",
          "A pasted string that is not valid Base64 shows an error."
      ]
  },
  "markdown-table-generator": {
      "howTo": [
          "Copy cells from a spreadsheet, or paste CSV text, into the input. Put the header row first.",
          "Choose left, center or right alignment.",
          "Run the tool and copy the Markdown table.",
          "Paste it into a README, issue, pull request or docs page and check the preview."
      ],
      "example": {
          "input": "name,role\nAda,Engineer\nLin,PM",
          "output": "| name | role     |\n| ---- | -------- |\n| Ada  | Engineer |\n| Lin  | PM       |",
          "caption": "Columns are padded to the widest cell so the table is easy to read in plain text as well as when rendered."
      },
      "notes": [
          "The first row is always the header.",
          "Quoted cells can contain commas. A pipe inside a cell is escaped so it does not split the column.",
          "Standard Markdown has no merged cells and no line breaks inside a cell.",
          "Alignment only affects how renderers show the column. The text padding stays the same."
      ]
  },
  "jsonl-converter": {
      "howTo": [
          "Paste a JSON array to get JSON Lines, or paste JSON Lines to get an array.",
          "Run the tool.",
          "Copy the result into your file, import job or pipeline.",
          "If you see an error, fix the line number it names and run again."
      ],
      "example": {
          "input": "[{\"id\":1,\"ok\":true},{\"id\":2,\"ok\":false}]",
          "output": "{\"id\":1,\"ok\":true}\n{\"id\":2,\"ok\":false}",
          "caption": "Each array item becomes one compact line. Pasting that output back gives the formatted array again."
      },
      "notes": [
          "Each output line is compact JSON with no extra spaces.",
          "Blank lines in JSON Lines input are skipped.",
          "A top-level value that is not an array is only accepted as JSON Lines input, so wrap a single object in square brackets first if you want one line.",
          "Very large files are better converted with a command line tool such as jq, because the page holds everything in memory."
      ]
  },
  "extract-emails-urls": {
      "howTo": [
          "Paste the text you want to search into the input.",
          "Choose what to find: email addresses, web links or IPv4 addresses.",
          "Run the tool.",
          "Copy the list. Each item appears once, one per line."
      ],
      "example": {
          "input": "Mail ada@example.com or <lin@mail.example.org>. Again: ada@example.com",
          "output": "ada@example.com\nlin@mail.example.org",
          "caption": "The repeated address is listed once, and the brackets and the final full stop are not part of the results."
      },
      "notes": [
          "Links must start with http:// or https://. Text such as www.example.com without a scheme is not matched.",
          "IPv4 addresses are checked so each part is between 0 and 255. A value like 300.1.1.1 is skipped.",
          "The tool checks the shape of the text only. It does not verify that an address or site exists.",
          "If nothing is found, the tool says so instead of returning an empty box."
      ]
  },
  "px-to-rem": {
      "howTo": [
          "Type or paste one value per line, for example 24px or 1.5rem.",
          "Optional: add base=10 as the first line if your root font size is not 16px.",
          "Run the tool.",
          "Copy the converted values into your stylesheet."
      ],
      "example": {
          "input": "24px\n1.5rem\n10",
          "output": "24px = 1.5rem\n1.5rem = 24px\n10px = 0.625rem",
          "caption": "With the default root size of 16px, pixel values are divided by 16 and rem values are multiplied by 16. A number with no unit counts as pixels."
      },
      "notes": [
          "The default root font size is 16px, which is the browser default. If your CSS sets a different font size on the html element, use that value in the base line.",
          "Negative and decimal values work. Results are rounded to four decimals.",
          "em values are converted as if the parent font size equals the base. In real CSS, em follows the parent element.",
          "Media queries use the browser default size, not the root size set in your CSS, so check those separately."
      ]
  }
};
