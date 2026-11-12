"use client";

import { MotionConfig, motion } from "framer-motion";
import { BookOpenText, Flag, HandHeart, Landmark, Rocket, Sparkles, Sprout, Users } from "lucide-react";
import SideAnimation from "./SideAnimation";

const PHILOSOPHY = [
  { icon: BookOpenText, title: "Academic Excellence", text: "A structured, systems-oriented approach to teaching, focused on measurable outcomes for every learner." },
  { icon: HandHeart, title: "Character & Values", text: "A value-driven education that blends academics with leadership, life skills and holistic development." },
  { icon: Rocket, title: "Future-Ready Learning", text: "Multiple-intelligence learning and joyful schooling that prepare children for a changing world." },
];

// TODO: replace the 2005, 2010 and 2020 text with confirmed milestones from ACHARIYA.
const TIMELINE = [
  { when: "2000", icon: Flag, text: "Dr. Arawindhan Ji begins building a future-ready, value-driven education ecosystem." },
  { when: "2005", icon: Sprout, text: "Early years spent building strong foundations in academics and values." },
  { when: "2010", icon: Landmark, text: "ACHARIYA grows as a network of schools and institutions." },
  { when: "2015", icon: HandHeart, text: "Programmes like WOW Parenting and Heguru strengthen our holistic ecosystem." },
  { when: "2020", icon: Users, text: "A continued focus on multiple intelligences, well-being and joyful learning." },
  { when: "Today", icon: Sparkles, text: "43 schools and 3 college streams and over 12,000 students, supported by more than 1,000 educators and professionals." },
];

const EASE = [0.2, 0.8, 0.2, 1] as const;
const LINE_SECONDS = 1.6;
const ROAD = "M100 60Q200 -20 300 60T500 60T700 60T900 60T1100 60";

function Heading({ first, accent, sub, dark = false }: { first: string; accent: string; sub: string; dark?: boolean }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <h2 className={`font-bold uppercase text-3xl sm:text-5xl tracking-wide ${dark ? "text-white" : "text-[#14183a]"}`}>
        {first} <span className={dark ? "text-[#f0cf7a]" : "text-[#98141a]"}>{accent}</span>
      </h2>
      <p className={`mt-2 text-sm sm:text-base ${dark ? "text-white/75" : "text-slate-700"}`}>{sub}</p>
    </motion.div>
  );
}

