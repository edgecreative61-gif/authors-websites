import type { MetadataRoute } from "next";
import { sites, siteIds } from "@/content";
import { BASE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  for (const id of siteIds) {
    const s = sites[id];
    const root = `${BASE_URL}/${id}`;
    out.push({ url: root, priority: 1 });
    for (const p of ["/about", "/books", "/journal", "/contact"]) out.push({ url: root + p, priority: 0.8 });
    for (const b of s.books) out.push({ url: `${root}/books/${b.slug}`, priority: 0.9 });
    for (const p of s.posts) out.push({ url: `${root}/journal/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 });
  }
  return out;
}
