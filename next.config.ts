import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: "",
  assetPrefix: "",
  turbopack: {
    // This explicitly tells Turbopack your project root is the 'frontend' folder
    root: path.join(__dirname),
  },
};

export default nextConfig;