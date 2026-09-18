import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site for S3 + CloudFront: `next build` writes plain HTML/CSS/JS to `out/`.
  output: "export",
  // Emit /build/index.html rather than /build.html so S3 serves /build/ without rewrites.
  trailingSlash: true,
  // The default image optimizer needs a server; serve the committed files as-is.
  images: { unoptimized: true },
  // Pin the project root — a stray package-lock.json in the home directory
  // otherwise makes Next.js guess the wrong workspace root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
