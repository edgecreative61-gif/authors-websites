import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { LatestPosts, pair } from "./shared";

export function Home2({ site }: { site: SiteConfig }) {
  const b = site.books;
  const services = (site.extras.services as string[]).map(pair);
  return (
    <>
      <section className="hero h2-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books/${b[0].slug}`}>Get The Steady Leader</Link>
              <Link className="btn btn-quiet" href={`/${site.id}/contact`}>Book a workshop</Link>
            </div>
          </div>
          <Link className="hero-cover" href={`/${site.id}/books/${b[0].slug}`} aria-label={b[0].title}>
            <Cover book={b[0]} site={site} size="lg" />
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="shelf-h">
        <div className="wrap">
          <h2 id="shelf-h" className="h2">The Steady Series</h2>
          <div className="pillars">
            {b.map((book) => (
              <Link key={book.slug} href={`/${site.id}/books/${book.slug}`} className="pillar">
                <Cover book={book} site={site} size="sm" />
                <div>
                  <h3 className="h3">{book.title}</h3>
                  <p>{book.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h" className="h2">Bring it to your team</h2>
          <div className="cols-3">
            {services.map((s) => (
              <div key={s.title} className="svc">
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p><Link className="btn btn-primary" href={`/${site.id}/contact`}>Ask about an event</Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="who-h">
        <div className="wrap narrow">
          <h2 id="who-h" className="h2">{site.about.headline}</h2>
          <p className="lede">{site.about.paragraphs[0]}</p>
          <Link className="link" href={`/${site.id}/about`}>More about Naomi</Link>
        </div>
      </section>

      <LatestPosts site={site} title="Latest insights" />
    </>
  );
}