// Founder page
export function LeadershipPhilosophy() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Leadership philosophy */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[linear-gradient(180deg,#fbf7f0_0%,#fdf9f2_100%)]">
        <div className="site-container">
          <Heading first="Leadership" accent="Philosophy" sub="A people-centric, future-focused approach to education, rooted in timeless values." />
          <div className="mt-9 grid md:grid-cols-3 gap-5">
            {PHILOSOPHY.map((p, i) => (
              <motion.div
                key={p.title}
                className="group relative flex items-start gap-5 rounded-2xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] border border-[#e6cf9a] p-5 sm:p-6 shadow-[0_18px_40px_-26px_rgba(120,80,0,0.55)] transition-[box-shadow,border-color] duration-300 hover:border-[#d4a437] hover:shadow-[0_26px_50px_-24px_rgba(120,80,0,0.7)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: i * 0.18, ease: EASE }}
              >
                <span className="legacy-float relative w-[84px] h-[84px] shrink-0 flex items-center justify-center" style={{ animationDelay: `${i * 0.7}s` }}>
                  <span className="cv-spin absolute inset-0 rounded-full border border-dashed border-[#d4a437]" aria-hidden="true" />
                  <span className="relative w-[70px] h-[70px] rounded-full p-[3px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-[0_12px_22px_-8px_rgba(120,75,0,0.75)] transition-transform duration-500 group-hover:scale-110">
                    <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] text-[#f0cf7a] flex items-center justify-center">
                      <p.icon size={32} strokeWidth={1.6} className="transition-transform duration-500 group-hover:rotate-[-8deg]" />
                    </span>
                  </span>
                </span>
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-[#14183a]">{p.title}</h3>
                  <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" />
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

// About page. Needs .founder-page and pageSerif.variable around it for the serif headings and years.
export function LegacyTimeline() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Vertical on phones and tablets; from 1280px a winding gold road with cards alternating above and below it */}
      <section className="relative overflow-hidden pt-12 pb-14 sm:pt-14 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        {/* Fills the space either side of the cards, so only where that space is wide enough */}
        <SideAnimation className="hidden min-[1400px]:block w-[calc((100%-var(--site-width))/2)]" sparkRise={700} sparkPace={1.6} />
        <div className="relative site-container">
          <Heading dark first="A Legacy" accent="in Action" sub="Key milestones in the ACHARIYA journey of growth, impact and transformation." />

          <ol className="relative mt-10 grid gap-6 xl:grid-cols-6 xl:grid-rows-[auto_120px_auto] xl:gap-0">
            {/* Faint track, then the gold line that draws down when scrolled into view */}
            <span className="absolute left-[31px] top-4 bottom-16 w-[3px] bg-white/15 xl:hidden" aria-hidden="true" />
            <motion.span
              className="absolute left-[31px] top-4 bottom-16 w-[3px] origin-top bg-gradient-to-b from-[#f0cf7a] via-[#d4a437] to-[#b57f12] xl:hidden"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: LINE_SECONDS, ease: "easeInOut" }}
            />
            {/* The road fills the middle row and passes through the centre of every column */}
            <svg className="hidden xl:block absolute inset-0 w-full h-full xl:[grid-area:2/1/3/-1]" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d={ROAD} stroke="#e3b64a" strokeOpacity="0.16" strokeWidth="16" strokeLinecap="round" />
              <motion.path
                d={ROAD}
                stroke="#e3b64a"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: LINE_SECONDS, ease: "easeInOut" }}
              />
            </svg>

            {TIMELINE.map((t, i) => {
              // Each milestone appears as the road reaches it
              const delay = (i / (TIMELINE.length - 1)) * LINE_SECONDS * 0.9;
              const above = i % 2 === 1;
              const last = i === TIMELINE.length - 1;
              return (
                <motion.li
                  key={t.when}
                  className="group relative flex gap-4 xl:grid xl:grid-cols-1 xl:grid-rows-subgrid xl:row-span-3 xl:gap-0"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay, ease: EASE }}
                >
                  <span className="relative z-10 shrink-0 xl:row-start-2 xl:flex xl:items-center xl:justify-center">
                    {/* Stem joining the marker to its card */}
                    <span className={`hidden xl:block absolute left-1/2 -ml-px w-[2px] h-1/2 bg-[#e3b64a]/70 ${above ? "top-0" : "bottom-0"}`} aria-hidden="true" />
                    <span className="relative block w-16 h-16">
                      <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                      <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-[#14183a] outline outline-1 outline-[#e3b64a] text-[#14183a] shadow-[0_12px_22px_-8px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <t.icon size={26} strokeWidth={2} />
                      </span>
                    </span>
                  </span>
                  <div
                    className={`flex-1 min-w-0 rounded-2xl border p-4 xl:w-[135%] xl:p-5 xl:text-center transition-all duration-300 group-hover:-translate-y-1 ${above ? "xl:row-start-1" : "xl:row-start-3"} ${i === 0 ? "xl:justify-self-start" : last ? "xl:justify-self-end" : "xl:justify-self-center"} ${
                      last
                        ? "border-[#fff0a8] bg-[linear-gradient(140deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] shadow-[0_18px_40px_-16px_rgba(232,181,49,0.6)]"
                        : "border-[#e3b64a]/35 bg-white/[0.06] group-hover:border-[#e3b64a] group-hover:bg-white/10 group-hover:shadow-[0_18px_40px_-18px_rgba(232,181,49,0.5)]"
                    }`}
                  >
                    <span className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${last ? "text-[#14183a]/70" : "text-white/55"}`}>
                      Milestone {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`mt-0.5 block font-bold text-3xl sm:text-[2rem] leading-tight lining-nums ${last ? "text-[#14183a]" : "text-[#f0cf7a]"}`} style={{ fontFamily: "var(--font-founder), serif" }}>
                      {t.when}
                    </span>
                    <p className={`mt-1.5 text-sm leading-relaxed ${last ? "font-medium text-[#14183a]" : "text-white/80"}`}>{t.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
