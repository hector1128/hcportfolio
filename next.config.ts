import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve local assets directly so images remain available when Vercel's
    // image optimization quota is exhausted.
    unoptimized: true,
  },
};

export default nextConfig;
