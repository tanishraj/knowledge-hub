import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
      hmrRefreshes: true,
    },
  },
  images: {
    qualities: [50, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
    ],
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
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

  async rewrites() {
    return [
      {
        source: "/rewrites/contact-us",
        destination: "/rewrites/support",
      },
      {
        source: "/rewrites/api/products",
        destination: "/rewrites/internal-api/products",
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/redirects/old-about",
        destination: "/redirects/about",
        permanent: true,
      },
      {
        source: "/redirects/promo",
        destination: "/redirects/summer-sale",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      ...["no-referrer", "origin", "strict-origin-when-cross-origin"].map(
        (policy) => ({
          source: `/referrer-policy/${policy}`,
          headers: [{ key: "Referrer-Policy", value: policy }],
        }),
      ),
      {
        source: "/permissions-policy/allowed",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(self)",
          },
        ],
      },
      {
        source: "/permissions-policy/blocked",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=()",
          },
        ],
      },
      {
        source: "/x-frame-options/same-origin",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/x-frame-options/deny",
        headers: [{ key: "X-Frame-Options", value: "DENY" }],
      },
    ];
  },
};

export default nextConfig;
