"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { SiteId } from "@/content/types";

type Vars = Record<string, string | number>;
type Cfg = { hidden: Vars; shown: Vars; away: Vars; oIn?: string; oOut?: string };

/** Each site wipes the screen differently during page transitions. */
const CFG: Record<SiteId, Cfg> = {
  website1: { hidden: { yPercent: 100 }, shown: { yPercent: 0 }, away: { yPercent: -100 } },
  website2: { hidden: { xPercent: -100 }, shown: { xPercent: 0 }, away: { xPercent: 100 } },
  website3: { hidden: { scale: 0 }, shown: { scale: 1 }, away: { scale: 0 } },
  website4: { hidden: { scaleY: 0 }, shown: { scaleY: 1 }, away: { scaleY: 0 }, oIn: "50% 100%", oOut: "50% 0%" },
};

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

export function Motion({ siteId, brand }: { siteId: SiteId; brand: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const curtain = useRef<HTMLDivElement>(null);
  const lib = useRef<Lib | null>(null);
  const busy = useRef(false);
  const first = useRef(true);
  const reduce = useRef(false);

  const playOut = () => {
    const l = lib.current;
    if (!l || !curtain.current) return;
    const cfg = CFG[siteId];
    l.gsap.fromTo(
      curtain.current,
      { ...cfg.shown, transformOrigin: cfg.oOut },
      { ...cfg.away, duration: 0.65, delay: 0.1, ease: "power3.inOut", onComplete: () => void l.gsap.set(curtain.current, { clearProps: "all" }) },
    );
  };

  // One-time setup: preloader, page-transition link interception, pointer effects, header behaviour.
  useEffect(() => {
    const html = document.documentElement;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    reduce.current = mq.matches;
    if (mq.matches) return;
    const cfg = CFG[siteId];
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

    // page transition: wipe in, navigate, wipe out once the new route has mounted
    const onClick = (e: MouseEvent) => {
      const l = lib.current;
      if (!l || busy.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!(url.pathname === `/${siteId}` || url.pathname.startsWith(`/${siteId}/`))) return;
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;
      l.gsap.fromTo(
        curtain.current,
        { ...cfg.hidden, transformOrigin: cfg.oIn },
        {
          ...cfg.shown,
          duration: 0.55,
          ease: "power3.inOut",
          onComplete: () => router.push(url.pathname + url.search + url.hash),
        },
      );
      window.setTimeout(() => {
        if (busy.current) {
          busy.current = false;
          playOut();
        }
      }, 3500);
    };
    document.addEventListener("click", onClick, true);

    // magnetic primary buttons and 3D tilt on feature covers (mouse only)
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const btn = t?.closest?.<HTMLElement>(".btn-primary");
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", `${(e.clientX - (r.left + r.width / 2)) * 0.18}px`);
        btn.style.setProperty("--my", `${(e.clientY - (r.top + r.height / 2)) * 0.28}px`);
      }
      const tilt = t?.closest?.<HTMLElement>("[data-tilt]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
        tilt.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 14}deg`);
      }
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".btn-primary,[data-tilt]");
      if (el) ["--mx", "--my", "--rx", "--ry"].forEach((p) => el.style.removeProperty(p));
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
    }

    return () => {
      dead = true;
      killHeader?.();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteId]);

  // Per-route setup: scroll reveals, split headings, parallax. Runs again after every navigation.
  useEffect(() => {
    if (first.current) first.current = false;
    else if (busy.current) {
      busy.current = false;
      window.setTimeout(playOut, 120);
    }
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

        // gentle parallax on hero art and particles
        const hero = document.querySelector<HTMLElement>(".hero");
        if (hero) {
          const art = hero.querySelector<HTMLElement>(".stack,.hero-cover,.shelf");
          const dots = hero.querySelector<HTMLElement>(".particles");
          const scrub = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 };
          if (art) gsap.to(art, { yPercent: -9, ease: "none", scrollTrigger: scrub });
          if (dots) gsap.to(dots, { yPercent: 22, ease: "none", scrollTrigger: scrub });
        }
        const bh = document.querySelector<HTMLElement>(".book-hero");
        const bc = bh?.querySelector<HTMLElement>(".book-cover");
        if (bh && bc) gsap.to(bc, { yPercent: -6, ease: "none", scrollTrigger: { trigger: bh, start: "top top", end: "bottom top", scrub: 0.6 } });
      });

      document.querySelectorAll<HTMLElement>(".book-cover .cover,.hero-cover .cover").forEach((c) => c.setAttribute("data-tilt", ""));
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      dead = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      <div ref={curtain} className="curtain" aria-hidden="true" />
      <div className="curtain-mark" aria-hidden="true">
        {brand}
      </div>
    </>
  );
}
