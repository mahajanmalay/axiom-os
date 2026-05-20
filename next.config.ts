import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages
  output: "export",
  trailingSlash: true,

  // If hosting at https://username.github.io/repo-name, uncomment and set basePath:
  // basePath: "/axiom-os",
  // assetPrefix: "/axiom-os/",

  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // Suppress React strict mode double-invoke in production
  reactStrictMode: true,
};

export default nextConfig;
