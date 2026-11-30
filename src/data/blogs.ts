// ALL BLOG POSTS LIVE HERE. To add a post, copy one block below, change its text, and set its photo to the picture's
// Cloudinary link (or a file in public/images/). The card, the post's page, the sitemap, search data and the home news strip update by themselves.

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
  // ── Articles written from the ACHARIYA core content (sections 1–15), 16 November 2026 ──
  {
    slug: "a-day-in-achariya-life-seven-steps",
    title: "A Day in ACHARIYA Life: The Seven Steps of a School Day",
    description: "From Golden Smile Meditation to My Habit-o-Meter: how a school day at ACHARIYA is designed as a journey, and what hostel students do in the evening.",
    category: "Campus Life",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032699/golden-smile-meditation_gmfz4g.webp",
    imageAlt: "Golden Smile Meditation at ACHARIYA",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "A school day at ACHARIYA is designed as a journey of seven steps: Arrive and Align, Assemble and Affirm, Learn with Power Teaching, Think and Thinker, Move and Master, Express and Excel, and Reflect and Record. It is calm at the start, curious through the middle and confident at the close.",
    sections: [
      { type: "heading", text: "Every day, from a little more to lot more" },
      { type: "paragraph", text: "At ACHARIYA, the school day is not a timetable of periods. It is a journey with a clear shape: calm at the start, curious through the middle, confident at the close." },
      { type: "heading", text: "The seven steps" },
      { type: "list", items: [
        "Arrive and Align: the day opens with Golden Smile Meditation. A calm mind is a focused mind, and it is the survival of the focused.",
        "Assemble and Affirm: assembly, the Students' Anthem and WOW Practices set the intention for the day – I Can Do, You Can Do, We Can Do.",
        "Learn with Power Teaching: concept-first classes, so that no child merely memorises.",
        "Think and Thinker: Think Labs, ICON Labs and Innovation Labs turn questions into ideas, and ideas into projects.",
        "Move and Master: the 5 Arts and the sports hours strengthen the body and awaken the Mahashakthi within.",
        "Express and Excel: ICON Academy, JAIHO tasks and club hours give every child a stage of their own.",
        "Reflect and Record: the day closes with My Habit-o-Meter and the Smart Goal Sheet.",
      ] },
      { type: "paragraph", text: "Learning then continues at home, because SCHOOL + HOME = Complete CHILD Development." },
      { type: "heading", text: "Evening at the hostel" },
      { type: "paragraph", text: "For hostel students, the evening balances learning with personal growth: home-style meals curated by nutritionists, fitness and group games, meditation and skill workshops, and evening reflections with caring wardens close by." },
      { type: "paragraph", text: "A day at ACHARIYA is ordinary only on the calendar. For the child, it is one more step from I CAN to ICON." },
      { type: "links", items: [
        { label: "See A Day in ACHARIYA Life", href: "/campus-life/a-day-in-achariya-life" },
        { label: "Explore the 5 Arts", href: "/campus-life/five-arts" },
      ] },
    ],
    faqs: [
      { question: "How does the school day begin at ACHARIYA?", answer: "Every day opens with Golden Smile Meditation." },
      { question: "How does the school day end?", answer: "With My Habit-o-Meter and the Smart Goal Sheet. Learning then continues at home." },
    ],
    tags: ["School Day", "Golden Smile Meditation", "Hostel Life"],
  },
  {
    slug: "achariya-awards-and-honours",
    title: "The Crown of Honours: ACHARIYA's Awards, Records and Rankings",
    description: "600+ World Records, 540+ National Awards, 300+ National Champions and 1,000+ State-Level Champions: the honours earned by ACHARIYA's students, teachers and founder.",
    category: "Achievements",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032700/record-certificate-stage_b2zm7v.webp",
    imageAlt: "ACHARIYA students on stage beside a record certificate",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "In 25 years, ACHARIYA has earned 600+ World Records, 540+ National Awards and Accolades, 300+ National Champions and 1,000+ State-Level Champions. Every honour belongs to a student who dared, a teacher who cared and a parent who trusted.",
    sections: [
      { type: "paragraph", text: "We never worked for an award. We worked for the child – and the honours came looking for us. ACHARIYA began at the dawn of the millennium, humble in origins and lofty in aspirations. Twenty-five years later, national and international bodies, the country's leading media houses and thousands of trusting families have all said the same thing in different words: this work matters." },
      { type: "heading", text: "Eight jewels conferred on Dr. J. Arawindhan" },
      { type: "list", items: [
        "Rashtriya Ratna Award and Indira Gandhi Sadbhavana Award (Global Economic Council)",
        "Edu Icon Award (The Times of India)",
        "Trendsetter Award (Times Interact)",
        "Holistic Education Award (News7, Aatral Migu Asiriyar Virudhugal 2026)",
        "Best Educator Award (Youth Peace Centre, Puducherry)",
        "Outstanding Youth Award in Academics & Leadership (JCI India)",
        "Alumnus of the Decade Award (Infinite Thoughts Journal)",
      ] },
      { type: "heading", text: "The world and the nation take note" },
      { type: "list", items: [
        "British Council International School Award 2019–22, Elite World Records and Guinness World Records",
        "NITI Aayog Atal Innovation Mission IBM Award, and the G20 & Fit India Certificate of Appreciation",
        "Swachh Bharat Swachh Vidyalaya Puraskar, 5 Star Rating 2017–18",
        "ACHARIYA Siksha Mandir: 7 Star Rated School; ACHARIYA Bala Siksha Mandir: 5 Star Rated School",
      ] },
      { type: "heading", text: "Ranked among the best" },
      { type: "list", items: [
        "Careers 360 India's Best Schools 2024",
        "Education World India School Rankings 2022–23",
        "Asian Education Best School of the Year 2022",
        "Education Icon Awards Best School of the Year 2022",
        "All India Citizens Development Centre Best School Award 2023",
      ] },
      { type: "heading", text: "Campus spotlight: ACHARIYA Bala Siksha Mandir, Thengaithittu" },
      { type: "paragraph", text: "Recognition of International Dimension in Schools (RIDS) 2026–29 from the British Council, NABET accreditation, a 5-Star Rating in Swachh Evam Harit Vidyalaya 2025–26, and JEE Main 2026, Phase 1 results of 99.34, 98.90 and 98.42 percentile." },
      { type: "paragraph", text: "Awards honour what has been done. ACHARIYA honours what is still possible in every child." },
      { type: "links", items: [
        { label: "See Awards & Honours", href: "/awards" },
        { label: "Meet the founder", href: "/founder" },
      ] },
    ],
    faqs: [
      { question: "How many world records does ACHARIYA hold?", answer: "ACHARIYA's students have earned 600+ World Records." },
      { question: "Which school rankings has ACHARIYA appeared in?", answer: "Among others, Careers 360 India's Best Schools 2024 and the Education World India School Rankings 2022–23." },
    ],
    tags: ["Awards", "World Records", "Rankings"],
  },
  {
    slug: "achariya-teachers-and-centre-of-excellence",
    title: "Mentors Who Empower: ACHARIYA's Teachers and the Centre of Excellence",
    description: "1,000+ teachers, a 20:1 class ratio and the ACHARIYA Centre of Excellence: how ACHARIYA trains, assesses and certifies the people who teach your child.",
    category: "Teachers",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032701/teachers-result-award_qyrcb5.webp",
    imageAlt: "ACHARIYA teachers holding their certificates on stage at the Result Awards",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "ACHARIYA has 1,000+ faculty members, many with two decades at ACHARIYA, in a class ratio of 20 students to 1 teacher. The ACHARIYA Centre of Excellence trains, assesses and certifies them in classroom innovation, emotional intelligence, student psychology, blended learning and the use of AI in teaching.",
    sections: [
      { type: "paragraph", text: "The name ACHARIYA means Guru. That is the standard every one of our teachers lives up to. At ACHARIYA, a teacher does not simply deliver lessons. A teacher is a Teacher, a Trainer and a Transformer – a carrier of values as much as of knowledge." },
      { type: "heading", text: "What every ACHARIYA teacher brings" },
      { type: "list", items: [
        "Mentors first: every teacher knows the child before teaching the chapter.",
        "Trained in the ACHARIYA XYZ – 3D Method: learning facilitators, energy creators and emotional connectors, not just subject instructors.",
        "Continuous training through national workshops, certifications and value-based programmes.",
        "Integrity – Authenticity – Responsibility, lived in the classroom every day.",
      ] },
      { type: "heading", text: "The ACHARIYA Centre of Excellence: where vision becomes system" },
      { type: "paragraph", text: "Every great institution has a vision. Very few have a system that carries that vision, unchanged, into every classroom and every campus. The ACHARIYA Centre of Excellence documents the value-based practices envisioned by Dr. J. Arawindhan, trains every member of the ACHARIYA family in them, and certifies that they are lived – from the classroom to the campus gate." },
      { type: "list", items: [
        "A Knowledge Matrix and Skill Matrix covering academic, non-academic and administrative practices.",
        "Training and certification for every level – from support staff to principals.",
        "Six engines of excellence: Student Success, Parent Trust, People Performance, Campus Excellence, School Growth and Leadership Growth.",
      ] },
      { type: "paragraph", text: "Our teachers do not finish a syllabus. They sculpt character and capability." },
      { type: "links", items: [
        { label: "Meet our faculty", href: "/academics/faculty" },
        { label: "The Centre of Excellence", href: "/campus-life/infrastructure/centre-of-excellence" },
      ] },
    ],
    faqs: [
      { question: "What is the class ratio at ACHARIYA?", answer: "20 students to 1 teacher." },
      { question: "Who trains ACHARIYA teachers?", answer: "The ACHARIYA Centre of Excellence trains, assesses and certifies every educator." },
    ],
    tags: ["Teachers", "Teacher Training", "Centre of Excellence"],
  },
  {
    slug: "icon-academy-and-jaiho",
    title: "ICON Academy and JAIHO: Raising Change-makers, Choice-makers and Chance-makers",
    description: "How ICON Academy nurtures every child's intelligences and JAIHO plants the seed of entrepreneurship and financial intelligence early.",
    category: "Academic Initiatives",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032700/students-robot-lab_mnl31q.webp",
    imageAlt: "ACHARIYA students with the robot they built in the lab",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "ICON Academy is ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student. JAIHO – Journey to Achieve, Inspire, Harness Opportunities – builds entrepreneurship and financial intelligence through JAIHO Clubs in school and the JAIHO Batch for BBA students in college.",
    sections: [
      { type: "heading", text: "ICON Academy: where every intelligence finds its stage" },
      { type: "paragraph", text: "No child is weak. Every child is intelligent in a different way. ICON Academy nurtures the linguistic, logical-mathematical, spatial, bodily-kinesthetic, musical, interpersonal, intrapersonal and naturalistic intelligences. Specialised programmes under each intelligence let a child discover a strength, develop it and display it." },
      { type: "paragraph", text: "The Dasavadhani Club adds a rare Indian art: attending to many tasks at once, which sharpens memory, concentration and mental agility." },
      { type: "heading", text: "JAIHO: Journey to Achieve, Inspire, Harness Opportunities" },
      { type: "list", items: [
        "In school, JAIHO Clubs set weekly real-world tasks that build business sense, leadership and the courage to innovate.",
        "In college, the dedicated JAIHO Batch takes BBA students through a curated entrepreneurship curriculum, internships and start-up mentoring.",
      ] },
      { type: "paragraph", text: "Together, ICON Academy and JAIHO raise Change-makers, Choice-makers and Chance-makers – students who do not wait for opportunities, but create them." },
      { type: "links", items: [
        { label: "ICON Academy", href: "/academics/academic-initiatives/icon-academy" },
        { label: "JAIHO", href: "/academics/academic-initiatives/jaiho" },
      ] },
    ],
    faqs: [
      { question: "What does JAIHO stand for?", answer: "Journey to Achieve, Inspire, Harness Opportunities." },
      { question: "What is the Dasavadhani Club?", answer: "A club for the Indian art of attending to many tasks at once, which sharpens memory, concentration and mental agility." },
    ],
    tags: ["ICON Academy", "JAIHO", "Multiple Intelligences", "Entrepreneurship"],
  },
  {
    slug: "the-think-room-and-the-orange-hat",
    title: "The Think Room: One Problem, Seven Hats, Countless Possibilities",
    description: "In ACHARIYA's Think Room, children practise the Six Thinking Hats and the Orange Hat, ACHARIYA's own seventh hat.",
    category: "Learning",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030937/think-room-1_gfe9ds.webp",
    imageAlt: "An ACHARIYA student thinking in the Think Room",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "The Think Room is where a problem is looked at from every side before it is answered. Students practise the Six Thinking Hats and the Orange Hat – the seventh hat that is ACHARIYA's own addition – building higher-order thinking, clear reasoning and confident expression.",
    sections: [
      { type: "paragraph", text: "Here, children are not taught what to think. They discover how to think. The Think Room is a place where every question is welcome." },
      { type: "heading", text: "Seven hats for one problem" },
      { type: "paragraph", text: "The Six Thinking Hats ask a child to look at the same problem in six different ways. ACHARIYA adds a seventh, the Orange Hat. One problem. Seven hats. Countless possibilities." },
      { type: "heading", text: "What it builds" },
      { type: "list", items: ["Higher-order thinking", "Clear reasoning", "Confident expression"] },
      { type: "paragraph", text: "Positivity – Possibility – Peak Possibility. It begins with one thought." },
      { type: "links", items: [{ label: "Visit the Think Room page", href: "/campus-life/infrastructure/think-rooms" }] },
    ],
    faqs: [
      { question: "What is the Orange Hat?", answer: "The seventh thinking hat, ACHARIYA's own addition to the Six Thinking Hats." },
    ],
    tags: ["Think Room", "Six Thinking Hats", "Critical Thinking"],
  },
  {
    slug: "inside-an-achariya-campus",
    title: "Inside an ACHARIYA Campus: Sports, Stage, Labs and Technology",
    description: "Green, serene and secure: the sports fields, auditorium, Enriching and ICT Labs and campuses that make up ACHARIYA.",
    category: "Campus Life",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032707/campus-entrance-gardens_kfotcg.webp",
    imageAlt: "The entrance and gardens of an ACHARIYA campus",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "Every ACHARIYA campus is designed as a living space for learning – world class in its facilities and Indian in its values – with smart classrooms, laboratories and libraries, Think, ICON, Innovation and Enriching Labs, sports grounds and courts, an auditorium, and safe, well-supervised premises with transport and hostel facilities.",
    sections: [
      { type: "paragraph", text: "A campus teaches even when no teacher is speaking. Green surroundings calm the mind. Smart classrooms sharpen it. Meditation halls still it. And safe, well-supervised premises let parents trust it completely." },
      { type: "heading", text: "Fields of focus" },
      { type: "paragraph", text: "On the field, a child learns what no textbook can teach – to fall, to rise and to win with grace. Sport here is not a break from learning. It is learning – of energy, teamwork and self-discipline." },
      { type: "list", items: [
        "Track and field: athletics, javelin and high jump.",
        "Team games: football, hockey, basketball and kho-kho.",
        "Skill sports: archery, roller skating and table tennis.",
        "Martial arts: karate and boxing – alongside Silambam and Mallakhamb from the 5 Arts.",
      ] },
      { type: "heading", text: "A stage for every ICON" },
      { type: "paragraph", text: "Confidence is not taught in a classroom. It is earned on a stage. The ACHARIYA auditorium hosts assemblies, cultural evenings, talks by eminent guests, graduation ceremonies and celebrations through the year. It is where a first speech is delivered, a first applause is received and a lifelong confidence is born." },
      { type: "heading", text: "Tradition in the heart, technology in the hand" },
      { type: "list", items: [
        "AI-enabled classrooms and a Learning Management System with individual learning routes, live assessments and access from school and home.",
        "MiWay, ACHARIYA's own ed-tech division, creating video lessons, audio-visual resources and music-based memory aids.",
        "Atal Tinkering Labs and STEAM activities in design thinking, coding and robotics.",
        "Enriching Labs and culturally rooted mobile apps that guide a child's morning and evening routines.",
        "Teachers trained continuously in AI and digital pedagogy.",
      ] },
      { type: "heading", text: "The campus may change. The ACHARIYA way does not." },
      { type: "paragraph", text: "From Puducherry to Chennai, Coimbatore, Karaikal, Villupuram, Tindivanam, Trichy, Erode, Perundurai, Tirupur and Dharmapuri, every campus follows the same ACHARIYA way." },
      { type: "links", items: [
        { label: "Sports Infrastructure", href: "/campus-life/infrastructure/sports-infrastructure" },
        { label: "Auditorium", href: "/campus-life/infrastructure/auditorium" },
        { label: "Enriching & ICT Labs", href: "/campus-life/infrastructure/enriching-ict-labs" },
        { label: "Our Campuses", href: "/campus-life/infrastructure/our-campuses" },
      ] },
    ],
    faqs: [
      { question: "Does ACHARIYA teach coding and robotics?", answer: "Yes, through Atal Tinkering Labs and STEAM activities in design thinking, coding and robotics." },
      { question: "Which sports are offered?", answer: "Athletics, javelin, high jump, football, hockey, basketball, kho-kho, archery, roller skating, table tennis, karate and boxing, alongside Silambam and Mallakhamb." },
    ],
    tags: ["Campus", "Sports", "Auditorium", "ICT Labs"],
  },
  {
    slug: "celebrations-at-achariya-maha-shambala",
    title: "We Celebrate Life: Festivals, Family Days and Maha Shambala 2026",
    description: "At ACHARIYA, every celebration is a classroom without walls. See the festivals, national days, family days and Maha Shambala on 21 December 2026.",
    category: "Events",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032699/maha-shambala-lamps_o7xwi2.webp",
    imageAlt: "Thousands of lamps lit by the ACHARIYA family at Maha Shambala",
    date: "2026-11-16",
    author: AUTHOR,
    answer: "ACHARIYA celebrates festivals, national days, family days and flagship gatherings. Maha Shambala, the flagship ACHARIYA gathering, is on 21 December 2026 in Puducherry.",
    sections: [
      { type: "paragraph", text: "We do not conduct events. We celebrate life. Connect – Create – Co-Create – Collaborate – Celebrate. At ACHARIYA, every celebration is a classroom without walls." },
      { type: "list", items: [
        "Festivals root our children in culture: Vinayaka Chaturthi, Krishna Jayanthi, and Dussehra with Vidya Arambam.",
        "National days fill them with pride: Independence Day celebrations on every campus.",
        "Family days honour those who raised them: Grandparents' Day and the Healthy Baby Contest.",
        "Energy: the Annual Sports Meet and 5 Arts showcases.",
      ] },
      { type: "heading", text: "Maha Shambala 2026" },
      { type: "paragraph", text: "Our flagship gatherings bring the entire ACHARIYA family together as one. Maha Shambala 2026 is on 21 December 2026 in Puducherry." },
      { type: "paragraph", text: "Where there is celebration, there is energy. Where there is energy, there is ACHARIYA." },
      { type: "links", items: [
        { label: "Celebrations & Events", href: "/campus-life/celebration" },
        { label: "About Shambala", href: "/campus-life/shambala" },
      ] },
    ],
    faqs: [
      { question: "When is Maha Shambala 2026?", answer: "21 December 2026, in Puducherry." },
    ],
    tags: ["Celebrations", "Maha Shambala", "Festivals"],
  },
  {
    slug: "what-is-the-dasavadani-curriculum",
    title: "What Is the Dasavadani Curriculum? A Guide for Parents",
    description: "Dasavadani is ACHARIYA's multiple-intelligence-based curriculum. Learn what it covers, how it works, and what it means for your child.",
    category: "Curriculum",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033411/08_The_Dasavadani_Curriculum_Book_Stack_movg5z.webp",
    imageAlt: "The Dasavadani Curriculum book standing on a stack of two more",
    date: "2026-11-06",
    author: AUTHOR,
    answer: "The Dasavadani curriculum is ACHARIYA's proprietary, multiple-intelligence-based curriculum. It brings together academics, leadership, creativity, physical development and life skills, so that a child's growth is not measured by marks alone.",
    sections: [
      { type: "heading", text: "Why a curriculum built on multiple intelligences?" },
      { type: "paragraph", text: "Children do not all learn in the same way. One child may understand an idea best through numbers, another through movement, music or conversation. The theory of multiple intelligences, first proposed by psychologist Howard Gardner, describes this variety. A curriculum built on it asks a different question: not only \"how clever is this child?\" but \"how is this child clever?\"" },
      { type: "paragraph", text: "ACHARIYA starts from the belief that every child carries a unique kingdom of intelligences. Brain-map profiling (BMIT) is used to identify each child's strengths and to shape how they learn." },
      { type: "heading", text: "What does Dasavadani include?" },
      { type: "paragraph", text: "Dasavadani was designed by Dr. J. Arawindhan, Founder and Chief Mentor of ACHARIYA. It combines five areas of growth:" },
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
      { question: "Who created the Dasavadani curriculum?", answer: "Dr. J. Arawindhan, the Founder, Chief Mentor and Managing Director of ACHARIYA World Class Education, is the architect of the Dasavadani curriculum." },
      { question: "Does Dasavadani replace ICSE, CBSE or State Board?", answer: "No. ACHARIYA schools follow ICSE, CBSE or State Board depending on the campus. Dasavadani integrates academics with leadership, creativity, physical development and life skills." },
    ],
    tags: ["Dasavadani", "Multiple Intelligences", "Curriculum"],
  },
  {
    slug: "cbse-icse-or-state-board-how-to-choose",
    title: "ICSE, CBSE or State Board: How to Choose for Your Child",
    description: "Comparing ICSE, CBSE and State Board? Here is how the three boards differ, and the questions that help parents decide.",
    category: "Parent Guide",
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032697/campus-sri-sampourna-vidyalayam_rkdp4g.webp",
    imageAlt: "The ACHARIYA Sri Sampourna Vidyalayam school building",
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
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032696/achariya-campus-villianur_rdi1tr.webp",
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
        { label: "Why families choose ACHARIYA", href: "/testimonials" },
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
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032707/five-arts-silambam_wpzrwz.webp",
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
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032702/wow-parents-programme_hyzey9.webp",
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
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032698/campus-students-football_yd9hsd.webp",
    imageAlt: "A smiling ACHARIYA student holding a football, with classmates in front of the school",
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
