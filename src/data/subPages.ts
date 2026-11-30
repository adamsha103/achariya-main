// Every section that has its own address, as /main-page/page/sub-page.
// The menu, sitemap, page links and page details are all built from this list.

// moreImage: photo for this page's card in the "More in …" band (falls back to the page banner)
export type SubPage = { slug: string; label: string; text: string; image?: string; moreImage?: string };
export type SubPageGroup = { label: string; href: string; main: { label: string; href: string }; pages: SubPage[] };

const CAMPUS_LIFE = { label: "Campus Life", href: "/campus-life" };
const ACADEMICS = { label: "Academics", href: "/academics" };

export const FIVE_ARTS_GROUP: SubPageGroup = {
  label: "5 Arts",
  href: "/campus-life/five-arts",
  main: CAMPUS_LIFE,
  pages: [
    { slug: "meditation", label: "Meditation", text: "Stillness that builds focus. In a distracted world, it is the survival of the focused." },
    { slug: "malkhamb", label: "Mallakhamb", text: "Strength, balance and courage on the pole – the fearless body." },
    { slug: "yoga", label: "Yoga", text: "Breath, flexibility and calm – the balanced body and the steady mind." },
    { slug: "silambam", label: "Silambam", text: "Speed, rhythm and reflex from an ancient Tamil martial art – heritage in motion." },
    { slug: "chess", label: "Chess", text: "Strategy, patience and foresight – thinking three moves ahead in life." },
  ],
};

export const CURRICULUM_GROUP: SubPageGroup = {
  label: "Curriculum",
  href: "/academics/curriculum",
  main: ACADEMICS,
  pages: [
    { slug: "5h-curriculum", label: "5 H Curriculum", text: "ACHARIYA's 5 H Curriculum develops the Head, Heart, Happiness, Hand and Health of every child, as designed by the Chief Mentor.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/tile-5h-curriculum_cphhcr.webp" },
    { slug: "every-stage", label: "Every Stage", text: "What children learn at ACHARIYA at every stage: Montessori, CBSE Primary, Upper Primary, Secondary and Higher Secondary.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/tile-every-stage_nnrpgv.webp" },
    { slug: "icse-isc-campus", label: "ICSE / ISC Campus", text: "Aklavya International School follows the ICSE system, with emphasis on physical and mental development and on character building.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/tile-icse-isc-campus_kloqbu.webp" },
    { slug: "health-physical-education", label: "Health & Physical Education", text: "The objectives, contents and learning outcomes of Health and Physical Education at ACHARIYA.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/03B_Explore_Our_Curriculum_ucqnce.webp" },
    { slug: "multi-sport-activities", label: "Multi Sport Activities", text: "17 sports to choose from at ACHARIYA, with the objectives of the sports programme and what students learn from it.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014233/03D_Explore_Our_Curriculum_q8tlxl.webp" },
    { slug: "music-arts-clubs", label: "Music, Arts & Clubs", text: "Music and dance training, arts and craft, and the club activities that cater to the varied interests of ACHARIYA students.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014235/tile-music-arts-clubs_yvrmkd.webp" },
  ],
};

export const WOW_GROUP: SubPageGroup = {
  label: "WOW Schooling",
  href: "/academics/wow-schooling",
  main: ACADEMICS,
  pages: [
    { slug: "3c-practices", label: "3C Practices", text: "ACHARIYA's 3C Practices are a behavioural system to understand, align and execute, across WOW Levels 1, 2 and 3.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012864/tile-3c-practices_fa6xw2.webp" },
    { slug: "3d-education", label: "3D Education", text: "3D Education combines digital learning outside the classroom, direct learning inside it, and delivery of outcomes through activities.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012864/tile-3d-education_qsnu4f.webp" },
    { slug: "life-blueprint", label: "Life Blueprint", text: "Career vs. Life Calling: how the ACHARIYA Life Blueprint takes a child from ICAN to ICON. Plan your career, prepare for your calling.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012865/tile-life-blueprint_zcnnyr.webp" },
    { slug: "energy-to-expression", label: "Energy to Expression", text: "Expression begins with energy. See how energy passes through mind and perception to become expression at ACHARIYA.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012864/tile-energy-to-expression_xvtpgd.webp" },
    { slug: "wow-journey", label: "The WOW Journey", text: "The road every WOW School student travels from KG to Grade 12, from Avadhany to Dasavadhany, through the Knowing, Doing and Being domains.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012865/tile-wow-journey_fywb3j.webp" },
  ],
};

