import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Inlined at build time (used for the footer ©). Keeps every page fully static.
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  // Pages read image sizes / check files in /public on the server (src/lib/assets.ts).
  // Those reads are cached, but a cached page can be refreshed on the server later,
  // so make sure these folders are bundled with the server code (e.g. on Vercel).
  outputFileTracingIncludes: {
    "/": ["./public/images/**/*", "./public/gallery/**/*", "./public/cv/**/*"],
    "/gallery": ["./public/gallery/**/*"],
    "/projects/*": ["./public/images/**/*", "./public/gallery/**/*"],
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
