import type { MetadataRoute } from "next";
import { activitiesData } from "@/data/activitiesData";
import { BLOG_POSTS } from "@/data/blogs";
import celebrationsData from "@/data/celebrationsData.json";
import { cbseSyllabusData } from "@/data/cbseSyllabusData";
import { allSubPageHrefs } from "@/data/subPages";
import { videoEmbedUrl, videoThumb, videosFor } from "@/data/videos";
import { absoluteUrl } from "@/lib/seo";

const MAIN_PAGES = ["/", "/about", "/about/25-year-journey", "/schools", "/colleges", "/founder", "/visionmission", "/blogs", "/careers", "/alumni", "/contact", "/academics", "/campus-life", "/awards"];

const OTHER_PAGES = [
  "/testimonials",
  "/help-desk",
  "/academics/curriculum",
  "/academics/wow-schooling",
  "/academics/influential-factors",
  "/academics/faculty",
  "/academics/library",
  "/academics/methods-and-learning-styles",
  "/academics/advanced-laboratories",
  "/academics/academic-initiatives",
  "/academics/academic-initiatives/icon-academy",
  "/academics/academic-initiatives/jaiho",
  "/academics/academic-initiatives/miway",
  "/academics/academic-initiatives/wow-in-me",
  "/campus-life/a-day-in-achariya-life",
  "/campus-life/five-arts",
  "/campus-life/infrastructure",
  "/campus-life/community-service",
  "/campus-life/celebration",
  "/trending-achariya/activities",
  "/trending-achariya/events",
  "/gallery",
];

// Pages built from data: each celebration, activity and CBSE syllabus class
const DATA_PAGES = [
  ...(celebrationsData as { slug: string }[]).map((c) => `/campus-life/celebration/${c.slug}`),
  ...activitiesData.map((a) => `/trending-achariya/activities/${a.slug}`),
  ...Object.keys(cbseSyllabusData).map((slug) => `/study-materials/cbse-syllabus/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const seen = new Set<string>();
  const entry = (path: string, priority: number, lastModified: Date | string = now) => {
    if (seen.has(path)) return [];
    seen.add(path);
    const videos = videosFor(path).map((v) => ({ title: v.title, description: v.description, thumbnail_loc: videoThumb(v.id), player_loc: videoEmbedUrl(v.id), duration: v.seconds, publication_date: v.uploadDate }));
    return [{ url: absoluteUrl(path), lastModified, priority, ...(videos.length ? { videos } : {}) }];
  };
  return [
    ...MAIN_PAGES.flatMap((path) => entry(path, path === "/" ? 1 : 0.9)),
    ...BLOG_POSTS.flatMap((p) => entry(`/blogs/${p.slug}`, 0.7, p.date)),
    ...[...OTHER_PAGES, ...allSubPageHrefs()].flatMap((path) => entry(path, 0.7)),
    ...DATA_PAGES.flatMap((path) => entry(path, 0.5)),
  ];
}
