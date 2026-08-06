import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export", // Enables static export
  images: {
    unoptimized: true, // Required for static exports
  },
};

export default nextConfig;
