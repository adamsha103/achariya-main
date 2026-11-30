import { Lightbulb, MonitorPlay, Rocket, Smile, Sparkles } from "lucide-react";
import type { SubPageGroup } from "@/data/subPages";

// The four Academic Initiatives as a group, for the band and menu at the top of each initiative page and the cards at the end.
// Kept out of ALL_GROUPS, so the site menu and sitemap stay as they are.
export const INITIATIVES_GROUP: SubPageGroup = {
  label: "Academic Initiatives",
  href: "/academics/academic-initiatives",
  main: { label: "Academics", href: "/academics" },
  pages: [
    { slug: "icon-academy", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-icon-academy_vf6gto.webp", label: "ICON Academy", text: "Where every intelligence finds its stage. No child is weak. Every child is intelligent in a different way." },
    { slug: "jaiho", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-jaiho_wjqmms.webp", label: "JAIHO", text: "Journey to Achieve, Inspire, Harness Opportunities: JAIHO plants the seed of entrepreneurship and financial intelligence early." },
    { slug: "miway", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-miway_djbaps.webp", label: "MIWAY", text: "ACHARIYA's own ed-tech division, creating video lessons, audio-visual resources and music-based memory aids." },
    { slug: "wow-in-me", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-wow-in-me_hyzzfh.webp", label: "WOW in Me", text: "ACHARIYA's signature life-skills curriculum for students from Grades 1 to 12." },
  ],
};

export const INITIATIVE_ICONS = { "icon-academy": Sparkles, jaiho: Rocket, miway: MonitorPlay, "wow-in-me": Smile };
export const INITIATIVES_GROUP_ICON = Lightbulb;
