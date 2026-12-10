import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { LatestPosts, pair } from "./shared";

export function Home4({ site }: { site: SiteConfig }) {
  const b = site.books;
  const realms = (site.extras.realms as string[]).map(pair);
  return (
    <>
      <section className="hero h4-hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">{site.heroTitle}</h1>
            <p className="lede">{site.heroLine}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={`/${site.id}/books/${b[0].slug}`}>Read book one</Link>
              <Link className="btn btn-quiet" href="#join">Get the map of Veyra</Link>
            </div>
          </div>
          <Link className="plate" href={`/${site.id}/books/${b[0].slug}`} aria-label={b[0].title}>
            <Cover book={b[0]} site={site} size="lg" />
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="tri-h">
        <div className="wrap">
          <h2 id="tri-h" className="h2">The Ashen Crown</h2>
          <div className="tri">
            {b.map((book) => (
              <Link key={book.slug} href={`/${site.id}/books/${book.slug}`} className="tri-item">
                <Cover book={book} site={site} size="lg" />
                <h3 className="h3">{book.title}</h3>
                <p>{book.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" aria-labelledby="realms-h">
        <div className="wrap">
          <h2 id="realms-h" className="h2">The realms of Veyra</h2>
          <div className="cols-3">
            {realms.map((r) => (
              <div key={r.title} className="svc">
                <h3 className="h3">{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="who-h">
        <div className="wrap narrow">
          <h2 id="who-h" className="h2">{site.about.headline}</h2>
          <p className="lede">{site.about.paragraphs[0]}</p>
          <Link className="link" href={`/${site.id}/about`}>About Isolde</Link>
        </div>
      </section>

      <LatestPosts site={site} title="The Chronicle" />
    </>
  );
}
