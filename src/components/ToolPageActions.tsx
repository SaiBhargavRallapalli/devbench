"use client";

import FavoriteButton from "@/components/FavoriteButton";
import VaultSaveButton from "@/components/VaultSaveButton";
import ShareToolButton from "@/components/ShareToolButton";
import EmbedToolButton from "@/components/EmbedToolButton";
import { getToolBySlug } from "@/lib/tools-registry";
import { CUSTOM_TOOL_SLUGS } from "@/lib/custom-tool-slugs";

/** Standard tool chrome: favorite + vault save. */
export default function ToolPageActions({
  slug,
  getContent,
  getContent2,
  vaultTitle,
  children,
}: {
  slug: string;
  getContent?: () => string;
  getContent2?: () => string;
  vaultTitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <FavoriteButton slug={slug} />
      {getToolBySlug(slug) && <ShareToolButton tool={getToolBySlug(slug)!} />}
      {!CUSTOM_TOOL_SLUGS.has(slug) && getToolBySlug(slug) && (
        <EmbedToolButton slug={slug} />
      )}
      {getContent && (
        <VaultSaveButton
          toolSlug={slug}
          getContent={getContent}
          getContent2={getContent2}
          defaultTitle={vaultTitle}
        />
      )}
      {children}
    </div>
  );
}
