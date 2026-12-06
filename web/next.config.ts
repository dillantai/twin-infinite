import type { NextConfig } from "next";
import { sanity as sanityCache } from "next-sanity/live/cache-life";
import path from "path";

const studioUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3333"
    : (process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ?? "https://twin-infinite.sanity.studio");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/studio",
        destination: studioUrl,
        permanent: false,
      },
      {
        source: "/studio/:path*",
        destination: `${studioUrl}/:path*`,
        permanent: false,
      },
    ];
  },
  cacheComponents: true,
  cacheLife: {
    default: sanityCache,
  },
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
