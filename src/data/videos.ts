// Every video shown on the site, with the details search engines and AI answer tools need (VideoObject schema and the video sitemap).
// uploadDate and seconds come from the video's own YouTube page (or the file itself for self-hosted videos).
// title and description describe what the viewer sees, written for search; YouTube's own titles are sometimes internal file names.
// To add a video: add an entry here listing every page it appears on; its schema and sitemap entries follow automatically.

export type SiteVideo = {
  id: string; // the 11-character YouTube video id, or a short name for a self-hosted video
  pages: string[]; // the pages the video appears on
  title: string;
  description: string;
  uploadDate: string; // ISO date
  seconds: number;
  // Self-hosted videos only: the video file and a cover image (YouTube videos get both from YouTube)
  file?: string;
  thumbnail?: string;
};

const HOME = "/";
const TESTIMONIALS = "/testimonials";
const ALUMNI = "/alumni";
const SHAMBALA = "/campus-life/shambala";

const parent = (campus: string, n = "") => ({
  title: `Parent Testimonial${n ? ` ${n}` : ""} | ${campus} | ACHARIYA World Class Education`,
  description: `A parent of a child at ${campus} shares their experience of ACHARIYA World Class Education.`,
});
const student = (campus: string) => ({
  title: `Student Testimonial | ${campus} | ACHARIYA World Class Education`,
  description: `A student of ${campus} talks about learning and school life at ACHARIYA World Class Education.`,
});
const alumnus = (n: number) => ({
  title: `ACHARIYA Alumni Testimonial ${n} | ACHARIYA World Class Education`,
  description: "An ACHARIYA alumnus looks back on their school years and how ACHARIYA World Class Education shaped their journey.",
});

