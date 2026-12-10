"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** A thin gold border that draws itself around its content as it scrolls into view. */
export default function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".gf-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", stagger: 0.25, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  const common = { fill: "none", stroke: "#d4af37", pathLength: 1, strokeDasharray: 1, className: "gf-line", vectorEffect: "non-scaling-stroke" as const };
  return (
    <div ref={ref} className={`relative p-5 md:p-8 ${className}`}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <rect x="0.5" y="0.5" width="99" height="99" {...common} strokeWidth={1.5} />
        <rect x="2.2" y="2.2" width="95.6" height="95.6" {...common} strokeWidth={0.6} />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}
