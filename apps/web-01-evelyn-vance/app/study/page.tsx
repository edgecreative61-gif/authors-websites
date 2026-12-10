import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { Reveal } from "@/components/Reveal";
import { author, timeline } from "@/lib/data";

export const metadata: Metadata = { title: "The Study", description: "About Evelyn Vance: her work, her process and a short timeline." };

export default function Study() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pt-36 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-[clamp(3rem,7vw,6rem)]">I write about the things we carry and the places we return to.</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed opacity-85">
            {author.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Pic src="/images/author.jpg" alt="Portrait of Evelyn Vance" fallback="Evelyn Vance" className="w-full rounded-lg" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-28" aria-labelledby="tl-h">
        <h2 id="tl-h" className="text-5xl">A short timeline</h2>
        <Reveal className="mt-12 border-l border-slate/25">
          {timeline.map((t) => (
            <div key={t.year} className="relative pb-10 pl-8">
              <span className="bg-terra absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full" />
              <p className="font-display text-3xl">{t.year}</p>
              <p className="mt-1 max-w-xl opacity-80">{t.text}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
