// Copyright (c) 2026 DevBench contributors. MIT License.
"use client";

/**
 * Click-to-load Instagram embed.
 *
 * Deliberately narrow: one host (www.instagram.com), the script-free iframe form
 * of the embed, and nothing loaded from Instagram until the reader asks for it.
 *
 * Until the reader clicks, this renders only our own markup - a poster panel and
 * a plain link - so a page that carries a reel makes no request to Instagram at
 * all: no cookies, no referrer, no third-party script, and no cost to page speed.
 * On click the frame is mounted in place. If the browser blocks third-party
 * frames, or the CSP does not allow the origin, the link underneath still works.
 *
 * The CSP entry this needs (frame-src https://www.instagram.com) is deliberately
 * NOT part of this component: it is a site-wide header, so it is a separate
 * decision. Without it the frame stays blocked and the link is the only path,
 * which is the correct failure mode.
 */

import { useState } from "react";

const INSTAGRAM_REEL = /^https?:\/\/(?:www\.)?instagram\.com\/(reel|p|tv)\/([A-Za-z0-9_-]+)/i;

type Parsed = { src: string; aspect: string } | null;

function parseInstagram(url: string): Parsed {
  const m = url.trim().match(INSTAGRAM_REEL);
  if (!m) return null;
  const kind = m[1].toLowerCase();
  const code = m[2];
  return {
    src: `https://www.instagram.com/${kind}/${code}/embed/`,
    // Reels and IGTV are vertical; a single photo post is close to 4:5.
    aspect: kind === "p" ? "4 / 5" : "9 / 16",
  };
}

export type InstagramEmbedProps = {
  /** Public instagram.com reel, post or TV URL. */
  url: string;
  /** Optional caption shown under the frame. */
  caption?: string;
  /** Cap the width instead of filling the column, e.g. "max-w-sm". */
  maxWidthClass?: string;
};

export default function InstagramEmbed({ url, caption, maxWidthClass = "" }: InstagramEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const parsed = parseInstagram(url);

  return (
    <figure className={`my-6 ${maxWidthClass}`}>
      {parsed ? (
        <div
          className="relative w-full overflow-hidden rounded-xl border border-border bg-muted"
          style={{ aspectRatio: parsed.aspect }}
        >
          {loaded ? (
            <iframe
              src={parsed.src}
              title="Instagram reel"
              allow="encrypted-media; picture-in-picture; clipboard-write"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-muted to-card px-6 text-center transition-colors hover:from-muted/80"
              aria-label="Load the Instagram reel"
            >
              <span
                aria-hidden
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="text-sm font-medium text-foreground">Load the Instagram reel</span>
              <span className="max-w-xs text-xs text-muted-foreground">
                Nothing is requested from Instagram until you click.
              </span>
            </button>
          )}
        </div>
      ) : null}

      <figcaption className="mt-2 text-xs text-muted-foreground">
        {caption ? <span className="text-foreground">{caption}</span> : null}
        {caption ? " " : null}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Open on Instagram
        </a>
      </figcaption>
    </figure>
  );
}
