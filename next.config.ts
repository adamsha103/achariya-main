import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/chief-mentor", destination: "/founder", permanent: true },
      { source: "/why-achariya", destination: "/testimonials", permanent: true },
      // Addresses that now follow the main menu: old links and search results keep working
      { source: "/beyond-academics/:path*", destination: "/campus-life/:path*", permanent: true },
      { source: "/academics/higher-education/courses-offered", destination: "/colleges", permanent: true },
      { source: "/academics/higher-education", destination: "/colleges", permanent: true },
      { source: "/campus-life/sports", destination: "/campus-life/infrastructure/sports-infrastructure", permanent: true },
      { source: "/campus-life/hostel", destination: "/campus-life/infrastructure/residential-facilities", permanent: true },
      { source: "/campus-life/hostel/residential-schools", destination: "/campus-life/infrastructure/residential-facilities", permanent: true },
      { source: "/campus-life/transport", destination: "/campus-life/infrastructure/school-transport", permanent: true },
      { source: "/academics/curriculam", destination: "/academics/curriculum", permanent: true },
      // The Trending ACHARIYA pages (News and Activities) were removed; old links land on Campus Life
      { source: "/trending-achariya", destination: "/campus-life", permanent: false },
      { source: "/trending-achariya/:path*", destination: "/campus-life", permanent: false },
      // The Help Desk page was removed; old links land on Contact (Academic Rules stays at /help-desk/academic-rules)
      { source: "/help-desk", destination: "/contact", permanent: false },
      // The Study Materials (CBSE syllabus) pages were removed; old links land on Curriculum
      { source: "/study-materials/:path*", destination: "/academics/curriculum", permanent: false },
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
