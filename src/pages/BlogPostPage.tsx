import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { BlogListItem, BlogPost } from "@/types/blog";
import { AdSenseSlot } from "@/components/AdSenseSlot";
import { BlogAdjacentNav } from "@/components/blog/BlogAdjacentNav";
import { BlogArticleJsonLd } from "@/components/blog/BlogArticleJsonLd";
import { adsenseSlots, playHref } from "@/lib/site";
import { fetchBlogList, fetchBlogPost } from "@/lib/cms";
import { formatBlogDateLong } from "@/lib/formatBlogDate";

function midSplitIndex(total: number) {
  if (total <= 2) return 1;
  return Math.ceil(total / 2);
}

export function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [list, setList] = useState<BlogListItem[]>([]);
  const [phase, setPhase] = useState<"loading" | "ready" | "missing">(
    "loading",
  );

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    setPhase("loading");
    Promise.all([fetchBlogPost(slug), fetchBlogList()]).then(
      ([detail, archive]) => {
        if (!alive) return;
        setList(archive);
        if (detail) {
          setPost(detail);
          setPhase("ready");
        } else {
          setPost(null);
          setPhase("missing");
        }
      },
    );
    return () => {
      alive = false;
    };
  }, [slug]);

  const { older, newer } = useMemo(() => {
    if (!slug || !list.length) return { older: undefined, newer: undefined };
    const i = list.findIndex((p) => p.slug === slug);
    if (i < 0) return { older: undefined, newer: undefined };
    const older = i < list.length - 1 ? list[i + 1] : undefined;
    const newer = i > 0 ? list[i - 1] : undefined;
    return { older, newer };
  }, [list, slug]);

  useEffect(() => {
    if (phase !== "ready" || !post) return;
    const prior = document.title;
    document.title = `${post.title} · Draught`;
    return () => {
      document.title = prior;
    };
  }, [phase, post]);

  if (phase === "loading") {
    return (
      <div className="bg-cream">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <div className="h-5 w-24 animate-pulse rounded bg-sand" />
          <div className="mt-8 h-12 w-full animate-pulse rounded-lg bg-sand" />
          <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-sand/80" />
          <div className="mt-12 space-y-4">
            <div className="h-4 animate-pulse rounded bg-sand" />
            <div className="h-4 animate-pulse rounded bg-sand" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-sand" />
          </div>
        </div>
      </div>
    );
  }

  if (phase === "missing" || !post) {
    return (
      <div className="bg-cream px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl text-ink">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-coral hover:underline">
          ← Back to journal
        </Link>
      </div>
    );
  }

  const split = midSplitIndex(post.paragraphs.length);
  const firstBlock = post.paragraphs.slice(0, split);
  const secondBlock = post.paragraphs.slice(split);

  return (
    <div className="bg-cream">
      <BlogArticleJsonLd post={post} />
      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-coral hover:gap-2 hover:underline"
            >
              ← Journal
            </Link>

            <header className="relative mt-8 border-b border-ink/10 pb-10">
              <div className="absolute right-0 top-0 hidden h-16 w-16 rounded-full bg-amber/30 blur-2xl sm:block" />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-coral">
                Draught notes
              </p>
              <time
                dateTime={post.date}
                className="mt-4 block text-sm font-medium text-ink/50"
              >
                {post.date ? formatBlogDateLong(post.date) : "Unscheduled"} ·{" "}
                {post.readTime}
              </time>
              <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                {post.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
                {post.excerpt}
              </p>
            </header>

            <div className="prose prose-lg prose-draught mt-12 max-w-none">
              {firstBlock.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="my-10 lg:hidden">
              <AdSenseSlot
                slot={adsenseSlots.blogInArticle}
                format="fluid"
                placeholderLabel="Ad — in article"
              />
            </div>

            <div className="prose prose-lg prose-draught max-w-none">
              {secondBlock.map((p, i) => (
                <p key={i + split}>{p}</p>
              ))}
            </div>

            <BlogAdjacentNav older={older} newer={newer} />

            <div className="mt-12 rounded-2xl border border-ink/10 bg-gradient-to-br from-sand/60 to-cream p-6 sm:p-8">
              <p className="font-display text-xl text-ink">Put it on the board</p>
              <p className="mt-2 text-sm text-ink/65">
                Reading is theory — the next game is the lab.
              </p>
              <a
                href={playHref}
                className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream hover:bg-ink-soft"
              >
                Launch game
              </a>
            </div>
          </div>

          <aside className="mt-14 space-y-8 lg:mt-0">
            <div className="hidden lg:block">
              <AdSenseSlot
                slot={adsenseSlots.blogSidebar}
                format="vertical"
                containerClass="min-h-[280px]"
                placeholderLabel="Ad — sidebar"
              />
            </div>
            <div className="rounded-2xl border border-ink/10 bg-ink px-6 py-6 text-cream shadow-card lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-bright">
                On this topic
              </p>
              <p className="mt-3 text-sm text-cream/70">
                We publish slowly on purpose — every article should survive a rematch debate.
              </p>
              <Link
                to="/blog"
                className="mt-6 inline-flex text-sm font-semibold text-amber-bright hover:underline"
              >
                View all posts →
              </Link>
            </div>
            <div className="hidden lg:block">
              <AdSenseSlot
                slot={adsenseSlots.blogInArticle}
                format="rectangle"
                placeholderLabel="Ad — rectangle"
              />
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
