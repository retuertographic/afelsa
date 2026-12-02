import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // The source site (WordPress) uses trailing slashes on every URL.
  trailingSlash: true,
};

export default nextConfig;
