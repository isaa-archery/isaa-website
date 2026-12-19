import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/base-path";

// Hosted on GitHub Pages as a static export (`out/`). See README → Deploy.
const nextConfig: NextConfig = {
  output: "export",
  // Each page is written as about/index.html. Without this, about.html sits beside
  // an about/ folder of payload files, and GitHub Pages serves the folder (a 404).
  // GitHub Pages redirects /about to /about/, so links without the slash still work.
  trailingSlash: true,
  // Empty on student.archery.ie. Only set while the site is served from
  // <org>.github.io/<repo>/, before the custom domain is connected.
  basePath: BASE_PATH,
  images: {
    // GitHub Pages serves files as-is, with no image service. The photographs are
    // already resized and compressed by `npm run assets:photos` (60–120KB each).
    unoptimized: true,
  },
};

export default nextConfig;
