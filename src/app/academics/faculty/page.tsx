import { Bot, Brain, HeartHandshake, Lightbulb, MonitorPlay, Quote, Repeat, ShieldCheck, Sparkles, Users } from "lucide-react";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import PhotoSlider from "@/components/academics/PhotoSlider";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { FACULTY_FAQS } from "@/data/pageFaqs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

// Content from the ACHARIYA core content, "4. Faculty", and nothing else

export const metadata = pageMeta({
  title: "Faculty | Mentors Who Empower, Enliven and Enrich | ACHARIYA",
  description:
    "1,000+ ACHARIYA teachers, many with two decades at ACHARIYA, in a class ratio of 20 students to 1 teacher, trained and certified by the ACHARIYA Centre of Excellence.",
  path: "/academics/faculty",
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

// Photos showing teachers come first, then the laboratories
const SLIDES = [
  { src: "/images/faculty/lean-canvas-session.webp", alt: "Faculty member working through a Lean Canvas on an interactive board" },
  { src: "/images/faculty/computer-lab-mentoring.webp", alt: "Faculty guiding learners in a computer lab" },
  { src: "/images/faculty/computer-lab-class.webp", alt: "Teacher supervising students working on computers" },
  { src: "/images/faculty/biology-lab.webp", alt: "Biology laboratory with microscopes and specimens" },
  { src: "/images/faculty/science-lab.webp", alt: "Science laboratory with glassware on the benches" },
  { src: "/images/faculty/physics-lab.webp", alt: "Physics laboratory with apparatus and a green board" },
];

const PILLARS = [
  { icon: HeartHandshake, title: "Mentors First", text: "Every teacher knows the child before teaching the chapter." },
  { icon: Sparkles, title: "Trained in the ACHARIYA XYZ – 3D Method", text: "Learning facilitators, energy creators and emotional connectors, not just subject instructors." },
  { icon: Repeat, title: "Continuous Training", text: "Through national workshops, certifications and value-based programmes." },
  { icon: ShieldCheck, title: "Integrity – Authenticity – Responsibility", text: "Lived in the classroom every day." },
];

const AREAS = [
  { icon: Lightbulb, label: "Classroom Innovation" },
  { icon: Brain, label: "Emotional Intelligence" },
  { icon: Users, label: "Student Psychology" },
  { icon: MonitorPlay, label: "Blended Learning" },
  { icon: Bot, label: "The Use of AI in Teaching" },
];

export default function FacultyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Faculty – Mentors Who Empower, Enliven and Enrich", description: "1,000+ faculty members in a class ratio of 20 students to 1 teacher, trained and certified by the ACHARIYA Centre of Excellence.", path: "/academics/faculty", about: ["Teachers","Teacher training","Student–teacher ratio"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Faculty", path: "/academics/faculty" }])} />
      <PageHero
        {...PAGE_BANNERS["/academics/faculty"]}
        label="Academics"
        title="Faculty"
        subtitle="Mentors Who Empower, Enliven and Enrich"
        crumb="Faculty"
        parent={{ label: "Academics", href: "/academics" }}
      />

      {/* Introduction beside the photos */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Mentors Who <span className="text-[#98141a]">Empower, Enliven and Enrich</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              The name ACHARIYA means Guru. That is the standard every one of our teachers lives up to.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal>
              <PhotoSlider slides={SLIDES} />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                At ACHARIYA, a teacher does not simply deliver lessons. A teacher is a{" "}
                <strong className="font-bold text-[#98141a]">Teacher, a Trainer and a Transformer</strong> – a carrier of values
                as much as of knowledge.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Our family of <strong className="font-bold text-[#98141a]">1,000+ faculty members</strong>, many of whom have
                walked with ACHARIYA for two decades, gives every child attention in a class ratio of{" "}
                <strong className="font-bold text-[#98141a]">20 students to 1 teacher</strong>.
              </p>
            </Reveal>
          </div>

          {/* The four points */}
          <ul className="mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-12">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-6 pt-12 pb-7 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  <h3 className="relative font-bold text-lg sm:text-xl leading-snug text-[#14183a]" style={SERIF}>{p.title}</h3>
                  <span className="relative mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={p.icon} className="w-14 h-14 ring-4 ring-white rounded-full" iconSize={25} />
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ACHARIYA Centre of Excellence */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <h2 className="font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight" style={SERIF}>
              The ACHARIYA <span className={GOLD_TEXT}>Centre of Excellence</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              Because a school can rise only as high as its teachers, ACHARIYA invests in them without pause. The ACHARIYA
              Centre of Excellence trains, assesses and certifies our educators in:
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {AREAS.map((a, i) => (
              <Reveal as="li" key={a.label} delay={i * 0.06} className="ll-lift flex items-center gap-3 rounded-full border border-[#e3b64a]/50 bg-white/[0.07] py-2 pl-2 pr-5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] hover:border-[#f0cf7a]">
                <Medal icon={a.icon} className="w-10 h-10" iconSize={17} />
                {a.label}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line */}
      <section className="py-14 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Our teachers do not finish a syllabus. They sculpt <span className="font-bold text-[#fad000]">character and capability.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
      <QuickAnswers faqs={FACULTY_FAQS} title="Faculty: Quick Answers" maroon />
    </main>
  );
}
