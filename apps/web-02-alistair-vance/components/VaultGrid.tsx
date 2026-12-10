"use client";

import { useState } from "react";
import Pic from "./Pic";
import Tilt from "./Tilt";
import Drawer from "./Drawer";
import { Reveal } from "./Reveal";
import { cases, type Case } from "@/lib/data";

export default function VaultGrid() {
  const [open, setOpen] = useState<Case | null>(null);
  return (
    <>
      <Reveal className="mt-14 grid gap-16">
        {cases.map((c, i) => (
          <article key={c.slug} className={`grid items-center gap-8 md:grid-cols-[minmax(0,18rem)_1fr] ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
            <div>
              <Tilt max={8}>
                <Pic src={c.image} alt={`Cover of ${c.title}`} fallback={c.title} className="case-cover w-full" />
              </Tilt>
            </div>
            <div>
              <p className="mono text-[#e24b4b]">{c.file} · {c.year}</p>
              <h2 className="mt-3 text-5xl md:text-6xl">{c.title}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-80">{c.blurb}</p>
              <ul className="mono mt-5 flex flex-wrap gap-3">
                {c.tags.map((t) => (
                  <li key={t} className="border border-white/20 px-3 py-1">{t}</li>
                ))}
              </ul>
              <button className="btn-ghost mt-7" onClick={() => setOpen(c)}>Open the file</button>
            </div>
          </article>
        ))}
      </Reveal>
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <>
            <p className="mono text-[#e24b4b]">{open.file}: summary</p>
            {open.description.map((p) => (
              <p key={p} className="leading-relaxed">{p}</p>
            ))}
            <p className="mono pt-4 text-[#e24b4b]">Evidence on file</p>
            <ul className="space-y-3">
              {open.evidence.map((e) => (
                <li key={e} className="border-l-2 border-[#9e1b1b] pl-4">{e}</li>
              ))}
            </ul>
          </>
        )}
      </Drawer>
    </>
  );
}
