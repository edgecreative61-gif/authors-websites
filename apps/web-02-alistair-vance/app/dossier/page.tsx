import type { Metadata } from "next";
import Pic from "@/components/Pic";
import Magnetic from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { author, pressKit } from "@/lib/data";

export const metadata: Metadata = { title: "Dossier", description: "About Alistair Vance, the press kit and the Noir Club." };

export default function Dossier() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pt-36 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <p className="mono text-[#e24b4b]">Subject file</p>
          <h1 className="mt-3 text-[clamp(3rem,7vw,6rem)]">I write the stories that begin when the lights go out.</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed opacity-85">
            {author.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Pic src="/images/author.jpg" alt="Portrait of Alistair Vance" fallback="Alistair Vance" className="w-full border border-white/10" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24" aria-labelledby="press-h">
        <h2 id="press-h" className="text-4xl">Press kit</h2>
        <Reveal className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {pressKit.map((p) => (
            <p key={p} className="py-4">{p}</p>
          ))}
        </Reveal>
        <p className="mono mt-6 opacity-70">For press requests, write to {author.email}</p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24" aria-labelledby="club-h">
        <h2 id="club-h" className="text-5xl">The Noir Club</h2>
        <p className="mt-4 opacity-80">Early chapters, a signed bookplate card and first word of every new thriller. Opens your email app to send your sign-up to Alistair.</p>
        <form action={`mailto:${author.email}`} method="post" encType="text/plain" className="mt-8 flex flex-col gap-4 sm:flex-row">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className="flex-1 border border-white/25 bg-[#14171f] px-5 py-3 text-white" />
          <Magnetic><button type="submit" className="btn-main">Join the club</button></Magnetic>
        </form>
      </section>
    </>
  );
}
