import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  // keeps this app isolated from any lockfile higher up the tree
  turbopack: { root: path.resolve(__dirname) },
};

export default config;
