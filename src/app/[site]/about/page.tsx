import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { pageMeta, abs } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/Crumbs";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import Image from "next/image";

type P = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const site = await loadSite(params);
  return pageMeta(site, { title: `About ${site.author}`, description: `${site.about.paragraphs[0]}`.slice(0, 200), path: "/about" });
}

export default async function About({ params }: P) {
  const site = await loadSite(params);
  return (
    <>
      <div className="wrap"><Crumbs site={site} items={[{ label: "About" }]} /></div>
      <PageHead title={site.about.headline} />
      <section className="sec">
        <div className="wrap about-grid">
          <div className="prose">
            {site.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p><Link className="btn btn-primary" href={`/${site.id}/books`}>Explore the books</Link></p>
          </div>
          <aside className="side">
            {site.portrait && <figure className="portrait"><Image src={site.portrait} alt={`Portrait of ${site.author}`} width={524} height={632} sizes="(max-width:860px) 80vw, 24rem" /></figure>}
          <div className="facts" aria-label="At a glance">
            <h2 className="h3">At a glance</h2>
            <dl>
              {site.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          </aside>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", url: abs(site, "/about"), mainEntity: { "@type": "Person", name: site.author } }} />
    </>
  );
}
