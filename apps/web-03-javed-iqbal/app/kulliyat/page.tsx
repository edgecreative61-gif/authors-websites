import type { Metadata } from "next";
import KulliyatList from "@/components/KulliyatList";

export const metadata: Metadata = { title: "Kulliyat", description: "The four poetry collections of Dr. Javed Iqbal, each with a sample stanza and commentary." };

export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-10 pt-36">
      <p className="text-sm italic text-[#d4af37]">Kulliyat: the collected volumes</p>
      <h1 className="mt-2 text-[clamp(3rem,7vw,6rem)]">Four collections</h1>
      <p className="mt-5 max-w-xl text-xl opacity-90">Each volume with a sample stanza, and a short note on how it was built.</p>
      <KulliyatList />
    </section>
  );
}
