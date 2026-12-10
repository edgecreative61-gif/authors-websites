"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { couplets } from "@/lib/data";

/** Each couplet lights up as it crosses the middle of the screen and dims after. */
export default function Couplets() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".couplet").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 38%", toggleClass: { targets: el, className: "is-on" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="mx-auto max-w-4xl space-y-[18vh] px-6 py-[14vh] text-center">
      {couplets.map((c) => (
        <figure key={c.note} className="couplet">
          <blockquote className="font-display text-[clamp(1.7rem,4vw,3rem)] leading-snug text-[#f6e8bd]">
            {c.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </blockquote>
          <figcaption className="mt-5 text-sm italic text-[#d4af37]">{c.note}</figcaption>
        </figure>
      ))}
    </div>
  );
}
