import type { StaticImageData } from "next/image";
import citations from "@/assets/images/bg/citaion-banner.webp";
import beyondAcademics from "@/assets/images/bg/Beyond-academy-banner.webp";
import counselling from "@/assets/images/bg/College-Partners.webp";
import ttBuilding from "@/assets/images/campus/TT-Building.webp";
import biologyLab from "@/assets/images/labs/Lab-7.webp";
import computerLabMentoring from "@/assets/images/labs/Lab-3.webp";
import sportsBanner from "@/assets/images/sports/Sports.webp";
import transportFleet from "@/assets/images/transports/Transport-banner.webp";
import communityMeeting from "@/assets/images/wow-students/Wow-12.webp";
import groupActivity from "@/assets/images/wow-students/Wow-1.webp";
import yogaDisplay from "@/assets/images/wow-students/Wow-13.webp";

import mallakhambPole from "@/assets/images/sports/art-2.webp";
import massYoga from "@/assets/images/sports/art-3.webp";
import hostelBuilding from "@/assets/images/hostel/Hostel-2.webp";

type Banner = { photo: StaticImageData | string; photoPosition?: string };

// One banner photo per page. A page's sub-pages share it unless they have their own entry.
export const PAGE_BANNERS = {
  // Shifted right so his face clears the centred title; PageHero has a matching dark background
  "/help-desk/academic-rules": { photo: "/images/banner-academic-rules.webp", photoPosition: "object-[62%_50%]" },
  "/testimonials": { photo: "/images/banner-testimonials.webp", photoPosition: "object-[70%_45%]" },

  "/academics": { photo: "/images/academics/banner-academics-2.webp", photoPosition: "object-[50%_45%]" },
  "/academics/academic-initiatives/icon-academy": { photo: "/images/initiatives/banner-icon-academy-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/academic-initiatives/jaiho": { photo: "/images/initiatives/banner-jaiho-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/academic-initiatives/miway": { photo: "/images/initiatives/banner-miway-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/academic-initiatives/wow-in-me": { photo: "/images/initiatives/banner-wow-in-me-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/advanced-laboratories": { photo: "/images/banner-advanced-laboratories.webp", photoPosition: "object-[60%_45%]" },
  "/academics/curriculum": { photo: "/images/curriculum/banner-academic-curriculum.webp", photoPosition: "object-[60%_40%]" },
  "/campus-life/five-arts/meditation": { photo: "/images/five-arts/banner-meditation.webp", photoPosition: "object-[50%_40%]" },
  "/campus-life/five-arts/yoga": { photo: yogaDisplay, photoPosition: "object-[50%_55%]" },
  "/campus-life/five-arts/malkhamb": { photo: mallakhambPole, photoPosition: "object-[50%_22%]" },
  "/campus-life/five-arts/chess": { photo: "/images/five-arts/banner-chess-2.webp", photoPosition: "object-[100%_50%]" },
  "/campus-life/five-arts/silambam": { photo: "/images/blog/five-arts-silambam.webp", photoPosition: "object-[50%_40%]" },
  "/academics/wow-schooling/3c-practices": { photo: "/images/wow-schooling/banner-3c-practices-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/wow-schooling/3d-education": { photo: "/images/wow-schooling/banner-3d-education-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/wow-schooling/life-blueprint": { photo: "/images/wow-schooling/banner-life-blueprint-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/wow-schooling/energy-to-expression": { photo: "/images/wow-schooling/banner-energy-to-expression-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/wow-schooling/wow-journey": { photo: "/images/wow-schooling/banner-wow-journey-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/curriculum/5h-curriculum": { photo: "/images/academics/Curriculum/banner-5h-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/curriculum/every-stage": { photo: "/images/academics/Curriculum/banner-every-stage.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/icse-isc-campus": { photo: "/images/academics/Curriculum/banner-icse-isc-campus.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/health-physical-education": { photo: "/images/academics/Curriculum/banner-health-physical-education.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/multi-sport-activities": { photo: "/images/academics/Curriculum/banner-multi-sport-activities.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/music-arts-clubs": { photo: "/images/academics/Curriculum/banner-music-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/campus-life/infrastructure/think-rooms": { photo: "/images/infrastructure/banner-think-rooms.webp", photoPosition: "object-[60%_45%]" },
  "/campus-life/infrastructure/enriching-ict-labs": { photo: computerLabMentoring, photoPosition: "object-[50%_35%]" },
  "/campus-life/infrastructure/auditorium": { photo: "/images/Media & Content/Auditorium.webp", photoPosition: "object-[50%_50%]" },
  "/campus-life/infrastructure/centre-of-excellence": { photo: biologyLab, photoPosition: "object-[50%_60%]" },
  "/campus-life/infrastructure/sports-infrastructure": { photo: sportsBanner },
  "/campus-life/infrastructure/school-transport": { photo: transportFleet },
  "/campus-life/infrastructure/residential-facilities": { photo: hostelBuilding, photoPosition: "object-[50%_50%]" },
  "/academics/influential-factors/empowering-strategies": { photo: "/images/influential/banner-empowering-strategies.webp", photoPosition: "object-[60%_40%]" },
  "/academics/influential-factors/enriching-strategies": { photo: "/images/influential/banner-enriching-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/influential-factors/impact-creation": { photo: "/images/influential/banner-impact-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/influential-factors/why-achariya-school": { photo: "/images/influential/banner-why-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/influential-factors": { photo: "/images/influential/banner-influential-factors.webp", photoPosition: "object-[60%_40%]" },
  "/campus-life/shambala": { photo: "/images/shambala/banner-shambala.webp", photoPosition: "object-[50%_45%]" },
  "/academics/wow-schooling": { photo: "/images/wow-schooling/banner-wow-coming-soon.webp", photoPosition: "object-[60%_50%]" },
  "/academics/faculty": { photo: "/images/faculty/Faculty.webp", photoPosition: "object-[60%_40%]" },
  "/colleges": { photo: "/images/banner-colleges.webp", photoPosition: "object-[70%_50%]" },
  "/academics/library": { photo: "/images/library/banner-library.webp", photoPosition: "object-[60%_45%]" },
  "/academics/methods-and-learning-styles": { photo: "/images/banner-methodology-learning.webp", photoPosition: "object-[60%_45%]" },

  "/awards": { photo: citations },

  "/campus-life": { photo: beyondAcademics },
  "/campus-life/a-day-in-achariya-life": { photo: ttBuilding, photoPosition: "object-[50%_65%]" },
  "/campus-life/celebration": { photo: "/images/celebrations/banner-celebrations.webp", photoPosition: "object-[50%_45%]" },
  "/campus-life/community-service": { photo: communityMeeting, photoPosition: "object-[50%_30%]" },
  "/campus-life/five-arts": { photo: massYoga, photoPosition: "object-[50%_55%]" },
  "/campus-life/infrastructure": { photo: "/images/infrastructure/banner-infrastructure-aklavya-2.webp", photoPosition: "object-[50%_50%]" },
  "/campus-life/infrastructure/health-food-safety": { photo: "/images/infrastructure/banner-health-food-safety.webp", photoPosition: "object-[55%_45%]" },
  "/campus-life/infrastructure/our-campuses": { photo: "/images/infrastructure/banner-our-campuses.webp", photoPosition: "object-[50%_50%]" },

  "/blogs": { photo: "/images/banner-blog.webp", photoPosition: "object-[62%_50%]" },
  "/contact": { photo: "/images/banner-contact.webp", photoPosition: "object-[70%_60%]" },
  "/help-desk": { photo: counselling },

  "/trending/activities": { photo: yogaDisplay, photoPosition: "object-[50%_50%]" },
  "/trending-achariya/activities": { photo: groupActivity, photoPosition: "object-[50%_12%]" },
  "/trending-achariya/events": { photo: "/images/banner-news.webp", photoPosition: "object-[60%_45%]" },
} satisfies Record<string, Banner>;

// The entry for this page, or for the nearest parent page that has one
export function bannerFor(pathname: string): Banner | undefined {
  const banners: Record<string, Banner> = PAGE_BANNERS;
  for (let path = pathname; path; path = path.slice(0, path.lastIndexOf("/"))) {
    if (banners[path]) return banners[path];
  }
  return undefined;
}
