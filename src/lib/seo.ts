import type { Metadata } from "next";
import type { SiteConfig } from "@/content/types";

export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const abs = (site: SiteConfig, path = "") => `${BASE_URL}/${site.id}${path === "/" ? "" : path}`;

export function pageMeta(site: SiteConfig, opts: { title?: string; description?: string; path?: string; type?: "website" | "article" | "book" }): Metadata {
  const url = abs(site, opts.path ?? "");
  const description = opts.description ?? site.description;
  const title = opts.title ? `${opts.title} | ${site.brand}` : `${site.brand}: ${site.tagline}`;
  return {
    title: opts.title ? opts.title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: opts.type === "book" ? "book" : opts.type ?? "website",
      url,
      title,
      description,
      siteName: site.brand,
      images: [{ url: `${BASE_URL}/${site.id}/opengraph-image`, width: 1200, height: 630, alt: site.brand }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const buyUrl = (site: SiteConfig, title: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(`${title} ${site.author}`)}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
