import { BLOG_POSTS } from "@/data/blogs";
import celebrationsData from "@/data/celebrationsData.json";
import { ALL_GROUPS, subHref } from "@/data/subPages";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

// Pages outside the menus' sub-page groups that the main list does not name
const MORE_PAGES = [
  { label: "25-Year Journey", path: "/about/25-year-journey", note: "how ACHARIYA grew from one conviction in 2000 into colleges, schools, companies and initiatives" },
  { label: "Our Institutions", path: "/about/our-institutions", note: "the schools, colleges and academies of ACHARIYA World Class Education, from ACHARIYA Siksha Mandir to WOW Academy" },
  { label: "Rankings & Records", path: "/awards/rankings-and-records", note: "school rankings, the British Council International School Award and the Swachh Vidyalaya Puraskar Award" },
  { label: "Academic Initiatives", path: "/academics/academic-initiatives", note: "ICON Academy for multiple intelligences, JAIHO for entrepreneurship, MIWAY ed-tech and the WOW in Me life-skills curriculum" },
  { label: "Academic Rules", path: "/help-desk/academic-rules", note: "rules and regulations for parents and students, including visits, uniforms, phones and fees" },
];

// A plain summary and page list for AI tools, following the llms.txt proposal
export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${absoluteUrl(path)}): ${note}`;
  const body = `# ${SITE_NAME}

> An education group with 43 schools and 3 college streams and over 12,000 students across South India. Its journey began in 2000. It runs ICSE, CBSE and State Board schools and Arts & Science, Engineering and Hotel Management colleges across Puducherry and Tamil Nadu. Founder, Chief Mentor and Managing Director: Dr. J. Arawindhan. Admissions are open for 2027–28.

Contact: 1800 890 1969, hello@achariya.org. Main address: ACHARIYAPURAM, Villianur, Puducherry 605110, India.

## Main pages

${link("Home", "/", "overview, campus finder, map and frequently asked questions")}
${link("About ACHARIYA", "/about", "story, programmes, achievements and global collaborations")}
${link("Founder & Chief Mentor", "/founder", "profile and awards of Dr. J. Arawindhan, and the Dasavadani curriculum")}
${link("Vision and Mission", "/visionmission", "vision, mission, motto and focus areas")}
${link("Admissions 2027–28", "/admissions", "admission enquiry form for all ACHARIYA schools, campus finder and admission helpline")}
${link("Contact", "/contact", "every campus with address, phone and email")}

## What makes ACHARIYA different

${link("A Day in ACHARIYA Life", "/campus-life/a-day-in-achariya-life", "the seven steps of a school day, from Golden Smile Meditation to My Habit-o-Meter, and the evening at the hostel")}
${link("Awards & Honours", "/awards", "600+ World Records, 540+ National Awards and Accolades, 300+ National Champions, 1,000+ State-Level Champions, and the awards conferred on Dr. J. Arawindhan")}
${link("Faculty", "/academics/faculty", "1,000+ faculty members, a class ratio of 20 students to 1 teacher, trained by the ACHARIYA Centre of Excellence")}
${link("ICON Academy", "/academics/academic-initiatives/icon-academy", "nurturing the multiple intelligences of every student, and the Dasavadhani Club")}
${link("JAIHO", "/academics/academic-initiatives/jaiho", "Journey to Achieve, Inspire, Harness Opportunities: entrepreneurship and financial intelligence in school and college")}
${link("Think Room", "/campus-life/infrastructure/think-rooms", "the Six Thinking Hats and the Orange Hat, ACHARIYA's own seventh hat")}
${link("Centre of Excellence", "/campus-life/infrastructure/centre-of-excellence", "documents, trains and certifies ACHARIYA's value-based practices; six engines of excellence")}
${link("Sports Infrastructure", "/campus-life/infrastructure/sports-infrastructure", "track and field, team games, skill sports and martial arts")}
${link("Auditorium", "/campus-life/infrastructure/auditorium", "assemblies, cultural evenings, talks by eminent guests, graduation ceremonies and celebrations")}
${link("Enriching & ICT Labs", "/campus-life/infrastructure/enriching-ict-labs", "AI-enabled classrooms, a Learning Management System, MiWay, Atal Tinkering Labs and STEAM")}
${link("Our Campuses", "/campus-life/infrastructure/our-campuses", "campuses in Puducherry, Chennai, Coimbatore, Karaikal, Villupuram, Tindivanam, Trichy, Erode, Perundurai, Tirupur and Dharmapuri")}
${link("5 Arts", "/campus-life/five-arts", "Meditation, Mallakhamb, Yoga, Silambam and Chess, practised from pre-primary to Grade 12")}
${link("Celebrations & Events", "/campus-life/celebration", "Maha Shambala on 21 December 2026 in Puducherry, festivals, national days and family days")}
${link("Careers", "/careers", "careers in teaching, administration and campus services")}

