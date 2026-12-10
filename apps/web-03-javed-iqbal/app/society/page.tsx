import type { Metadata } from "next";
import Pic from "@/components/Pic";
import GoldFrame from "@/components/GoldFrame";
import Magnetic from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { author, events } from "@/lib/data";

export const metadata: Metadata = { title: "The Society", description: "Readings, calligraphy bookplates and the Poetry Readers Society." };

export default function Page() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pt-36 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-[clamp(3rem,7vw,6rem)]">I write for readers who like to sit with a single line.</h1>
          <div className="mt-8 space-y-5 text-xl leading-relaxed opacity-90">
            {author.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Pic src="/images/author.jpg" alt="Portrait of Dr. Javed Iqbal" fallback="Dr. Javed Iqbal" className="gilt w-full" />
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24" aria-labelledby="ev-h">
        <h2 id="ev-h" className="text-5xl">Mushaira and readings</h2>
        <Reveal className="mt-10 grid gap-6">
          {events.map((e) => (
            <GoldFrame key={e.title}>
              <p className="text-sm italic text-[#d4af37]">{e.date} · {e.place}</p>
              <h3 className="mt-1 text-3xl">{e.title}</h3>
              <p className="mt-2 max-w-xl opacity-90">{e.text}</p>
            </GoldFrame>
          ))}
        </Reveal>
        <p className="mt-6 text-sm opacity-70">Dates are announced to Society members first.</p>
      </section>

      <section className="ivory px-6 py-24" aria-labelledby="bp-h">
        <div className="mx-auto max-w-3xl">
          <h2 id="bp-h" className="text-5xl">Calligraphy bookplates</h2>
          <p className="mt-4 text-xl leading-relaxed">Request a hand-signed bookplate for your copy, and join the Poetry Readers Society at the same time. Opens your email app to send your request.</p>
          <form action={`mailto:${author.email}`} method="post" encType="text/plain" className="mt-8 grid gap-4">
            <label className="grid gap-1"><span>Name for the bookplate</span><input name="name" required className="border border-[#0a2e22]/30 bg-white px-4 py-3" /></label>
            <label className="grid gap-1"><span>Email address</span><input name="email" type="email" required className="border border-[#0a2e22]/30 bg-white px-4 py-3" /></label>
            <div><Magnetic><button type="submit" className="btn-main !bg-[#0a2e22] !text-[#f6e8bd]">Request a bookplate</button></Magnetic></div>
          </form>
        </div>
      </section>
    </>
  );
}
