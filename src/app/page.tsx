import type { Metadata } from "next";
import Link from "next/link";
import { sites, siteIds } from "@/content";

export const metadata: Metadata = {
  title: "Author websites",
  description: "Index of the four author websites.",
  robots: { index: false, follow: false },
};

export default function Hub() {
  return (
    <main className="hub">
      <h1>Author websites</h1>
      <p>Four complete author sites in one Next.js project. Open any of them below.</p>
      <ul>
        {siteIds.map((id) => (
          <li key={id}>
            <Link href={`/${id}`}>
              <strong>/{id}</strong>
              <span>{sites[id].brand}</span>
              <small>{sites[id].genre}</small>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
