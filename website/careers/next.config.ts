import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static: `next build` writes the whole site to `out/`.
  output: "export",
  // Emit folder/index.html for every route so the export works on any
  // static host without rewrite rules.
  trailingSlash: true,
  images: {
    // The Next.js image optimizer needs a server; a static host serves the
    // original files instead.
    unoptimized: true,
  },
};

export default nextConfig;
