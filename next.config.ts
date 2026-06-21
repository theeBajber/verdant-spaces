import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  allowedDevOrigins: [
    "https://unpotent-luka-hypotonic.ngrok-free.dev/",
    "192.168.87.108",
  ],
};

export default nextConfig;
