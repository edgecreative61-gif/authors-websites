import type { Metadata } from "next";
import EssayVisual from "@/components/EssayVisual";

export const metadata: Metadata = { title: "Philosophy", description: "A short visual essay on selfhood, the falcon and the caravan in the work of Dr. Javed Iqbal." };

export default function Page() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-36">
        <h1 className="text-[clamp(3rem,7vw,6rem)]">Selfhood, falcon, caravan</h1>
        <p className="mt-5 max-w-xl text-xl opacity-90">Three images that recur across the four collections. Scroll to read them one by one.</p>
      </section>
      <EssayVisual />
    </>
  );
}
