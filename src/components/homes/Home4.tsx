import Link from "next/link";
import Image from "next/image";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { LatestPosts, pair } from "./shared";

export function Home4({ site }: { site: SiteConfig }) {
  const b = site.books;
  const themes = (site.extras.themes as string[]).map(pair);
  return (
    <>
      <section className="hero h4-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books`}>Meet the books</Link>
              <Link className="btn btn-quiet" href="#join">Join the Storytime Club</Link>
            </div>
          </div>
          <figure className="snap">
            <Image src={site.portrait!} alt={`${site.author}, author and illustrator, painting at a garden table`} width={864} height={1152} sizes="(max-width:860px) 80vw, 24rem" priority />
            <figcaption>Meet the author and illustrator: <strong>{site.author}</strong></figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="shelf-h">
        <div className="wrap">
          <h2 id="shelf-h" className="h2">Four picture books</h2>
          <div className="shelf">
            {b.map((book) => (
              <Link key={book.slug} href={`/${site.id}/books/${book.slug}`} className="shelf-item" aria-label={book.title}>
                <Cover book={book} site={site} size="lg" />
                <span className="shelf-meta">{book.title}</span>
                <span className="shelf-age">{book.year}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="themes-h">
        <div className="wrap">
          <h2 id="themes-h" className="h2">Why families keep coming back</h2>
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
          <Link className="link" href={`/${site.id}/about`}>Meet Daisy</Link>
        </div>
      </section>

      <section className="sec band" aria-labelledby="club-h">
        <div className="wrap club">
          <Image src="/website4/storytime-adventures-club.webp" alt="Storytime Club goodies: all four picture books, a tote bag, stickers, bookmarks, an activity book and a stuffed fox" width={1344} height={756} sizes="(max-width:860px) 100vw, 72rem" />
          <div className="narrow">
            <h2 id="club-h" className="h2">The Storytime Club</h2>
            <p className="lede">{site.extras.club}</p>
            <Link className="btn btn-primary" href="#join">Join for free</Link>
          </div>
        </div>
      </section>

      <LatestPosts site={site} title="For grown-ups" />
    </>
  );
}
