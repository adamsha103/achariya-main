import type { StaticImageData } from "next/image";

import { assetImg } from "@/data/assetImages";

const sportsBanner = assetImg("sports/Sports.webp");
const transportFleet = assetImg("transports/Transport-banner.webp");
const communityMeeting = assetImg("wow-students/Wow-12.webp");
const groupActivity = assetImg("wow-students/Wow-1.webp");
const yogaDisplay = assetImg("wow-students/Wow-13.webp");
const massYoga = assetImg("sports/art-3.webp");

const biologyLab = assetImg("labs/Lab-7.webp");
const computerLabMentoring = assetImg("labs/Lab-1.webp");

const citations = assetImg("bg/citaion-banner.webp");
const ttBuilding = assetImg("campus/TT-Building.webp");
const campusGoldenHour = assetImg("campus/campus-golden-hour.webp");

type Banner = { photo: StaticImageData | string; photoPosition?: string };

// One banner photo per page. A page's sub-pages share it unless they have their own entry.
export const PAGE_BANNERS = {
  // Shifted right so his face clears the centred title; PageHero has a matching dark background
  "/help-desk/academic-rules": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033419/banner-academic-rules_f6unyg.webp", photoPosition: "object-[62%_50%]" },
  "/testimonials": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033429/banner-testimonials_qxzius.webp", photoPosition: "object-[70%_45%]" },

  "/academics": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014568/banner-academics-2_hulmr6.webp", photoPosition: "object-[50%_45%]" },
  "/academics/academic-initiatives/icon-academy": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032014/hero-icon-academy_gz91dg.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/jaiho": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032014/hero-jaiho_gd9k7l.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/miway": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032014/hero-miway_wj0zpu.webp", photoPosition: "object-[70%_45%]" },
  "/academics/academic-initiatives/wow-in-me": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032014/hero-wow-in-me_nngnix.webp", photoPosition: "object-[70%_45%]" },
  "/academics/advanced-laboratories": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033420/banner-advanced-laboratories_hf9fgc.webp", photoPosition: "object-[60%_45%]" },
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
  "/campus-life/infrastructure/think-rooms": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030683/banner-think-rooms_xhx1wa.webp", photoPosition: "object-[60%_45%]" },
  "/campus-life/infrastructure/enriching-ict-labs": { photo: computerLabMentoring, photoPosition: "object-[50%_35%]" },
  "/campus-life/infrastructure/auditorium": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032503/Auditorium_wm5vyl.webp", photoPosition: "object-[50%_50%]" },
  "/campus-life/infrastructure/centre-of-excellence": { photo: biologyLab, photoPosition: "object-[50%_60%]" },
  "/campus-life/infrastructure/sports-infrastructure": { photo: sportsBanner },
  "/campus-life/infrastructure/school-transport": { photo: transportFleet },
  "/campus-life/infrastructure/residential-facilities": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030681/banner-residential_efc2iu.webp", photoPosition: "object-[60%_50%]" },
  "/academics/influential-factors/empowering-strategies": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021760/banner-empowering-strategies_glmuc8.webp", photoPosition: "object-[60%_40%]" },
  "/academics/influential-factors/enriching-strategies": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021773/hero-enriching-strategies_owskej.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors/impact-creation": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021775/hero-impact-creation_y9tbdc.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors/why-achariya-school": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021776/hero-why-achariya-school_cblhht.webp", photoPosition: "object-[70%_45%]" },
  "/academics/influential-factors": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021761/banner-influential-factors_no2p7g.webp", photoPosition: "object-[60%_40%]" },
  "/campus-life/shambala": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032832/banner-shambala_shcpyf.webp", photoPosition: "object-[50%_45%]" },
  "/academics/wow-schooling": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012863/hero-wow-schooling_tmp0js.webp", photoPosition: "object-[70%_45%]" },
  "/academics/faculty": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020833/Faculty_psw2xw.webp", photoPosition: "object-[60%_40%]" },
  "/colleges": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033423/banner-colleges_twwm9u.webp", photoPosition: "object-[70%_50%]" },
  "/academics/library": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032153/banner-library_fjyuei.webp", photoPosition: "object-[60%_45%]" },
  "/academics/methods-and-learning-styles": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033427/banner-methodology-learning_hxpoce.webp", photoPosition: "object-[60%_45%]" },

  "/awards": { photo: citations },

  "/campus-life": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033421/banner-campus-life_sqqonh.webp", photoPosition: "object-[75%_50%]" },
  "/campus-life/a-day-in-achariya-life": { photo: ttBuilding, photoPosition: "object-[50%_65%]" },
  "/campus-life/celebration": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015457/banner-celebrations_uje94g.webp", photoPosition: "object-[50%_45%]" },
  "/campus-life/community-service": { photo: communityMeeting, photoPosition: "object-[50%_30%]" },
  "/campus-life/five-arts": { photo: massYoga, photoPosition: "object-[50%_55%]" },
  "/campus-life/infrastructure": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030611/aklavya-campus_bezn7u.webp", photoPosition: "object-[50%_62%]" },
  "/campus-life/infrastructure/health-food-safety": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030678/banner-health-food-safety_zqkcyy.webp", photoPosition: "object-[55%_45%]" },
  "/campus-life/infrastructure/our-campuses": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030679/banner-our-campuses_sj7hzl.webp", photoPosition: "object-[50%_50%]" },

  "/blogs": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033420/banner-blog_kbwqnc.webp", photoPosition: "object-[62%_50%]" },
  "/admissions": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033424/banner-contact_rp1xss.webp", photoPosition: "object-[70%_60%]" },
  "/contact": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033424/banner-contact_rp1xss.webp", photoPosition: "object-[70%_60%]" },

  "/trending/activities": { photo: yogaDisplay, photoPosition: "object-[50%_50%]" },
  "/trending-achariya/activities": { photo: groupActivity, photoPosition: "object-[50%_12%]" },
  "/trending-achariya/events": { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033428/banner-news_meo8gt.webp", photoPosition: "object-[60%_45%]" },
} satisfies Record<string, Banner>;

// The entry for this page, or for the nearest parent page that has one
export function bannerFor(pathname: string): Banner | undefined {
  const banners: Record<string, Banner> = PAGE_BANNERS;
  for (let path = pathname; path; path = path.slice(0, path.lastIndexOf("/"))) {
    if (banners[path]) return banners[path];
  }
  return undefined;
}
