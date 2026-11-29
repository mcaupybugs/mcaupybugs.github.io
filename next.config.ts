import type { NextConfig } from "next";

// Fully static site: no Cache Components needed.
const nextConfig: NextConfig = {
  // Static HTML in out/ for GitHub Pages. trailingSlash gives /blog/index.html so Pages serves clean URLs.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
