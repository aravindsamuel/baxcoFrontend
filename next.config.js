const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  swDest: "../public/sw.js",
});
/** @type {import('next').NextConfig} */
module.exports = withPWA({
  images: {
    domains: ["pukkaspares.com", "dev.pukkaspares.com", "localhost"],
  },
  experimental: { appDir: true },
  distDir: "dist",
  reactStrictMode: false,
  compiler: {
    removeConsole: process.env.NEXT_PUBLIC_NODE_ENV === "production",
  },
});
