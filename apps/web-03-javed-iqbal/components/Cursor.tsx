"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** A soft ring that follows the pointer and grows over interactive elements. Fine pointers only; the real cursor stays visible. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    if (matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.opacity = "1";
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const hot = (e.target as HTMLElement | null)?.closest("a,button,[data-cursor]");
      gsap.to(el, { scale: hot ? 2.2 : 1, duration: 0.25, overwrite: "auto" });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      gsap.killTweensOf(el);
    };
  }, []);
  return <div ref={ring} aria-hidden="true" className="cursor-ring" />;
}
