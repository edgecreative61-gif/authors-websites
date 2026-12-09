import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSite, siteIds } from "@/content";
import { fontClass } from "@/lib/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { abs } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => siteIds.map((site) => ({ site }));

export async function generateMetadata({ params }: { params: Promise<{ site: string }> }): Promise<Metadata> {
  const site = getSite((await params).site);
  if (!site) return {};
  return {
    title: { default: `${site.brand}: ${site.tagline}`, template: `%s | ${site.brand}` },
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: site.author, url: abs(site) }],
    applicationName: site.brand,
  };
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ site: string }> }) {
  const site = getSite((await params).site);
  if (!site) notFound();
  return (
    <div className={`site ${fontClass[site.id]}`} data-site={site.id}>
      <SiteHeader site={site} />
      <main id="main">{children}</main>
      <SiteFooter site={site} />
    </div>
  );
}
