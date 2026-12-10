import type { Metadata } from "next";
import NovelsGrid from "@/components/NovelsGrid";

export const metadata: Metadata = { title: "Novels", description: "The four novels of Evelyn Vance, with a peek inside each one." };

export default function Novels() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-10 pt-36">
      <h1 className="text-[clamp(3rem,7vw,6rem)]">Four novels, four worlds</h1>
      <p className="mt-5 max-w-xl text-lg opacity-80">Each book stands alone. Open the first pages of any of them below.</p>
      <NovelsGrid />
    </section>
  );
}
