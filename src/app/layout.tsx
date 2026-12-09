import type { Metadata, Viewport } from "next";
import { BASE_URL } from "@/lib/seo";
import "@/styles/base.css";
import "@/styles/website1.css";
import "@/styles/website2.css";
import "@/styles/website3.css";
import "@/styles/website4.css";
import "@/styles/motion.css";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
