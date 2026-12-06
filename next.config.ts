import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "pub-b9e425d0e6b3429eaa1387d324407f79.r2.dev" },
      { protocol: "https", hostname: "pub-ec6b76c0eef842d1bd7d65492c044988.r2.dev" },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
