import type { StaticImageData } from "next/image";
import citations from "@/assets/images/bg/citaion-banner.webp";
import ttBuilding from "@/assets/images/campus/TT-Building.webp";
import biologyLab from "@/assets/images/labs/Lab-7.webp";
import computerLabMentoring from "@/assets/images/labs/Lab-1.webp";
import sportsBanner from "@/assets/images/sports/Sports.webp";
import transportFleet from "@/assets/images/transports/Transport-banner.webp";
import communityMeeting from "@/assets/images/wow-students/Wow-12.webp";
import groupActivity from "@/assets/images/wow-students/Wow-1.webp";
import yogaDisplay from "@/assets/images/wow-students/Wow-13.webp";

import massYoga from "@/assets/images/sports/art-3.webp";
import campusGoldenHour from "@/assets/images/campus/campus-golden-hour.webp";

type Banner = { photo: StaticImageData | string; photoPosition?: string };

// One banner photo per page. A page's sub-pages share it unless they have their own entry.
export const PAGE_BANNERS = {
  // Shifted right so his face clears the centred title; PageHero has a matching dark background
  "/help-desk/academic-rules": { photo: "/images/banner-academic-rules.webp", photoPosition: "object-[62%_50%]" },
  "/testimonials": { photo: "/images/banner-testimonials.webp", photoPosition: "object-[70%_45%]" },

  "/academics": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014568/banner-academics-2_hulmr6.webp", photoPosition: "object-[50%_45%]" },
  "/academics/academic-initiatives/icon-academy": { photo: "/images/initiatives/hero-icon-academy.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/jaiho": { photo: "/images/initiatives/hero-jaiho.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/miway": { photo: "/images/initiatives/hero-miway.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/wow-in-me": { photo: "/images/initiatives/hero-wow-in-me.webp", photoPosition: "object-[70%_45%]" },
  "/academics/advanced-laboratories": { photo: "/images/banner-advanced-laboratories.webp", photoPosition: "object-[60%_45%]" },
  "/academics/curriculum": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015735/banner-academic-curriculum_jkcjrc.webp", photoPosition: "object-[60%_40%]" },
  "/campus-life/five-arts/meditation": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021364/banner-meditation_rdh0z8.webp", photoPosition: "object-[50%_40%]" },
  "/campus-life/five-arts/yoga": { photo: yogaDisplay, photoPosition: "object-[50%_55%]" },
  "/campus-life/five-arts/malkhamb": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021364/banner-mallakhamb_ps7zel.webp", photoPosition: "object-[62%_50%]" },
  "/campus-life/five-arts/chess": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021363/banner-chess-2_grqyks.webp", photoPosition: "object-[100%_50%]" },
  "/campus-life/five-arts/silambam": { photo: campusGoldenHour, photoPosition: "object-[50%_35%]" },
  "/academics/wow-schooling/3c-practices": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012861/hero-3c-practices_cwcoul.webp", photoPosition: "object-[70%_45%]" },
  "/academics/wow-schooling/3d-education": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012862/hero-3d-education_q8pcef.webp", photoPosition: "object-[70%_45%]" },
  "/academics/wow-schooling/life-blueprint": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012862/hero-life-blueprint_deoqlk.webp", photoPosition: "object-[70%_45%]" },
  "/academics/wow-schooling/energy-to-expression": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796013823/hero-energy-to-expression_w1qzyb.webp", photoPosition: "object-[70%_45%]" },
  "/academics/wow-schooling/wow-journey": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012864/hero-wow-journey_hcu3o3.webp", photoPosition: "object-[70%_45%]" },
  "/academics/curriculum/5h-curriculum": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/hero-5h-curriculum_rggkeb.webp", photoPosition: "object-[70%_45%]" },
  "/academics/curriculum/every-stage": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/banner-every-stage_nzbael.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/icse-isc-campus": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/banner-icse-isc-campus_awnbfy.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/health-physical-education": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/banner-health-physical-education_r5tgz5.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/multi-sport-activities": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/banner-multi-sport-activities_p6iet0.webp", photoPosition: "object-[60%_40%]" },
  "/academics/curriculum/music-arts-clubs": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/hero-music-arts-clubs_moq0aa.webp", photoPosition: "object-[70%_45%]" },
  "/campus-life/infrastructure/think-rooms": { photo: "/images/infrastructure/banner-think-rooms.webp", photoPosition: "object-[60%_45%]" },
  "/campus-life/infrastructure/enriching-ict-labs": { photo: computerLabMentoring, photoPosition: "object-[50%_35%]" },
  "/campus-life/infrastructure/auditorium": { photo: "/images/Media & Content/Auditorium.webp", photoPosition: "object-[50%_50%]" },
  "/campus-life/infrastructure/centre-of-excellence": { photo: biologyLab, photoPosition: "object-[50%_60%]" },
  "/campus-life/infrastructure/sports-infrastructure": { photo: sportsBanner },
  "/campus-life/infrastructure/school-transport": { photo: transportFleet },
  "/campus-life/infrastructure/residential-facilities": { photo: "/images/infrastructure/banner-residential.webp", photoPosition: "object-[60%_50%]" },
  "/academics/influential-factors/empowering-strategies": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021760/banner-empowering-strategies_glmuc8.webp", photoPosition: "object-[60%_40%]" },
  "/academics/influential-factors/enriching-strategies": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021773/hero-enriching-strategies_owskej.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors/impact-creation": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021775/hero-impact-creation_y9tbdc.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors/why-achariya-school": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021776/hero-why-achariya-school_cblhht.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021761/banner-influential-factors_no2p7g.webp", photoPosition: "object-[60%_40%]" },
  "/campus-life/shambala": { photo: "/images/shambala/banner-shambala.webp", photoPosition: "object-[50%_45%]" },
  "/academics/wow-schooling": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012863/hero-wow-schooling_tmp0js.webp", photoPosition: "object-[70%_45%]" },
  "/academics/faculty": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020833/Faculty_psw2xw.webp", photoPosition: "object-[60%_40%]" },
  "/colleges": { photo: "/images/banner-colleges.webp", photoPosition: "object-[70%_50%]" },
  "/academics/library": { photo: "/images/library/banner-library.webp", photoPosition: "object-[60%_45%]" },
  "/academics/methods-and-learning-styles": { photo: "/images/banner-methodology-learning.webp", photoPosition: "object-[60%_45%]" },

  "/awards": { photo: citations },

  "/campus-life": { photo: "/images/banner-campus-life.webp", photoPosition: "object-[75%_50%]" },
  "/campus-life/a-day-in-achariya-life": { photo: ttBuilding, photoPosition: "object-[50%_65%]" },
  "/campus-life/celebration": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015457/banner-celebrations_uje94g.webp", photoPosition: "object-[50%_45%]" },
  "/campus-life/community-service": { photo: communityMeeting, photoPosition: "object-[50%_30%]" },
  "/campus-life/five-arts": { photo: massYoga, photoPosition: "object-[50%_55%]" },
  "/campus-life/infrastructure": { photo: "/images/infrastructure/aklavya-campus.webp", photoPosition: "object-[50%_62%]" },
  "/campus-life/infrastructure/health-food-safety": { photo: "/images/infrastructure/banner-health-food-safety.webp", photoPosition: "object-[55%_45%]" },
  "/campus-life/infrastructure/our-campuses": { photo: "/images/infrastructure/banner-our-campuses.webp", photoPosition: "object-[50%_50%]" },

  "/blogs": { photo: "/images/banner-blog.webp", photoPosition: "object-[62%_50%]" },
  "/admissions": { photo: "/images/banner-contact.webp", photoPosition: "object-[70%_60%]" },
  "/contact": { photo: "/images/banner-contact.webp", photoPosition: "object-[70%_60%]" },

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
