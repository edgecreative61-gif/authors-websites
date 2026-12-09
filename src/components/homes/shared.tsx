import Link from "next/link";
import type { SiteConfig } from "@/content/types";
import { PostList } from "../PostList";

export const pair = (s: string) => {
  const [t, ...r] = s.split("|");
  return { title: t, text: r.join("|") };
};

export function LatestPosts({ site, title }: { site: SiteConfig; title: string }) {
  const posts = [...site.posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="sec" aria-labelledby="posts-h">
      <div className="wrap narrow">
        <h2 id="posts-h" className="h2">{title}</h2>
        <PostList posts={posts} site={site} />
        <p><Link className="link" href={`/${site.id}/journal`}>See all articles</Link></p>
      </div>
    </section>
  );
}
