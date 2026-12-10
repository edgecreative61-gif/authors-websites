import Image from "next/image";
import type { Book, SiteConfig } from "@/content/types";

export function Cover({ book, site, size = "md" }: { book: Book; site: SiteConfig; size?: "sm" | "md" | "lg" }) {
  if (book.image) {
    return (
      <div className={`cover cover-img cover-${size}`} data-cover={book.cover}>
        <Image src={book.image} alt={`Cover of ${book.title} by ${site.author}`} width={424} height={624} sizes="(max-width:860px) 45vw, 20rem" />
      </div>
    );
  }
  return (
    <div className={`cover cover-${size}`} data-cover={book.cover} role="img" aria-label={`Cover of ${book.title} by ${site.author}`}>
      <span className="cover-series">{book.series ?? site.genre}</span>
      <span className="cover-title">{book.title}</span>
      <span className="cover-author">{site.author}</span>
    </div>
  );
}
