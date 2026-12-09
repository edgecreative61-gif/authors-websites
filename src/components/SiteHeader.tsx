import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { Cover } from "./Cover";

export function SiteHeader({ site }: { site: SiteConfig }) {
  const base = `/${site.id}`;
  return (
    <header className="hdr">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap hdr-in">
        <Link href={base} className="brand" aria-label={`${site.brand}, home`}>
          {site.brand}
        </Link>
        <nav className="nav" aria-label="Primary">
          {site.nav.map((n) =>
            n.href === "/books" ? (
              <div className="nav-item" key={n.href}>
                <Link href={base + n.href}>{n.label}</Link>
                <div className="mega">
                  {site.books.map((b) => (
                    <Link key={b.slug} href={`${base}/books/${b.slug}`} className="mega-item">
                      <Cover book={b} site={site} size="sm" />
                      <span className="mega-title">{b.title}</span>
                      <span className="small muted">{b.status === "upcoming" ? "Coming soon" : b.year}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.href} href={base + n.href}>
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <Link className="btn btn-primary hdr-cta" href={`${base}/books`}>
          Read the books
        </Link>
        <details className="menu">
          <summary aria-label="Menu">
            <span className="menu-bars" aria-hidden="true" />
          </summary>
          <nav className="menu-panel" aria-label="Mobile">
            <Link href={base}>Home</Link>
            {site.nav.map((n) => (
              <Link key={n.href} href={base + n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
