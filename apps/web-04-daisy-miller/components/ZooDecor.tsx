/** Friendly animals that bob along the bottom of the hero, plus a few drifting butterflies and birds. */
const ANIMALS = [
  { e: "🦒", left: "3%", size: 5.2, delay: "0s" },
  { e: "🐘", left: "17%", size: 4.6, delay: "-0.6s" },
  { e: "🦊", left: "33%", size: 3.4, delay: "-1.1s" },
  { e: "🐵", left: "47%", size: 3.4, delay: "-0.3s" },
  { e: "🦁", left: "60%", size: 4.2, delay: "-0.9s" },
  { e: "🐧", left: "75%", size: 3.4, delay: "-1.4s" },
  { e: "🦓", left: "86%", size: 4.4, delay: "-0.5s" },
];
const FLYERS = [
  { e: "🦋", top: "26%", dur: "26s", delay: "0s", size: 2 },
  { e: "🐦", top: "14%", dur: "34s", delay: "-12s", size: 2.2 },
  { e: "🦋", top: "52%", dur: "30s", delay: "-20s", size: 1.8 },
];

export default function ZooDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
      <style>{`
        @keyframes zoo-bob { 0%,100% { transform: translateY(0) rotate(-3deg) } 50% { transform: translateY(-14px) rotate(3deg) } }
        @keyframes zoo-fly { from { transform: translateX(-12vw) translateY(0) } 50% { transform: translateX(55vw) translateY(-26px) } to { transform: translateX(112vw) translateY(0) } }
        .zoo-animal { animation: zoo-bob 2.6s ease-in-out infinite; transition: transform .25s cubic-bezier(.34,1.56,.64,1); cursor: pointer; user-select: none; }
        .zoo-animal:hover { transform: translateY(-30px) scale(1.18) rotate(-6deg); animation-play-state: paused; }
        .zoo-flyer { animation: zoo-fly var(--dur) linear var(--delay) infinite; }
        @media (prefers-reduced-motion: reduce) { .zoo-animal, .zoo-flyer { animation: none } }
        @media (max-width: 720px) { .zoo-hide-sm { display: none } }
      `}</style>
      {FLYERS.map((f, i) => (
        <span key={i} aria-hidden="true" className="zoo-flyer absolute left-0" style={{ top: f.top, fontSize: `${f.size}rem`, ["--dur" as string]: f.dur, ["--delay" as string]: f.delay }}>
          {f.e}
        </span>
      ))}
      {ANIMALS.map((a, i) => (
        <span key={i} aria-hidden="true" className={`zoo-animal pointer-events-auto absolute bottom-[2%] leading-none ${i % 2 ? "zoo-hide-sm" : ""}`} style={{ left: a.left, fontSize: `${a.size}rem`, animationDelay: a.delay }}>
          {a.e}
        </span>
      ))}
    </div>
  );
}
