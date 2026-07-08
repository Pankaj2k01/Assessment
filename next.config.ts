import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.xlchess.com",
      },
    ],
  },
};

export default nextConfig;
