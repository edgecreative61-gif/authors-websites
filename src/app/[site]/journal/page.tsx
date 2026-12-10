import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/Crumbs";
import { PostList } from "@/components/PostList";

type P = { params: Promise<{ site: string }> };

const titles: Record<string, string> = { website1: "From the Writing Desk", website2: "The Dossier", website3: "From the Study", website4: "For Grown-Ups" };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const site = await loadSite(params);
  return pageMeta(site, { title: titles[site.id], description: `Articles and notes from ${site.author} on writing, books and ${site.genre.toLowerCase()}.`, path: "/journal" });
}

export default async function Journal({ params }: P) {
  const site = await loadSite(params);
  return (
    <>
      <div className="wrap"><Crumbs site={site} items={[{ label: titles[site.id] }]} /></div>
      <PageHead title={titles[site.id]} lede={`Notes and articles from ${site.author}.`} />
      <section className="sec">
        <div className="wrap narrow">
          <PostList posts={[...site.posts].sort((a, b) => b.date.localeCompare(a.date))} site={site} />
        </div>
      </section>
    </>
  );
}
