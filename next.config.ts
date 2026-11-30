import type { NextConfig } from "next";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const tailwindcssTurbopackLoader = require.resolve("@tailwindcss/turbopack");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: [tailwindcssTurbopackLoader],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
