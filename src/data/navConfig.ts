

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
      { label: "Awards & Honours", href: "/awards" },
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
      { label: "The College", href: "/academics/higher-education" },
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
        children: [
          { label: "5 H Curriculum", href: "/academics/curriculum#five-h" },
          { label: "Every Stage", href: "/academics/curriculum#stages" },
          { label: "ICSE / ISC Campus", href: "/academics/curriculum#icse" },
          { label: "Health & Physical Education", href: "/academics/curriculum#physical-education" },
          { label: "Multi Sport Activities", href: "/academics/curriculum#sports" },
          { label: "Music, Arts & Clubs", href: "/academics/curriculum#arts" },
        ],
      },
      {
        label: "WOW Schooling",
        href: "/academics/wow-schooling",
        children: [
          { label: "3C Practices", href: "/academics/wow-schooling#three-c" },
          { label: "3D Education", href: "/academics/wow-schooling#three-d" },
          { label: "Life Blueprint", href: "/academics/wow-schooling#life-blueprint" },
          { label: "Energy to Expression", href: "/academics/wow-schooling#energy" },
          { label: "The WOW Journey", href: "/academics/wow-schooling#journey" },
        ],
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
        children: [
          { label: "Our Campuses", href: "/campus-life/infrastructure#campuses" },
          { label: "Think Rooms", href: "/campus-life/infrastructure#think-rooms" },
          { label: "Enriching & ICT Labs", href: "/campus-life/infrastructure#labs" },
          { label: "Auditorium", href: "/campus-life/infrastructure#auditorium" },
          { label: "Centre of Excellence", href: "/campus-life/infrastructure#centre-of-excellence" },
          { label: "Sports Infrastructure", href: "/campus-life/infrastructure#sports-infrastructure" },
          { label: "Health, Food & Safety", href: "/campus-life/infrastructure#health-safety" },
          { label: "School Transport", href: "/campus-life/infrastructure#school-transport" },
          { label: "Residential Facilities", href: "/campus-life/infrastructure#residential" },
        ],
      },
      { label: "Sports", href: "/campus-life/sports" },
      {
        label: "5 Arts",
        href: "/campus-life/five-arts",
        // All on one page: each item opens that art's own section
        children: [
          { label: "Meditation", href: "/campus-life/five-arts#meditation" },
          { label: "Yoga", href: "/campus-life/five-arts#yoga" },
          { label: "Malkhamb", href: "/campus-life/five-arts#malkhamb" },
          { label: "Silambam", href: "/campus-life/five-arts#silambam" },
          { label: "Chess", href: "/campus-life/five-arts#chess" },
        ],
      },
      {
        label: "Hostel",
        href: "/campus-life/hostel",
        children: [{ label: "Residential Schools", href: "/campus-life/hostel#residential-schools" }],
      },
      { label: "Transport", href: "/campus-life/transport" },
      { label: "Celebrations & Events", href: "/campus-life/celebration" },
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
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
