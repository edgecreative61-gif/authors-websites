"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";

type L = { href: string; label: string };

/** Floating glass navigation with a full-screen menu on small screens. Themed through CSS variables. */
export default function Nav({ brand, links, cta }: { brand: string; links: L[]; cta: L }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(menu.current, { clipPath: "circle(0% at 90% 4%)" }, { clipPath: "circle(150% at 90% 4%)", duration: 0.8, ease: "power3.inOut" });
      gsap.from(".menu-link", { y: 40, opacity: 0, stagger: 0.08, delay: 0.25, duration: 0.6, ease: "power3.out" });
    }
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="nav-glass fixed left-1/2 top-4 z-[70] flex w-[min(94%,64rem)] -translate-x-1/2 items-center justify-between rounded-full px-5 py-2.5">
        <Link href="/" className="nav-brand text-xl font-semibold">{brand}</Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} className="nav-link text-sm">
              {l.label}
            </Link>
          ))}
          <Magnetic>
            <Link href={cta.href} className="btn-main !py-2 !px-4 text-sm">{cta.label}</Link>
          </Magnetic>
        </nav>
        <button className="nav-burger md:hidden text-sm font-semibold" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          Menu
        </button>
      </header>
      {open && (
        <div id="mobile-menu" ref={menu} role="dialog" aria-modal="true" aria-label="Menu" className="menu-sheet fixed inset-0 z-[90] flex flex-col justify-center gap-5 p-10">
          <button className="absolute right-6 top-6 text-sm font-semibold" onClick={() => setOpen(false)}>Close</button>
          {[...links, cta].map((l) => (
            <Link key={l.href} href={l.href} className="menu-link text-4xl font-semibold" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
