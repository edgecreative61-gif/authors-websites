import type { Metadata } from "next";
import CipherRoom from "@/components/CipherRoom";

export const metadata: Metadata = { title: "The Cipher Room", description: "A small interactive mystery: pin the clues, decode the note and name the culprit." };

export default function Page() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-10 pt-36">
      <p className="mono text-[#e24b4b]">Case: the lamp on Marrow Street</p>
      <h1 className="mt-3 text-[clamp(3rem,7vw,6rem)]">The Cipher Room</h1>
      <p className="mt-5 max-w-xl text-lg opacity-80">Somebody lit the lamp on Marrow Street. You have four clues, one coded note and three suspects.</p>
      <CipherRoom />
    </section>
  );
}
