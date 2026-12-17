import type { NextConfig } from "next";

// Where the Rails API lives. Used server-side for API calls and to allow its product images.
const apiUrl = new URL(process.env.API_URL ?? "http://localhost:3000");

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // Admin image uploads go through Server Actions (Rails caps images at 5 MB).
    serverActions: { bodySizeLimit: "6mb" },
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/rails/active_storage/**",
      },
    ],
    // The optimizer refuses to fetch from private/loopback addresses by default. Allow it when the
    // API is on localhost (local dev / local `next start`), or when explicitly enabled for a
    // private-network deployment via IMAGES_ALLOW_LOCAL_IP=true.
    dangerouslyAllowLocalIP:
      ["localhost", "127.0.0.1", "::1"].includes(apiUrl.hostname) || process.env.IMAGES_ALLOW_LOCAL_IP === "true",
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
