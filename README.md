# Author Websites

Four author websites in one Next.js 16 (App Router, TypeScript) project.

| Route | Brand | Genre |
|---|---|---|
| `/website1` | Elias Crane | Legal thrillers |
| `/website2` | Naomi Okafor | Leadership books and speaking |
| `/website3` | Poppy Wren | Children's picture books |
| `/website4` | Isolde Marrow | Epic fantasy |

Each site has Home, About, Books, book detail pages, Journal, Contact and a 404.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

- `src/content/website*.ts` : all text, books and articles per site (edit here)
- `src/app/[site]/` : shared routes for all four sites
- `src/components/homes/` : one bespoke home page per site
- `src/styles/` : `base.css` plus one theme file per site
- `src/lib/seo.ts` : metadata, canonical URLs, helpers

## SEO

Per-page metadata, canonical, Open Graph, Twitter cards, JSON-LD (WebSite, Person, Book, BlogPosting, FAQPage, BreadcrumbList), `sitemap.xml`, `robots.txt`, per-site OG image.

## Notes

- Author names, books and articles are placeholders. Replace them in `src/content`.
- Forms post to `/api/contact`, which validates only. Connect an email provider there.
- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
