import Link from "next/link";
import type { Book, SiteConfig } from "@/content/types";
import { Cover } from "./Cover";

export function BookCard({ book, site }: { book: Book; site: SiteConfig }) {
  return (
    <article className="bcard">
      <Link href={`/${site.id}/books/${book.slug}`} className="bcard-cover" aria-label={book.title}>
        <Cover book={book} site={site} />
      </Link>
      <div className="bcard-body">
        <p className="small muted">{book.status === "upcoming" ? "Coming soon" : book.year}</p>
        <h3 className="h3"><Link href={`/${site.id}/books/${book.slug}`}>{book.title}</Link></h3>
        <p>{book.blurb}</p>
        <Link className="link" href={`/${site.id}/books/${book.slug}`}>
          {book.status === "upcoming" ? "About this book" : "Read more"}
        </Link>
      </div>
    </article>
  );
}
