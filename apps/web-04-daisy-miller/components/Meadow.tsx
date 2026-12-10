"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Three layers of hills that drift at different speeds as you scroll past. */
export default function Meadow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".hill").forEach((el, i) => {
        gsap.to(el, { yPercent: -(10 + i * 12), ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const hill = (color: string, d: string, cls: string) => (
    <svg className={`hill absolute bottom-0 left-0 w-full ${cls}`} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  );
  return (
    <div ref={ref} className="relative -mt-24 h-[22rem] overflow-hidden md:h-[26rem]" aria-hidden="true">
      {hill("#b7d9a3", "M0 120 Q 360 20 720 110 T 1440 90 V220 H0z", "h-[85%]")}
      {hill("#9ccb86", "M0 150 Q 300 70 640 140 T 1440 120 V220 H0z", "h-[70%]")}
      {hill("#7fb069", "M0 170 Q 360 110 720 165 T 1440 150 V220 H0z", "h-[55%]")}
    </div>
  );
}
