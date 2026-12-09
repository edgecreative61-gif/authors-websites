import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { pageMeta, abs } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/Crumbs";
import { BookCard } from "@/components/BookCard";
import { FaqSection } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const site = await loadSite(params);
  return pageMeta(site, { title: `Books by ${site.author}`, description: `All books by ${site.author}: ${site.books.map((b) => b.title).join(", ")}. ${site.genre}.`, path: "/books" });
}

export default async function Books({ params }: P) {
  const site = await loadSite(params);
  return (
    <>
      <div className="wrap"><Crumbs site={site} items={[{ label: "Books" }]} /></div>
      <PageHead title={`Books by ${site.author}`} lede={site.tagline} />
      <section className="sec">
        <div className="wrap books-grid">
          {site.books.map((b) => (
            <BookCard key={b.slug} book={b} site={site} />
          ))}
        </div>
      </section>
      <FaqSection faqs={site.faqs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: site.books.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: abs(site, `/books/${b.slug}`), name: b.title })),
        }}
      />
    </>
  );
}
