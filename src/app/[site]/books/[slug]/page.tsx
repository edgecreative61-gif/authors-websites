import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sites, siteIds } from "@/content";
import { loadSite } from "@/lib/site";
import { pageMeta, abs, buyUrl } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { Cover } from "@/components/Cover";
import { JsonLd } from "@/components/JsonLd";
import { BookCard } from "@/components/BookCard";

type P = { params: Promise<{ site: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => siteIds.flatMap((site) => sites[site].books.map((b) => ({ site, slug: b.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const site = await loadSite(params);
  const book = site.books.find((b) => b.slug === slug);
  if (!book) return {};
  return pageMeta(site, { title: `${book.title} by ${site.author}`, description: `${book.blurb} ${book.series ? `Part of ${book.series}.` : ""}`.trim(), path: `/books/${book.slug}`, type: "book" });
}

export default async function BookPage({ params }: P) {
  const { slug } = await params;
  const site = await loadSite(params);
  const book = site.books.find((b) => b.slug === slug);
  if (!book) notFound();
  const others = site.books.filter((b) => b.slug !== slug);
  return (
    <>
      <div className="wrap"><Crumbs site={site} items={[{ label: "Books", href: "/books" }, { label: book.title }]} /></div>
      <section className="sec book-hero">
        <div className="wrap book-grid">
          <div className="book-cover"><Cover book={book} site={site} size="lg" /></div>
          <div>
            <p className="small muted">{book.series ? `${book.series}, ${book.year}` : book.year}</p>
            <h1 className="h1">{book.title}</h1>
            {book.subtitle && <p className="lede">{book.subtitle}</p>}
            <p className="lede">{book.blurb}</p>
            <div className="actions">
              {book.status === "available" ? (
                <a className="btn btn-primary" href={buyUrl(site, book.title)} rel="sponsored nofollow noopener noreferrer" target="_blank">Buy this book</a>
              ) : (
                <Link className="btn btn-primary" href={`/${site.id}#join`}>Tell me when it is out</Link>
              )}
              <Link className="btn btn-quiet" href={`/${site.id}/books`}>All books</Link>
            </div>
            <ul className="tags">
              {book.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap narrow prose">
          <h2 className="h2">About the book</h2>
          {book.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h2">More from {site.author}</h2>
          <div className="books-grid">
            {others.map((b) => (
              <BookCard key={b.slug} book={b} site={site} />
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Book",
          name: book.title,
          url: abs(site, `/books/${book.slug}`),
          description: book.blurb,
          inLanguage: "en",
          genre: site.genre,
          author: { "@type": "Person", name: site.author, url: abs(site) },
          ...(book.series ? { isPartOf: { "@type": "BookSeries", name: book.series } } : {}),
          ...(book.status === "available"
            ? { workExample: { "@type": "Book", bookFormat: "https://schema.org/Paperback", potentialAction: { "@type": "ReadAction", target: buyUrl(site, book.title) } } }
            : {}),
        }}
      />
    </>
  );
}
