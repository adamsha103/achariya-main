import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/chief-mentor", destination: "/founder", permanent: true },
      // Addresses that now follow the main menu: old links and search results keep working
      { source: "/beyond-academics/:path*", destination: "/campus-life/:path*", permanent: true },
      { source: "/academics/curriculam", destination: "/academics/curriculum", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