export const INFRASTRUCTURE_GROUP: SubPageGroup = {
  label: "Infrastructure & Facilities",
  href: "/campus-life/infrastructure",
  main: CAMPUS_LIFE,
  pages: [
    { slug: "our-campuses", label: "Our Campuses", text: "A campus teaches even when no teacher is speaking.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030696/card-our-campuses_idrrea.webp" },
    { slug: "think-rooms", label: "Think Rooms", text: "Here, children are not taught what to think. They discover how to think.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030937/think-room-1_gfe9ds.webp" },
    { slug: "enriching-ict-labs", label: "Enriching & ICT Labs", text: "At ACHARIYA, technology does not replace the teacher. It multiplies the teacher.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030930/technology-1_ufdzw5.webp" },
    { slug: "auditorium", label: "Auditorium", text: "Confidence is not taught in a classroom. It is earned on a stage.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030673/auditorium-film-festival_zmb6pf.webp" },
    { slug: "centre-of-excellence", label: "Centre of Excellence", text: "Excellence is not an act. At ACHARIYA, it is an architecture.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030691/card-centre-of-excellence_vr3kod.webp" },
    { slug: "sports-infrastructure", label: "Sports Infrastructure", text: "On the field, a child learns what no textbook can teach – to fall, to rise and to win with grace.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015335/sports-athletics_fagzon.webp" },
    { slug: "health-food-safety", label: "Health, Food & Safety", text: "ACHARIYA's Health Centre, school cafeteria, security guards and CCTV surveillance keep students safe and well on campus.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030889/health-centre-room_ssfcvc.webp" },
    { slug: "school-transport", label: "School Transport", text: "A safe bus facility with GPS, speed governors, first-aid kits, trained drivers and bus attendants at ACHARIYA.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030697/card-transport_wwgcak.webp" },
    { slug: "residential-facilities", label: "Residential Facilities", text: "Hostel rooms, gym, indoor and outdoor activities, TV room and study hall at ACHARIYA residential campuses.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030693/card-hostel-room_xas7sw.webp" },
  ],
};

export const INFLUENTIAL_GROUP: SubPageGroup = {
  label: "Influential Factors",
  href: "/academics/influential-factors",
  main: ACADEMICS,
  pages: [
    { slug: "empowering-strategies", label: "Empowering Strategies", text: "WOW @ Home activities, Six Thinking Hats and the books and charts that build proactive support for every Achariyan.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021767/card-empowering-strategies_vkg1hm.webp", moreImage: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021779/more-empowering-strategies_arydri.webp" },
    { slug: "enriching-strategies", label: "Enriching Strategies", text: "Fitness and skill assessments, sports meets, tournaments, coaching camps and sports scholarships at ACHARIYA.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021791/tile-enriching-strategies_ldnu7y.webp", moreImage: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021791/tile-enriching-strategies_ldnu7y.webp" },
    { slug: "impact-creation", label: "Impact Creation", text: "How ACHARIYA creates impact: WOW in Me through WOW Schooling, the WOW in Me formula and the WOW T Upgrade.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021791/tile-impact-creation_rumvy1.webp", moreImage: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021791/tile-impact-creation_rumvy1.webp" },
    { slug: "why-achariya-school", label: "Why ACHARIYA School?", text: "National achievements, world records, NEET and JEE results, the K12 road map and education supplements at ACHARIYA.", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021792/tile-why-achariya-school_ku6h1z.webp", moreImage: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021792/tile-why-achariya-school_ku6h1z.webp" },
  ],
};

export const ALL_GROUPS = [FIVE_ARTS_GROUP, CURRICULUM_GROUP, WOW_GROUP, INFRASTRUCTURE_GROUP, INFLUENTIAL_GROUP];

// Single pages that sit under a main page
export const SINGLE_SUB_PAGES = [
  "/about/our-institutions",
  "/awards/rankings-and-records",
  "/campus-life/shambala",
  "/help-desk/academic-rules",
];

export const subHref = (group: SubPageGroup, page: SubPage) => `${group.href}/${page.slug}`;
export const navChildren = (group: SubPageGroup) => group.pages.map((page) => ({ label: page.label, href: subHref(group, page) }));
export const findSubPage = (group: SubPageGroup, slug: string) => group.pages.find((page) => page.slug === slug);
export const allSubPageHrefs = () => [...ALL_GROUPS.flatMap((group) => group.pages.map((page) => subHref(group, page))), ...SINGLE_SUB_PAGES];
