import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
import { getSite, siteIds } from "@/content";
import { fontClass } from "@/lib/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { abs } from "@/lib/seo";
import { Motion } from "@/components/Motion";
import { Loader } from "@/components/Loader";

const palette: Record<string, [string, string]> = { website1: ["#14100d", "#d2412f"], website2: ["#0f2a43", "#f0a93b"], website3: ["#2f6b4f", "#ffd45e"], website4: ["#0a1413", "#c9a45c"] };
const favicon = (id: string, name: string) => {
  const [bg, fg] = palette[id];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${bg}"/><text x="32" y="45" font-size="38" font-family="Georgia,serif" font-weight="700" text-anchor="middle" fill="${fg}">${name.replace(/^Dr\. /, "")[0]}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
const themeColor: Record<string, string> = { website1: "#14100d", website2: "#f5f7fa", website3: "#fff6e4", website4: "#0a1413" };
export async function generateViewport({ params }: { params: Promise<{ site: string }> }): Promise<Viewport> {
  return { themeColor: themeColor[(await params).site] };
}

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
    icons: { icon: favicon(site.id, site.author) },
  };
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ site: string }> }) {
  const site = getSite((await params).site);
  if (!site) notFound();
  return (
    <div className={`site ${fontClass[site.id]}`} data-site={site.id}>
      <Loader brand={site.brand} tagline={site.tagline} />
      <Motion siteId={site.id} />
      <a className="announce" href="#join">{site.extras.announce}</a>
      <SiteHeader site={site} />
      <main id="main">{children}</main>
      <SiteFooter site={site} />
    </div>
  );
}
