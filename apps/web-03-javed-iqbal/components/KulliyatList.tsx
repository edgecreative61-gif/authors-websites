"use client";

import Pic from "./Pic";
import Tilt from "./Tilt";
import GoldFrame from "./GoldFrame";
import { Reveal } from "./Reveal";
import { volumes } from "@/lib/data";

export default function KulliyatList() {
  return (
    <Reveal className="mt-14 grid gap-16">
      {volumes.map((v) => (
        <GoldFrame key={v.slug}>
          <article className="grid items-center gap-8 md:grid-cols-[minmax(0,16rem)_1fr]">
            <Tilt max={7}>
              <Pic src={v.image} alt={`Cover of ${v.title}`} fallback={v.title} className="gilt w-full" />
            </Tilt>
            <div>
              <p className="text-sm italic text-[#d4af37]">{v.year}</p>
              <h2 className="mt-1 text-5xl">{v.title}</h2>
              <p className="mt-3 max-w-xl opacity-90">{v.blurb}</p>
              <blockquote className="font-display mt-6 border-l border-[#d4af37] pl-5 text-2xl italic leading-relaxed text-[#f6e8bd]">
                {v.stanza.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </blockquote>
              <details className="mt-5">
                <summary className="cursor-pointer text-[#d4af37] underline underline-offset-4">Stanza commentary</summary>
                <p className="mt-3 max-w-xl leading-relaxed opacity-90">{v.commentary}</p>
              </details>
            </div>
          </article>
        </GoldFrame>
      ))}
    </Reveal>
  );
}
