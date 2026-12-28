import type { NextConfig } from "next";

const config: NextConfig = {
  // Fully static: every page is plain HTML, so it can be hosted anywhere.
  output: "export",
  images: { unoptimized: true },
  transpilePackages: ["@tarunudyojak/shared"],
  experimental: { globalNotFound: true },
};
export default config;
