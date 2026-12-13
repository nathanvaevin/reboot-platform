import type { NextConfig } from "next";

/**
 * Two ways to build:
 * - `npm run dev` / `npm run build`: the normal Next.js server build.
 * - `npm run build:pages`: a static site for GitHub Pages, served from
 *   https://<user>.github.io/<repo>/. Static export does not support Cache
 *   Components or Partial Prefetching yet, so those are switched off there.
 */
const pagesBase = process.env.PAGES_BASE_PATH;
const staticExport = pagesBase !== undefined;

const nextConfig: NextConfig = {
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  ...(staticExport && {
    output: "export",
    basePath: pagesBase || undefined,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
