import { BookOpen, Gauge, Landmark, Laptop, MessagesSquare, PenLine, Presentation, Sparkles } from "lucide-react";
import AdmissionForm from "@/components/home/AdmissionForm";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import AcademicsSidebar from "@/components/academics/AcademicsSidebar";
import PhotoSlider from "@/components/academics/PhotoSlider";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";

export const metadata = {
  title: "Library | ACHARIYA World Class Education",
  description:
    "Every ACHARIYA school and college has a genre-diverse physical library and a digital library, and every classroom has a curated Classroom Library under the WOW Schooling framework.",
};

const SLIDES = [
  { src: "/images/library/library-students-reading.webp", alt: "Students reading at long tables in an ACHARIYA library" },
  { src: "/images/library/library-reading-room.webp", alt: "Library reading room with bookshelves, tables and stacks of books" },
];

const LIBRARIES = [
  { icon: Landmark, title: "Physical Library", text: "A vast, genre-diverse library in each of our schools and colleges, where students explore topics beyond the syllabus." },
  { icon: Laptop, title: "Digital Library", text: "A state-of-the-art digital library with access to thousands of e-books, research journals, audiobooks and interactive content." },
  { icon: BookOpen, title: "Classroom Library", text: "Part of our WOW Schooling framework: curated book collections in every classroom, based on age, interest and reading level." },
];

const ACTIVITIES = [
  { icon: MessagesSquare, label: "Discussions" },
  { icon: Sparkles, label: "Storytelling Sessions" },
  { icon: PenLine, label: "Author Interactions" },
  { icon: Presentation, label: "Knowledge Exhibitions" },
  { icon: Gauge, label: "Multi-Speed Reading" },
];

export default function LibraryPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageHero
        {...PAGE_BANNERS["/academics/library"]}
        label="Read • Reflect • Relate"
        title="Library"
        subtitle="At ACHARIYA, reading isn’t just a subject — it’s a way of life."
        crumb="Library"
        parent={{ label: "Academics", href: "/academics" }}
      />

      {/* Academics menu and contact card beside the photos and story */}
      <section className="pt-8 pb-12 sm:pt-10 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container grid gap-8 lg:grid-cols-[300px_1fr] items-start">
          <AcademicsSidebar current="/academics/library" />

          <div className="order-1 lg:order-2 min-w-0">
            <PhotoSlider slides={SLIDES} />
            <div className="mt-7 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                The library system at ACHARIYA is a <strong className="font-bold text-[#98141a]">cornerstone of our academic ecosystem</strong>, thoughtfully designed to ignite a lifelong love for reading and research among students. Each of our schools and colleges is equipped with a vast, genre-diverse physical library and a state-of-the-art digital library that gives students access to thousands of e-books, research journals, audiobooks, and interactive content. These spaces are not just silent reading corners, but vibrant learning hubs where students can explore topics beyond the syllabus, develop critical thinking, and cultivate self-learning habits. The libraries also serve as spaces for discussions, storytelling sessions, author interactions, and knowledge exhibitions, making reading an engaging community experience.
              </p>
              <p>
                What truly sets ACHARIYA apart is its innovative <strong className="font-bold text-[#98141a]">“Classroom Library” model</strong>, a part of our WOW Schooling framework. In every classroom, students have access to curated book collections based on their age, interest, and reading levels. Through a structured reading programme that trains students in multi-speed reading, they develop fluency, comprehension, and analytical abilities. Reading is woven seamlessly into the daily academic routine—ensuring that every student reads, reflects, and relates to books as a regular practice. This initiative not only enhances literacy but also nurtures creativity, emotional intelligence, and a deeper understanding of the world. At ACHARIYA, reading isn’t just a subject—it’s a way of life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The three kinds of library */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-white">
        <div className="site-container">
          <h2 className="text-center font-bold uppercase text-3xl sm:text-5xl tracking-wide text-[#14183a]">
            Vibrant <span className="text-[#98141a]">Learning Hubs</span>
          </h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-5">
            {LIBRARIES.map((l, i) => (
              <li key={l.title} className={`ll-card group rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] p-6 ${IVORY}`}>
                  <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent" style={{ animationDelay: `${i * 1.4}s` }} aria-hidden="true" />
                  <Medal icon={l.icon} className="relative w-14 h-14" iconSize={25} />
                  <h3 className="relative mt-4 font-bold text-xl text-[#14183a]">{l.title}</h3>
                  <span className="relative mt-2 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-sm text-slate-600 leading-relaxed">{l.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reading as a shared experience */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <div className="site-container">
          <h2 className="text-center font-bold uppercase text-3xl sm:text-5xl tracking-wide text-white">
            Reading Is <span className="text-[#f0cf7a]">a Way of Life</span>
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {ACTIVITIES.map((a) => (
              <li key={a.label} className="ll-lift flex items-center gap-3 rounded-full border border-[#e3b64a]/50 bg-white/[0.07] py-2 pl-2 pr-5 text-sm font-semibold text-white">
                <Medal icon={a.icon} className="w-10 h-10" iconSize={17} />
                {a.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" aria-label="Admission enquiry" className="py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)] scroll-mt-[136px]">
        <div className="site-container">
          <div className={`mx-auto max-w-3xl rounded-3xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}>
            <div className="rounded-[calc(1.5rem-1.5px)] bg-white p-5 sm:p-7">
              <AdmissionForm sourcePage="library" compact hideHeading />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
