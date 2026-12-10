import Link from "next/link";
import Image from "next/image";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { LatestPosts, pair } from "./shared";

export function Home3({ site }: { site: SiteConfig }) {
  const b = site.books;
  const themes = (site.extras.themes as string[]).map(pair);
  return (
    <>
      <section className="hero h3-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books`}>Read the collections</Link>
              <Link className="btn btn-quiet" href="#join">Join the Poetry Readers Society</Link>
            </div>
          </div>
          <figure className="frame">
            <Image src={site.portrait!} alt={`Portrait of ${site.author}`} width={864} height={1152} sizes="(max-width:860px) 80vw, 24rem" priority />
            <figcaption>{site.author}<span>Poet and philosopher</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="shelf-h">
        <div className="wrap">
          <h2 id="shelf-h" className="h2">Four collections</h2>
          <div className="shelf">
            {b.map((book) => (
              <Link key={book.slug} href={`/${site.id}/books/${book.slug}`} className="shelf-item" aria-label={book.title}>
                <Cover book={book} site={site} size="lg" />
                <span className="shelf-meta">{book.title}, {book.year}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="themes-h">
        <div className="wrap">
          <h2 id="themes-h" className="h2">What the verses return to</h2>
          <div className="cols-3">
            {themes.map((t) => (
              <div key={t.title} className="svc">
                <h3 className="h3">{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="who-h">
        <div className="wrap about-grid">
          <div>
            <h2 id="who-h" className="h2">{site.about.headline}</h2>
            <p className="lede">{site.about.paragraphs[0]}</p>
            <Link className="link" href={`/${site.id}/about`}>About the poet</Link>
          </div>
          <blockquote className="pull">
            <p>{site.extras.verse}</p>
            <footer>{site.author}</footer>
          </blockquote>
        </div>
      </section>

      <section className="sec band" aria-labelledby="club-h">
        <div className="wrap club">
          <Image src="/website3/poetry-readers-society.webp" alt="Poetry Readers Society collection: a collected works box, signed card, bookmarks, tote bag and all four hardback books" width={1344} height={756} sizes="(max-width:860px) 100vw, 72rem" />
          <div className="narrow">
            <h2 id="club-h" className="h2">The Poetry Readers Society</h2>
            <p className="lede">{site.extras.club}</p>
            <Link className="btn btn-primary" href="#join">Join for free</Link>
          </div>
        </div>
      </section>

      <LatestPosts site={site} title="From the study" />
    </>
  );
}
