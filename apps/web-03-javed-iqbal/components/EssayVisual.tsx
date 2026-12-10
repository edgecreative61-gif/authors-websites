"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { essay } from "@/lib/data";

/** A visual essay: the sticky drawing on the right changes as each idea scrolls into place. */
export default function EssayVisual() {
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".essay-step").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setStep(i) });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  const on = (i: number) => ({ opacity: step === i ? 1 : 0, transition: "opacity .8s ease" });
  return (
    <div ref={root} className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
      <div>
        {essay.map((e, i) => (
          <section key={e.key} className="essay-step flex min-h-[80vh] flex-col justify-center" aria-labelledby={`e-${e.key}`}>
            <p className="text-sm italic text-[#d4af37]">Motif {i + 1} of 3</p>
            <h2 id={`e-${e.key}`} className="mt-2 text-[clamp(2.4rem,5vw,4rem)]">{e.title}</h2>
            <p className="mt-5 max-w-md text-xl leading-relaxed">{e.text}</p>
          </section>
        ))}
      </div>
      <div className="relative hidden md:block">
        <div className="sticky top-0 flex h-screen items-center">
          <svg viewBox="0 0 300 300" className="w-full max-w-md" role="img" aria-label={`Illustration of ${essay[step].title}`}>
            <g style={on(0)} fill="none" stroke="#d4af37">
              {[28, 56, 84, 112, 140].map((r, i) => (
                <circle key={r} cx="150" cy="150" r={step === 0 ? r : r * 0.5} strokeWidth={i === 4 ? 2 : 1} style={{ transition: `r 1.2s ${i * 0.12}s ease` }} />
              ))}
              <circle cx="150" cy="150" r="5" fill="#d4af37" />
            </g>
            <g style={on(1)} fill="none" stroke="#d4af37" strokeWidth="2">
              <path d="M30 250 C 90 230, 130 130, 250 50" strokeDasharray="6 6" />
              <path d="M250 50 l-22 4 m22 -4 l-6 20" strokeLinecap="round" />
              <path d="M214 76 q18 -10 36 -26 q-8 22 -22 36 z" fill="#d4af37" stroke="none" />
            </g>
            <g style={on(2)} fill="#d4af37" stroke="none">
              <path d="M200 40 a30 30 0 1 0 28 40 a24 24 0 1 1 -28 -40z" />
              {[40, 80, 120, 160, 200, 240].map((x, i) => (
                <circle key={x} cx={x} cy={236 - Math.sin(i) * 10} r="7" />
              ))}
              <path d="M20 250 H280" stroke="#d4af37" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
