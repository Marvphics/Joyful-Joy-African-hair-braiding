import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components stays off for the MVP: the marketing pages use ISR and the
  // admin/booking routes are request-time only, so the classic rendering model
  // keeps the data flow predictable.
  cacheComponents: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 390, 430, 640, 768, 1024, 1280, 1440, 1920],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
