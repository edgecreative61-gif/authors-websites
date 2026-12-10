"use client";

import { useState } from "react";
import Drawer from "./Drawer";
import Pic from "./Pic";
import Magnetic from "./Magnetic";
import { Reveal } from "./Reveal";
import { author, books, type Book } from "@/lib/data";

export default function ClubClient() {
  const [open, setOpen] = useState<Book | null>(null);
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <h1 className="text-[clamp(3rem,7vw,6rem)]">The Readers Club</h1>
        <p className="mt-5 max-w-xl text-lg opacity-80">Discussion guides for every novel, matching bookmarks and a short letter from Evelyn a few times a year.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20" aria-labelledby="guides-h">
        <h2 id="guides-h" className="text-4xl">Discussion guides</h2>
        <Reveal className="mt-8 grid gap-5 sm:grid-cols-2">
          {books.map((b) => (
            <button key={b.slug} onClick={() => setOpen(b)} className="flex items-center gap-5 rounded-lg border border-slate/15 p-4 text-left transition-colors hover:bg-white/60">
              <Pic src={b.image} alt="" fallback={b.title} className="book-cover w-16 shrink-0" />
              <span>
                <span className="font-display block text-2xl">{b.title}</span>
                <span className="text-sm opacity-70">Open the questions</span>
              </span>
            </button>
          ))}
        </Reveal>
      </section>

      <section className="bg-slate text-linen px-6 py-20" aria-labelledby="bm-h">
        <div className="mx-auto max-w-6xl">
          <h2 id="bm-h" className="text-4xl">Matching bookmarks</h2>
          <Reveal className="mt-10 flex flex-wrap gap-6">
            {books.map((b) => (
              <div key={b.slug} className="flex h-56 w-20 flex-col items-center justify-end rounded-b-md p-2 pb-4 text-center text-xs font-semibold" style={{ background: b.color, color: b.color === "#e6d6b2" ? "#1d2e28" : "#fff" }}>
                <span className="font-display text-base leading-tight">{b.title}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24" aria-labelledby="news-h">
        <h2 id="news-h" className="text-5xl">Letters from the study</h2>
        <p className="mt-4 opacity-80">Early chapters, guides and first word of every new novel. Opens your email app to send your sign-up to Evelyn.</p>
        <form action={`mailto:${author.email}`} method="post" encType="text/plain" className="mt-8 flex flex-col gap-4 sm:flex-row">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className="flex-1 rounded-full border border-slate/25 bg-white/70 px-5 py-3" />
          <Magnetic><button type="submit" className="btn-main">Join the club</button></Magnetic>
        </form>
      </section>

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open ? `${open.title}: discussion guide` : ""}>
        {open && (
          <ol className="list-decimal space-y-5 pl-5 text-lg leading-relaxed">
            {open.guide.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        )}
      </Drawer>
    </>
  );
}
