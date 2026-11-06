import Link from "next/link";
import { Award, BookOpenCheck, Brain, HeartHandshake, Layers, Lightbulb, Mail, MonitorPlay, Phone, Sparkles, Users } from "lucide-react";
import AdmissionForm from "@/components/home/AdmissionForm";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import FacultySlider from "@/components/academics/FacultySlider";
import PageHero, { pageSerif } from "@/components/about/PageHero";

export const metadata = {
  title: "Faculty | ACHARIYA World Class Education",
  description:
    "Achariya's teachers are lifelong mentors, value carriers and torchbearers of transformation, supported by continuous upskilling in classroom innovation, emotional intelligence and blended learning.",
};

// The Academics pages that exist on this site
const ACADEMICS_LINKS = [
  { label: "Overview", href: "/academics" },
  { label: "Methodology & Learning Styles", href: "/academics/methods-and-learning-styles" },
  { label: "Curriculum", href: "/academics/curriculam" },
  { label: "Higher Education", href: "/academics/higher-education" },
  { label: "Faculty", href: "/academics/faculty" },
  { label: "Advanced Laboratories", href: "/academics/advanced-laboratories" },
  { label: "Academic Initiatives", href: "/academics/academic-initiatives" },
];

const QUALITIES = [
  { icon: Users, title: "Lifelong Mentors", text: "Value carriers and torchbearers of transformation, and the heartbeat of the institution." },
  { icon: Award, title: "Over Two Decades", text: "Many of our teachers have been with us for over two decades, and remain at the forefront of modern pedagogy." },
  { icon: Sparkles, title: "Sculptors of Character", text: "They embrace change, embody empathy and deliver excellence daily, shaping character and capability." },
];

const TRAINING = [
  { icon: BookOpenCheck, label: "National Workshops & Certifications" },
  { icon: HeartHandshake, label: "Life Skill Enhancement" },
  { icon: Layers, label: "Value-Based Training" },
  { icon: Lightbulb, label: "Classroom Innovation" },
  { icon: Brain, label: "Emotional Intelligence" },
  { icon: Users, label: "Student Psychology" },
  { icon: MonitorPlay, label: "Blended Learning" },
];

export default function FacultyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageHero
        label="Mentors • Values • Transformation"
        title="Faculty"
        subtitle="More than educators: lifelong mentors and torchbearers of transformation."
        crumb="Faculty"
        parent={{ label: "Academics", href: "/academics" }}
      />

      {/* Academics menu and contact card beside the photos and story */}
      <section className="pt-8 pb-12 sm:pt-10 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container grid gap-8 lg:grid-cols-[300px_1fr] items-start">
          <div className="order-2 lg:order-1 space-y-5 lg:sticky lg:top-[150px]">
            <nav aria-label="Academics" className="overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_70%)] ring-1 ring-[#e3b64a]/60 p-3 shadow-[0_22px_40px_-24px_rgba(20,24,58,0.9)]">
              <ul className="space-y-1">
                {ACADEMICS_LINKS.map((l) => {
                  const current = l.href === "/academics/faculty";
                  return (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={current ? "page" : undefined}
                        className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                          current
                            ? "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] text-[#14183a]"
                            : "text-white/90 hover:bg-white/10 hover:text-[#f0cf7a]"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="rounded-2xl bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] ring-1 ring-[#e3b64a]/70 p-5 text-center text-white shadow-[0_22px_40px_-24px_rgba(120,0,8,0.9)]">
              <h2 className="font-bold text-lg leading-snug">Achariya World Class Education</h2>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f0cf7a]">Empowering Minds. Enriching Lives.</p>
              <div className="mt-4 space-y-2 text-sm font-medium">
                <a href="mailto:admissions@achariya.org" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
                  <Mail size={15} className="shrink-0" /> admissions@achariya.org
                </a>
                <a href="tel:18008906019" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
                  <Phone size={15} className="shrink-0" /> 1800 890 6019
                </a>
                <a href="tel:+916232396232" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
                  <Phone size={15} className="shrink-0" /> +91 62323 96232
                </a>
              </div>
              <a href="#enquiry" className="mt-4 block rounded-full bg-brand-gold py-2.5 text-sm font-bold text-[#14183a] transition-colors hover:bg-[#ffe135]">
                Apply Now
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 min-w-0">
            <FacultySlider />
            <div className="mt-7 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                At Achariya, our teachers are more than educators — they are <strong className="font-bold text-[#98141a]">lifelong mentors, value carriers, and torchbearers of transformation</strong>. With a strong foundation built on academic integrity, human values, and cultural alignment, our faculty forms the heartbeat of the institution. What makes them exceptional is not just their subject mastery, but their unwavering dedication to evolve continuously, both as professionals and as compassionate role models. Many of our teachers have been with us for over two decades, and yet, they remain at the forefront of modern pedagogy, technological integration, and industry-aligned practices — proving that true educators never stop learning.
              </p>
              <p>
                Achariya invests heavily in <strong className="font-bold text-[#98141a]">teacher upskilling programs</strong>, from national workshops and certifications to life skill enhancement and value-based training, ensuring every teacher is empowered to deliver not just knowledge, but inspiration and life lessons. Through structured programs in classroom innovation, emotional intelligence, student psychology, and blended learning, our teachers internalize the vision of nurturing confident, curious, and value-driven learners. They embrace change, embody empathy, and deliver excellence daily — making them not just facilitators of curriculum, but sculptors of character and capability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What sets our teachers apart */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-white">
        <div className="site-container">
          <h2 className="text-center font-bold uppercase text-3xl sm:text-5xl tracking-wide text-[#14183a]">
            The Heartbeat of <span className="text-[#98141a]">Achariya</span>
          </h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-5">
            {QUALITIES.map((q, i) => (
              <li key={q.title} className={`ll-card group rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] p-6 ${IVORY}`}>
                  <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent" style={{ animationDelay: `${i * 1.4}s` }} aria-hidden="true" />
                  <Medal icon={q.icon} className="relative w-14 h-14" iconSize={25} />
                  <h3 className="relative mt-4 font-bold text-xl text-[#14183a]">{q.title}</h3>
                  <span className="relative mt-2 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-sm text-slate-600 leading-relaxed">{q.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teacher upskilling */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <div className="site-container">
          <h2 className="text-center font-bold uppercase text-3xl sm:text-5xl tracking-wide text-white">
            True Educators <span className="text-[#f0cf7a]">Never Stop Learning</span>
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {TRAINING.map((t) => (
              <li key={t.label} className="ll-lift flex items-center gap-3 rounded-full border border-[#e3b64a]/50 bg-white/[0.07] py-2 pl-2 pr-5 text-sm font-semibold text-white">
                <Medal icon={t.icon} className="w-10 h-10" iconSize={17} />
                {t.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)] scroll-mt-[136px]">
        <div className="site-container">
          <div className={`mx-auto max-w-3xl rounded-3xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}>
            <div className="rounded-[calc(1.5rem-1.5px)] bg-white p-5 sm:p-7">
              <AdmissionForm sourcePage="faculty" compact />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
