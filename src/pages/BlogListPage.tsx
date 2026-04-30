import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { BlogListItem } from "@/types/blog";
import { AdSenseSlot } from "@/components/AdSenseSlot";
import { adsenseSlots, cmsApiBaseUrl } from "@/lib/site";
import { fetchBlogList } from "@/lib/cms";
import { formatBlogDateShort } from "@/lib/formatBlogDate";

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

function splitFeatured(items: BlogListItem[]): {
  featured: BlogListItem | undefined;
  rest: BlogListItem[];
} {
  const featured =
    items.find((p) => p.featured) ?? (items.length ? items[0] : undefined);
  if (!featured) return { featured: undefined, rest: [] };
  const rest = items.filter((p) => p.slug !== featured.slug);
  return { featured, rest };
}

function PostCard({
  post,
  large,
  elevated = true,
}: {
  post: BlogListItem;
  large?: boolean;
  elevated?: boolean;
}) {
  return (
    <motion.article {...fadeUp} className="h-full">
      <div
        className={`group flex h-full flex-col ${elevated ? "rounded-2xl border border-ink/8 shadow-card hover:border-amber/40 hover:shadow-[0_12px_40px_-12px_rgba(15,14,12,0.12)]" : ""} bg-cream transition ${large && elevated ? "p-8 sm:p-10" : !large ? "p-6 sm:p-8" : ""}`}
      >
        <time
          dateTime={post.date}
          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40"
        >
          {post.date ? formatBlogDateShort(post.date) : "Draft"} · {post.readTime}
        </time>
        <h2
          className={`mt-3 font-display tracking-tight text-ink transition group-hover:text-coral ${large ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}
        >
          <Link to={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-lg">
            {post.title}
          </Link>
        </h2>
        <p
          className={`mt-3 flex-1 leading-relaxed text-ink/70 ${large ? "text-lg" : "text-sm sm:text-[15px]"}`}
        >
          {post.excerpt}
        </p>
        <Link
          to={`/blog/${post.slug}`}
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-coral"
        >
          Read article <span aria-hidden className="transition group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </motion.article>
  );
}

export function BlogListPage() {
  const [posts, setPosts] = useState<BlogListItem[]>([]);
  const [ready, setReady] = useState(false);
  const cmsOn = Boolean(cmsApiBaseUrl());

  useEffect(() => {
    let alive = true;
    fetchBlogList().then((list) => {
      if (!alive) return;
      setPosts(list);
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const { featured, rest } = useMemo(() => splitFeatured(posts), [posts]);

  return (
    <div className="bg-cream">
      <div className="border-b border-white/10 bg-ink bg-hero-mesh grain text-cream">
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-bright">
              Journal
            </p>
            <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-6xl lg:text-[3.75rem]">
              Ideas worth the diagonal
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-cream/70">
              Long reads on tactics, onboarding, and the quiet drama of forced
              sequences — paired with unobtrusive placements for AdSense-ready
              revenue.
            </p>
          </div>
          <dl className="mt-14 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-cream/45">Tone</dt>
              <dd className="mt-2 text-sm font-medium text-cream/90">
                Opinionated strategy, plain language
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-cream/45">Cadence</dt>
              <dd className="mt-2 text-sm font-medium text-cream/90">
                Deep articles over hot takes
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-cream/45">CMS</dt>
              <dd className="mt-2 text-sm font-medium text-cream/90">
                {cmsOn ? (
                  <>
                    Served from Django{" "}
                    <span className="text-amber-bright">/admin</span>
                  </>
                ) : (
                  <>
                    Fallback bundle — set{" "}
                    <code className="text-amber-bright/90 text-xs">
                      VITE_CMS_API_URL
                    </code>
                  </>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(260px,300px)] lg:items-start lg:gap-12">
          <div className="min-h-[280px]">
            {!ready ? (
              <div className="space-y-6">
                <div className="h-80 animate-pulse rounded-3xl bg-sand/80" />
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="h-64 animate-pulse rounded-2xl bg-sand/70" />
                  <div className="h-64 animate-pulse rounded-2xl bg-sand/70" />
                </div>
              </div>
            ) : (
              <>
                {featured ? (
                  <section aria-label="Featured article" className="mb-14">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-coral">
                        Featured
                      </p>
                      <Link
                        to={`/blog/${featured.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-ink/50 hover:text-coral"
                      >
                        Open story
                      </Link>
                    </div>
                    <div className="mt-5 rounded-[2rem] border border-ink/10 bg-gradient-to-br from-cream via-cream to-sand/70 p-[1px] shadow-card">
                      <div className="rounded-[calc(2rem-1px)] px-6 py-8 sm:px-10 sm:py-10">
                        <PostCard post={featured} large elevated={false} />
                      </div>
                    </div>
                  </section>
                ) : null}

                {rest.length > 0 ? (
                  <section aria-label="All articles">
                    <h2 className="font-display text-2xl text-ink sm:text-3xl">
                      The archive
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-ink/60">
                      Newest entries first. Save a tab for break-time reading.
                    </p>
                    <div className="mt-8 grid gap-8 sm:grid-cols-2">
                      {rest.map((post) => (
                        <PostCard key={post.slug} post={post} />
                      ))}
                    </div>
                  </section>
                ) : (
                  <p className="text-ink/60">No published posts yet.</p>
                )}
              </>
            )}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28">
            <AdSenseSlot
              slot={adsenseSlots.blogSidebar}
              format="vertical"
              containerClass="min-h-[280px]"
              placeholderLabel="Ad — sidebar"
            />
            <div className="rounded-2xl border border-ink/10 bg-sand/40 p-6">
              <p className="font-display text-xl text-ink">Play between chapters</p>
              <p className="mt-2 text-sm text-ink/65">
                Put the pattern you just read on the clock — one quick game
                cements it.
              </p>
              <Link
                to="/"
                className="mt-5 inline-block text-sm font-semibold text-coral hover:underline"
              >
                Back to home →
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-14 lg:hidden">
          <AdSenseSlot
            slot={adsenseSlots.blogSidebar}
            format="horizontal"
            placeholderLabel="Ad"
          />
        </div>
      </div>
    </div>
  );
}
