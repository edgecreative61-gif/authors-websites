import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sites, siteIds } from "@/content";
import { loadSite } from "@/lib/site";
import { pageMeta, abs, formatDate } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { JsonLd } from "@/components/JsonLd";

type P = { params: Promise<{ site: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => siteIds.flatMap((site) => sites[site].posts.map((p) => ({ site, slug: p.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const site = await loadSite(params);
  const post = site.posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta(site, { title: post.title, description: post.excerpt, path: `/journal/${post.slug}`, type: "article" });
}

export default async function Post({ params }: P) {
  const { slug } = await params;
  const site = await loadSite(params);
  const post = site.posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <article>
      <div className="wrap"><Crumbs site={site} items={[{ label: "Journal", href: "/journal" }, { label: post.title }]} /></div>
      <header className="phead">
        <div className="wrap narrow">
          <time className="small muted" dateTime={post.date}>{formatDate(post.date)}</time>
          <h1 className="h1">{post.title}</h1>
          <p className="lede">{post.excerpt}</p>
        </div>
      </header>
      <section className="sec">
        <div className="wrap narrow prose">
          {post.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p><Link className="link" href={`/${site.id}/journal`}>Back to all articles</Link></p>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          url: abs(site, `/journal/${post.slug}`),
          mainEntityOfPage: abs(site, `/journal/${post.slug}`),
          author: { "@type": "Person", name: site.author, url: abs(site) },
          publisher: { "@type": "Person", name: site.author },
        }}
      />
    </article>
  );
}
