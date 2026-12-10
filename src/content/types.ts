export type SiteId = "website1" | "website2" | "website3" | "website4";

export type Book = {
  slug: string;
  title: string;
  subtitle?: string;
  series?: string;
  order: number;
  year: string;
  status: "available" | "upcoming";
  blurb: string;
  description: string[];
  tags: string[];
  /** index into the site's --cover-N token set (1..3) */
  cover: 1 | 2 | 3;
  excerpt?: string;
  /** optional real cover artwork (path under /public) */
  image?: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  body: string[];
};

export type Faq = { q: string; a: string };

export type SiteConfig = {
  id: SiteId;
  brand: string;
  author: string;
  genre: string;
  tagline: string;
  description: string;
  keywords: string[];
  email: string;
  /** optional author portrait (path under /public) */
  portrait?: string;
  heroTitle: string;
  heroLine: string;
  newsletter: { title: string; text: string; button: string; perk: string };
  about: { headline: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  books: Book[];
  posts: Post[];
  faqs: Faq[];
  nav: { label: string; href: string }[];
  /** Home page extras, rendered by the site-specific home component */
  extras: Record<string, string | string[]>;
};
