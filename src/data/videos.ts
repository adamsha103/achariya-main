// Every YouTube video shown on the site, with the details search engines and AI answer tools need.
// title, uploadDate and seconds come from the video's own YouTube page.
// To add a video: add an entry here with the page it appears on; its schema and sitemap entry follow automatically.

export type SiteVideo = {
  id: string; // the 11-character YouTube video id
  page: string; // the page the video appears on
  title: string;
  description: string;
  uploadDate: string; // ISO date
  seconds: number;
};

export const SITE_VIDEOS: SiteVideo[] = [
  // Home page: hero slider and story button
  { id: "HMgth7KsNss", page: "/", title: "Achariya CBSE School | Thengaithittu Campus", description: "A look at the ACHARIYA CBSE school at the Thengaithittu campus in Puducherry: academics, innovative learning, activities and holistic student development.", uploadDate: "2026-11-20T20:44:47-08:00", seconds: 70 },
  { id: "i4ms71SbKIc", page: "/", title: "Achariya College of Engineering & Technology | Autonomous", description: "ACHARIYA College of Engineering Technology, Puducherry: placement assistance, internships, an industry-aligned curriculum, a green campus and expert faculty.", uploadDate: "2026-11-20T20:32:58-08:00", seconds: 31 },
  { id: "Oblkm24FDFE", page: "/", title: "Achariya Schools Admission Open 2027–2028 | Enroll Now!", description: "Admissions are open for 2027–28 at ACHARIYA schools in Puducherry and Tamil Nadu: academics, foundation coaching, robotics, sports, life skills and holistic development.", uploadDate: "2026-11-20T20:55:30-08:00", seconds: 92 },
  // Home page: Chief Mentor's message
  { id: "WbP0xBV-0hw", page: "/", title: "The 21st century belongs to our children. Don't give them a 20th-century education.", description: "25 years of ACHARIYA World Class Education: how ACHARIYA awakens intelligence in every child rather than only teaching lessons.", uploadDate: "2026-02-13T05:34:16-08:00", seconds: 378 },
  // Home page: student testimonials
  { id: "YFGaeWspdrs", page: "/", title: "Feedback of a student who joined for 11th and 12th State Board in ACHARIYA | Puducherry", description: "A student who joined ACHARIYA in Puducherry for Classes 11 and 12 (State Board) shares their experience.", uploadDate: "2023-04-12T03:04:04-07:00", seconds: 49 },
  { id: "7WWH92f4RF4", page: "/", title: "Student feedback: 11th and 12th State Board at ACHARIYA | Puducherry", description: "Another student who joined ACHARIYA in Puducherry for Classes 11 and 12 (State Board) shares their experience.", uploadDate: "2023-04-12T02:59:17-07:00", seconds: 58 },
  { id: "EPF1CaOlVw0", page: "/", title: "Achiever testimonial | ACHARIYA World Class Education", description: "An ACHARIYA achiever talks about learning at ACHARIYA World Class Education.", uploadDate: "2023-04-22T06:32:37-07:00", seconds: 23 },
  { id: "SYNlI_Qjst4", page: "/", title: "Achiever testimonial (2) | ACHARIYA World Class Education", description: "An ACHARIYA achiever shares how ACHARIYA World Class Education helped them succeed.", uploadDate: "2023-04-22T06:30:10-07:00", seconds: 48 },
  { id: "s61huln2YqY", page: "/", title: "Achiever testimonial (3) | ACHARIYA World Class Education", description: "An ACHARIYA achiever describes their journey at ACHARIYA World Class Education.", uploadDate: "2023-04-22T06:33:10-07:00", seconds: 36 },
  // Shambala page: seeker testimonials
  { id: "BFmtDtD0WS4", page: "/campus-life/shambala", title: "Life-Changing Secrets Learned at Shambala", description: "A seeker reflects on four years with Shambala at ACHARIYA and how it brings positivity and peace.", uploadDate: "2026-09-18T01:46:20-07:00", seconds: 40 },
  { id: "9ABk6Yz4_uc", page: "/campus-life/shambala", title: "This One Event Changed Everything for Me", description: "A seeker shares how attending Shambala since 2013 changed her mindset and helped her reach her goals.", uploadDate: "2026-09-18T01:53:00-07:00", seconds: 30 },
  { id: "XA0KtAyh6dE", page: "/campus-life/shambala", title: "Happy Shambala | Awakening Avadhanies | ACHARIYA World Class Education", description: "Happy Shambala at ACHARIYA: participants on awakening through Oneness Meditation.", uploadDate: "2022-11-15T22:15:00-08:00", seconds: 114 },
  { id: "xLCFA-8bjH0", page: "/campus-life/shambala", title: "Happy Shambala | Awakening Avadhanies (2) | ACHARIYA World Class Education", description: "More voices from Happy Shambala at ACHARIYA on the experience of Oneness Meditation.", uploadDate: "2022-11-19T00:30:11-08:00", seconds: 83 },
  { id: "Nnoulm3Ba2Y", page: "/campus-life/shambala", title: "The Power of Inner Transformation at Shambala with ACHARIYA", description: "A seeker shares how Oneness Meditation and collective prayer at Shambala eased daily stress and restored focus.", uploadDate: "2026-09-16T23:56:29-07:00", seconds: 89 },
  { id: "cpHU89Aaj0Q", page: "/campus-life/shambala", title: "Inner Transformation and Positive Energy at Shambala with ACHARIYA", description: "A seeker from Pondicherry explains why she is joining Shambala after seeing her friends' positive results.", uploadDate: "2026-09-16T23:54:12-07:00", seconds: 49 },
];

export const videosFor = (page: string) => SITE_VIDEOS.filter((v) => v.page === page);
export const videoThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const videoWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videoEmbedUrl = (id: string) => `https://www.youtube.com/embed/${id}`;
