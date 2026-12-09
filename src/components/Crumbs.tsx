import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { abs } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Crumbs({ site, items }: { site: SiteConfig; items: { label: string; href?: string }[] }) {
  const all = [{ label: "Home", href: "" }, ...items];
  return (
    <>
      <nav className="crumbs small muted" aria-label="Breadcrumb">
        {all.map((c, i) => (
          <span key={c.label}>
            {c.href !== undefined && i < all.length - 1 ? <Link href={`/${site.id}${c.href}`}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            {i < all.length - 1 && <span aria-hidden="true"> / </span>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(site, c.href ?? "") })),
        }}
      />
    </>
  );
}
