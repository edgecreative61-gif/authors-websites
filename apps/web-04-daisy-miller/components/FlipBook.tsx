"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import Pic from "./Pic";
import type { Story } from "@/lib/data";

/** Turns pages with a quick 3D flip. Page 0 is the cover. */
export default function FlipBook({ story }: { story: Story }) {
  const [i, setI] = useState(0);
  const leaf = useRef<HTMLDivElement>(null);
  const last = story.pages.length;
  const go = (n: number) => {
    if (n < 0 || n > last || n === i) return;
    const el = leaf.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return setI(n);
    const dir = n > i ? -1 : 1;
    gsap.timeline()
      .to(el, { rotationY: 90 * dir, transformPerspective: 1100, transformOrigin: dir < 0 ? "0% 50%" : "100% 50%", duration: 0.3, ease: "power2.in", onComplete: () => setI(n) })
      .fromTo(el, { rotationY: -90 * dir }, { rotationY: 0, duration: 0.45, ease: "elastic.out(1,0.6)" });
  };
  return (
    <div>
      <div ref={leaf} className="paper mx-auto grid aspect-[4/3] max-w-md place-items-center overflow-hidden p-0" aria-live="polite">
        {i === 0 ? (
          <Pic src={story.image} alt={`Cover of ${story.title}`} fallback={story.title} className="h-full w-full object-cover" />
        ) : (
          <p className="font-display px-8 text-center text-2xl leading-snug md:text-3xl">{story.pages[i - 1]}</p>
        )}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button className="btn-ghost !px-5 !py-2" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous page">Back</button>
        <span className="font-display" aria-hidden="true">{i === 0 ? "Cover" : `Page ${i} of ${last}`}</span>
        <button className="btn-main !px-5 !py-2" onClick={() => go(i + 1)} disabled={i === last} aria-label="Next page">Next</button>
      </div>
    </div>
  );
}
