import { Newsreader, Archivo, Plus_Jakarta_Sans, Source_Serif_4, Fredoka, Nunito, Cormorant_Garamond, Crimson_Pro } from "next/font/google";
import type { SiteId } from "@/content/types";

const s1Head = Newsreader({ subsets: ["latin"], variable: "--f-head", display: "swap", style: ["normal", "italic"] });
const s1Body = Archivo({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const s2Head = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-head", display: "swap" });
const s2Body = Source_Serif_4({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const s3Head = Fredoka({ subsets: ["latin"], variable: "--f-head", display: "swap" });
const s3Body = Nunito({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const s4Head = Cormorant_Garamond({ subsets: ["latin"], variable: "--f-head", display: "swap", weight: ["500", "600", "700"] });
const s4Body = Crimson_Pro({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const fontClass: Record<SiteId, string> = {
  website1: `${s1Head.variable} ${s1Body.variable}`,
  website2: `${s2Head.variable} ${s2Body.variable}`,
  website3: `${s3Head.variable} ${s3Body.variable}`,
  website4: `${s4Head.variable} ${s4Body.variable}`,
};
