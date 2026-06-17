import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",       // Static HTML export — zero server required
  trailingSlash: true,    // Vercel-friendly URL structure
  images: {
    unoptimized: true,    // Required for static export (no Image Optimization API)
  },
  // Allow a throwaway preview dev server to use its own build dir so it does
  // not collide with the user's running dev server (which holds .next).
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