## Schools, colleges and academics

${link("Schools", "/schools", "43 schools: ACHARIYA Siksha Mandir, Bala Siksha Mandir, Aklavya International School (ICSE / ISC) and Sri Sampourna Vidyalayam, with every campus listed")}
${link("Colleges", "/colleges", "Arts & Science, Engineering and Hotel Management colleges")}
${link("Academics", "/academics", "every academics page: methodology, curriculum, WOW Schooling, faculty, library, laboratories and academic initiatives")}
${link("Methodology & Learning", "/academics/methods-and-learning-styles", "BMIT brain-map profiling and the ACHARIYA XYZ – 3D Method")}
${link("Curriculum", "/academics/curriculum", "the 5 H model, Montessori, the ICSE / ISC campus, CBSE Primary to Higher Secondary, sports, music, arts and clubs")}
${link("WOW Schooling", "/academics/wow-schooling", "3C Practices, 3D Education, the ICAN to ICON Life Blueprint and Energy to Expression")}
${link("Library", "/academics/library", "physical and digital libraries, and a Classroom Library in every classroom")}
${link("Advanced Laboratories", "/academics/advanced-laboratories", "physics, chemistry, biology and computer laboratories")}
${link("MIWAY", "/academics/academic-initiatives/miway", "ACHARIYA's own ed-tech division: video lessons, audio-visual resources and music-based memory aids")}
${link("WOW in Me", "/academics/academic-initiatives/wow-in-me", "the life-skills curriculum for Grades 1 to 12")}

## Campus life

${link("Campus Life", "/campus-life", "a day at ACHARIYA, sports, the 5 Arts, infrastructure, hostels, transport, community service and celebrations")}
${link("Shambala", "/campus-life/shambala", "Oneness Meditation: 12,000 Achariyans on 12.12.12, Happy Shambala 2026, and Maha Shambala on 21 December 2026 in Puducherry")}
${link("Think Rooms", "/campus-life/infrastructure/think-rooms", "the Six Thinking Hats and ACHARIYA's own Orange Hat")}
${link("Health, Food & Safety", "/campus-life/infrastructure/health-food-safety", "the Health Centre, cafeterias, security guards and CCTV surveillance")}
${link("Community Service", "/campus-life/community-service", "empathy and social leadership through community campaigns")}
${link("Gallery", "/gallery", "photos of celebrations, sports, the 5 Arts, learning, campuses and achievements")}

## Connect

${link("Alumni", "/alumni", "50,000+ alumni: reconnect, mentor students, give guest talks and join the Alumni Network")}
${link("Why ACHARIYA", "/testimonials", "why parents choose ACHARIYA, with testimonials")}

## Blog

${link("Blog", "/blogs", "articles for parents on choosing a school, boards, admissions and life at ACHARIYA")}
${BLOG_POSTS.map((p) => link(p.title, `/blogs/${p.slug}`, p.description)).join("\n")}
`;
  // Every remaining page, built from the same data as the site menus, so new pages are listed automatically
  const listed = (path: string) => body.includes(`](${absoluteUrl(path)})`);
  const section = (title: string, lines: string[]) => (lines.length ? `\n## ${title}\n\n${lines.join("\n")}\n` : "");
  const more = [
    section("More about ACHARIYA", MORE_PAGES.filter((p) => !listed(p.path)).map((p) => link(p.label, p.path, p.note))),
    ...ALL_GROUPS.map((group) =>
      section(`${group.label}: every page`, [
        ...(listed(group.href) ? [] : [link(group.label, group.href, `overview of every ${group.label} page`)]),
        ...group.pages.filter((page) => !listed(subHref(group, page))).map((page) => link(page.label, subHref(group, page), page.text)),
      ]),
    ),
    section(
      "Celebrations",
      (celebrationsData as { slug: string; title: string; desc: string }[])
        .map((c) => ({ ...c, path: `/campus-life/celebration/${c.slug}` }))
        .filter((c) => !listed(c.path))
        .map((c) => link(c.title, c.path, c.desc)),
    ),
  ].join("");
  return new Response(body + more, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
