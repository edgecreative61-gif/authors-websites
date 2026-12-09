import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Newsletter } from "./Newsletter";

export function SiteFooter({ site, withNewsletter = true }: { site: SiteConfig; withNewsletter?: boolean }) {
  const base = `/${site.id}`;
  return (
    <>
      {withNewsletter && (
        <section className="sec news" id="join" aria-labelledby="news-h">
          <div className="wrap news-in">
            <div>
              <h2 id="news-h" className="h2">{site.newsletter.title}</h2>
              <p className="lede">{site.newsletter.text}</p>
              <p className="small muted">{site.newsletter.perk}</p>
            </div>
            <Newsletter site={site} />
          </div>
        </section>
      )}
      <footer className="ftr">
        <div className="wrap ftr-in">
          <div className="ftr-brand">
            <Link href={base} className="brand">{site.brand}</Link>
            <p className="small muted">{site.tagline}</p>
          </div>
          <nav className="ftr-nav" aria-label="Footer">
            <Link href={base}>Home</Link>
            {site.nav.map((n) => (
              <Link key={n.href} href={base + n.href}>{n.label}</Link>
            ))}
          </nav>
          <p className="small muted ftr-copy">
            Copyright {new Date().getFullYear()} {site.author}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
