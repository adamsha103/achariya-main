import type { StaticImageData } from "next/image";
import academicsOverview from "@/assets/images/academics/Academis-Overview.webp";
import curriculum from "@/assets/images/academics/Academics-1.webp";
import citations from "@/assets/images/bg/citaion-banner.webp";
import beyondAcademics from "@/assets/images/bg/Beyond-academy-banner.webp";
import counselling from "@/assets/images/bg/College-Partners.webp";
import campusGate from "@/assets/images/bg/thumbnail.webp";
import college from "@/assets/images/campus/Achariya-College.webp";
import asmCampus from "@/assets/images/campus/ASM-VL1.webp";
import auditorium from "@/assets/images/campus/maxresdefault-3.webp";
import ttBuilding from "@/assets/images/campus/TT-Building.webp";
import hostelDorm from "@/assets/images/hostel/Hostel-5.webp";
import robotics from "@/assets/images/labs/Lab-2.webp";
import biologyLab from "@/assets/images/labs/Lab-7.webp";
import computerLabMentoring from "@/assets/images/labs/Lab-3.webp";
import leanCanvas from "@/assets/images/labs/Lab-4.webp";
import libraryReading from "@/assets/images/library/library-1.webp";
import methodology from "@/assets/images/methodolgy/Methodology-Learning-Styles-2.webp";
import ssvCampus from "@/assets/images/campus/ssv-build.webp";
import studentsStudying from "@/assets/images/students/Hero-career-guide-1.webp";
import silambam from "@/assets/images/sports/art-4.webp";
import sportsDay from "@/assets/images/sports/sports-1.webp";
import sportsBanner from "@/assets/images/sports/Sports.webp";
import transportFleet from "@/assets/images/transports/Transport-banner.webp";
import communityMeeting from "@/assets/images/wow-students/Wow-12.webp";
import groupActivity from "@/assets/images/wow-students/Wow-1.webp";
import yogaDisplay from "@/assets/images/wow-students/Wow-13.webp";
import wowInMe from "@/assets/images/wow-students/Wow-in-me.webp";

import wow2 from "@/assets/images/wow-students/Wow-2.webp";
import wow3 from "@/assets/images/wow-students/Wow-3.webp";
import wow6 from "@/assets/images/wow-students/Wow-6.webp";
import wow7 from "@/assets/images/wow-students/Wow-7.webp";
import wow8 from "@/assets/images/wow-students/Wow-8.webp";
import wow10 from "@/assets/images/wow-students/Wow-10.webp";
import wow11 from "@/assets/images/wow-students/Wow-11.webp";
import wow14 from "@/assets/images/wow-students/Wow-14.webp";
import wow15 from "@/assets/images/wow-students/Wow-15.webp";
import wow16 from "@/assets/images/wow-students/Wow-16.webp";
import lab1 from "@/assets/images/labs/Lab-1.webp";
import lab6 from "@/assets/images/labs/Lab-6.webp";
import sports2 from "@/assets/images/sports/sports-2.webp";
import sports3 from "@/assets/images/sports/sports-3.webp";
import sports8 from "@/assets/images/sports/sports-8.webp";
import hostelBuilding from "@/assets/images/hostel/Hostel-2.webp";
import transportBus from "@/assets/images/transports/Transport-3.webp";

type Banner = { photo: StaticImageData | string; photoPosition?: string };

