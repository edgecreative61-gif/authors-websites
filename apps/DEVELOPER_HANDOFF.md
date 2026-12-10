# Author sites: developer handoff

Four independent Next.js 16 apps (App Router, TypeScript, Tailwind v4, GSAP + ScrollTrigger, Lenis, React Three Fiber). Each has its own package.json, so each developer works only in their own folder.

| App | Author | Port | Pages |
|---|---|---|---|
| web-01-evelyn-vance | Evelyn Vance | 3001 | /, /novels, /study, /readers-club |
| web-02-alistair-vance | Alistair Vance | 3002 | /, /the-vault, /cipher-room, /dossier |
| web-03-javed-iqbal | Javed Iqbal | 3003 | /, /kulliyat, /philosophy, /society |
| web-04-daisy-miller | Daisy Miller | 3004 | /, /stories, /kids-corner, /parents-teachers |

## Run
```
cd apps/<app>
npm install
npm run dev -- -p <port>      # development
npm run build && npm start -- -p <port>
```

## Images (public/images/)
author.jpg, book-1.jpg to book-4.jpg, bundle.jpg. Replace a file with the same name and it appears everywhere. If a file is missing, a styled fallback is shown.

## Notes
- Content lives in `lib/data.ts` per app. It is placeholder copy; replace it.
- Forms (readers club, school visit, dossier) use `mailto:`; there is no backend.
- 3D scenes are in `components/*Scene.tsx`, loaded with `next/dynamic` (ssr false), dispose their textures, and fall back to on-demand rendering with prefers-reduced-motion.
- `next.config.ts` sets `turbopack.root` so each app builds independently of the repo root.
- The repo root site (/website1 to /website4) is separate and untouched by these apps.
