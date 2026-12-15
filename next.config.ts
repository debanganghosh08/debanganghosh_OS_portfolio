import type { NextConfig } from "next";

// Base path for static hosting under a sub-path (e.g. GitHub Pages project site).
// Leave unset for local dev or root-domain hosting. For GitHub Pages set:
//   NEXT_PUBLIC_BASE_PATH=/debanganghosh_OS_portfolio
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // Static export (works on GitHub Pages or any static host)
  basePath,
  images: {
    unoptimized: true, // Required for next/image with static export
  },
};

export default nextConfig;
