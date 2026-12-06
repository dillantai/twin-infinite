import type { NextConfig } from "next";

const studioUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3333"
    : (process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ?? "https://twin-infinite.sanity.studio");

const nextConfig: NextConfig = {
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
  partialPrefetching: true,
  reactCompiler: true,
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
