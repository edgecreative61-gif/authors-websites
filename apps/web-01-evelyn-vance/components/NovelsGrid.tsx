"use client";

import { useState } from "react";
import Pic from "./Pic";
import Tilt from "./Tilt";
import Drawer from "./Drawer";
import { Reveal } from "./Reveal";
import { books, type Book } from "@/lib/data";

export default function NovelsGrid() {
  const [open, setOpen] = useState<Book | null>(null);
  return (
    <>
      <Reveal className="mt-14 grid gap-14 md:grid-cols-2">
        {books.map((b) => (
          <article key={b.slug} className="grid items-start gap-6 sm:grid-cols-[minmax(0,12rem)_1fr]">
            <Tilt max={8}>
              <Pic src={b.image} alt={`Cover of ${b.title}`} fallback={b.title} className="book-cover w-full" />
            </Tilt>
            <div>
              <p className="text-terra text-sm font-semibold">{b.year}</p>
              <h2 className="mt-2 text-4xl">{b.title}</h2>
              <p className="mt-3 leading-relaxed opacity-80">{b.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                {b.tags.map((t) => (
                  <li key={t} className="rounded-full border border-slate/20 px-3 py-1">{t}</li>
                ))}
              </ul>
              <button className="btn-ghost mt-6" onClick={() => setOpen(b)}>Peek inside</button>
            </div>
          </article>
        ))}
      </Reveal>
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <>
            <p className="text-terra text-sm font-semibold">First pages</p>
            {open.excerpt.map((p) => (
              <p key={p} className="font-display text-xl leading-relaxed italic">{p}</p>
            ))}
            <p className="text-terra pt-4 text-sm font-semibold">About the book</p>
            {open.description.map((p) => (
              <p key={p} className="leading-relaxed opacity-85">{p}</p>
            ))}
          </>
        )}
      </Drawer>
    </>
  );
}
