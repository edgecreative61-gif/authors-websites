import { Fraunces, Lora, Playfair_Display, Source_Serif_4, Amiri, Spectral, Fredoka, Nunito } from "next/font/google";
import type { SiteId } from "@/content/types";

const s1Head = Fraunces({ subsets: ["latin"], variable: "--f-head", display: "swap", style: ["normal", "italic"] });
const s1Body = Lora({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const s2Head = Playfair_Display({ subsets: ["latin"], variable: "--f-head", display: "swap" });
const s2Body = Source_Serif_4({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const s3Head = Amiri({ subsets: ["latin"], variable: "--f-head", display: "swap", weight: ["400", "700"], style: ["normal", "italic"] });
const s3Body = Spectral({ subsets: ["latin"], variable: "--f-body", display: "swap", weight: ["400", "500"] });
const s4Head = Fredoka({ subsets: ["latin"], variable: "--f-head", display: "swap" });
const s4Body = Nunito({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const fontClass: Record<SiteId, string> = {
  website1: `${s1Head.variable} ${s1Body.variable}`,
  website2: `${s2Head.variable} ${s2Body.variable}`,
  website3: `${s3Head.variable} ${s3Body.variable}`,
  website4: `${s4Head.variable} ${s4Body.variable}`,
};
