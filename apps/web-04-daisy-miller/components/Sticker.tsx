"use client";

import { useRef } from "react";
import gsap from "gsap";

/** A sticker that peels up at the corner on hover or focus, then springs back. */
export default function Sticker({ children, label, onClick, className = "" }: { children: React.ReactNode; label: string; onClick?: () => void; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const peel = () => {
    if (!ref.current || reduced()) return;
    gsap.to(ref.current, { rotationX: -22, rotationY: 14, rotationZ: -6, y: -6, transformPerspective: 500, transformOrigin: "0% 100%", duration: 0.35, ease: "power2.out" });
  };
  const stick = () => {
    if (!ref.current || reduced()) return;
    gsap.to(ref.current, { rotationX: 0, rotationY: 0, rotationZ: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.4)" });
  };
  return (
    <button ref={ref} type="button" aria-label={label} onClick={onClick} onPointerEnter={peel} onPointerLeave={stick} onFocus={peel} onBlur={stick} className={`rounded-2xl border-4 border-white bg-[#fffdf6] p-3 text-5xl shadow-md ${className}`}>
      {children}
    </button>
  );
}
