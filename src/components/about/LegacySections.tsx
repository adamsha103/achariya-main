"use client";

import { MotionConfig, motion } from "framer-motion";
import { BookOpenText, Flag, HandHeart, Landmark, Rocket, Sparkles, Users } from "lucide-react";

const PHILOSOPHY = [
  { icon: BookOpenText, title: "Academic Excellence", text: "A structured, systems-oriented approach to teaching, focused on measurable outcomes for every learner." },
  { icon: HandHeart, title: "Character & Values", text: "A value-driven education that blends academics with leadership, life skills and holistic development." },
  { icon: Rocket, title: "Future-Ready Learning", text: "Multiple-intelligence learning and joyful schooling that prepare children for a changing world." },
];

// TODO: replace the 2010 and 2020 text with confirmed milestones from Achariya.
const TIMELINE = [
  { when: "2000", icon: Flag, text: "Dr. Arawindhan begins building a future-ready, value-driven education ecosystem." },
  { when: "2010", icon: Landmark, text: "Achariya grows as a network of schools and institutions." },
  { when: "2020", icon: Users, text: "A continued focus on multiple intelligences, well-being and joyful learning." },
  { when: "Today", icon: Sparkles, text: "46 institutions and over 14,000 students, supported by more than 2,000 educators and professionals." },
];

const EASE = [0.2, 0.8, 0.2, 1] as const;
const LINE_SECONDS = 1.6;

function Heading({ first, accent, sub }: { first: string; accent: string; sub: string }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <h2 className="font-bold uppercase text-3xl sm:text-5xl tracking-wide text-[#14183a]">
        {first} <span className="text-[#98141a]">{accent}</span>
      </h2>
      <p className="mt-2 text-sm sm:text-base text-slate-700">{sub}</p>
    </motion.div>
  );
}

export default function LegacySections() {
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

      {/* Legacy timeline: vertical on phones and tablets, horizontal from 1024px */}
      <section className="relative overflow-hidden pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_75%,#faf3e6_100%)]">
        <div className="relative site-container">
          <Heading first="A Legacy" accent="in Action" sub="Key milestones in the Achariya journey of growth, impact and transformation." />

          <ol className="relative mt-10 grid gap-8 lg:grid-cols-4 lg:gap-0">
            {/* Faint track, then the gold line that draws across when scrolled into view */}
            <span className="absolute left-[31px] top-4 bottom-16 w-[3px] bg-[#efe2c3] lg:hidden" aria-hidden="true" />
            <motion.span
              className="absolute left-[31px] top-4 bottom-16 w-[3px] origin-top bg-gradient-to-b from-[#f0cf7a] via-[#d4a437] to-[#b57f12] lg:hidden"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: LINE_SECONDS, ease: "easeInOut" }}
            />
            <span className="hidden lg:block absolute left-[12.5%] right-[12.5%] top-[83px] h-[3px] bg-[#efe2c3]" aria-hidden="true" />
            <motion.span
              className="legacy-shimmer hidden lg:block absolute left-[12.5%] right-[12.5%] top-[83px] h-[3px] origin-left"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: LINE_SECONDS, ease: "easeInOut" }}
            />

            {TIMELINE.map((t, i) => {
              // Each milestone appears as the line reaches it
              const delay = (i / (TIMELINE.length - 1)) * LINE_SECONDS * 0.9;
              return (
                <motion.li
                  key={t.when}
                  className="group relative flex gap-4 lg:flex-col lg:gap-0 lg:items-center lg:text-center lg:px-4"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay, ease: EASE }}
                >
                  <span className="relative z-10 w-16 h-16 shrink-0">
                    <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                    <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-white text-white shadow-[0_12px_22px_-8px_rgba(150,95,0,0.7)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <t.icon size={26} strokeWidth={2} className="drop-shadow-[0_1px_1px_rgba(90,50,0,0.6)]" />
                    </span>
                  </span>
                  {/* Dot sitting on the line (desktop) */}
                  <span className="hidden lg:block relative z-10 mt-3 w-3.5 h-3.5 rounded-full bg-[#e3b64a] ring-[3px] ring-white shadow-[0_0_0_1px_#d4a437]" aria-hidden="true" />
                  <div className="pt-1 lg:pt-0 lg:mt-3">
                    <span className="block font-bold text-3xl sm:text-[2rem] leading-tight lining-nums text-[#98141a] transition-transform duration-300 group-hover:scale-105" style={{ fontFamily: "var(--font-founder), serif" }}>
                      {t.when}
                    </span>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed lg:max-w-[250px] lg:mx-auto">{t.text}</p>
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
