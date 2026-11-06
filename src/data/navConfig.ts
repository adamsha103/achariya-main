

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
    children: [
      { label: "About Us", href: "/about" },
      { label: "Founder & Chief Mentor", href: "/founder" },
      { label: "Vision & Mission", href: "/visionmission" },
      { label: "Awards & Honours", href: "/awards" },
    ],
  },

  // ── Our Institutions ("The School" children are replaced with the live school list in Navbar) ──
  {
    label: "Our Institutions",
    children: [
      {
        label: "The School",
        children: [{ label: "Find Your Nearest Campus", href: "/#find-campuses" }],
      },
      { label: "The College", href: "/academics/higher-education" },
      { label: "Branch Landing Pages", href: "/#find-campuses" },
    ],
  },

  // ── Academics ─────────────────────────────────────────────────────────────
  {
    label: "Academics",
    children: [
      { label: "Methodology & Learning", href: "/academics/methods-and-learning-styles" },
      { label: "Curriculum", href: "/academics/curriculam" },
      { label: "WOW Schooling", href: "/academics/wow-schooling" },
      { label: "Faculty", href: "/academics/faculty" },
      { label: "Library", href: "/academics/library" },
    ],
  },

  // ── Campus Life ───────────────────────────────────────────────────────────
  {
    label: "Campus Life",
    children: [
      { label: "A Day in Achariya Life", href: "/beyond-academics/a-day-in-achariya-life" },
      { label: "Infrastructure", href: "/beyond-academics/infrastructure" },
      { label: "Sports", href: "/beyond-academics/sports" },
      { label: "5 Arts", href: "/beyond-academics/five-arts" },
      { label: "Hostel", href: "/beyond-academics/hostel" },
      { label: "Transport", href: "/beyond-academics/transport" },
      { label: "Celebrations & Events", href: "/beyond-academics/celebration" },
    ],
  },

  // ── Media ─────────────────────────────────────────────────────────────────
  {
    label: "Media",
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
    children: [
      { label: "Admission", href: "/contact" },
      // No careers page yet
      { label: "Careers", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
