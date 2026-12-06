import type { NextConfig } from "next";

const basePath = "/Hephzibah-Group-of-Schools";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Emit about/index.html rather than about.html, so GitHub Pages serves the
  // route whether or not the visitor's URL has a trailing slash.
  trailingSlash: true,
  images: { unoptimized: true },
  // Static export does not apply basePath to image srcs, so the Img wrapper
  // prepends it. Defined here so dev and build always agree.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
