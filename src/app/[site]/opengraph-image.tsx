import { ImageResponse } from "next/og";
import { getSite, siteIds } from "@/content";

export const alt = "Author website";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () => siteIds.map((site) => ({ site }));

const palette: Record<string, { bg: string; fg: string; accent: string }> = {
  website1: { bg: "#17120f", fg: "#f3ece1", accent: "#d2412f" },
  website2: { bg: "#0f2a43", fg: "#f5f7fa", accent: "#f0a93b" },
  website3: { bg: "#fff3da", fg: "#2c3b2f", accent: "#e4572e" },
  website4: { bg: "#0b1514", fg: "#ece4d0", accent: "#c9a45c" },
};

export default async function Image({ params }: { params: Promise<{ site: string }> }) {
  const site = getSite((await params).site)!;
  const c = palette[site.id];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: c.bg, color: c.fg }}>
        <div style={{ display: "flex", width: 120, height: 10, background: c.accent }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>{site.heroTitle}</div>
          <div style={{ fontSize: 36, marginTop: 28, opacity: 0.8 }}>{site.tagline}</div>
        </div>
        <div style={{ fontSize: 40, color: c.accent, display: "flex" }}>{site.author}</div>
      </div>
    ),
    size,
  );
}
