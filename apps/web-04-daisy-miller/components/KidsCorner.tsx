"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import Sticker from "./Sticker";
import { crayons, stickers } from "@/lib/data";

type Placed = { id: number; e: string; x: number; y: number };
const FOXY = ["Hello! I am Foxy!", "I found my sock!", "Let's read a story!", "Can I have a hug?"];
const SHAPES = ["sun", "cloud", "leaves", "trunk", "fox"] as const;

export default function KidsCorner() {
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const next = useRef(1);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const [color, setColor] = useState(crayons[0]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [foxy, setFoxy] = useState(0);
  const foxyEl = useRef<HTMLButtonElement>(null);

  const rel = (e: React.PointerEvent) => {
    const r = board.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const add = (emoji: string) => {
    const r = board.current!.getBoundingClientRect();
    setPlaced((p) => [...p, { id: next.current++, e: emoji, x: r.width / 2 - 28 + (Math.random() - 0.5) * 120, y: r.height / 2 - 28 + (Math.random() - 0.5) * 80 }]);
  };
  const start = (e: React.PointerEvent, s: Placed) => {
    const p = rel(e);
    drag.current = { id: s.id, dx: p.x - s.x, dy: p.y - s.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = rel(e);
    setPlaced((all) => all.map((s) => (s.id === d.id ? { ...s, x: p.x - d.dx, y: p.y - d.dy } : s)));
  };
  const nudge = (s: Placed, key: string) => {
    const step = 16;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[key];
    if (d) setPlaced((all) => all.map((x) => (x.id === s.id ? { ...x, x: x.x + d[0], y: x.y + d[1] } : x)));
    if (key === "Delete" || key === "Backspace") setPlaced((all) => all.filter((x) => x.id !== s.id));
  };
  const bounce = () => {
    setFoxy((n) => (n + 1) % FOXY.length);
    if (foxyEl.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(foxyEl.current, { scale: 0.8, rotation: -10 }, { scale: 1, rotation: 0, duration: 1, ease: "elastic.out(1,0.4)" });
    }
  };
  const shape = (n: (typeof SHAPES)[number]) => ({ fill: fills[n] ?? "#ffffff", stroke: "#2a3a30", strokeWidth: 3, onClick: () => setFills((f) => ({ ...f, [n]: color })), style: { cursor: "pointer" } as const, tabIndex: 0, role: "button", "aria-label": `Colour the ${n}`, onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && setFills((f) => ({ ...f, [n]: color })) });

  return (
    <div className="mt-12 grid gap-20">
      <section aria-labelledby="board-h">
        <h2 id="board-h" className="text-4xl">Sticker board</h2>
        <p className="mt-2 max-w-xl">Tap a sticker to add it, then drag it anywhere. With a keyboard, use the arrow keys to move one and Delete to remove it.</p>
        <ul className="mt-6 flex flex-wrap gap-3" style={{ perspective: 600 }}>
          {stickers.map((s) => (
            <li key={s}><Sticker label={`Add sticker ${s}`} onClick={() => add(s)}>{s}</Sticker></li>
          ))}
        </ul>
        <div ref={board} className="paper relative mt-6 h-[22rem] touch-none overflow-hidden md:h-[28rem]" onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
          {!placed.length && <p className="font-display absolute inset-0 grid place-items-center text-2xl opacity-40">Your board is empty. Add a sticker!</p>}
          {placed.map((s) => (
            <button key={s.id} className="absolute cursor-grab text-5xl active:cursor-grabbing" style={{ left: s.x, top: s.y, touchAction: "none" }} aria-label={`Sticker ${s.e}. Drag, or use arrow keys.`} onPointerDown={(e) => start(e, s)} onKeyDown={(e) => nudge(s, e.key)} onDoubleClick={() => setPlaced((a) => a.filter((x) => x.id !== s.id))}>
              {s.e}
            </button>
          ))}
        </div>
        <button className="btn-ghost mt-4 !py-2" onClick={() => setPlaced([])}>Clear the board</button>
      </section>

      <section aria-labelledby="colour-h">
        <h2 id="colour-h" className="text-4xl">Colouring page</h2>
        <p className="mt-2">Pick a crayon, then tap a shape to colour it.</p>
        <div className="mt-5 flex gap-3" role="radiogroup" aria-label="Crayons">
          {crayons.map((c) => (
            <button key={c} role="radio" aria-checked={color === c} aria-label={`Crayon ${c}`} onClick={() => setColor(c)} className="h-10 w-10 rounded-full border-4" style={{ background: c, borderColor: color === c ? "#2a3a30" : "#fff" }} />
          ))}
        </div>
        <svg viewBox="0 0 400 260" className="paper mt-6 w-full max-w-xl" role="group" aria-label="Colouring picture of a fox under a tree">
          <circle cx="70" cy="60" r="34" {...shape("sun")} />
          <path d="M240 70 q0 -34 36 -34 q14 -24 44 -8 q36 -4 36 32 q0 18 -18 18 H260 q-20 0 -20 -8z" {...shape("cloud")} />
          <rect x="95" y="150" width="24" height="70" {...shape("trunk")} />
          <circle cx="107" cy="130" r="50" {...shape("leaves")} />
          <path d="M240 220 q0 -50 40 -58 l24 -34 l10 36 l30 10 q-6 40 -50 46z" {...shape("fox")} />
        </svg>
        <button className="btn-ghost mt-4 !py-2" onClick={() => setFills({})}>Start again</button>
      </section>

      <section aria-labelledby="foxy-h" className="paper p-8 text-center">
        <h2 id="foxy-h" className="text-4xl">Meet Foxy, the plush fox</h2>
        <button ref={foxyEl} onClick={bounce} className="mt-6 text-[7rem] leading-none" aria-label="Poke Foxy">🦊</button>
        <p className="font-display mt-4 text-2xl" aria-live="polite">{FOXY[foxy]}</p>
        <p className="mt-1 text-sm opacity-70">Tap Foxy to hear something new.</p>
      </section>
    </div>
  );
}
