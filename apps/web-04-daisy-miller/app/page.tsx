import Link from "next/link";
import MeadowStage from "@/components/MeadowStage";
import ZooDecor from "@/components/ZooDecor";
import Meadow from "@/components/Meadow";
import Magnetic from "@/components/Magnetic";
import Pic from "@/components/Pic";
import Tilt from "@/components/Tilt";
import { Reveal } from "@/components/Reveal";
import { author, stories } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[92svh] overflow-hidden">
        <MeadowStage />
        <ZooDecor />
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[92svh] max-w-5xl flex-col items-center justify-center px-6 pb-28 pt-24 text-center">
          <h1 className="text-[clamp(2.8rem,8vw,6.2rem)] text-[#2a3a30]">Stories to read together, again and again.</h1>
          <p className="mt-6 max-w-xl text-xl">{author.name} writes and paints picture books about foxes, clouds, trees and bears. Tap the clouds, stars and trees, they love to bounce!</p>
          <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-4">
            <Magnetic><Link href="/stories" className="btn-main">Read the stories</Link></Magnetic>
            <Magnetic><Link href="/kids-corner" className="btn-ghost">Play in the Kids Corner</Link></Magnetic>
          </div>
        </div>
      </section>
      <Meadow />

      <section className="bg-[#7fb069] px-6 pb-24 pt-4" aria-labelledby="books-h">
        <div className="mx-auto max-w-6xl">
          <h2 id="books-h" className="text-5xl text-white md:text-6xl">Four picture books</h2>
          <Reveal className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {stories.map((s) => (
              <Link key={s.slug} href="/stories" aria-label={s.title}>
                <Tilt>
                  <Pic src={s.image} alt={`Cover of ${s.title}`} fallback={s.title} className="storybook w-full" />
                </Tilt>
                <p className="font-display mt-3 text-xl leading-tight text-white">{s.title}</p>
                <p className="text-sm text-white/85">{s.ages}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2" aria-labelledby="box-h">
        <Pic src="/images/bundle.jpg" alt="The Storytime Collection box: four picture books, a tote bag, stickers, bookmarks, an activity book and a plush fox" fallback="The Storytime Collection" className="paper w-full" />
        <div>
          <h2 id="box-h" className="text-5xl">The Storytime Collection</h2>
          <p className="mt-5 text-xl leading-relaxed">All four picture books with stickers, bookmarks, an activity book, a tote bag and a cuddly fox. Join the Storytime Club to hear when it is ready.</p>
          <div className="mt-8"><Magnetic><Link href="/parents-teachers" className="btn-main">For parents and teachers</Link></Magnetic></div>
        </div>
      </section>
    </>
  );
}
