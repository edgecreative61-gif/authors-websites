"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/";

/** Text that scrambles into place, on first view and again on hover. */
export default function CipherText({ text, className = "", as: Tag = "span" }: { text: string; className?: string; as?: "span" | "h1" | "h2" | "p" }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const ref = useRef<HTMLElement>(null);
  const run = useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const step = (now: number) => {
      const t = (now - start) / 900;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < t * text.length ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (t < 1) raf.current = requestAnimationFrame(step);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(step);
  }, [text]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (run(), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [run]);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} className={className} onPointerEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </T>
  );
}
