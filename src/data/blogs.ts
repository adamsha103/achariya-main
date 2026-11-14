// ALL BLOG POSTS LIVE HERE. To add a post, copy one block below, change its text, and put its photo in
// public/images/blog/. The card, the post's page, the sitemap, search data and the home news strip update by themselves.

export type BlogSection =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "links"; items: { label: string; href: string }[] };

export type BlogPost = {
  slug: string; // the post's web address: /blogs/slug
  title: string;
  description: string; // shown on the card and in search results, about 150 characters
  category: string;
  image: string;
  imageAlt: string;
  date: string; // YYYY-MM-DD
  author: string;
  answer: string; // a short, direct answer shown at the top of the post
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
  tags: string[];
};

const AUTHOR = "ACHARIYA Editorial Team";

const POSTS: BlogPost[] = [
  {
    slug: "what-is-the-dasavadani-curriculum",
    title: "What Is the Dasavadani Curriculum? A Guide for Parents",
    description: "Dasavadani is ACHARIYA's multiple-intelligence-based curriculum. Learn what it covers, how it works, and what it means for your child.",
    category: "Curriculum",
    image: "/images/blog/dasavadani-curriculum-book.webp",
    imageAlt: "The Dasavadani Curriculum book",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "The Dasavadani curriculum is ACHARIYA's proprietary, multiple-intelligence-based curriculum. It brings together academics, leadership, creativity, physical development and life skills, so that a child's growth is not measured by marks alone.",
    sections: [
      { type: "heading", text: "Why a curriculum built on multiple intelligences?" },
      { type: "paragraph", text: "Children do not all learn in the same way. One child may understand an idea best through numbers, another through movement, music or conversation. The theory of multiple intelligences, first proposed by psychologist Howard Gardner, describes this variety. A curriculum built on it asks a different question: not only \"how clever is this child?\" but \"how is this child clever?\"" },
      { type: "paragraph", text: "ACHARIYA starts from the belief that every child carries a unique kingdom of intelligences. Brain-map profiling (BMIT) is used to identify each child's strengths and to shape how they learn." },
      { type: "heading", text: "What does Dasavadani include?" },
      { type: "paragraph", text: "Dasavadani was designed by Dr. J. Arawindhan Ji, Founder and Chief Mentor of ACHARIYA. It combines five areas of growth:" },
      { type: "list", items: [
        "Academics: strong foundations and conceptual clarity in every subject.",
        "Leadership: confidence, responsibility and working well with others.",
        "Creativity: imagination, the arts and original thinking.",
        "Physical development: fitness and body awareness, including the 5 Arts.",
        "Life skills: communication, values and the ability to handle real-life situations.",
      ] },
      { type: "heading", text: "How does it change as a child grows?" },
      { type: "list", items: [
        "Montessori years: hands-on learning that builds independence and curiosity.",
        "Primary years: strong foundations in language, maths and the world around us.",
        "Middle years: concept-led learning, labs and the 5 Arts.",
        "Secondary and higher secondary: board-exam preparation with NEET, JEE and career guidance.",
      ] },
      { type: "heading", text: "Where is it used?" },
      { type: "paragraph", text: "The curriculum is implemented across ACHARIYA Schools, WOW Programmes and Heguru Centres." },
      { type: "links", items: [
        { label: "See the curriculum by stage", href: "/academics/curriculum" },
        { label: "Meet the founder", href: "/founder" },
      ] },
    ],
    faqs: [
      { question: "Who created the Dasavadani curriculum?", answer: "Dr. J. Arawindhan Ji, the Founder, Chief Mentor and Managing Director of ACHARIYA World Class Education, is the architect of the Dasavadani curriculum." },
      { question: "Does Dasavadani replace ICSE, CBSE or State Board?", answer: "No. ACHARIYA schools follow ICSE, CBSE or State Board depending on the campus. Dasavadani integrates academics with leadership, creativity, physical development and life skills." },
    ],
    tags: ["Dasavadani", "Multiple Intelligences", "Curriculum"],
  },
  {
    slug: "cbse-icse-or-state-board-how-to-choose",
    title: "ICSE, CBSE or State Board: How to Choose for Your Child",
    description: "Comparing ICSE, CBSE and State Board? Here is how the three boards differ, and the questions that help parents decide.",
    category: "Parent Guide",
    image: "/images/blog/school-library-board-choice.webp",
    imageAlt: "Students reading in an ACHARIYA school library",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "Choose the board that fits your child and your family's plans. CBSE is a national board and suits families who may move or who are thinking about national entrance exams. ICSE offers wide subject detail with a strong focus on English. State Board follows the state's own syllabus and is rooted in the local context.",
    sections: [
      { type: "heading", text: "How do the three boards differ?" },
      { type: "list", items: [
        "CBSE (Central Board of Secondary Education): a national board with schools across India. Its syllabus is widely used, and national entrance exams such as JEE and NEET draw heavily on the same subjects.",
        "ICSE (run by the CISCE): known for detailed coursework across a broad range of subjects, with a strong emphasis on English.",
        "State Board: set by the state government, with a syllabus closely connected to the region. It can suit families who plan to stay in the state.",
      ] },
      { type: "paragraph", text: "Syllabuses and exam patterns change over time, so please check the latest details on each board's official website before you decide." },
      { type: "heading", text: "Questions that help you decide" },
      { type: "list", items: [
        "Might your family move to another city or state in the coming years?",
        "How does your child learn best: through broad, detailed coursework or a more focused syllabus?",
        "Does your child already have an interest in a field such as engineering or medicine?",
        "Is there a good school near home? A long daily journey affects a child too.",
      ] },
      { type: "heading", text: "The school matters as much as the board" },
      { type: "paragraph", text: "A board sets the syllabus, but the school shapes the experience. Visit the campus, meet the teachers, and ask how the school supports a child's strengths beyond the exam." },
      { type: "heading", text: "Which boards does ACHARIYA offer?" },
      { type: "paragraph", text: "ACHARIYA has ICSE, CBSE and State Board schools. The board varies by campus, so check with the campus you are interested in." },
      { type: "links", items: [
        { label: "Find a campus near you", href: "/#find-campuses" },
        { label: "Talk to our admissions team", href: "/contact" },
      ] },
    ],
    faqs: [
      { question: "Which board is best for JEE and NEET?", answer: "Students from any board can prepare for JEE and NEET. CBSE is a common choice because these exams draw heavily on the same subjects, but a student's preparation matters more than the board alone." },
      { question: "Does ACHARIYA offer all three boards?", answer: "Yes. ACHARIYA has ICSE, CBSE and State Board schools. The board varies by campus." },
    ],
    tags: ["ICSE", "CBSE", "State Board", "Choosing a School"],
  },
  {
    slug: "how-to-choose-a-school-in-puducherry",
    title: "How to Choose the Right School in Puducherry: 8 Questions to Ask",
    description: "Looking for a school in Puducherry? These eight questions help parents compare academics, safety, activities and values on a campus visit.",
    category: "Parent Guide",
    image: "/images/blog/achariya-campus-villianur.webp",
    imageAlt: "ACHARIYA Siksha Mandir campus in Villianur, Puducherry",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "Visit the campus and ask about eight things: the board, teaching method, teachers, activities, safety, transport, communication with parents, and values. The right school is the one where your child can do well and is happy to go every day.",
    sections: [
      { type: "heading", text: "Eight questions to ask on a campus visit" },
      { type: "list", items: [
        "Which board does the school follow, and up to which class?",
        "How do teachers find out what each child is good at, and how do they use it?",
        "Who are the teachers, and how are they trained and supported?",
        "What happens beyond the classroom, such as sports, arts and clubs?",
        "How does the school keep children safe on campus?",
        "Is school transport available from your area, and how is it monitored?",
        "How does the school work with parents during the year?",
        "What values does the school teach, and how do they appear in daily life?",
      ] },
      { type: "heading", text: "What to look for when you visit" },
      { type: "paragraph", text: "Look beyond the buildings. Notice how teachers talk to children, whether students seem comfortable, and whether classrooms show the children's own work. Bring your child along if you can, and ask how they felt afterwards." },
      { type: "heading", text: "How ACHARIYA answers these questions" },
      { type: "list", items: [
        "Boards: ICSE, CBSE and State Board schools, depending on the campus.",
        "Teaching: the Dasavadani curriculum, based on multiple intelligences.",
        "Beyond the classroom: Meditation, Mallakhamb, Yoga, Silambam and Chess through the 5 Arts.",
        "Facilities: green, secure day and boarding campuses with hostel and transport facilities.",
        "Parents: the WOW Parenting Programme, which has engaged 10,000+ parents.",
      ] },
      { type: "paragraph", text: "ACHARIYA's Puducherry campuses include Villianur, and our branches also serve Karaikal, Chennai, Villupuram, Tindivanam, Trichy, Erode and Coimbatore." },
      { type: "links", items: [
        { label: "See every campus on the map", href: "/contact" },
        { label: "Why families choose ACHARIYA", href: "/why-achariya" },
      ] },
    ],
    faqs: [
      { question: "When should I start looking for a school?", answer: "Start well before the new academic year, so that you have time to visit campuses and complete the admission process without a rush." },
      { question: "Does ACHARIYA have schools in Puducherry?", answer: "Yes. ACHARIYA has schools in Puducherry, including at Villianur, and its colleges are also in Puducherry." },
    ],
    tags: ["Puducherry", "Choosing a School", "Admissions"],
  },
  {
    slug: "five-arts-how-they-help-children-grow",
    title: "The 5 Arts at ACHARIYA: How Meditation, Mallakhamb, Yoga, Silambam and Chess Help Children",
    description: "What are the 5 Arts at ACHARIYA? Learn what Meditation, Mallakhamb, Yoga, Silambam and Chess each build in a growing child.",
    category: "Beyond Academics",
    image: "/images/blog/five-arts-silambam.webp",
    imageAlt: "ACHARIYA students practising Silambam on campus",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "The 5 Arts at ACHARIYA are Meditation, Mallakhamb, Yoga, Silambam and Chess. Students practise them from pre-primary to Grade 12, and together they nurture the body, sharpen the mind and strengthen the spirit.",
    sections: [
      { type: "heading", text: "Why teach these arts in school?" },
      { type: "paragraph", text: "Children need more than classroom lessons. Regular physical and mental practice can give them focus, discipline and confidence. The 5 Arts also connect students with traditions that have been practised in India for generations." },
      { type: "heading", text: "What does each art build?" },
      { type: "list", items: [
        "Meditation: quiet attention and a calmer response to everyday pressure.",
        "Mallakhamb: strength, balance and courage, through the traditional Indian art of performing on a wooden pole.",
        "Yoga: flexibility, posture and awareness of the breath.",
        "Silambam: coordination, quick reflexes and discipline, through the traditional Tamil art of staff fighting.",
        "Chess: planning, patience and thinking several moves ahead.",
      ] },
      { type: "heading", text: "How does this fit with academics?" },
      { type: "paragraph", text: "The 5 Arts are part of the ACHARIYA approach, alongside academics, leadership, creativity and life skills in the Dasavadani curriculum. The aim is a child who is balanced in body and mind, not just a good exam candidate." },
      { type: "links", items: [
        { label: "Explore the 5 Arts", href: "/campus-life/five-arts" },
        { label: "Sports at ACHARIYA", href: "/campus-life/infrastructure/sports-infrastructure" },
      ] },
    ],
    faqs: [
      { question: "From what age do students practise the 5 Arts?", answer: "At ACHARIYA, the 5 Arts are practised from pre-primary to Grade 12." },
      { question: "What is Silambam?", answer: "Silambam is a traditional Tamil martial art that uses a long staff. It builds coordination, quick reflexes and discipline." },
    ],
    tags: ["5 Arts", "Meditation", "Mallakhamb", "Yoga", "Silambam", "Chess"],
  },
  {
    slug: "wow-parenting-program-learning-together",
    title: "The WOW Parenting Programme: Why a Child's Learning Starts at Home",
    description: "ACHARIYA's WOW Parenting Programme has engaged 10,000+ parents. See why home and school should work together, with simple ideas to try this week.",
    category: "Parenting",
    image: "/images/blog/wow-parents-programme.webp",
    imageAlt: "Parents and students together at an ACHARIYA programme",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "The WOW Parenting Programme is ACHARIYA's programme for working directly with parents. It has engaged and empowered 10,000+ parents, strengthening parent-child alignment, home-school learning and learning outcomes.",
    sections: [
      { type: "heading", text: "Why do parents matter so much?" },
      { type: "paragraph", text: "A child spends far more of the year at home than in a classroom. When parents and teachers share the same aims, a child hears one clear message about effort, values and what matters. That is the thinking behind the WOW Parenting Programme." },
      { type: "heading", text: "How does it connect with WOW Schooling?" },
      { type: "paragraph", text: "WOW Schooling focuses on student well-being and joyful learning. Its themes include the Happiness Index, Multiple Intelligence, 21st Century Skills and Leader in Me practices. The parenting programme carries that same care into the home." },
      { type: "heading", text: "Five simple things to try at home this week" },
      { type: "list", items: [
        "Ask \"what made you curious today?\" instead of \"what marks did you get?\"",
        "Notice what your child does without being asked. It often points to a real strength.",
        "Praise effort and the method used, not only the result.",
        "Keep one meal or one short walk each day free of screens, just for talking.",
        "Speak with your child's teacher before a small concern becomes a large one.",
      ] },
      { type: "links", items: [
        { label: "Read about WOW in Me", href: "/academics/academic-initiatives/wow-in-me" },
        { label: "About ACHARIYA", href: "/about" },
      ] },
    ],
    faqs: [
      { question: "How many parents has the WOW Parenting Programme reached?", answer: "The WOW Parenting Programme has directly engaged and empowered 10,000+ parents." },
      { question: "What is WOW Schooling?", answer: "WOW Schooling is an ACHARIYA initiative that focuses on student well-being and joyful learning." },
    ],
    tags: ["WOW Parenting", "WOW Schooling", "Parenting"],
  },
  {
    slug: "achariya-admissions-2026-27-step-by-step",
    title: "ACHARIYA Admissions 2027–28: A Step-by-Step Guide for Parents",
    description: "Admissions are open for 2027–28. Here is how to apply to an ACHARIYA school, from finding a campus to the interaction and documents.",
    category: "Admissions",
    image: "/images/blog/students-learning-together.webp",
    imageAlt: "ACHARIYA students learning together on campus",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "To apply to ACHARIYA for 2027–28, find your campus, then fill out the online enquiry form or visit the campus office. The admissions team will then guide you through the interaction and documents for your child's stage.",
    sections: [
      { type: "heading", text: "Step 1: Find your campus" },
      { type: "paragraph", text: "Use the campus finder to see each school's address, classes and phone number. Boards and classes vary by campus, so confirm that the campus offers what you need." },
      { type: "heading", text: "Step 2: Make an enquiry" },
      { type: "paragraph", text: "Fill out the enquiry form on our website, or visit the campus office directly. You can also call 1800 890 1969 or email hello@achariya.org." },
      { type: "heading", text: "Step 3: Interaction and documents" },
      { type: "paragraph", text: "Once your enquiry is received, our admissions team will guide you through the interaction and documents for your child's stage. Please ask your campus for its exact list of documents and dates." },
      { type: "heading", text: "Which stage is right for your child?" },
      { type: "list", items: [
        "Montessori: 2.5 to 6 years.",
        "Primary: 6 to 12 years.",
        "Middle school: 12 to 15 years.",
        "High and higher secondary: 15 to 18 years.",
        "Colleges: Arts & Science, Engineering and Hotel Management.",
      ] },
      { type: "heading", text: "What to ask before you confirm" },
      { type: "list", items: [
        "Which board and classes does this campus offer?",
        "What fees apply, and when are they due?",
        "Is transport or a hostel available, if you need one?",
        "When does the academic year begin?",
      ] },
      { type: "links", items: [
        { label: "Find your campus", href: "/#find-campuses" },
        { label: "Make an admission enquiry", href: "/contact" },
      ] },
    ],
    faqs: [
      { question: "How do I apply for admission at ACHARIYA?", answer: "Fill out the online enquiry form on the website or visit the campus office directly. The admissions team will then guide you through the interaction and documents for your child's stage." },
      { question: "Are admissions open for 2027–28?", answer: "Yes. Admissions are open for the academic year 2027–28." },
      { question: "How can I contact ACHARIYA admissions?", answer: "Call 1800 890 1969 or email hello@achariya.org." },
    ],
    tags: ["Admissions", "2027–28", "Parent Guide"],
  },
];

// Newest first; posts with the same date keep the order above
export const BLOG_POSTS = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Reading time from the post's own words, at about 200 words a minute
export function readTime(post: BlogPost) {
  const text = post.sections
    .flatMap((s) => (s.type === "list" ? s.items : s.type === "links" ? [] : [s.text]))
    .concat(post.answer)
    .join(" ");
  return `${Math.max(1, Math.round(text.split(/\s+/).length / 200))} min read`;
}

export const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
