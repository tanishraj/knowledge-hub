import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Forward every /api/* request to the Express backend.
  // The browser thinks it is talking to localhost:3001 (same site),
  // so the backend's cookie is stored and sent back automatically — no CORS needed.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.API_URL ?? "http://localhost:3000"}/api/:path*`,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