export const SITE_VIDEOS: SiteVideo[] = [
  // Home page: hero slider, story button and Chief Mentor's message
  { id: "HMgth7KsNss", pages: [HOME], title: "Achariya CBSE School | Thengaithittu Campus", description: "A look at the ACHARIYA CBSE school at the Thengaithittu campus in Puducherry: academics, innovative learning, activities and holistic student development.", uploadDate: "2026-11-20T20:44:47-08:00", seconds: 70 },
  { id: "HkNQ-Krhec8", pages: [HOME], title: "ACHARIYA Arts and Science College", description: "A look at ACHARIYA Arts and Science College in Puducherry: undergraduate and postgraduate programmes, campus life and career-ready education.", uploadDate: "2026-12-03T00:00:00+05:30", seconds: 60 },
  { id: "i4ms71SbKIc", pages: [HOME], title: "Achariya College of Engineering & Technology | Autonomous", description: "ACHARIYA College of Engineering Technology, Puducherry: placement assistance, internships, an industry-aligned curriculum, a green campus and expert faculty.", uploadDate: "2026-11-20T20:32:58-08:00", seconds: 31 },
  { id: "Oblkm24FDFE", pages: [HOME], title: "Achariya Schools Admission Open 2027–2028 | Enroll Now!", description: "Admissions are open for 2027–28 at ACHARIYA schools in Puducherry and Tamil Nadu: academics, foundation coaching, robotics, sports, life skills and holistic development.", uploadDate: "2026-11-20T20:55:30-08:00", seconds: 92 },
  { id: "WbP0xBV-0hw", pages: [HOME], title: "The 21st century belongs to our children. Don't give them a 20th-century education.", description: "25 years of ACHARIYA World Class Education: how ACHARIYA awakens intelligence in every child rather than only teaching lessons.", uploadDate: "2026-02-13T05:34:16-08:00", seconds: 378 },
  {
    id: "achariya-hotel-management-film",
    pages: [HOME],
    title: "ACHARIYA College of Catering and Hotel Management",
    description: "A look at ACHARIYA School of Tourism and Hotel Management (ASTHM) in Puducherry: culinary training, hospitality skills and international careers.",
    uploadDate: "2026-12-07T00:00:00+05:30",
    seconds: 45,
    file: "https://res.cloudinary.com/y2q2jsq0/video/upload/v1796624837/Catering_College_1_fusk0o.mp4",
    thumbnail: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021496/achariya-hero-world-class-c_a071hz.webp",
  },
  {
    id: "achariya-campus-film",
    pages: [HOME],
    title: "ACHARIYA World Class Education | Campus Film",
    description: "A short film of ACHARIYA World Class Education campuses and student life, played in the home page banner.",
    uploadDate: "2025-01-29T00:00:00+05:30",
    seconds: 42,
    file: "https://res.cloudinary.com/dn743e2bt/video/upload/w_1280,q_auto/WEBSITE_FINAL_29-1-2025_kjaax0.mp4",
    thumbnail: "https://res.cloudinary.com/dn743e2bt/video/upload/so_2,w_1280/WEBSITE_FINAL_29-1-2025_kjaax0.jpg",
  },

  // Parent testimonials (YouTube Shorts): home page carousel and the testimonials page
  { id: "aNlFRXo1_Wg", pages: [HOME, TESTIMONIALS], ...parent("ACHARIYA, Tindivanam"), uploadDate: "2026-11-25T04:31:30-08:00", seconds: 40 },
  { id: "7SqzbGy6rCI", pages: [HOME, TESTIMONIALS], ...parent("ACHARIYA Sri Sampourna Vidyalayam", "1"), uploadDate: "2026-11-25T04:28:04-08:00", seconds: 70 },
  { id: "5qC_Sx2Tvw0", pages: [TESTIMONIALS], ...parent("ACHARIYA Sri Sampourna Vidyalayam", "2"), uploadDate: "2026-11-25T04:27:31-08:00", seconds: 76 },
  { id: "0-EMfFBPKBE", pages: [TESTIMONIALS], ...parent("ACHARIYA Sri Sampourna Vidyalayam", "3"), uploadDate: "2026-11-25T04:27:07-08:00", seconds: 66 },
  { id: "57Kflx_2-SE", pages: [HOME, TESTIMONIALS], ...parent("ACHARIYA World Class Education"), uploadDate: "2026-11-25T04:26:13-08:00", seconds: 41 },
  { id: "FoO1vBvuJHk", pages: [HOME, TESTIMONIALS], ...parent("ACHARIYA, Ettimadai"), uploadDate: "2026-11-25T04:24:11-08:00", seconds: 66 },
  { id: "JqrorJ31GC8", pages: [TESTIMONIALS], title: "Parent Testimonial 1 | Admissions 2027–28 | ACHARIYA World Class Education", description: "A parent shares why they chose ACHARIYA World Class Education, as admissions open for 2027–28.", uploadDate: "2026-11-25T04:19:14-08:00", seconds: 38 },
  { id: "tU5WOk4VDqM", pages: [TESTIMONIALS], title: "Parent Testimonial 2 | Admissions 2027–28 | ACHARIYA World Class Education", description: "Another parent shares their experience of ACHARIYA World Class Education, as admissions open for 2027–28.", uploadDate: "2026-11-25T04:19:45-08:00", seconds: 42 },
  { id: "7kgk43Q79bM", pages: [TESTIMONIALS], ...parent("ACHARIYA Siksha Mandir, Valasaravakkam", "1"), uploadDate: "2026-11-25T04:23:13-08:00", seconds: 36 },
  { id: "6NZmc2fd6gY", pages: [HOME, TESTIMONIALS], ...parent("ACHARIYA Siksha Mandir, Valasaravakkam", "2"), uploadDate: "2026-11-25T04:23:40-08:00", seconds: 44 },

  // Student testimonials: home page carousel and the testimonials page
  { id: "bUQdPygwaog", pages: [HOME, TESTIMONIALS], ...student("ACHARIYA, Moolakulam"), uploadDate: "2026-11-25T04:18:11-08:00", seconds: 52 },
  { id: "ABJSFemFySs", pages: [HOME, TESTIMONIALS], ...student("ACHARIYA, Ettimadai"), title: "Student Testimonial 1 | ACHARIYA, Ettimadai | ACHARIYA World Class Education", uploadDate: "2026-11-25T04:16:11-08:00", seconds: 42 },
  { id: "86zBmWicLwQ", pages: [HOME, TESTIMONIALS], ...student("ACHARIYA, Ettimadai"), title: "Student Testimonial 2 | ACHARIYA, Ettimadai | ACHARIYA World Class Education", uploadDate: "2026-11-25T04:24:50-08:00", seconds: 40 },
  { id: "9NlHwcA_cds", pages: [HOME, TESTIMONIALS], ...student("ACHARIYA, Karaikal"), uploadDate: "2026-11-25T04:25:44-08:00", seconds: 44 },
  { id: "4ssCIh-R9fg", pages: [TESTIMONIALS], ...student("ACHARIYA, Ettimadai"), title: "Student Testimonial 3 | ACHARIYA, Ettimadai | ACHARIYA World Class Education", uploadDate: "2026-11-25T04:28:33-08:00", seconds: 33 },
  { id: "Tw5IxDFc9g4", pages: [TESTIMONIALS], ...student("ACHARIYA, Ettimadai"), title: "Student Testimonial 4 | ACHARIYA, Ettimadai | ACHARIYA World Class Education", uploadDate: "2026-11-25T04:28:58-08:00", seconds: 45 },
  { id: "bOv3eqq_NAs", pages: [TESTIMONIALS], title: "Student Testimonial | ACHARIYA World Class Education", description: "An ACHARIYA student talks about learning and school life at ACHARIYA World Class Education.", uploadDate: "2026-11-25T04:29:42-08:00", seconds: 38 },
  { id: "9GL91uAwhIY", pages: [TESTIMONIALS], ...student("ACHARIYA Siksha Mandir, Valasaravakkam"), uploadDate: "2026-11-25T04:30:32-08:00", seconds: 55 },
  { id: "YFGaeWspdrs", pages: [HOME, TESTIMONIALS], title: "Feedback of a student who joined for 11th and 12th State Board in ACHARIYA | Puducherry", description: "A student who joined ACHARIYA in Puducherry for Classes 11 and 12 (State Board) shares their experience.", uploadDate: "2023-04-12T03:04:04-07:00", seconds: 49 },
  { id: "7WWH92f4RF4", pages: [TESTIMONIALS], title: "Student feedback: 11th and 12th State Board at ACHARIYA | Puducherry", description: "Another student who joined ACHARIYA in Puducherry for Classes 11 and 12 (State Board) shares their experience.", uploadDate: "2023-04-12T02:59:17-07:00", seconds: 58 },
  { id: "SYNlI_Qjst4", pages: [TESTIMONIALS], title: "Achiever testimonial (2) | ACHARIYA World Class Education", description: "An ACHARIYA achiever shares how ACHARIYA World Class Education helped them succeed.", uploadDate: "2023-04-22T06:30:10-07:00", seconds: 48 },
  { id: "s61huln2YqY", pages: [TESTIMONIALS], title: "Achiever testimonial (3) | ACHARIYA World Class Education", description: "An ACHARIYA achiever describes their journey at ACHARIYA World Class Education.", uploadDate: "2023-04-22T06:33:10-07:00", seconds: 36 },

  // Alumni testimonials: alumni page and the testimonials page
  { id: "P0cG_aZgrCE", pages: [ALUMNI, TESTIMONIALS], ...alumnus(1), uploadDate: "2026-11-25T04:20:40-08:00", seconds: 141 },
  { id: "Mq_avDIv3ME", pages: [ALUMNI, TESTIMONIALS], ...alumnus(2), uploadDate: "2026-11-25T04:21:11-08:00", seconds: 126 },
  { id: "nao-GpmuHrE", pages: [ALUMNI, TESTIMONIALS], ...alumnus(3), uploadDate: "2026-11-25T04:21:37-08:00", seconds: 113 },
  { id: "HAKBzzcLxMw", pages: [ALUMNI, TESTIMONIALS], ...alumnus(4), uploadDate: "2026-11-25T04:22:17-08:00", seconds: 207 },
  { id: "gV6JWLKGHXo", pages: [ALUMNI, TESTIMONIALS], ...alumnus(5), uploadDate: "2026-11-25T04:22:44-08:00", seconds: 261 },

  // Shambala page: seeker testimonials
  { id: "BFmtDtD0WS4", pages: [SHAMBALA], title: "Life-Changing Secrets Learned at Shambala", description: "A seeker reflects on four years with Shambala at ACHARIYA and how it brings positivity and peace.", uploadDate: "2026-09-18T01:46:20-07:00", seconds: 40 },
  { id: "9ABk6Yz4_uc", pages: [SHAMBALA], title: "This One Event Changed Everything for Me", description: "A seeker shares how attending Shambala since 2013 changed her mindset and helped her reach her goals.", uploadDate: "2026-09-18T01:53:00-07:00", seconds: 30 },
  { id: "XA0KtAyh6dE", pages: [SHAMBALA], title: "Happy Shambala | Awakening Avadhanies | ACHARIYA World Class Education", description: "Happy Shambala at ACHARIYA: participants on awakening through Oneness Meditation.", uploadDate: "2022-11-15T22:15:00-08:00", seconds: 114 },
  { id: "xLCFA-8bjH0", pages: [SHAMBALA], title: "Happy Shambala | Awakening Avadhanies (2) | ACHARIYA World Class Education", description: "More voices from Happy Shambala at ACHARIYA on the experience of Oneness Meditation.", uploadDate: "2022-11-19T00:30:11-08:00", seconds: 83 },
  { id: "Nnoulm3Ba2Y", pages: [SHAMBALA], title: "The Power of Inner Transformation at Shambala with ACHARIYA", description: "A seeker shares how Oneness Meditation and collective prayer at Shambala eased daily stress and restored focus.", uploadDate: "2026-09-16T23:56:29-07:00", seconds: 89 },
  { id: "cpHU89Aaj0Q", pages: [SHAMBALA], title: "Inner Transformation and Positive Energy at Shambala with ACHARIYA", description: "A seeker from Pondicherry explains why she is joining Shambala after seeing her friends' positive results.", uploadDate: "2026-09-16T23:54:12-07:00", seconds: 49 },
];

export const videosFor = (page: string) => SITE_VIDEOS.filter((v) => v.pages.includes(page));
export const videoThumb = (v: SiteVideo) => v.thumbnail ?? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
// The video itself: the file for self-hosted videos, the YouTube watch page otherwise
export const videoContentUrl = (v: SiteVideo) => v.file ?? `https://www.youtube.com/watch?v=${v.id}`;
// The player to embed (YouTube videos only)
export const videoEmbedUrl = (v: SiteVideo) => (v.file ? undefined : `https://www.youtube.com/embed/${v.id}`);
