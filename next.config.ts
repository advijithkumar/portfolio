import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export", // Enables static export
  images: {
    unoptimized: true, // Required for static exports
  },
  basePath: "/portfolio", // Matches repository name
};

export default nextConfig;
