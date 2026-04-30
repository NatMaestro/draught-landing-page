import type { BlogListItem, BlogPost } from "@/types/blog";
import type { FaqItem } from "@/data/faqFallback";
import { blogPosts as staticPosts } from "@/data/blogPosts";
import { faqFallbackItems } from "@/data/faqFallback";
import { cmsApiBaseUrl } from "@/lib/site";

type RawBlogListItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string | null;
  readTime: string;
  featured?: boolean;
};

type RawBlogDetail = RawBlogListItem & { paragraphs: string[] };

type RawFaq = { id: number; question: string; answer: string };

export function cmsBlogListUrl(): string | null {
  const b = cmsApiBaseUrl();
  return b ? `${b}/blog/` : null;
}

export function cmsBlogDetailUrl(slug: string): string | null {
  const b = cmsApiBaseUrl();
  return b ? `${b}/blog/${encodeURIComponent(slug)}/` : null;
}

export function cmsFaqUrl(): string | null {
  const b = cmsApiBaseUrl();
  return b ? `${b}/faq/` : null;
}

function normalizeListItem(raw: RawBlogListItem): BlogListItem {
  return {
    slug: raw.slug,
    title: raw.title,
    excerpt: raw.excerpt,
    date: raw.date ?? "",
    readTime: raw.readTime,
    featured: Boolean(raw.featured),
  };
}

function normalizeDetail(raw: RawBlogDetail): BlogPost {
  return {
    ...normalizeListItem(raw),
    paragraphs: Array.isArray(raw.paragraphs) ? raw.paragraphs : [],
  };
}

/** Newest-first list for static fallback; seed data matches Django ordering semantics. */
export function staticBlogListFallback(): BlogListItem[] {
  return [...staticPosts]
    .map(({ paragraphs: _p, ...rest }) => rest)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function staticBlogPostFallback(slug: string): BlogPost | undefined {
  return staticPosts.find((p) => p.slug === slug);
}

export async function fetchBlogList(): Promise<BlogListItem[]> {
  const url = cmsBlogListUrl();
  if (!url) return staticBlogListFallback();
  try {
    const res = await fetch(url);
    if (!res.ok) return staticBlogListFallback();
    const data = (await res.json()) as RawBlogListItem[];
    if (!Array.isArray(data)) return staticBlogListFallback();
    return data.map(normalizeListItem);
  } catch {
    return staticBlogListFallback();
  }
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  const url = cmsBlogDetailUrl(slug);
  if (!url) {
    return staticBlogPostFallback(slug) ?? null;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) {
      return staticBlogPostFallback(slug) ?? null;
    }
    const data = (await res.json()) as RawBlogDetail;
    return normalizeDetail(data);
  } catch {
    return staticBlogPostFallback(slug) ?? null;
  }
}

export async function fetchFaq(): Promise<FaqItem[]> {
  const url = cmsFaqUrl();
  if (!url) return faqFallbackItems;
  try {
    const res = await fetch(url);
    if (!res.ok) return faqFallbackItems;
    const data = (await res.json()) as RawFaq[];
    if (!Array.isArray(data)) return faqFallbackItems;
    return data.map((row) => ({ q: row.question, a: row.answer }));
  } catch {
    return faqFallbackItems;
  }
}


