import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "img2.akspic.ru",
      },
      // Вариант 1: через IP
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "3210",
      },
      // Вариант 2: через localhost
      {
        protocol: "http",
        hostname: "localhost",
        port: "3210",
      }
    ],
  },
};

export default nextConfig;