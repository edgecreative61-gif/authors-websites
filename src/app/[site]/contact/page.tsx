import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { pageMeta, abs } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/Crumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const site = await loadSite(params);
  return pageMeta(site, { title: `Contact ${site.author}`, description: `Get in touch with ${site.author} about books, events, interviews and media enquiries.`, path: "/contact" });
}

export default async function Contact({ params }: P) {
  const site = await loadSite(params);
  return (
    <>
      <div className="wrap"><Crumbs site={site} items={[{ label: "Contact" }]} /></div>
      <PageHead title="Get in touch" lede={`Questions, events, interviews or just a hello for ${site.author}. Replies usually take a few days.`} />
      <section className="sec">
        <div className="wrap narrow">
          <ContactForm site={site} />
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: abs(site, "/contact"), name: `Contact ${site.author}` }} />
    </>
  );
}
