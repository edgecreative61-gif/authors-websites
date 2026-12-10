import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Link from "next/link";
import { author } from "@/lib/data";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", weight: ["500", "600", "700"], style: ["normal", "italic"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: { default: `${author.name}: ${author.tagline}`, template: `%s | ${author.name}` },
  description: "Evelyn Vance writes warm, atmospheric novels about memory, family secrets and the places that shape us.",
};
export const viewport: Viewport = { themeColor: "#f7f3eb" };

const links = [
  { href: "/novels", label: "Novels" },
  { href: "/study", label: "The Study" },
  { href: "/readers-club", label: "Readers Club" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Nav brand={author.name} links={links} cta={{ href: "/readers-club", label: "Join the club" }} />
          <main id="main">{children}</main>
          <footer className="bg-slate text-linen mt-24 px-6 py-14">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
              <div>
                <p className="font-display text-3xl">{author.name}</p>
                <p className="mt-2 max-w-sm opacity-75">{author.tagline}</p>
              </div>
              <ul className="flex gap-6 text-sm">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <p className="mx-auto mt-10 max-w-6xl text-xs opacity-60">© {new Date().getFullYear()} {author.name}. Placeholder content for development.</p>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
