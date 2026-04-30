import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { playHref, cmsApiBaseUrl } from "@/lib/site";
import { fetchFaq } from "@/lib/cms";
import type { FaqItem } from "@/data/faqFallback";

export function FaqPage() {
  const [items, setItems] = useState<FaqItem[] | null>(null);
  const [ready, setReady] = useState(false);
  const cmsOn = Boolean(cmsApiBaseUrl());

  useEffect(() => {
    let alive = true;
    fetchFaq().then((rows) => {
      if (!alive) return;
      setItems(rows);
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const qa = items ?? [];

  return (
    <div className="bg-cream">
      <div className="border-b border-ink/10 bg-sand/60">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-coral">
            Support
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-lg text-ink/70">
            Straight answers so you waste zero time debating whether to tap play.
          </p>
          <p className="mt-3 text-sm text-ink/50">
            {cmsOn
              ? "Entries are loaded from the CMS API and can be edited in Django Admin."
              : "Entries load from the embedded fallback until VITE_CMS_API_URL is set."}
          </p>
          <a
            href={playHref}
            className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream hover:bg-ink-soft"
          >
            Open the game
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-0 divide-y divide-ink/10 px-4 py-12 sm:px-6">
        {!ready ? (
          <div className="space-y-6 py-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl bg-sand/80" />
            ))}
          </div>
        ) : (
          qa.map((item, idx) => (
            <details
              key={`${idx}-${item.q.slice(0, 48)}`}
              className="py-8 first:pt-0 [&_summary::-webkit-details-marker]:hidden [&[open]_summary_.faq-chevron]:rotate-45"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
                {item.q}
                <span className="faq-chevron mt-1 shrink-0 text-amber transition-transform duration-200">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{item.a}</p>
            </details>
          ))
        )}
      </div>

      <div className="border-t border-ink/10 bg-ink py-12 text-center text-cream">
        <p className="text-sm text-cream/60">
          Legal & data:{" "}
          <Link to="/privacy" className="text-amber-bright hover:underline">
            Privacy
          </Link>
          ·{" "}
          <Link to="/terms" className="text-amber-bright hover:underline">
            Terms
          </Link>
        </p>
      </div>
    </div>
  );
}
