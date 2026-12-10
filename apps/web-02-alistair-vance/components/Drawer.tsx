"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Accessible side drawer: Escape or the backdrop closes it, focus moves in, and the page behind stays put. */
export default function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";
    if (!reduce) {
      gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: "power4.out" });
      gsap.fromTo(shade.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    }
    panel.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <div ref={shade} className="absolute inset-0 bg-black/55" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        data-lenis-prevent
        className="drawer-panel absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto p-8 md:p-12 outline-none"
      >
        <button onClick={onClose} className="drawer-close" aria-label="Close">
          Close
        </button>
        <h2 className="mt-6 text-3xl md:text-4xl">{title}</h2>
        <div className="mt-6 space-y-4">{children}</div>
      </div>
    </div>
  );
}
