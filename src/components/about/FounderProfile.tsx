import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Presentation,
  Settings,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import founderPhoto from "@/assets/images/md/MD.webp";
import LeadershipStats from "./LeadershipStats";
import LegacySections from "./LegacySections";
import AwardEmblem, { type EmblemType } from "./AwardEmblems";
import PageHero from "./PageHero";

const MAROON = "text-[#98141a]";

const CREDENTIALS = [
  { icon: GraduationCap, title: "25 Years", text: "in Education" },
  { icon: Settings, title: "Engineer", text: "(Mechanical)" },
  { icon: Trophy, title: "Architect", text: "Dasavadani Curriculum" },
];

const IMPACT = [
  { icon: Users, href: "/academics/academic-initiatives/wow-in-me", title: "WOW Parenting Program", text: "Directly engaged and empowered 10,000+ parents, strengthening parent–child alignment and learning outcomes." },
  { icon: Target, href: "/academics", title: "Heguru Centres", text: "9 centres are running, with expansion planned through 21 new strategic partnerships across regions." },
  { icon: Presentation, href: "/academics/higher-education", title: "Professional Development", text: "Trained 500+ doctors and 10,000+ engineers and teachers, extending Achariya’s impact across higher education, healthcare and professional sectors." },
  { icon: Trophy, href: "/awards", title: "Student Achievement", text: "600+ world records, 300+ national champions and 1,000+ state-level champions across the Achariya ecosystem." },
];


const AWARDS: { name: string; by: string; note: string; emblem: EmblemType }[] = [
  { emblem: "holistic", name: "Holistic Education Award", by: "News7, Aatral Migu Asiriyar Virudhugal 2026", note: "Recognising his work in holistic education." },
  { emblem: "trendsetter", name: "Trendsetter Award", by: "Times Interact", note: "Honouring his leadership in setting new directions in education." },
  { emblem: "eduIcon", name: "Edu Icon Award", by: "The Times of India", note: "Recognising his contribution to the education sector." },
  { emblem: "swachh", name: "Swachh Puraskar Award", by: "", note: "Honouring his contribution to society." },
  { emblem: "ratna", name: "Rashtriya Ratna Award", by: "Global Economic Council", note: "Recognising his service in education and leadership." },
  { emblem: "sadbhavana", name: "Indira Gandhi Sadbhavana Award", by: "Global Economic Council", note: "Honouring his contribution to social development." },
  { emblem: "educator", name: "Best Educator Award", by: "Youth Peace Centre, Puducherry", note: "Recognising his dedication to teaching and learning." },
  { emblem: "youth", name: "Outstanding Youth Award in Academics & Leadership", by: "Junior Chamber International (JCI), India", note: "Honouring his leadership in academics." },
  { emblem: "alumnus", name: "Alumnus of the Decade Award", by: "Infinite Thoughts Journal", note: "Recognising his achievements as an alumnus." },
];

// Book stack drawn in code so it stays sharp at any size and its title stays real text.

function CenterRule() {
  return (
    <span className="mx-auto mb-3 flex items-center justify-center" aria-hidden="true">
      <span className="h-[3px] w-14 rounded-full bg-[#98141a]" />
    </span>
  );
}

export function FounderHero() {
  return <PageHero label="Leadership • Vision • Legacy" title="Founder & Chief Mentor" crumb="Founder & Chief Mentor" />;
}

