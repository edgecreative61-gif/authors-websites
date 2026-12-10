import type { Metadata, Viewport } from "next";
import { Amiri, EB_Garamond } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import { author } from "@/lib/data";

const display = Amiri({ subsets: ["latin"], variable: "--font-amiri", weight: ["400", "700"], style: ["normal", "italic"] });
const serif = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: `${author.name}: ${author.tagline}`, template: `%s | ${author.name}` },
  description: "Dr. Javed Iqbal writes poetry and philosophy about selfhood, journeys and the East: four collections for the unhurried reader.",
};
export const viewport: Viewport = { themeColor: "#0a2e22" };

const links = [
  { href: "/kulliyat", label: "Kulliyat" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/society", label: "The Society" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Nav brand={author.name} links={links} cta={{ href: "/society", label: "Join the Society" }} />
          <main id="main">{children}</main>
          <footer className="border-t border-[#d4af37]/30 px-6 py-14">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
              <div>
                <p className="font-display text-3xl text-[#d4af37]">{author.name}</p>
                <p className="mt-2 max-w-sm opacity-75">{author.tagline}</p>
              </div>
              <ul className="flex gap-6">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="hover:text-[#f0cf6a]">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <p className="mx-auto mt-10 max-w-6xl text-sm opacity-55">© {new Date().getFullYear()} {author.name}. Placeholder content for development.</p>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
