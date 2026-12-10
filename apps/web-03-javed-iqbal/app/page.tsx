import Link from "next/link";
import AstrolabeStage from "@/components/AstrolabeStage";
import RamzanDecor from "@/components/RamzanDecor";
import Couplets from "@/components/Couplets";
import GoldFrame from "@/components/GoldFrame";
import Magnetic from "@/components/Magnetic";
import Pic from "@/components/Pic";
import Tilt from "@/components/Tilt";
import { LineReveal, Reveal } from "@/components/Reveal";
import { volumes } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <AstrolabeStage />
        <RamzanDecor />
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pt-24">
          <p className="text-sm italic text-[#d4af37]">The Grand Diwan</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(3rem,8vw,6.5rem)]">Verses for those who still read slowly.</h1>
          <p className="mt-6 max-w-lg text-xl opacity-90">Poetry and philosophy about selfhood, long journeys and the quiet light of the East. Drag the astrolabe to turn it.</p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-4">
            <Magnetic><Link href="/kulliyat" className="btn-main">Read the collections</Link></Magnetic>
            <Magnetic><Link href="/philosophy" className="btn-ghost">Enter the philosophy</Link></Magnetic>
          </div>
        </div>
      </section>

      <Couplets />

      <section className="ivory px-6 py-24" aria-labelledby="works-h">
        <div className="mx-auto max-w-6xl">
          <h2 id="works-h" className="text-5xl md:text-6xl">The Collected Works</h2>
          <GoldFrame className="mt-10">
            <Reveal className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {volumes.map((v) => (
                <Link key={v.slug} href="/kulliyat" aria-label={v.title}>
                  <Tilt>
                    <Pic src={v.image} alt={`Cover of ${v.title}`} fallback={v.title} className="gilt w-full" />
                  </Tilt>
                  <p className="mt-3 text-lg font-semibold text-[#0a2e22]">{v.title}</p>
                  <p className="text-sm opacity-70">{v.year}</p>
                </Link>
              ))}
            </Reveal>
          </GoldFrame>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2" aria-labelledby="box-h">
        <Pic src="/images/bundle.jpg" alt="The Poetry Readers Society collection: collected works box, signed card, bookmarks and all four volumes" fallback="The Collected Works box" className="gilt w-full" />
        <div>
          <h2 id="box-h" className="text-5xl">A box for the shelf</h2>
          <LineReveal lines={["Four volumes, a signed card,", "bookmarks and a tote:", "kept for years."]} className="font-display mt-5 text-3xl italic text-[#f6e8bd]" />
          <div className="mt-8"><Magnetic><Link href="/society" className="btn-main">Join the Society</Link></Magnetic></div>
        </div>
      </section>
    </>
  );
}
