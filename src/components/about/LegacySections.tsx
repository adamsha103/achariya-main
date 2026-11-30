"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { BookOpenText, Flag, HandHeart, Landmark, Rocket, Sparkles, Sprout, Users } from "lucide-react";
import SideAnimation from "./SideAnimation";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const PHILOSOPHY = [
  { icon: BookOpenText, title: "Academic Excellence", text: "A structured, systems-oriented approach to teaching, focused on measurable outcomes for every learner." },
  { icon: HandHeart, title: "Character & Values", text: "A value-driven education that blends academics with leadership, life skills and holistic development." },
  { icon: Rocket, title: "Future-Ready Learning", text: "Multiple-intelligence learning and joyful schooling that prepare children for a changing world." },
];

// TODO: replace the 2005, 2010 and 2020 text with confirmed milestones from ACHARIYA.
const TIMELINE = [
  { when: "2000", icon: Flag, text: "Dr. J. Arawindhan begins building a future-ready, value-driven education ecosystem." },
  { when: "2005", icon: Sprout, text: "Early years spent building strong foundations in academics and values." },
  { when: "2010", icon: Landmark, text: "ACHARIYA grows as a network of schools and institutions." },
  { when: "2015", icon: HandHeart, text: "Programmes like WOW Parenting and Heguru strengthen our holistic ecosystem." },
  { when: "2020", icon: Users, text: "A continued focus on multiple intelligences, well-being and joyful learning." },
  { when: "Today", icon: Sparkles, text: "43 schools and 3 college streams and over 12,000 students, supported by more than 1,000 educators and professionals." },
];

const EASE = [0.2, 0.8, 0.2, 1] as const;

function Heading({ first, accent, sub, dark = false }: { first: string; accent: string; sub: string; dark?: boolean }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide ${dark ? "text-white" : "text-[#14183a]"}`}>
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
      <section className="relative isolate overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-12 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Moving gold backdrop behind the content, in place of the old swirl image */}
        <CreamDecor id="legacy-decor" className="-z-10" />
        <FlowArt id="legacy-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <div className="site-container">
          <Heading first="Leadership" accent="Philosophy" sub="A people-centric, future-focused approach to education, rooted in timeless values." />
          <div className="mt-9 grid md:grid-cols-3 gap-5">
            {PHILOSOPHY.map((p, i) => (
              <div
                key={p.title}
                style={enterDelay(i, 3)}
                className={`${enter(i, 3)} group relative flex items-start gap-5 rounded-2xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] border border-[#e6cf9a] p-5 sm:p-6 shadow-[0_18px_40px_-26px_rgba(120,80,0,0.55)] transition-[box-shadow,border-color] duration-300 hover:border-[#d4a437] hover:shadow-[0_26px_50px_-24px_rgba(120,80,0,0.7)]`}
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

// Gold decoration down both sides of the tall timeline: turning rings with a glowing core, twinkling star
// clusters, floating orbs and shooting stars. Mirrored on the right; only where there is room beside the cards.
const SIDE_ITEMS = [
  { y: 8, kind: "ring" },
  { y: 22, kind: "stars" },
  { y: 36, kind: "orb" },
  { y: 50, kind: "ring" },
  { y: 64, kind: "stars" },
  { y: 78, kind: "orb" },
  { y: 92, kind: "ring" },
] as const;

function TimelineSideDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {[false, true].map((right) =>
        SIDE_ITEMS.map((s, i) => {
          const x = 3 + ((i * 37) % 9);
          const pos = right ? { right: `${x}%`, top: `${s.y + 3}%` } : { left: `${x}%`, top: `${s.y}%` };
          const delay = `${(i + (right ? 3 : 0)) * -0.9}s`;
          if (s.kind === "ring")
            return (
              <span key={`${right}${i}`} className="legacy-float absolute w-24 h-24 xl:w-28 xl:h-28" style={{ ...pos, animationDelay: delay, animationDuration: "6s" }}>
                <span className="cv-spin absolute inset-0 rounded-full border border-dashed border-[#e3b64a]/60" style={{ animationDuration: `${24 + i * 4}s` }} />
                <span className="cv-spin absolute inset-3 rounded-full border border-[#e3b64a]/30 border-t-[#f0cf7a]" style={{ animationDuration: "9s", animationDirection: "reverse" }} />
                <span className="rr-halo absolute inset-[38%] rounded-full bg-[#f0cf7a] shadow-[0_0_24px_8px_rgba(240,207,122,0.55)]" style={{ animationDelay: delay }} />
              </span>
            );
          if (s.kind === "stars")
            return (
              <svg key={`${right}${i}`} viewBox="-30 -30 60 60" className="absolute w-20 h-20" style={pos}>
                {[[0, 0, 11, 0], [-17, 13, 6, 0.7], [16, -14, 7, 1.4], [14, 16, 4, 2.1]].map(([cx, cy, r, d]) => (
                  <path key={`${cx}${cy}`} className="why-star" style={{ animationDelay: `${d}s` }} transform={`translate(${cx} ${cy})`} d={`M0-${r}Q0 0 ${r} 0 0 0 0 ${r} 0 0-${r} 0 0 0 0-${r}Z`} fill="#f0cf7a" />
                ))}
              </svg>
            );
          return (
            <span key={`${right}${i}`} className="legacy-float absolute" style={{ ...pos, animationDelay: delay, animationDuration: "7s" }}>
              <span className="rr-halo block w-16 h-16 rounded-full bg-[radial-gradient(circle,rgba(240,207,122,0.55)_0%,rgba(240,207,122,0.12)_45%,transparent_70%)]" style={{ animationDelay: delay }} />
            </span>
          );
        })
      )}
      {/* Shooting stars crossing each side */}
      {[[6, 14, 0], [10, 46, -3.5], [4, 74, -7], [88, 28, -1.8], [84, 60, -5.2], [90, 86, -8.4]].map(([x, y, d]) => (
        <span key={`${x}${y}`} className="lt-shoot absolute h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#fff0a8] to-[#ffffff]" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
      ))}
    </div>
  );
}

