"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { SiteId } from "@/content/types";

type Lib = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  SplitText: typeof import("gsap/SplitText").SplitText;
};
let libPromise: Promise<Lib> | null = null;
let gate: Promise<void> | null = null;
/** GSAP is only fetched after the first user interaction, so it never competes with first paint and hydration. */
const whenIdle = () =>
  (gate ??= new Promise<void>((res) => {
    const evs = ["scroll", "pointerdown", "pointermove", "keydown", "touchstart", "wheel"];
    const go = () => {
      evs.forEach((e) => removeEventListener(e, go));
      res();
    };
    evs.forEach((e) => addEventListener(e, go, { passive: true, once: true }));
  }));
const loadLib = () => whenIdle().then(realLoad);
const realLoad = () =>
  (libPromise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(([g, s, t]) => {
    g.gsap.registerPlugin(s.ScrollTrigger, t.SplitText);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger, SplitText: t.SplitText };
  }));

const REVEAL =
  ".bcard,.svc,.pillar,.tri-item,.files li,.post,.facts,.faq details,.new-grid>*,.news-in>*,.prose>p,.about-grid>*";

export function Motion({ siteId }: { siteId: SiteId }) {
  const pathname = usePathname();
  const lib = useRef<Lib | null>(null);
  const reduce = useRef(false);

  // One-time setup: header behaviour (hides on scroll down). No page-change effects.
  useEffect(() => {
    const html = document.documentElement;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    reduce.current = mq.matches;
    if (mq.matches) return;
    let dead = false;
    let killHeader: (() => void) | undefined;

    loadLib().then((l) => {
      if (dead) return;
      lib.current = l;
      const { gsap, ScrollTrigger } = l;
      html.classList.add("gsap-ready");

      // header hides while scrolling down, returns on scroll up
      const hdr = document.querySelector<HTMLElement>(".hdr");
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (!hdr) return;
          const hide = self.direction === 1 && self.scroll() > 240 && !hdr.matches(":focus-within, :hover") && !hdr.querySelector("details[open]");
          hdr.toggleAttribute("data-hidden", hide);
        },
      });
      killHeader = () => st.kill();
    });

    return () => {
      dead = true;
      killHeader?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteId]);

  // Per-route setup: scroll reveals and split headings. Runs again after every navigation.
  useEffect(() => {
    document.querySelectorAll("details.menu[open]").forEach((d) => d.removeAttribute("open"));
    document.documentElement.removeAttribute("data-nav");
    document.querySelector(".hdr")?.removeAttribute("data-hidden");

    if (reduce.current) return;
    let dead = false;
    let ctx: { revert: () => void } | undefined;

    loadLib().then(({ gsap, ScrollTrigger, SplitText }) => {
      if (dead) return;
      const vh = window.innerHeight;
      const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92;

      ctx = gsap.context(() => {
        // staggered card/section reveals (only for content below the first screen)
        const els = gsap.utils.toArray<HTMLElement>(REVEAL).filter(below);
        gsap.set(els, { opacity: 0, y: 40, transition: "none" });
        ScrollTrigger.batch(els, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              overwrite: true,
              onComplete: () => void gsap.set(batch, { clearProps: "all" }),
            }),
        });

        // masked line reveal on section headings
        gsap.utils.toArray<HTMLElement>(".sec .h2").filter(below).forEach((h) => {
          if (h.closest(".news")) return;
          SplitText.create(h, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 0.9,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: { trigger: h, start: "top 88%", once: true },
              }),
          });
        });

      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      dead = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
