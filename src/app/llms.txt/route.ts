import { BLOG_POSTS } from "@/data/blogs";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

// A plain summary and page list for AI tools, following the llms.txt proposal
export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${absoluteUrl(path)}): ${note}`;
  const body = `# ${SITE_NAME}

> An education group with 43 schools and 3 college streams and over 12,000 students across South India. Its journey began in 2000. It runs ICSE, CBSE and State Board schools and Arts & Science, Engineering and Hotel Management colleges across Puducherry and Tamil Nadu. Founder, Chief Mentor and Managing Director: Dr. J. Arawindhan Ji. Admissions are open for 2027–28.

Contact: 1800 890 1969, hello@achariya.org. Main address: ACHARIYAPURAM, Villianur, Puducherry 605110, India.

## Main pages

${link("Home", "/", "overview, campus finder, map and frequently asked questions")}
${link("About ACHARIYA", "/about", "story, programmes, achievements and global collaborations")}
${link("Founder & Chief Mentor", "/founder", "profile and awards of Dr. J. Arawindhan Ji, and the Dasavadani curriculum")}
${link("Vision & Mission", "/visionmission", "vision, mission, motto and focus areas")}
${link("Contact", "/contact", "every campus with address, phone and email")}

## What makes ACHARIYA different

${link("A Day in ACHARIYA Life", "/campus-life/a-day-in-achariya-life", "the seven steps of a school day, from Golden Smile Meditation to My Habit-o-Meter, and the evening at the hostel")}
${link("Awards & Honours", "/awards", "600+ World Records, 540+ National Awards and Accolades, 300+ National Champions, 1,000+ State-Level Champions, and the awards conferred on Dr. J. Arawindhan Ji")}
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
${link("News", "/trending-achariya/events", "Admissions 2027–28, Maha Shambala 2026 and ACHARIYA Multiversity")}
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
${link("Help Desk", "/help-desk", "submit a query and read the academic rules for parents and students")}
${link("Why ACHARIYA", "/why-achariya", "why parents choose ACHARIYA, with testimonials")}

## Blog

${BLOG_POSTS.map((p) => link(p.title, `/blogs/${p.slug}`, p.description)).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
