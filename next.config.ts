import type { NextConfig } from "next";

/*
  Local dev / `npm run build`: a normal standalone server.
  GitHub Pages (.github/workflows/pages.yml sets NEXT_PUBLIC_PAGES=true and
  NEXT_PUBLIC_BASE_PATH=/nanji-cinema): a static export under that sub-path.
*/
const pages = process.env.NEXT_PUBLIC_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: pages ? "export" : "standalone",
  basePath,
  trailingSlash: pages,
  // A static export has no image optimizer; files are served as-is.
  images: pages ? { unoptimized: true } : undefined,
  // The dev badge covers the bottom-left scene controls.
  devIndicators: false,
};

export default nextConfig;
