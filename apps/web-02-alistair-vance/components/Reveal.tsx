"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Staggers its direct children in as the block scrolls into view. */
export function Reveal({ children, className = "", y = 36, stagger = 0.09 }: { children: React.ReactNode; className?: string; y?: number; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.children, { y, opacity: 0, duration: 0.9, ease: "power3.out", stagger, scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, [y, stagger]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Reveals each supplied line from behind a mask, one after another. */
export function LineReveal({ lines, className = "", lineClassName = "" }: { lines: string[]; className?: string; lineClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".lr-in", { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.14, scrollTrigger: { trigger: ref.current, start: "top 80%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {lines.map((l) => (
        <span key={l} className={`block overflow-hidden ${lineClassName}`}>
          <span className="lr-in block">{l}</span>
        </span>
      ))}
    </div>
  );
}
