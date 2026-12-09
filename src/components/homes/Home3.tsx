import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "../Cover";
import { Particles } from "../Particles";
import { LatestPosts, pair } from "./shared";

export function Home3({ site }: { site: SiteConfig }) {
  const b = site.books;
  const teachers = (site.extras.teachers as string[]).map(pair);
  return (
    <>
      <section className="hero h3-hero">
        <Particles count={16} />
        <div className="wrap hero-in">
          <h1 className="display">{site.heroTitle}</h1>
          <p className="lede">{site.heroLine}</p>
          <div className="actions">
            <Link className="btn btn-primary" href={`/${site.id}/books`}>Meet the books</Link>
            <Link className="btn btn-quiet" href="#join">Join the Hollow Oak Post</Link>
          </div>
          <div className="shelf">
            {b.map((book) => (
              <Link key={book.slug} href={`/${site.id}/books/${book.slug}`} className="shelf-item" aria-label={book.title}>
                <Cover book={book} site={site} size="md" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="new-h">
        <div className="wrap new-grid">
          <Cover book={b[2]} site={site} size="lg" />
          <div>
            <h2 id="new-h" className="h2">{b[2].title}</h2>
            <p className="lede">{b[2].blurb}</p>
            <Link className="btn btn-primary" href="#join">Tell me when it is out</Link>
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
