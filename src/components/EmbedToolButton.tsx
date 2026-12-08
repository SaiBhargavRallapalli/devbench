"use client";

import { useCallback, useState } from "react";
import { Check, Code2 } from "lucide-react";
import { getToolBySlug } from "@/lib/tools-registry";
import { copyWithFeedback } from "@/lib/clipboard";
import HoverTooltip from "@/components/HoverTooltip";

/**
 * Copies a ready-to-paste iframe snippet for /embed/<slug>.
 * Only generic engine-runner tools work in embed mode; callers hide this
 * button for CUSTOM_TOOL_SLUGS.
 */
export default function EmbedToolButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  const copyEmbed = useCallback(async () => {
    const tool = getToolBySlug(slug);
    const name = tool?.name ?? slug;
    const snippet =
      `<iframe src="https://www.devbench.co.in/embed/${slug}" ` +
      `width="100%" height="480" style="border:0;border-radius:12px" ` +
      `loading="lazy" title="${name} — DevBench"></iframe>`;
    if (!(await copyWithFeedback(snippet))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }, [slug]);

  return (
    <HoverTooltip label="Copy an embed code for this tool">
      <button
        type="button"
        onClick={() => void copyEmbed()}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? (
          <Check className="h-3 w-3 shrink-0 text-emerald-600" aria-hidden />
        ) : (
          <Code2 className="h-3 w-3 shrink-0" aria-hidden />
        )}
        {copied ? "Embed copied" : "Embed"}
      </button>
    </HoverTooltip>
  );
}