// One banner photo per page. A page's sub-pages share it unless they have their own entry.
export const PAGE_BANNERS = {
  // Shifted right so his face clears the centred title; PageHero has a matching dark background
  "/why-achariya": { photo: "/images/hero/achariya-hero-collab.webp", photoPosition: "object-[50%_35%]" },

  "/academics": { photo: academicsOverview },
  "/academics/academic-initiatives/icon-academy": { photo: ssvCampus, photoPosition: "object-[50%_45%]" },
  "/academics/academic-initiatives/jaiho": { photo: leanCanvas, photoPosition: "object-[50%_30%]" },
  "/academics/academic-initiatives/miway": { photo: robotics, photoPosition: "object-[50%_12%]" },
  "/academics/academic-initiatives/wow-in-me": { photo: wowInMe },
  "/academics/advanced-laboratories": { photo: biologyLab, photoPosition: "object-[50%_68%]" },
  "/academics/curriculum": { photo: curriculum },
  "/campus-life/five-arts/meditation": { photo: wow11, photoPosition: "object-[50%_30%]" },
  "/campus-life/five-arts/yoga": { photo: yogaDisplay, photoPosition: "object-[50%_55%]" },
  "/campus-life/five-arts/malkhamb": { photo: wow14, photoPosition: "object-[50%_40%]" },
  "/campus-life/five-arts/chess": { photo: wow16, photoPosition: "object-[50%_40%]" },
  "/academics/wow-schooling/3c-practices": { photo: wow6, photoPosition: "object-[50%_30%]" },
  "/academics/wow-schooling/3d-education": { photo: lab1, photoPosition: "object-[50%_35%]" },
  "/academics/wow-schooling/life-blueprint": { photo: robotics, photoPosition: "object-[50%_20%]" },
  "/academics/wow-schooling/energy-to-expression": { photo: wow10, photoPosition: "object-[50%_30%]" },
  "/academics/wow-schooling/wow-journey": { photo: groupActivity, photoPosition: "object-[50%_25%]" },
  "/academics/curriculum/5h-curriculum": { photo: wow2, photoPosition: "object-[50%_30%]" },
  "/academics/curriculum/icse-isc-campus": { photo: wow3, photoPosition: "object-[50%_30%]" },
  "/academics/curriculum/health-physical-education": { photo: sportsDay, photoPosition: "object-[50%_45%]" },
  "/academics/curriculum/multi-sport-activities": { photo: sports2, photoPosition: "object-[50%_40%]" },
  "/academics/curriculum/music-arts-clubs": { photo: wow7, photoPosition: "object-[50%_40%]" },
  "/campus-life/infrastructure/think-rooms": { photo: lab6, photoPosition: "object-[50%_50%]" },
  "/campus-life/infrastructure/enriching-ict-labs": { photo: computerLabMentoring, photoPosition: "object-[50%_35%]" },
  "/campus-life/infrastructure/auditorium": { photo: auditorium, photoPosition: "object-[50%_45%]" },
  "/campus-life/infrastructure/centre-of-excellence": { photo: biologyLab, photoPosition: "object-[50%_60%]" },
  "/campus-life/infrastructure/sports-infrastructure": { photo: sports3, photoPosition: "object-[50%_40%]" },
  "/campus-life/infrastructure/school-transport": { photo: transportBus, photoPosition: "object-[50%_45%]" },
  "/campus-life/infrastructure/residential-facilities": { photo: hostelBuilding, photoPosition: "object-[50%_50%]" },
  "/academics/influential-factors/empowering-strategies": { photo: wow8, photoPosition: "object-[50%_30%]" },
  "/academics/influential-factors/enriching-strategies": { photo: sports8, photoPosition: "object-[50%_30%]" },
  "/academics/influential-factors/impact-creation": { photo: wow15, photoPosition: "object-[50%_30%]" },
  "/academics/influential-factors/why-achariya-school": { photo: communityMeeting, photoPosition: "object-[50%_30%]" },
  "/academics/influential-factors": { photo: sportsDay, photoPosition: "object-[50%_45%]" },
  "/campus-life/shambala": { photo: "/images/influential/shambala-main.webp", photoPosition: "object-center" },
  "/academics/wow-schooling": { photo: groupActivity, photoPosition: "object-[50%_12%]" },
  "/academics/faculty": { photo: computerLabMentoring, photoPosition: "object-[50%_30%]" },
  "/academics/higher-education": { photo: college },
  "/academics/library": { photo: libraryReading, photoPosition: "object-[50%_55%]" },
  "/academics/methods-and-learning-styles": { photo: methodology },

  "/awards": { photo: citations },

  "/campus-life": { photo: beyondAcademics },
  "/campus-life/a-day-in-achariya-life": { photo: ttBuilding, photoPosition: "object-[50%_65%]" },
  "/campus-life/celebration": { photo: auditorium, photoPosition: "object-[50%_45%]" },
  "/campus-life/community-service": { photo: communityMeeting, photoPosition: "object-[50%_30%]" },
  "/campus-life/five-arts": { photo: silambam, photoPosition: "object-[50%_40%]" },
  "/campus-life/hostel": { photo: hostelDorm, photoPosition: "object-[50%_55%]" },
  "/campus-life/infrastructure": { photo: asmCampus, photoPosition: "object-[50%_55%]" },
  "/campus-life/sports": { photo: sportsBanner },
  "/campus-life/transport": { photo: transportFleet },

  "/blogs": { photo: studentsStudying, photoPosition: "object-[50%_30%]" },
  "/contact": { photo: campusGate, photoPosition: "object-[50%_60%]" },
  "/help-desk": { photo: counselling },
  "/study-materials": { photo: libraryReading, photoPosition: "object-[50%_55%]" },

  "/trending/activities": { photo: yogaDisplay, photoPosition: "object-[50%_50%]" },
  "/trending-achariya/activities": { photo: groupActivity, photoPosition: "object-[50%_12%]" },
  "/trending-achariya/events": { photo: sportsDay, photoPosition: "object-[50%_45%]" },
} satisfies Record<string, Banner>;

// The entry for this page, or for the nearest parent page that has one
export function bannerFor(pathname: string): Banner | undefined {
  const banners: Record<string, Banner> = PAGE_BANNERS;
  for (let path = pathname; path; path = path.slice(0, path.lastIndexOf("/"))) {
    if (banners[path]) return banners[path];
  }
  return undefined;
}
