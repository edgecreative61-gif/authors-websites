"use client";

import { useRef } from "react";
import gsap from "gsap";

/** Perspective tilt that follows the pointer. Does nothing on touch or for reduced motion. */
export default function Tilt({ children, max = 10, className = "" }: { children: React.ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => !matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div
      ref={ref}
      className={className}
      style={{ transformStyle: "preserve-3d" }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !ok()) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotationY: px * max * 2, rotationX: -py * max * 2, transformPerspective: 900, duration: 0.4, ease: "power2.out", overwrite: "auto" });
      }}
      onPointerLeave={() => ref.current && gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out", overwrite: "auto" })}
    >
      {children}
    </div>
  );
}
