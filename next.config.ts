import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/chief-mentor", destination: "/founder", permanent: true },
      // Addresses that now follow the main menu: old links and search results keep working
      { source: "/beyond-academics/:path*", destination: "/campus-life/:path*", permanent: true },
      { source: "/academics/higher-education/courses-offered", destination: "/colleges", permanent: true },
      { source: "/academics/higher-education", destination: "/colleges", permanent: true },
      { source: "/campus-life/sports", destination: "/campus-life/infrastructure/sports-infrastructure", permanent: true },
      { source: "/campus-life/hostel", destination: "/campus-life/infrastructure/residential-facilities", permanent: true },
      { source: "/campus-life/hostel/residential-schools", destination: "/campus-life/infrastructure/residential-facilities", permanent: true },
      { source: "/campus-life/transport", destination: "/campus-life/infrastructure/school-transport", permanent: true },
      { source: "/academics/curriculam", destination: "/academics/curriculum", permanent: true },
      // Breadcrumbs link to these parent addresses, which have no page of their own yet
      { source: "/academics/academic-initiatives", destination: "/academics/academic-initiatives/icon-academy", permanent: false },
      { source: "/trending-achariya", destination: "/trending-achariya/events", permanent: false },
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
