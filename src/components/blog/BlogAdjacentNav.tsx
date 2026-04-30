import { Link } from "react-router-dom";
import type { BlogListItem } from "@/types/blog";

export function BlogAdjacentNav({
  older,
  newer,
}: {
  older?: BlogListItem;
  newer?: BlogListItem;
}) {
  if (!older && !newer) return null;
  return (
    <nav
      aria-label="More articles"
      className="mt-14 grid gap-4 border-t border-ink/10 pt-12 sm:grid-cols-2"
    >
      <div className="min-h-[4rem]">
        {older ? (
          <Link
            to={`/blog/${older.slug}`}
            className="group block rounded-2xl border border-ink/10 bg-cream px-5 py-4 shadow-card transition hover:border-amber/50"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/45">
              ← Older
            </span>
            <p className="mt-1 font-display text-lg text-ink group-hover:text-coral">
              {older.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </div>
      <div className="min-h-[4rem] sm:text-right">
        {newer ? (
          <Link
            to={`/blog/${newer.slug}`}
            className="group block rounded-2xl border border-ink/10 bg-cream px-5 py-4 shadow-card transition hover:border-amber/50 sm:ml-auto"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/45">
              Newer →
            </span>
            <p className="mt-1 font-display text-lg text-ink group-hover:text-coral">
              {newer.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
