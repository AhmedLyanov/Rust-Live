import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    proxyClientMaxBodySize: "5mb",
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;
