import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { inlineCss: true },
  // Each author site is its own app (see /apps), served under its path via multi-zone rewrites.
  async rewrites() {
    return {
      beforeFiles: [
      { source: "/website1", destination: "https://evelyn-vance-author.vercel.app/website1" },
      { source: "/website1/:path*", destination: "https://evelyn-vance-author.vercel.app/website1/:path*" },
      { source: "/website2", destination: "https://alistair-vance-author.vercel.app/website2" },
      { source: "/website2/:path*", destination: "https://alistair-vance-author.vercel.app/website2/:path*" },
      { source: "/website3", destination: "https://javed-iqbal-author.vercel.app/website3" },
      { source: "/website3/:path*", destination: "https://javed-iqbal-author.vercel.app/website3/:path*" },
      { source: "/website4", destination: "https://daisy-miller-author.vercel.app/website4" },
      { source: "/website4/:path*", destination: "https://daisy-miller-author.vercel.app/website4/:path*" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default config;
