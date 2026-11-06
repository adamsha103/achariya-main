

import { CURRICULUM_GROUP, FIVE_ARTS_GROUP, INFLUENTIAL_GROUP, INFRASTRUCTURE_GROUP, WOW_GROUP, navChildren } from "@/data/subPages";

export interface NavItem {
  label: string;
  href?: string;
  isHeader?: boolean;
  children?: NavItem[];
}

// Helper to build class/subject items
const NCERTclassItems = (
  from: number,
  to: number,
  baseHref: string,
): NavItem[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    label: `NCERT Solutions For Class ${from + i}`,
    href: `${baseHref}/class-${from + i}`,
  }));
const CBSEclassItems = (
  from: number,
  to: number,
  baseHref: string,
): NavItem[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({
    label: `CBSE Syllabus For Class ${from + i}`,
    href: `${baseHref}/class-${from + i}`,
  }));

// Main menu: 6 groups, per the "Website Flow" site structure.
export const navConfig: NavItem[] = [
  // ── About Achariya ────────────────────────────────────────────────────────
  {
    label: "About Achariya",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Founder & Chief Mentor", href: "/founder" },
      { label: "Vision & Mission", href: "/visionmission" },
      { label: "Our Institutions", href: "/about/our-institutions" },
      {
        label: "Awards & Honours",
        href: "/awards",
        children: [{ label: "Rankings & Records", href: "/awards/rankings-and-records" }],
      },
    ],
  },

  // ── Our Institutions ("The School" children are replaced with the live school list in Navbar) ──
  {
    label: "Our Institutions",
    href: "/#find-campuses",
    children: [
      {
        label: "The School",
        children: [{ label: "Find Your Nearest Campus", href: "/#find-campuses" }],
      },
      {
        label: "The College",
        href: "/academics/higher-education",
        children: [{ label: "Courses Offered", href: "/academics/higher-education/courses-offered" }],
      },
      { label: "Branch Landing Pages", href: "/#find-campuses" },
    ],
  },

  // ── Academics ─────────────────────────────────────────────────────────────
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Methodology & Learning", href: "/academics/methods-and-learning-styles" },
      {
        label: "Curriculum",
        href: "/academics/curriculum",
        children: navChildren(CURRICULUM_GROUP),
      },
      {
        label: "WOW Schooling",
        href: "/academics/wow-schooling",
        children: navChildren(WOW_GROUP),
      },
      {
        label: "Influential Factors",
        href: "/academics/influential-factors",
        children: navChildren(INFLUENTIAL_GROUP),
      },
      { label: "Faculty", href: "/academics/faculty" },
      { label: "Library", href: "/academics/library" },
      { label: "Advanced Laboratories", href: "/academics/advanced-laboratories" },
      {
        label: "Academic Initiatives",
        children: [
          { label: "ICON Academy", href: "/academics/academic-initiatives/icon-academy" },
          { label: "Jaiho", href: "/academics/academic-initiatives/jaiho" },
          { label: "MI Way", href: "/academics/academic-initiatives/miway" },
          { label: "WOW in Me", href: "/academics/academic-initiatives/wow-in-me" },
        ],
      },
    ],
  },

  // ── Campus Life ───────────────────────────────────────────────────────────
  {
    label: "Campus Life",
    href: "/campus-life",
    children: [
      { label: "A Day in Achariya Life", href: "/campus-life/a-day-in-achariya-life" },
      {
        label: "Infrastructure & Facilities",
        href: "/campus-life/infrastructure",
        children: navChildren(INFRASTRUCTURE_GROUP),
      },
      { label: "Sports", href: "/campus-life/sports" },
      {
        label: "5 Arts",
        href: "/campus-life/five-arts",
        children: navChildren(FIVE_ARTS_GROUP),
      },
      {
        label: "Hostel",
        href: "/campus-life/hostel",
        children: [{ label: "Residential Schools", href: "/campus-life/hostel/residential-schools" }],
      },
      { label: "Transport", href: "/campus-life/transport" },
      { label: "Celebrations & Events", href: "/campus-life/celebration" },
      { label: "Shambala", href: "/campus-life/shambala" },
      { label: "Community Service", href: "/campus-life/community-service" },
    ],
  },

  // ── Media ─────────────────────────────────────────────────────────────────
  {
    label: "Media",
    href: "/trending-achariya/events",
    children: [
      { label: "News", href: "/trending-achariya/events" },
      { label: "Blog", href: "/blogs" },
      // No dedicated pages yet for these two; pointing at the closest existing content
      { label: "Testimonials", href: "/why-achariya" },
      { label: "Gallery", href: "/trending-achariya/activities" },
    ],
  },

  // ── Connect ───────────────────────────────────────────────────────────────
  {
    label: "Connect",
    href: "/contact",
    children: [
      { label: "Admission", href: "/contact" },
      // No careers page yet
      { label: "Careers", href: "/contact" },
      { label: "Academic Rules", href: "/help-desk/academic-rules" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
