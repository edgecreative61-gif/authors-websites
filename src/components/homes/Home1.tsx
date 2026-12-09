import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { Particles } from "../Particles";
import { LatestPosts } from "./shared";

export function Home1({ site }: { site: SiteConfig }) {
  const b = site.books;
  return (
    <>
      <section className="hero h1-hero">
        <Particles count={10} />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books/${b[0].slug}`}>Start with book one</Link>
              <Link className="btn btn-quiet" href="#join">Get chapter one free</Link>
            </div>
          </div>
          <div className="stack" aria-hidden="false">
            <div className="stack-3"><Cover book={b[2]} site={site} size="lg" /></div>
            <div className="stack-2"><Cover book={b[1]} site={site} size="lg" /></div>
            <div className="stack-1"><Cover book={b[0]} site={site} size="lg" /></div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="files-h">
        <div className="wrap">
          <h2 id="files-h" className="h2">{site.extras.seriesName}</h2>
          <p className="lede">{site.extras.seriesLine}</p>
          <ol className="files">
            {b.map((book) => (
              <li key={book.slug}>
                <span className="files-n" aria-hidden="true">{String(book.order).padStart(2, "0")}</span>
                <div>
                  <h3 className="h3"><Link href={`/${site.id}/books/${book.slug}`}>{book.title}</Link></h3>
                  <p>{book.blurb}</p>
                </div>
                <Link className="link" href={`/${site.id}/books/${book.slug}`}>
                  {book.status === "upcoming" ? "Coming next" : "Open the file"}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec quote-sec" aria-labelledby="who-h">
        <div className="wrap narrow">
          <h2 id="who-h" className="quote">{site.about.headline}</h2>
          <p className="lede">{site.about.paragraphs[0]}</p>
          <Link className="btn btn-quiet" href={`/${site.id}/about`}>About Elias</Link>
        </div>
      </section>

      <LatestPosts site={site} title="The case notes" />
    </>
  );
}
