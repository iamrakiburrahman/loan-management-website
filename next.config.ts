import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/how-it-works",
        destination: "/#how-it-works",
        permanent: false,
      },
      {
        source: "/faq",
        destination: "/#faq",
        permanent: false,
      },
      {
        source: "/support",
        destination: "/#support",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