// Full profile of the Founder, from the "Founder & Chief Mentor" content document.
export default function FounderProfile() {
  return (
    <>
      {/* Founder profile */}
      <section id="profile" className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-white scroll-mt-28">
        <div className="site-container grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-[28px] bg-gradient-to-br from-[#f0cf7a] via-[#c9962c] to-[#f0cf7a] p-1.5 shadow-[0_24px_50px_-22px_rgba(120,80,0,0.6)]">
              <Image
                src={founderPhoto}
                alt="Dr. J. Arawindhan, Founder, Chief Mentor and Managing Director of Achariya World Class Education"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="w-full h-auto rounded-[23px]"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#98141a]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#14183a]">Founder &amp; Chief Mentor</span>
              <span className="h-[2px] w-10 bg-[#98141a]" />
            </div>
            <h2 className={`mt-3 font-bold uppercase text-3xl sm:text-5xl tracking-wide ${MAROON}`}>Dr. J. Arawindhan</h2>
            <p className="mt-2 font-bold text-[#14183a] text-base sm:text-lg">Founder, Chief Mentor &amp; Managing Director</p>
            <p className="text-sm sm:text-base text-slate-600">Achariya World Class Education</p>
            <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Dr. J. Arawindhan is the Founder, Chief Mentor and Managing Director of Achariya World Class Education. He
                brings 25 years of leadership in the education sector, and has built a high-impact education ecosystem since
                2000. The name Achariya means “Guru”.
              </p>
              <p>
                A Mechanical Engineer by training, he brings a structured, systems-oriented approach to institutional
                leadership and educational innovation. His vision was to build a future-ready, value-driven education
                ecosystem.
              </p>
            </div>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0">
              {CREDENTIALS.map((c, i) => (
                <li key={c.title} className={`flex items-center gap-3 ${i > 0 ? "sm:pl-5 sm:border-l sm:border-[#e5d3a8]" : ""}`}>
                  <c.icon size={32} strokeWidth={1.5} className="shrink-0 text-[#c9962c]" />
                  <span className="leading-tight">
                    <span className="block font-bold text-sm text-[#14183a]">{c.title}</span>
                    <span className="block text-xs text-slate-600">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Growth under his leadership */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-[radial-gradient(ellipse_at_center,#1b2556_0%,#111a44_60%,#0c1336_100%)] text-white">
        {/* Fine gold waves in the two bottom corners */}
        {[false, true].map((flip) => (
          <svg
            key={String(flip)}
            className={`hidden sm:block pointer-events-none absolute bottom-0 w-[30%] h-32 lg:h-40 [mask-image:linear-gradient(90deg,#000_35%,transparent_95%)] ${flip ? "right-0 -scale-x-100" : "left-0"}`}
            viewBox="0 0 400 160"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <path
                key={i}
                d={`M0 ${30 + i * 15}C110 ${50 + i * 13} 220 ${135 + i * 2} 400 ${100 + i * 7}`}
                stroke="#d4a437"
                strokeOpacity={0.75 - i * 0.05}
                strokeWidth="0.9"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        ))}
        <div className="relative site-container">
          <div className="grid lg:grid-cols-[auto_1fr] gap-5 lg:gap-12 items-start">
            <div>
              <h2 className="font-bold uppercase text-2xl sm:text-4xl leading-tight tracking-wide">
                Growth Under
                <br />
                <span className="text-[#e3b64a]">His Leadership</span>
              </h2>
              <span className="mt-4 block h-[3px] w-16 rounded-full bg-[#e3b64a]" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed lg:pl-12 lg:border-l lg:border-[#e3b64a]/70">
              Under his strategic direction, Achariya has grown into a network of 46 institutions. Achariya Schools have
              transformed tens of thousands of students through a structured blend of academics, skills and holistic
              development.
            </p>
          </div>
          <LeadershipStats />
        </div>
      </section>

      {/* Beyond the classroom */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[#fbf7f0]">
        <div className="site-container">
          <div className="text-center">
            <CenterRule />
            <h2 className="font-bold uppercase text-3xl sm:text-5xl leading-tight tracking-wide text-[#14183a]">
              A Vision That Goes Beyond
              <br />
              <span className={MAROON}>the Classroom</span>
            </h2>
          </div>
          <div className="mt-8 sm:mt-10 grid md:grid-cols-2 gap-4 sm:gap-5">
            {IMPACT.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center gap-4 rounded-2xl bg-white border border-[#f0e6d2] p-5 shadow-[0_14px_36px_-24px_rgba(120,80,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a437]"
              >
                <item.icon size={40} strokeWidth={1.4} className={`shrink-0 ${MAROON}`} />
                <span className="flex-1">
                  <span className="block font-bold text-lg text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{item.title}</span>
                  <span className="mt-1 block text-sm text-slate-600 leading-relaxed">{item.text}</span>
                </span>
                <span className="w-9 h-9 shrink-0 rounded-full bg-[#fbeed3] text-[#98141a] flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dasavadani curriculum */}
      <section className="pb-12 sm:pb-16 bg-[#fbf7f0]">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-3xl lg:pr-[37%] xl:pr-[35%] bg-[linear-gradient(110deg,#7a0f14_0%,#98141a_55%,#5e0a0f_100%)] text-white p-6 sm:p-10 shadow-[0_24px_50px_-24px_rgba(120,0,8,0.7)]">
            <span className="pointer-events-none absolute right-40 -top-10 w-72 h-72 rounded-full bg-[#e3b64a]/20 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col sm:flex-row gap-5">
              <span className="w-16 h-16 shrink-0 rounded-full ring-2 ring-[#e3b64a] text-[#e3b64a] flex items-center justify-center">
                <BookOpen size={30} strokeWidth={1.5} />
              </span>
              <div>
                <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">The Dasavadani Curriculum</h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base text-white/90 leading-relaxed">
                  <p>
                    Dr. Arawindhan is the architect of the proprietary Dasavadani multiple-intelligence-based curriculum. It is
                    implemented across Achariya Schools, WOW Programs and Heguru Centres. It brings together academics,
                    leadership, creativity, physical development and life skills, and reflects his vision of holistic education.
                  </p>
                  <p>
                    He has led international academic collaborations and pioneered initiatives such as WOW Schooling, which
                    focuses on student well-being and joyful learning. He continues to lead Achariya with a focus on measurable
                    outcomes, institutional growth, innovation and long-term educational impact.
                  </p>
                </div>
                <Link href="/academics/curriculam" className="mt-4 inline-flex items-center gap-2 font-bold text-sm text-[#f0cf7a] underline underline-offset-4 hover:gap-3 transition-all">
                  Explore the Curriculum <ChevronRight size={16} />
                </Link>
              </div>
            </div>
            {/* Book photo: below the text on small screens, fading into the panel on large ones */}
            <div className="relative mt-6 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 aspect-[248/228] lg:aspect-auto lg:m-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[36%] xl:w-[34%] [mask-image:linear-gradient(180deg,transparent,#000_18%)] lg:[mask-image:linear-gradient(90deg,transparent,#000_30%)]">
              <Image
                src="/images/founder/dasavadani-book.webp"
                alt="The Dasavadani Curriculum book"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 bg-[#98141a]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Recognition</span>
              <span className="h-[2px] w-10 bg-[#98141a]" />
            </div>
            <h2 className="mt-3 font-bold uppercase text-3xl sm:text-5xl tracking-wide text-[#14183a]">
              Awards &amp; <span className={MAROON}>Honours</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700">
              His contributions to education, leadership and social development have been recognised with several honours.
            </p>
          </div>
          <ul className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {AWARDS.map((a) => {
              return (
                <li key={a.name} className="rounded-2xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] border border-[#e6cf9a] px-5 py-6 text-center shadow-[0_18px_40px_-24px_rgba(120,80,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a437] hover:shadow-[0_24px_46px_-22px_rgba(120,80,0,0.65)]">
                  <span className="flex items-center justify-center gap-1.5">
                    <Image src="/images/awards/laurel-left.webp" alt="" width={52} height={82} className="w-9 sm:w-10 h-auto" />
                    <AwardEmblem type={a.emblem} />
                    <Image src="/images/awards/laurel-right.webp" alt="" width={52} height={82} className="w-9 sm:w-10 h-auto" />
                  </span>
                  <h3 className="mt-4 font-bold text-lg sm:text-xl leading-snug text-[#14183a]">{a.name}</h3>
                  {a.by && <p className={`mt-1 text-xs font-semibold ${MAROON}`}>{a.by}</p>}
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.note}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <LegacySections />
    </>
  );
}

// Closing call to action, shown after the Chief Mentor's message.
export function FounderCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7d1015_100%)] text-white py-12 sm:py-16">
      {/* Campus tinted red, fading in from the middle of the band */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[45%] opacity-20 lg:opacity-50 mix-blend-luminosity [mask-image:linear-gradient(270deg,#000_35%,transparent),linear-gradient(180deg,transparent,#000_45%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
        <Image src="/images/founder/cta-building.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_75%]" />
      </div>
      {/* Fine gold waves on the left (tablet and up) */}
      <svg className="hidden sm:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-full [mask-image:linear-gradient(90deg,#000_35%,transparent_90%)]" viewBox="0 0 500 200" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) => {
          // A silky ribbon of fine lines that sweeps down and leaves through the bottom edge
          const t = i / 25;
          const startY = 4 + t * 118;
          const endX = 500 - t * 250;
          return (
            <path
              key={i}
              d={`M0 ${startY}C${endX * 0.32} ${startY + 18} ${endX * 0.62} ${150 + t * 22} ${endX} 212`}
              stroke="#f0cf7a"
              strokeOpacity={0.6 - t * 0.35}
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className="relative site-container text-center">
        <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">
          Inspired by a Vision. Empowered to <span className="text-[#f2cf63]">Achieve.</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Be a part of the Achariya learning ecosystem that creates confident, compassionate and future-ready global citizens.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/about" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)] transition-transform hover:-translate-y-0.5">
            Explore Achariya <ChevronRight size={16} />
          </Link>
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Discover Our Institutions <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
