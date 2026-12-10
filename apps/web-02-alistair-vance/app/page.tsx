import Link from "next/link";
import FogStage from "@/components/FogStage";
import CipherText from "@/components/CipherText";
import Flashlight from "@/components/Flashlight";
import Magnetic from "@/components/Magnetic";
import Pic from "@/components/Pic";
import Tilt from "@/components/Tilt";
import { Reveal } from "@/components/Reveal";
import { author, cases } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6">
        <FogStage />
        <div className="relative z-10 mx-auto w-full max-w-6xl pt-24">
          <p className="mono text-[#e24b4b]">Noir thrillers by {author.name}</p>
          <CipherText as="h1" text="Every street keeps a secret." className="mt-5 block max-w-4xl text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.98]" />
          <p className="mt-6 max-w-lg text-lg opacity-80">Fog, glass, ciphers and the people who would rather you never looked closer. Four standalone thrillers for long nights.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic><Link href="/the-vault" className="btn-main">Open the vault</Link></Magnetic>
            <Magnetic><Link href="/cipher-room" className="btn-ghost">Enter the cipher room</Link></Magnetic>
          </div>
        </div>
      </section>

      <Flashlight className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-5xl space-y-10">
          <p className="mono">Move your light across the page</p>
          <p className="text-[clamp(1.8rem,4vw,3.4rem)] leading-tight text-white">The lamp was lit by someone who knew the street would be empty.</p>
          <p className="text-[clamp(1.8rem,4vw,3.4rem)] leading-tight text-white">The window broke from the inside, at midnight, on purpose.</p>
          <p className="text-[clamp(1.8rem,4vw,3.4rem)] leading-tight text-white">The cipher was retired in 1962. Someone remembered it anyway.</p>
        </div>
      </Flashlight>

      <section className="mx-auto max-w-6xl px-6 py-24" aria-labelledby="vault-h">
        <h2 id="vault-h" className="text-5xl md:text-6xl">Four case files</h2>
        <Reveal className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
          {cases.map((c) => (
            <Link key={c.slug} href="/the-vault" aria-label={c.title}>
              <Tilt>
                <Pic src={c.image} alt={`Cover of ${c.title}`} fallback={c.title} className="case-cover w-full" />
              </Tilt>
              <p className="mono mt-4 text-[#e24b4b]">{c.file}</p>
              <p className="mt-1 text-xl text-white">{c.title}</p>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-24 md:grid-cols-2" aria-labelledby="club-h">
        <Pic src="/images/bundle.jpg" alt="The Noir Club collection: signed card, bookmarks, tote bag and four hardback novels" fallback="The Noir Club collection" className="w-full border border-white/10" />
        <div>
          <h2 id="club-h" className="text-5xl">The Noir Club</h2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">A signed bookplate card, matching bookmarks, a tote and early chapters before anyone else. Free to join.</p>
          <div className="mt-8"><Magnetic><Link href="/dossier" className="btn-main">Read the dossier</Link></Magnetic></div>
        </div>
      </section>
    </>
  );
}
