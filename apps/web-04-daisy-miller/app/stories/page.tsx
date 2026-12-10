import type { Metadata } from "next";
import FlipBook from "@/components/FlipBook";
import { Reveal } from "@/components/Reveal";
import { stories } from "@/lib/data";

export const metadata: Metadata = { title: "Stories", description: "Flip through the first pages of Daisy Miller's four picture books." };

export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-10 pt-36">
      <h1 className="text-[clamp(3rem,7vw,6rem)]">Flip through the stories</h1>
      <p className="mt-5 max-w-xl text-xl">Turn the pages of each book with the Next button.</p>
      <Reveal className="mt-14 grid gap-20">
        {stories.map((s, n) => (
          <article key={s.slug} className="grid items-center gap-10 md:grid-cols-2" aria-labelledby={`s-${s.slug}`}>
            <div className={n % 2 ? "md:order-2" : ""}>
              <p className="font-display text-[#f4845f]">{s.ages}</p>
              <h2 id={`s-${s.slug}`} className="mt-1 text-4xl md:text-5xl">{s.title}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed">{s.blurb}</p>
            </div>
            <FlipBook story={s} />
          </article>
        ))}
      </Reveal>
    </section>
  );
}
