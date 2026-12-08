import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  /**
   * images configuration for Next.js to allow loading images from external sources. This is necessary for the logo in the Navbar33 component, which is hosted on an external domain (cmscritic.com). The remotePatterns array specifies the allowed protocols, hostnames, ports, and pathnames for images that can be loaded.
   * This configuration ensures that Next.js can optimize and serve these external images correctly, improving performance and user experience.
   * images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "cmscritic.com",
          port: "",
          pathname: "/ms-content/uploads/**",
        },
      ],
    },
   */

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
