/** Ramzan atmosphere: a glowing crescent and swaying fanoos lanterns. Pure SVG + CSS, no JS. */
const LANTERNS = [
  { left: "2.5%", len: 120, size: 58, delay: "0s", dur: "5.2s" },
  { left: "47%", len: 70, size: 46, delay: "-1.7s", dur: "6.1s" },
  { left: "88%", len: 150, size: 64, delay: "-3.1s", dur: "5.6s" },
  { left: "70%", len: 55, size: 40, delay: "-2.2s", dur: "6.6s" },
];

function Lantern({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.7} viewBox="0 0 60 102" aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id="lg" cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="0.5" stopColor="#f2b93c" />
          <stop offset="1" stopColor="#b9801a" stopOpacity="0.9" />
        </radialGradient>
      </defs>
      <circle cx="30" cy="8" r="4" fill="none" stroke="#d4af37" strokeWidth="2" />
      <path d="M22 22 Q30 6 38 22 Z" fill="#d4af37" />
      <rect x="18" y="22" width="24" height="5" rx="2" fill="#c49a3c" />
      <path d="M18 27 C6 44 6 62 18 78 H42 C54 62 54 44 42 27 Z" fill="url(#lg)" className="ramzan-glow" />
      <path d="M30 27 V78 M18 27 C24 44 24 62 18 78 M42 27 C36 44 36 62 42 78 M10 52 H50" stroke="#7a5410" strokeWidth="1.2" fill="none" opacity="0.7" />
      <rect x="16" y="78" width="28" height="5" rx="2" fill="#c49a3c" />
      <path d="M22 83 L30 98 L38 83 Z" fill="#d4af37" />
    </svg>
  );
}

export default function RamzanDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden="true">
      <style>{`
        @keyframes ramzan-sway { 0%,100% { transform: rotate(-5deg) } 50% { transform: rotate(5deg) } }
        @keyframes ramzan-flick { 0%,100% { opacity: .85 } 40% { opacity: 1 } 55% { opacity: .75 } 75% { opacity: .95 } }
        @keyframes ramzan-float { 0%,100% { transform: translateY(0) rotate(-8deg) } 50% { transform: translateY(-10px) rotate(-4deg) } }
        @keyframes ramzan-twinkle { 0%,100% { opacity: .2; transform: scale(.7) } 50% { opacity: 1; transform: scale(1.1) } }
        .ramzan-lantern { transform-origin: 50% 0; animation: ramzan-sway var(--dur) ease-in-out var(--delay) infinite; filter: drop-shadow(0 0 14px rgba(242,185,60,.55)); }
        .ramzan-glow { animation: ramzan-flick 2.6s ease-in-out infinite; }
        .ramzan-moon { animation: ramzan-float 9s ease-in-out infinite; filter: drop-shadow(0 0 26px rgba(255,226,140,.55)); }
        .ramzan-star { animation: ramzan-twinkle 3.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ramzan-lantern, .ramzan-glow, .ramzan-moon, .ramzan-star { animation: none } }
        @media (max-width: 760px) { .ramzan-hide-sm { display: none } }
      `}</style>

      <svg className="ramzan-moon absolute right-[9%] top-[13%] w-[88px] md:w-[120px]" viewBox="0 0 100 100">
        <path d="M66 10 A42 42 0 1 0 90 70 A34 34 0 1 1 66 10 Z" fill="#f4dc8c" />
      </svg>
      {[["12%", "30%"], ["20%", "12%"], ["64%", "22%"], ["80%", "36%"], ["38%", "10%"]].map(([l, t], i) => (
        <svg key={i} className="ramzan-star absolute w-3 md:w-4" style={{ left: l, top: t, animationDelay: `${i * 0.7}s` }} viewBox="0 0 20 20">
          <path d="M10 0 L12.4 7.6 L20 10 L12.4 12.4 L10 20 L7.6 12.4 L0 10 L7.6 7.6 Z" fill="#f4dc8c" />
        </svg>
      ))}

      {LANTERNS.map((l, i) => (
        <div key={i} className={`ramzan-lantern absolute top-0 ${i > 1 ? "ramzan-hide-sm" : ""}`} style={{ left: l.left, ["--dur" as string]: l.dur, ["--delay" as string]: l.delay }}>
          <div className="mx-auto h-[var(--len)] w-px bg-[#d4af37]/70" style={{ ["--len" as string]: `${l.len}px` }} />
          <Lantern size={l.size} />
        </div>
      ))}
    </div>
  );
}
