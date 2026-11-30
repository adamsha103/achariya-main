// News for the News page (/trending-achariya/events) and the home page ticker
// (ACHARIYA core content, "14. Past & Upcoming News")
//
// Writing rule for every news item: date first, action next, benefit last. Keep it within 40 words.
// The home page ticker leaves out any past item older than 60 days on its own; the News page keeps them.

export type NewsItem = {
  slug: string;
  date: string; // YYYY-MM-DD; leave empty for items that are ongoing, like admissions
  dateLabel: string; // how the date is written on the page
  headline: string; // the action
  text: string; // what it means for the child
  href: string;
  image: string;
  imageAlt: string;
};

export const UPCOMING_NEWS: NewsItem[] = [
  {
    slug: "admissions-2027-28",
    date: "",
    dateLabel: "Open Now",
    headline: "Admissions 2027–28 are open",
    text: "Begin your child's journey from I CAN to ICON.",
    href: "/contact",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032511/01_Upcominga_ngn2ew.webp",
    imageAlt: "Two young ACHARIYA students in school uniform, smiling with arms folded",
  },
  {
    slug: "maha-shambala-2026",
    date: "2026-12-21",
    dateLabel: "21 December 2026",
    headline: "Maha Shambala 2026",
    text: "21 December 2026, Puducherry.",
    href: "/campus-life/shambala",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp",
    imageAlt: "Thousands of lamps lit by the ACHARIYA family at Maha Shambala",
  },
  {
    slug: "achariya-multiversity",
    date: "2027-01-14",
    dateLabel: "14 January 2027",
    headline: "ACHARIYA Multiversity",
    text: "The silver jubilee magazine on our 25-year journey.",
    href: "/about/25-year-journey",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032510/03_Upcominga_zb0n2k.webp",
    imageAlt: "Map linking Puducherry to Chennai, Erode, Coimbatore and Karaikal, marking ACHARIYA's reach",
  },
];

// Past news, newest first. Example of the format:
// { slug: "…", date: "2026-11-02", dateLabel: "2 November 2026", headline: "ACHARIYA students set a new Guinness World Record in …",
//   text: "Two lines on what happened and what it means for the child.", href: "/…", image: "/images/…", imageAlt: "…" }
export const PAST_NEWS: NewsItem[] = [];

const DAY = 24 * 60 * 60 * 1000;

// True when a dated item is no more than `days` old (items without a date always count as current)
export function isRecent(date: string, days = 60, now = Date.now()) {
  if (!date) return true;
  return now - new Date(`${date}T00:00:00Z`).getTime() <= days * DAY;
}
