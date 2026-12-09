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

// Runs before first paint: marks JS as available and decides whether to show the (first-visit-only) preloader.
const bootstrap = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('pl')&&matchMedia('(prefers-reduced-motion: no-preference)').matches&&/^\\/website[1-4]\\/?$/.test(location.pathname)){d.classList.add('preload');sessionStorage.setItem('pl','1');setTimeout(function(){d.classList.remove('preload')},2500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
