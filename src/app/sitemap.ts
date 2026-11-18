import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogs";
import { allSubPageHrefs } from "@/data/subPages";
import { absoluteUrl } from "@/lib/seo";

const MAIN_PAGES = ["/", "/about", "/about/25-year-journey", "/schools", "/founder", "/visionmission", "/blogs", "/careers"];

const OTHER_PAGES = [
  "/why-achariya",
  "/contact",
  "/awards",
  "/help-desk",
  "/academics",
  "/academics/curriculum",
  "/academics/wow-schooling",
  "/academics/influential-factors",
  "/academics/faculty",
  "/academics/library",
  "/colleges",
  "/academics/methods-and-learning-styles",
  "/academics/advanced-laboratories",
  "/academics/academic-initiatives/icon-academy",
  "/academics/academic-initiatives/jaiho",
  "/academics/academic-initiatives/miway",
  "/academics/academic-initiatives/wow-in-me",
  "/campus-life",
  "/campus-life/a-day-in-achariya-life",
  "/campus-life/five-arts",
  "/campus-life/infrastructure",
  "/campus-life/community-service",
  "/campus-life/celebration",
  "/trending-achariya/activities",
  "/trending-achariya/events",
  "/gallery",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...MAIN_PAGES.map((path) => ({ url: absoluteUrl(path), priority: path === "/" ? 1 : 0.9 })),
    ...BLOG_POSTS.map((p) => ({ url: absoluteUrl(`/blogs/${p.slug}`), lastModified: p.date, priority: 0.7 })),
    ...[...OTHER_PAGES, ...allSubPageHrefs()].map((path) => ({ url: absoluteUrl(path), priority: 0.6 })),
  ];
}
