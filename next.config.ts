import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // remind coding agents about published security fixes only
    agentUpgrade: "security",
  },
  turbopack: {
    // a stray package-lock.json lives further up the tree; keep the root here
    root: __dirname,
  },
};

export default nextConfig;
