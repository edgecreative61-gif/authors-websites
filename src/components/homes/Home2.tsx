import Link from "next/link";
import Image from "next/image";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { LatestPosts, pair } from "./shared";

export function Home2({ site }: { site: SiteConfig }) {
  const b = site.books;
  const themes = (site.extras.themes as string[]).map(pair);
  return (
    <>
      <section className="hero h2-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books`}>Read the thrillers</Link>
              <Link className="btn btn-quiet" href="#join">Join the Noir Reader Club</Link>
            </div>
          </div>
          <figure className="plate">
            <Image src={site.portrait!} alt={`Portrait of ${site.author}`} width={864} height={1152} sizes="(max-width:860px) 80vw, 24rem" priority />
            <figcaption>{site.author}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="shelf-h">
        <div className="wrap">
          <h2 id="shelf-h" className="h2">Four thrillers, four dark corners</h2>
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
          <h2 id="themes-h" className="h2">What waits in every book</h2>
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
        <div className="wrap narrow">
          <h2 id="who-h" className="h2">{site.about.headline}</h2>
          <p className="lede">{site.about.paragraphs[0]}</p>
          <Link className="link" href={`/${site.id}/about`}>About Alistair</Link>
        </div>
      </section>

      <section className="sec band" aria-labelledby="club-h">
        <div className="wrap club">
          <Image src="/website2/noir-reader-club.webp" alt="Noir Reader Club collection: signed card, bookmarks, tote bag and all four hardback novels" width={864} height={1152} sizes="(max-width:860px) 90vw, 32rem" />
          <div>
            <h2 id="club-h" className="h2">The Noir Reader Club</h2>
            <p className="lede">{site.extras.club}</p>
            <Link className="btn btn-primary" href="#join">Join for free</Link>
          </div>
        </div>
      </section>

      <LatestPosts site={site} title="From the dossier" />
    </>
  );
}
