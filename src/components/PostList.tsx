import Link from "next/link";
import type { Post, SiteConfig } from "@/content/types";
import { formatDate } from "@/lib/seo";

export function PostList({ posts, site }: { posts: Post[]; site: SiteConfig }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug} className="post">
          <time className="small muted" dateTime={p.date}>{formatDate(p.date)}</time>
          <h3 className="h3"><Link href={`/${site.id}/journal/${p.slug}`}>{p.title}</Link></h3>
          <p>{p.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}
