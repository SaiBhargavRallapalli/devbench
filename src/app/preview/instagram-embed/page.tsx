// Copyright (c) 2026 DevBench contributors. MIT License.
import type { Metadata } from "next";
import InstagramEmbed from "@/components/InstagramEmbed";

/**
 * Demo route for <InstagramEmbed>. Unlinked, noindex, not in the sitemap. It
 * exists because the target page for the reel is not chosen yet: once it is,
 * the component moves there and this route is deleted.
 */
export const metadata: Metadata = {
  title: "Instagram embed preview",
  robots: { index: false, follow: false, nocache: true },
};

const REEL = "https://www.instagram.com/reel/Dg-0vgDTJxW/";

export default function InstagramEmbedPreviewPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-xl font-semibold text-foreground">Instagram embed preview</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Click-to-load: this page makes no request to Instagram until the poster is clicked.
      </p>

      <InstagramEmbed url={REEL} caption="Instagram reel" maxWidthClass="max-w-sm" />

      <p className="mt-8 text-xs text-muted-foreground">
        The frame itself needs <code className="font-mono">frame-src https://www.instagram.com</code> in the
        site CSP, which is a separate decision from this component. Without it the poster still loads,
        the click mounts a frame the browser blocks, and the link under the frame works either way.
      </p>
    </main>
  );
}
