import type { NextConfig } from "next";

// The store is fully static. NEXT_PUBLIC_BASE_PATH is set when it is published in a subfolder.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  devIndicators: false,
};

export default config;
