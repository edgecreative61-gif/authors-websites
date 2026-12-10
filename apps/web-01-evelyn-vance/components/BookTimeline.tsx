"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Pic from "./Pic";
import Tilt from "./Tilt";
import { books } from "@/lib/data";

/** Pinned horizontal scroll through the four novels on wide screens; a simple vertical list elsewhere. */
export default function BookTimeline() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: wrap.current, pin: true, scrub: 1, end: () => "+=" + dist(), invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={wrap} aria-labelledby="timeline-h" className="relative overflow-hidden py-16 md:flex md:h-screen md:items-center md:py-0">
      <h2 id="timeline-h" className="sr-only">The four novels, in order</h2>
      <div ref={track} className="flex flex-col gap-16 px-6 md:w-max md:flex-row md:items-center md:gap-24 md:px-[12vw]">
        {books.map((b, i) => (
          <article key={b.slug} className="grid items-center gap-8 md:w-[62vw] md:max-w-4xl md:grid-cols-[minmax(0,18rem)_1fr]">
            <Tilt>
              <Link href="/novels" aria-label={`${b.title}, see all novels`}>
                <Pic src={b.image} alt={`Cover of ${b.title}`} fallback={b.title} className="book-cover w-full" />
              </Link>
            </Tilt>
            <div>
              <p className="text-terra text-sm font-semibold">{b.year}  ·  Book {i + 1} of 4</p>
              <h3 className="mt-3 text-5xl md:text-6xl">{b.title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed opacity-80">{b.blurb}</p>
              <Link href="/novels" className="btn-ghost mt-7">Peek inside</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
