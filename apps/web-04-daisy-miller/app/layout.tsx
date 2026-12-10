import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import { author } from "@/lib/data";

const display = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const sans = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: { default: `${author.name}: picture books for little readers`, template: `%s | ${author.name}` },
  description: "Daisy Miller writes and illustrates warm, funny picture books for ages 3 to 7, made for reading aloud.",
};
export const viewport: Viewport = { themeColor: "#e8f4f8" };

const links = [
  { href: "/stories", label: "Stories" },
  { href: "/kids-corner", label: "Kids Corner" },
  { href: "/parents-teachers", label: "Parents and Teachers" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Nav brand={author.name} links={links} cta={{ href: "/kids-corner", label: "Play" }} />
          <main id="main">{children}</main>
          <footer className="mt-20 bg-[#2a3a30] px-6 py-14 text-[#fff7e6]">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
              <div>
                <p className="font-display text-3xl text-[#ffd166]">{author.name}</p>
                <p className="mt-2 max-w-sm opacity-80">{author.tagline}</p>
              </div>
              <ul className="flex flex-wrap gap-6">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <p className="mx-auto mt-10 max-w-6xl text-sm opacity-60">© {new Date().getFullYear()} {author.name}. Placeholder content for development.</p>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
