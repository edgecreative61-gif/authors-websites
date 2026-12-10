"use client";

import { useState } from "react";
import Drawer from "./Drawer";
import Pic from "./Pic";
import Magnetic from "./Magnetic";
import { Reveal } from "./Reveal";
import { author, stories, visit, type Story } from "@/lib/data";

export default function TeacherPage() {
  const [open, setOpen] = useState<Story | null>(null);
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-36">
        <h1 className="text-[clamp(3rem,7vw,6rem)]">Parents and teachers</h1>
        <p className="mt-5 max-w-xl text-xl">Classroom guides for each story, a school visit with Daisy and a peek at the garden studio.</p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20" aria-labelledby="g-h">
        <h2 id="g-h" className="text-4xl">Classroom guides</h2>
        <Reveal className="mt-8 grid gap-4 sm:grid-cols-2">
          {stories.map((s) => (
            <button key={s.slug} onClick={() => setOpen(s)} className="paper flex items-center gap-4 p-4 text-left transition-transform hover:-translate-y-1">
              <Pic src={s.image} alt="" fallback={s.title} className="w-16 shrink-0 rounded-lg" />
              <span>
                <span className="font-display block text-xl leading-tight">{s.title}</span>
                <span className="text-sm opacity-70">{s.ages} · Open the guide</span>
              </span>
            </button>
          ))}
        </Reveal>
      </section>

      <section className="bg-[#ffd166] px-6 py-20" aria-labelledby="v-h">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 id="v-h" className="text-4xl">Book a school visit</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5">
              {visit.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
          <form action={`mailto:${author.email}`} method="post" encType="text/plain" className="grid gap-4">
            <label className="grid gap-1"><span className="font-display">School or library</span><input name="school" required className="rounded-xl border-2 border-[#2a3a30]/30 bg-white px-4 py-3" /></label>
            <label className="grid gap-1"><span className="font-display">Email address</span><input name="email" type="email" required className="rounded-xl border-2 border-[#2a3a30]/30 bg-white px-4 py-3" /></label>
            <label className="grid gap-1"><span className="font-display">Preferred dates</span><textarea name="dates" rows={3} className="rounded-xl border-2 border-[#2a3a30]/30 bg-white px-4 py-3" /></label>
            <div><Magnetic><button type="submit" className="btn-main">Ask about a visit</button></Magnetic></div>
            <p className="text-sm">Opens your email app to send the request.</p>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]" aria-labelledby="studio-h">
        <Pic src="/images/author.jpg" alt="Daisy Miller painting at a garden table" fallback="Daisy Miller" className="paper w-full" />
        <div>
          <h2 id="studio-h" className="text-4xl">The garden studio</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed">
            {author.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open ? `${open.title}: guide` : ""}>
        {open && (
          <>
            <p className="font-display text-[#f4845f]">Activity</p>
            <p>{open.guide.activity}</p>
            <p className="font-display pt-3 text-[#f4845f]">Talk about it</p>
            <ol className="list-decimal space-y-2 pl-5">
              {open.guide.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </>
        )}
      </Drawer>
    </>
  );
}
