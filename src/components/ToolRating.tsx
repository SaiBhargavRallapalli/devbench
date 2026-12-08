"use client";

import { useEffect, useState } from "react";

interface RatingState {
  count: number;
  average: number | null;
  yourRating: number | null;
}

/** Inject aggregateRating JSON-LD only from real vote data, only once a tool
 * has at least 5 genuine votes (below that the average is noise). */
function useAggregateRatingJsonLd(slug: string, name: string, state: RatingState | null) {
  useEffect(() => {
    if (!state || state.count < 5 || state.average == null) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.devbenchRating = slug;
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `https://www.devbench.co.in/tools/${slug}/#webapp`,
      name,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: state.average,
        ratingCount: state.count,
        bestRating: 5,
        worstRating: 1,
      },
    }).replace(/</g, "\\u003c");
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [slug, name, state]);
}

function Star({ filled, half }: { filled: boolean; half?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${filled ? "fill-amber-400 text-amber-400" : "fill-none text-muted-foreground"}`}
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        strokeLinejoin="round"
        d="M11.48 3.5c.16-.4.88-.4 1.04 0l2.12 5.11 5.52.44c.43.04.6.57.27.85l-4.2 3.6 1.28 5.38c.1.42-.36.75-.74.53L12 16.54l-4.77 2.87c-.38.22-.84-.11-.74-.53l1.28-5.38-4.2-3.6c-.33-.28-.16-.81.27-.85l5.52-.44 2.12-5.11Z"
      />
    </svg>
  );
}

export default function ToolRating({ slug, name }: { slug: string; name: string }) {
  const [state, setState] = useState<RatingState | null>(null);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useAggregateRatingJsonLd(slug, name, state);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/ratings?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: RatingState | null) => {
        if (cancelled || !data) return;
        // Prefer the locally remembered vote over the IP-hash match.
        try {
          const local = localStorage.getItem(`devbench-rating-${slug}`);
          if (local) data.yourRating = Number(local);
        } catch { /* private mode */ }
        setState(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [slug]);

  async function vote(rating: number) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, rating }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Could not save your rating.");
        return;
      }
      try {
        localStorage.setItem(`devbench-rating-${slug}`, String(rating));
      } catch { /* private mode */ }
      setState({ count: data.count, average: data.average, yourRating: rating });
    } catch {
      setError("Could not save your rating.");
    } finally {
      setBusy(false);
    }
  }

  const shown = state?.average;
  const yours = state?.yourRating ?? 0;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <div
        className="flex items-center gap-0.5"
        role="radiogroup"
        aria-label={`Rate ${name}`}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={yours === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            disabled={busy}
            onClick={() => vote(n)}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            className="p-0.5 disabled:opacity-50"
          >
            <Star filled={n <= (hover || yours || Math.round(shown ?? 0))} />
          </button>
        ))}
      </div>
      {state && state.count > 0 && shown != null ? (
        <span className="text-muted-foreground">
          {shown.toFixed(1)} · {state.count} rating{state.count === 1 ? "" : "s"}
          {yours > 0 && " · thanks for rating"}
        </span>
      ) : (
        <span className="text-muted-foreground">
          {yours > 0 ? "Thanks for rating" : "Be the first to rate this tool"}
        </span>
      )}
      {error && <span className="text-destructive">{error}</span>}
    </div>
  );
}
