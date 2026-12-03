import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static export served from https://<owner>.github.io/afelsa/.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/afelsa" : "";

const nextConfig: NextConfig = {
  output: pages ? "export" : "standalone",
  basePath,
  // The source site (WordPress) uses trailing slashes on every URL.
  trailingSlash: true,
  images: { unoptimized: pages },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
