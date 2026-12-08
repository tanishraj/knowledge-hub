import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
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

const withMDX = createMDX({
  extension: /\.(md|mdx)$/, // also compile plain .md files
});

export default withMDX(nextConfig);
