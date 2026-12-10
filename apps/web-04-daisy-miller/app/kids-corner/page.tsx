import type { Metadata } from "next";
import KidsCorner from "@/components/KidsCorner";

export const metadata: Metadata = { title: "Kids Corner", description: "A digital sticker board, a colouring page and a plush fox to meet." };

export default function Page() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-10 pt-36">
      <h1 className="text-[clamp(3rem,7vw,6rem)]">Kids Corner</h1>
      <p className="mt-5 max-w-xl text-xl">Stickers to stick, pictures to colour and a fox to poke. Best with a grown-up nearby.</p>
      <KidsCorner />
    </section>
  );
}
