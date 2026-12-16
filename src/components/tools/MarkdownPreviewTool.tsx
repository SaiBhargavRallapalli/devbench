"use client";

import { useMemo, useState } from "react";
import { Eye, Code2, ArrowLeftRight } from "lucide-react";
import ToolPageHero from "@/components/tools/ToolPageHero";
import type { Tool } from "@/lib/tools-registry";
import * as engines from "@/lib/tool-engines";

const DEFAULT_MARKDOWN = `# Markdown Preview

Write **Markdown** on the left — see the rendered output on the right, live.

## Formatting

- **Bold** and *italic*
- \`inline code\` and ~~strikethrough~~
- [A link](https://example.com) and a bare one: https://www.devbench.co.in

## Code

\`\`\`js
const answer = 42;
\`\`\`

## Table

| Feature | Renders |
| --- | --- |
| Tables | yes |
| Task lists | yes |

## Task list

- [x] Write Markdown
- [ ] Ship something
`;

type View = "split" | "edit" | "preview";

export default function MarkdownPreviewTool({ tool }: { tool: Tool }) {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const [view, setView] = useState<View>("split");

  const rendered = useMemo(() => {
    const result = engines.markdownToHtml(markdown);
    return typeof result === "string" ? result : result.output;
  }, [markdown]);

  const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const lines = markdown ? markdown.split("\n").length : 0;

  return (
    <div className="min-h-screen bg-background">
      <ToolPageHero tool={tool} />
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex rounded-lg border border-border overflow-hidden text-sm font-medium">
            {(["split", "edit", "preview"] as View[]).map((v) => {
              const icons: Record<View, React.ElementType> = {
                split: ArrowLeftRight,
                edit: Code2,
                preview: Eye,
              };
              const Icon = icons[v];
              return (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 capitalize transition-colors ${
                    view === v
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {v}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-muted-foreground ml-auto">
            {words} words · {lines} lines · {markdown.length} chars
          </span>
        </div>

        {/* Panels */}
        <div
          className={`grid gap-4 h-[660px] ${
            view === "split" ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
          {(view === "split" || view === "edit") && (
            <div className="flex flex-col rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <Code2 className="w-3.5 h-3.5" />
                Markdown
              </div>
              <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="flex-1 p-4 font-mono text-sm bg-background resize-none focus:outline-none leading-relaxed"
                spellCheck={false}
              />
            </div>
          )}

          {(view === "split" || view === "preview") && (
            <div className="flex flex-col rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <Eye className="w-3.5 h-3.5" />
                Preview
              </div>
              {/* Safe: markdownToHtml() HTML-entity-encodes all user input before applying
                  markdown transforms — no raw HTML tags can survive. lgtm[js/xss] */}
              <div
                className="flex-1 p-6 overflow-auto prose prose-sm dark:prose-invert max-w-none [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_th]:border [&_th]:border-border [&_th]:px-3 [&_th]:py-2 [&_th]:font-semibold [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_.md-align-left]:text-left [&_.md-align-center]:text-center [&_.md-align-right]:text-right [&_pre]:bg-muted [&_pre]:rounded-md [&_pre]:p-3 [&_pre]:my-4 [&_pre]:overflow-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_del]:line-through [&_.task-item]:list-none [&_.task-item]:-ml-5"
                dangerouslySetInnerHTML={{ __html: rendered }} // CodeQL[js/xss]
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
