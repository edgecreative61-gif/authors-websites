import type { Metadata } from "next";
import VaultGrid from "@/components/VaultGrid";

export const metadata: Metadata = { title: "The Vault", description: "Four standalone noir thrillers by Alistair Vance, filed as case dossiers." };

export default function Vault() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-10 pt-36">
      <p className="mono text-[#e24b4b]">Restricted</p>
      <h1 className="mt-3 text-[clamp(3rem,7vw,6rem)]">The Vault</h1>
      <p className="mt-5 max-w-xl text-lg opacity-80">Four standalone thrillers, filed as cases. Open a file to read the summary and the evidence.</p>
      <VaultGrid />
    </section>
  );
}
