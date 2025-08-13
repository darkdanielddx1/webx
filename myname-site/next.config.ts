import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // allow LAN dev access
    allowedDevOrigins: ["http://172.16.90.121:3000", "http://localhost:3000"],
  },
};

export default nextConfig;