// About page. Needs .founder-page and pageSerif.variable around it for the serif headings and years.
// A gold trunk grows down the page as you scroll; when it reaches a milestone, a branch grows out to the side
// and that milestone's card opens at the end of it. Milestones further down stay closed until you get there.
export function LegacyTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 45%"] });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(TIMELINE.filter((_, i) => v >= (i + 0.15) / TIMELINE.length).length);
  });

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-14 bg-[#2a0f6b] bg-[url(https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033436/legacy-violet-bg_lua8og.webp)] bg-cover bg-center lg:bg-fixed">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <TimelineSideDecor />
        <SideAnimation tall className="hidden min-[1400px]:block w-[calc((100%-var(--site-width))/2)]" sparkRise={1800} sparkPace={2.6} />
        <div className="relative site-container">
          <Heading dark first="A Legacy" accent="in Action" sub="Key milestones in the ACHARIYA journey of growth, impact and transformation." />

          <ol ref={listRef} className="relative mt-10 sm:mt-14 max-w-5xl mx-auto">
            {/* Trunk: faint track, and the gold trunk growing with the scroll */}
            <span className="absolute left-[31px] md:left-1/2 md:-ml-[2px] top-0 bottom-0 w-1 rounded-full bg-white/10" aria-hidden="true" />
            <motion.span
              className="absolute left-[31px] md:left-1/2 md:-ml-[2px] top-0 bottom-0 w-1 rounded-full origin-top bg-gradient-to-b from-[#f0cf7a] via-[#d4a437] to-[#b57f12] shadow-[0_0_14px_rgba(240,207,122,0.65)]"
              style={{ scaleY: scrollYProgress }}
              aria-hidden="true"
            />

            {TIMELINE.map((m, i) => {
              const left = i % 2 === 0;
              const last = i === TIMELINE.length - 1;
              const open = i < reached;
              return (
                <li key={m.when} className={`group relative grid grid-cols-[64px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center gap-4 md:gap-10 ${i ? "mt-14 sm:mt-20 md:mt-28" : ""}`}>
                  {/* Knot on the trunk */}
                  <motion.span
                    className="relative z-10 block w-16 h-16 row-start-1 col-start-1 md:col-start-2"
                    initial={false}
                    animate={open ? { scale: 1, opacity: 1 } : { scale: 0.35, opacity: 0.35 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {open && <span className="legacy-pulse absolute inset-0 rounded-full" aria-hidden="true" />}
                    <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-[#14183a] outline outline-1 outline-[#e3b64a] text-[#14183a] shadow-[0_12px_22px_-8px_rgba(0,0,0,0.8)] flex items-center justify-center">
                      <m.icon size={26} strokeWidth={2} />
                    </span>
                  </motion.span>

                  <div className={`relative row-start-1 col-start-2 ${left ? "md:col-start-1" : "md:col-start-3"}`}>
                    {/* Branch growing out from the trunk to the card, with a bud at its end */}
                    <motion.span
                      className={`absolute top-1/2 -mt-px h-[3px] rounded-full bg-gradient-to-r from-[#b57f12] via-[#f0cf7a] to-[#b57f12] -left-4 w-4 origin-left ${left ? "md:left-auto md:-right-10 md:w-10 md:origin-right" : "md:-left-10 md:w-10"}`}
                      initial={false}
                      animate={{ scaleX: open ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      aria-hidden="true"
                    />
                    {/* The card opens from the branch side */}
                    <motion.div
                      className={`rounded-2xl border p-4 sm:p-5 ${left ? "md:text-right md:origin-right" : "md:origin-left"} origin-left ${
                        last
                          ? "border-[#fff0a8] bg-[linear-gradient(140deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] shadow-[0_18px_40px_-16px_rgba(232,181,49,0.6)]"
                          : "border-[#e3b64a]/40 bg-white/[0.07] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.8)] transition-colors duration-300 group-hover:border-[#e3b64a] group-hover:bg-white/10"
                      }`}
                      initial={false}
                      animate={open ? { opacity: 1, scaleX: 1, scaleY: 1 } : { opacity: 0, scaleX: 0.2, scaleY: 0.6 }}
                      transition={{ duration: 0.5, delay: open ? 0.25 : 0, ease: EASE }}
                    >
                      <span className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${last ? "text-[#14183a]/70" : "text-white/55"}`}>
                        Milestone {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`mt-0.5 block font-bold text-3xl sm:text-[2rem] leading-tight lining-nums ${last ? "text-[#14183a]" : "text-[#f0cf7a]"}`} style={{ fontFamily: "var(--font-founder), serif" }}>
                        {m.when}
                      </span>
                      <p className={`mt-1.5 text-sm sm:text-[15px] leading-relaxed ${last ? "font-medium text-[#14183a]" : "text-white/80"}`}>{m.text}</p>
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
