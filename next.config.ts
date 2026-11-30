import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Inlined at build time (used for the footer ©). Keeps every page fully static.
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  cacheComponents: true,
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
