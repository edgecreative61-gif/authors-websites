import type { Metadata, Viewport } from "next";
import { Playfair_Display, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import { author } from "@/lib/data";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", style: ["normal", "italic"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { default: `${author.name}: ${author.tagline}`, template: `%s | ${author.name}` },
  description: "Alistair Vance writes dark, atmospheric noir thrillers: fog, glass, ciphers and the people who would rather you never looked closer.",
};
export const viewport: Viewport = { themeColor: "#090a0d" };

const links = [
  { href: "/the-vault", label: "The Vault" },
  { href: "/cipher-room", label: "Cipher Room" },
  { href: "/dossier", label: "Dossier" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Nav brand={author.name} links={links} cta={{ href: "/dossier", label: "Noir Club" }} />
          <main id="main">{children}</main>
          <footer className="border-t border-white/10 px-6 py-14">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
              <div>
                <p className="text-3xl text-white">{author.name}</p>
                <p className="mt-2 max-w-sm opacity-70">{author.tagline}</p>
              </div>
              <ul className="mono flex gap-6">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <p className="mono mx-auto mt-10 max-w-6xl opacity-50">© {new Date().getFullYear()} {author.name}. Placeholder content for development.</p>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
