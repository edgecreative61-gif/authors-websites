import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { pageMeta, abs } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Home1 } from "@/components/homes/Home1";
import { Home2 } from "@/components/homes/Home2";
import { Home3 } from "@/components/homes/Home3";
import { Home4 } from "@/components/homes/Home4";

type P = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return pageMeta(await loadSite(params), { path: "" });
}

export default async function HomePage({ params }: P) {
  const site = await loadSite(params);
  const Home = { website1: Home1, website2: Home2, website3: Home3, website4: Home4 }[site.id];
  return (
    <>
      <Home site={site} />
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebSite", name: site.brand, url: abs(site), description: site.description },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.author,
            url: abs(site),
            jobTitle: "Author",
            description: site.tagline,
            knowsAbout: site.keywords,
            workExample: site.books.map((b) => ({ "@type": "Book", name: b.title, url: abs(site, `/books/${b.slug}`) })),
          },
        ]}
      />
    </>
  );
}
