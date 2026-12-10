import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  reactStrictMode: true,
  basePath: "/website4",
  env: { NEXT_PUBLIC_BASE_PATH: "/website4" },
  transpilePackages: ["three"],
  // keeps this app isolated from any lockfile higher up the tree
  turbopack: { root: path.resolve(__dirname) },
};

export default config;
