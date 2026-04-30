import { useMemo } from "react";
import type { BlogPost } from "@/types/blog";
import { publicSiteOrigin } from "@/lib/site";

export function BlogArticleJsonLd({ post }: { post: BlogPost }) {
  const json = useMemo(() => {
    const base = publicSiteOrigin();
    if (!base) return null;
    const url = `${base.replace(/\/$/, "")}/blog/${post.slug}`;
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date ? `${post.date}T12:00:00Z` : undefined,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    };
  }, [post.date, post.excerpt, post.slug, post.title]);

  if (!json) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
