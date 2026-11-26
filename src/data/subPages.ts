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
    { slug: "5h-curriculum", label: "5 H Curriculum", text: "ACHARIYA's 5 H Curriculum develops the Head, Heart, Happiness, Hand and Health of every child, as designed by the Chief Mentor.", image: "/images/academics/Curriculum/tile-5h-curriculum.webp" },
    { slug: "every-stage", label: "Every Stage", text: "What children learn at ACHARIYA at every stage: Montessori, CBSE Primary, Upper Primary, Secondary and Higher Secondary.", image: "/images/academics/Curriculum/tile-every-stage.webp" },
    { slug: "icse-isc-campus", label: "ICSE / ISC Campus", text: "Aklavya International School follows the ICSE system, with emphasis on physical and mental development and on character building.", image: "/images/academics/Curriculum/tile-icse-isc-campus.webp" },
    { slug: "health-physical-education", label: "Health & Physical Education", text: "The objectives, contents and learning outcomes of Health and Physical Education at ACHARIYA.", image: "/images/academics/Curriculum/03B Explore Our Curriculum.webp" },
    { slug: "multi-sport-activities", label: "Multi Sport Activities", text: "17 sports to choose from at ACHARIYA, with the objectives of the sports programme and what students learn from it.", image: "/images/academics/Curriculum/03D Explore Our Curriculum.webp" },
    { slug: "music-arts-clubs", label: "Music, Arts & Clubs", text: "Music and dance training, arts and craft, and the club activities that cater to the varied interests of ACHARIYA students.", image: "/images/academics/Curriculum/tile-music-arts-clubs.webp" },
  ],
};

export const WOW_GROUP: SubPageGroup = {
  label: "WOW Schooling",
  href: "/academics/wow-schooling",
  main: ACADEMICS,
  pages: [
    { slug: "3c-practices", label: "3C Practices", text: "ACHARIYA's 3C Practices are a behavioural system to understand, align and execute, across WOW Levels 1, 2 and 3.", image: "/images/wow-schooling/tile-3c-practices.webp" },
    { slug: "3d-education", label: "3D Education", text: "3D Education combines digital learning outside the classroom, direct learning inside it, and delivery of outcomes through activities.", image: "/images/wow-schooling/tile-3d-education.webp" },
    { slug: "life-blueprint", label: "Life Blueprint", text: "Career vs. Life Calling: how the ACHARIYA Life Blueprint takes a child from ICAN to ICON. Plan your career, prepare for your calling.", image: "/images/wow-schooling/tile-life-blueprint.webp" },
    { slug: "energy-to-expression", label: "Energy to Expression", text: "Expression begins with energy. See how energy passes through mind and perception to become expression at ACHARIYA.", image: "/images/wow-schooling/tile-energy-to-expression.webp" },
    { slug: "wow-journey", label: "The WOW Journey", text: "The road every WOW School student travels from KG to Grade 12, from Avadhany to Dasavadhany, through the Knowing, Doing and Being domains.", image: "/images/wow-schooling/tile-wow-journey.webp" },
  ],
};

export const INFRASTRUCTURE_GROUP: SubPageGroup = {
  label: "Infrastructure & Facilities",
  href: "/campus-life/infrastructure",
  main: CAMPUS_LIFE,
  pages: [
    { slug: "our-campuses", label: "Our Campuses", text: "A campus teaches even when no teacher is speaking.", image: "/images/infrastructure/card-our-campuses.webp" },
    { slug: "think-rooms", label: "Think Rooms", text: "Here, children are not taught what to think. They discover how to think.", image: "/images/infrastructure/think-room-1.webp" },
    { slug: "enriching-ict-labs", label: "Enriching & ICT Labs", text: "At ACHARIYA, technology does not replace the teacher. It multiplies the teacher.", image: "/images/infrastructure/technology-1.webp" },
    { slug: "auditorium", label: "Auditorium", text: "Confidence is not taught in a classroom. It is earned on a stage.", image: "/images/infrastructure/auditorium-film-festival.webp" },
    { slug: "centre-of-excellence", label: "Centre of Excellence", text: "Excellence is not an act. At ACHARIYA, it is an architecture.", image: "/images/infrastructure/card-centre-of-excellence.webp" },
    { slug: "sports-infrastructure", label: "Sports Infrastructure", text: "On the field, a child learns what no textbook can teach – to fall, to rise and to win with grace.", image: "/images/campus-life/sports-athletics.webp" },
    { slug: "health-food-safety", label: "Health, Food & Safety", text: "ACHARIYA's Health Centre, school cafeteria, security guards and CCTV surveillance keep students safe and well on campus.", image: "/images/infrastructure/health-centre-room.webp" },
    { slug: "school-transport", label: "School Transport", text: "A safe bus facility with GPS, speed governors, first-aid kits, trained drivers and bus attendants at ACHARIYA.", image: "/images/infrastructure/card-transport.webp" },
    { slug: "residential-facilities", label: "Residential Facilities", text: "Hostel rooms, gym, indoor and outdoor activities, TV room and study hall at ACHARIYA residential campuses.", image: "/images/infrastructure/card-hostel-room.webp" },
  ],
};

export const INFLUENTIAL_GROUP: SubPageGroup = {
  label: "Influential Factors",
  href: "/academics/influential-factors",
  main: ACADEMICS,
  pages: [
    { slug: "empowering-strategies", label: "Empowering Strategies", text: "WOW @ Home activities, Six Thinking Hats and the books and charts that build proactive support for every Achariyan.", image: "/images/influential/card-empowering-strategies.webp", moreImage: "/images/influential/more-empowering-strategies.webp" },
    { slug: "enriching-strategies", label: "Enriching Strategies", text: "Fitness and skill assessments, sports meets, tournaments, coaching camps and sports scholarships at ACHARIYA.", image: "/images/influential/tile-enriching-strategies.webp", moreImage: "/images/influential/tile-enriching-strategies.webp" },
    { slug: "impact-creation", label: "Impact Creation", text: "How ACHARIYA creates impact: WOW in Me through WOW Schooling, the WOW in Me formula and the WOW T Upgrade.", image: "/images/influential/tile-impact-creation.webp", moreImage: "/images/influential/tile-impact-creation.webp" },
    { slug: "why-achariya-school", label: "Why ACHARIYA School?", text: "National achievements, world records, NEET and JEE results, the K12 road map and education supplements at ACHARIYA.", image: "/images/influential/tile-why-achariya-school.webp", moreImage: "/images/influential/tile-why-achariya-school.webp" },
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
