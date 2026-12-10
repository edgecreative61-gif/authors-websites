import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { BookCard } from "../BookCard";
import { LatestPosts, pair } from "./shared";

export function Home3({ site }: { site: SiteConfig }) {
  const b = site.books;
  const teachers = (site.extras.teachers as string[]).map(pair);
  return (
    <>
      <section className="hero h3-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books`}>Meet the books</Link>
              <Link className="btn btn-quiet" href="#join">Join the Hollow Oak Post</Link>
            </div>
          </div>
          <div className="arch-wrap">
            <Link className="arch" href={`/${site.id}/books/${b[0].slug}`} aria-label={b[0].title}>
              <Cover book={b[0]} site={site} size="lg" />
            </Link>
            <span className="arch-tag">New: Book {b[0].order}</span>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="shelf-h">
        <div className="wrap">
          <h2 id="shelf-h" className="h2">The Hollow Oak Tales</h2>
          <div className="books-grid">
            {b.map((book) => (
              <BookCard key={book.slug} book={book} site={site} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="grown-h">
        <div className="wrap">
          <h2 id="grown-h" className="h2">For parents, teachers and librarians</h2>
          <div className="cols-3">
            {teachers.map((s) => (
              <div key={s.title} className="svc">
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p><Link className="btn btn-primary" href={`/${site.id}/contact`}>Ask for resources</Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="who-h">
        <div className="wrap narrow">
          <h2 id="who-h" className="h2">{site.about.headline}</h2>
          <p className="lede">{site.about.paragraphs[0]}</p>
          <Link className="link" href={`/${site.id}/about`}>Meet Poppy</Link>
        </div>
      </section>

      <LatestPosts site={site} title="Notes for grown-ups" />
    </>
  );
}
