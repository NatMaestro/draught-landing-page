export type BlogListItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
};

export type BlogPost = BlogListItem & { paragraphs: string[] };
