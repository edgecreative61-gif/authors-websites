import Link from "next/link";
import HeroStage from "@/components/HeroStage";
import BookTimeline from "@/components/BookTimeline";
import Magnetic from "@/components/Magnetic";
import Pic from "@/components/Pic";
import { LineReveal, Reveal } from "@/components/Reveal";
import { author, quote } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-6 pt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="relative z-10">
          <h1 className="text-[clamp(2.8rem,7vw,6rem)]">Stories that stay with you long after the last page.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">
            {author.name} writes novels about memory, family secrets and the places that shape us. Four books, each one a different world.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Magnetic><Link href="/novels" className="btn-main">Browse the novels</Link></Magnetic>
            <Magnetic><Link href="/readers-club" className="btn-ghost">Join the Readers Club</Link></Magnetic>
          </div>
        </div>
        <div className="h-[48svh] md:h-[72svh]" data-cursor>
          <HeroStage />
        </div>
      </section>

      <BookTimeline />

      <section className="bg-slate text-linen px-6 py-28 md:py-40">
        <LineReveal lines={quote} className="font-display mx-auto max-w-5xl text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.05] italic" />
        <p className="mx-auto mt-10 max-w-5xl text-sm opacity-60">{author.name}, on where her stories begin</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24" aria-labelledby="bundle-h">
        <Reveal className="grid items-center gap-10 md:grid-cols-2">
          <Pic src="/images/bundle.jpg" alt="The collector bundle: gift box, bookmarks, signed card and tote bag" fallback="The Collector Bundle" className="w-full rounded-lg" />
          <div>
            <h2 id="bundle-h" className="text-5xl md:text-6xl">The Collector Bundle</h2>
            <p className="mt-5 text-lg leading-relaxed opacity-80">
              All four novels with matching bookmarks, a signed bookplate card and a Readers Club tote, in a single gift box. Made for book clubs and long weekends.
            </p>
            <div className="mt-8"><Magnetic><Link href="/readers-club" className="btn-main">Join to hear first</Link></Magnetic></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
