"use client";

import { useState } from "react";
import { clues, suspects } from "@/lib/data";

const shift = (s: string, n: number) =>
  s.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 - n + 26) % 26) + 65));

/** A small mystery: pin the clues, decode the note, then accuse. Everything runs in the browser. */
export default function CipherRoom() {
  const [pinned, setPinned] = useState<string[]>([]);
  const [n, setN] = useState(0);
  const [verdict, setVerdict] = useState<string | null>(null);
  const decoded = shift("WKH OLEUDULDQ", n);
  const toggle = (id: string) => setPinned((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const ready = pinned.length >= 3;
  return (
    <div className="mt-12 grid gap-14">
      <section aria-labelledby="board-h">
        <h2 id="board-h" className="text-3xl">1. Pin the clues</h2>
        <p className="mt-2 opacity-70">Pin at least three clues to the board.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {clues.map((c) => {
            const on = pinned.includes(c.id);
            return (
              <li key={c.id}>
                <button onClick={() => toggle(c.id)} aria-pressed={on} className={`w-full border p-5 text-left transition-colors ${on ? "border-[#e24b4b] bg-[#2a0b0b]" : "border-white/15 bg-[#14171f] hover:border-white/40"}`}>
                  <span className="mono block text-[#e24b4b]">{on ? "Pinned" : "Tap to pin"}</span>
                  <span className="mt-2 block text-2xl text-white">{c.title}</span>
                  <span className="mt-2 block leading-relaxed opacity-80">{c.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="cipher-h">
        <h2 id="cipher-h" className="text-3xl">2. Decode the note</h2>
        <p className="mt-2 opacity-70">The torn note reads WKH OLEUDULDQ. Turn the dial until it makes sense.</p>
        <div className="mt-6 border border-white/15 bg-[#14171f] p-6">
          <label htmlFor="dial" className="mono block">Shift: {n}</label>
          <input id="dial" type="range" min={0} max={25} value={n} onChange={(e) => setN(+e.target.value)} className="mt-3 w-full accent-[#9e1b1b]" />
          <p className="mono mt-6 text-3xl tracking-widest text-white" aria-live="polite">{decoded}</p>
        </div>
      </section>

      <section aria-labelledby="accuse-h">
        <h2 id="accuse-h" className="text-3xl">3. Make your accusation</h2>
        <p className="mt-2 opacity-70">{ready ? "You have enough on the board. Who lit the lamp?" : "Pin three clues first."}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {suspects.map((s) => (
            <li key={s.id}>
              <button disabled={!ready} onClick={() => setVerdict(s.id)} className="h-full w-full border border-white/15 bg-[#14171f] p-5 text-left transition-colors enabled:hover:border-[#e24b4b] disabled:opacity-40">
                <span className="block text-2xl text-white">{s.name}</span>
                <span className="mt-2 block text-sm leading-relaxed opacity-75">{s.alibi}</span>
              </button>
            </li>
          ))}
        </ul>
        {verdict && (
          <p role="status" className={`mt-6 border-l-2 p-5 text-lg ${verdict === "librarian" ? "border-green-500 bg-green-950/40" : "border-[#e24b4b] bg-[#2a0b0b]"}`}>
            {verdict === "librarian"
              ? "Case closed. The key, the small footprints and the decoded note all point to the Librarian."
              : "Not quite. Check the key, the footprints and the decoded note again."}
          </p>
        )}
      </section>
    </div>
  );
}
