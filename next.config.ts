import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // pin the workspace root (a stray lockfile in the user folder confuses inference)
    root: path.join(__dirname),
  },
};

export default nextConfig;
