"use client";

import Image from "next/image";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Handshake, Zap, ArrowRight, Award, BookOpen, Building2, Dumbbell, Factory, FerrisWheel, FlaskConical, HeartPulse, Utensils, ChartNoAxesCombined, Check, Crown, Flag, Flower2, Globe2, GraduationCap, Layers, Lightbulb, Mountain, Quote, Sparkles, Sprout, Star, Trophy, UserCog, UserRound, Users } from "lucide-react";
import coverPhoto from "@/assets/images/md/golden-transformation.webp";
import campusPhoto from "@/assets/images/campus/achariya-entrance.webp";
import collegePhoto from "@/assets/images/campus/Achariya-College.webp";
import schoolsCampus from "@/assets/images/campus/campus-courtyard-building.webp";
import nightCampus from "@/assets/images/campus/golden-campus-night.webp";
import {
  BORDERS, CHAIN, CHILDREN, COLLEGES, COUNTRIES, ENGINES, HEADLINE, INITIATIVES, JOURNEY_STATS, PERSONAL_AWARDS,
  PHASES, PYRAMID, SCHOOL_BRANDS, SCHOOL_MODELS, SECTORS, SPOTLIGHT,
} from "@/data/journey";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD = "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)]";

// Fades and lifts its content in once it scrolls into view
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ kicker, first, accent, sub, dark = false }: { kicker: string; first: string; accent: string; sub?: string; dark?: boolean }) {
  return (
    <Reveal className="text-center max-w-3xl mx-auto">
      <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#c9962c]">
        <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
        {kicker}
        <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
      </span>
      <h2 className={`mt-3 font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-tight ${dark ? "text-white" : "text-[#14183a]"}`}>
        {first} <span className={dark ? "text-[#f0cf7a]" : "text-[#98141a]"}>{accent}</span>
      </h2>
      {sub && <p className={`mt-4 text-sm sm:text-lg leading-relaxed ${dark ? "text-white/80" : "text-slate-600"}`}>{sub}</p>}
    </Reveal>
  );
}

const CHILD_ICONS = [GraduationCap, Users, Building2, Lightbulb];
const CHILD_PHOTOS = [collegePhoto, "/images/10A Our Campuses.webp", "/images/08B Explore Our Campuses.webp", "/images/Hopeful Smile at Achariya School.webp"];
const MODEL_ICONS = [Zap, Handshake, Users];
const SECTOR_ICONS = [Utensils, HeartPulse, FerrisWheel, Factory];
const INIT_ICONS = [Dumbbell, FlaskConical, BookOpen, Star];
const PHASE_ICONS = [Sprout, UserRound, Mountain, Lightbulb, ChartNoAxesCombined, Trophy, Flower2, Globe2, Crown, Flag];
const STAT_ICONS = [GraduationCap, BookOpen, Building2, Layers, Users, UserCog];

// Counts a figure such as "14,000+" up from zero when it first scrolls into view
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const target = Number(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const controls = animate(0, target, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [seen, target]);
  return <span ref={ref} style={SERIF}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

// Gold ornaments for both sides of the One Parent heading: a slowly turning mandala ring with a glowing core,
// orbiting dots, twinkling star clusters and floating sparks. Mirrored on the right; hidden on small screens.
function HeadingSideDecor() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-6 hidden lg:block h-[420px]" aria-hidden="true">
      {[false, true].map((right) => (
        <div key={String(right)} className={`absolute top-0 w-[26%] h-full ${right ? "right-0 -scale-x-100" : "left-0"}`}>
          {/* Mandala ring */}
          <div className="legacy-float absolute left-[34%] top-[20%] w-40 h-40 xl:w-52 xl:h-52" style={{ animationDelay: right ? "-2s" : "0s", animationDuration: "7s" }}>
            <svg viewBox="-100 -100 200 200" className="cv-spin absolute inset-0 w-full h-full" style={{ animationDuration: "40s" }}>
              <circle r="92" fill="none" stroke="#e8c46a" strokeOpacity="0.55" strokeDasharray="2 6" />
              <circle r="78" fill="none" stroke="#e8c46a" strokeOpacity="0.35" />
              {Array.from({ length: 12 }, (_, k) => (
                <path key={k} d="M0-76C9-60 9-44 0-34C-9-44-9-60 0-76Z" fill="#f0cf7a" fillOpacity="0.35" stroke="#d9a520" strokeOpacity="0.6" strokeWidth="0.8" transform={`rotate(${k * 30})`} />
              ))}
            </svg>
            <svg viewBox="-100 -100 200 200" className="cv-spin absolute inset-[18%] w-[64%] h-[64%]" style={{ animationDuration: "16s", animationDirection: "reverse" }}>
              <circle r="90" fill="none" stroke="#c9962c" strokeOpacity="0.5" strokeDasharray="30 14" strokeWidth="2" />
              <circle cx="0" cy="-90" r="7" fill="#f6dc8f" />
              <circle cx="0" cy="90" r="5" fill="#e8b531" />
            </svg>
            <span className="rr-halo absolute inset-[40%] rounded-full bg-[radial-gradient(circle,#fff6c4_0%,#f0c94a_55%,#c9962c_100%)] shadow-[0_0_30px_10px_rgba(240,191,60,0.45)]" />
          </div>
          {/* Star clusters */}
          {[[8, 12, 14, 0], [72, 8, 10, 0.8], [80, 62, 16, 1.6], [6, 78, 11, 2.4], [56, 86, 9, 1.2]].map(([x, y, s, d]) => (
            <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2 }}>
              <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
            </svg>
          ))}
          {/* Floating sparks */}
          {[14, 34, 52, 70, 88].map((x, i) => (
            <span key={x} className="cta-spark absolute bottom-0 rounded-full bg-[#e8b531] shadow-[0_0_8px_2px_rgba(232,181,49,0.5)]" style={{ left: `${x}%`, width: i % 2 ? 3 : 5, height: i % 2 ? 3 : 5, animationDelay: `${-i * 1.6}s`, animationDuration: `${8 + (i % 3)}s` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

// Glossy gold ribbon swooping out of a corner, with a light gliding along it
function CornerRibbon({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 420 220" preserveAspectRatio="none" className={`pointer-events-none absolute w-[46%] sm:w-[30%] h-24 sm:h-40 ${className}`} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gt-ribbon" x1="0" x2="1" y1="0" y2="0.4">
          <stop offset="0" stopColor="#fff3b0" /><stop offset="0.35" stopColor="#e8b531" /><stop offset="0.7" stopColor="#a86a05" stopOpacity="0.8" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="growth-wave" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0H300C210 34 120 92 0 190Z" fill="url(#gt-ribbon)" opacity="0.28" />
        <path d="M0 150C90 80 190 30 320 0" stroke="url(#gt-ribbon)" strokeWidth="7" strokeLinecap="round" />
        <path d="M0 176C110 104 220 52 380 22" stroke="url(#gt-ribbon)" strokeWidth="2.2" />
        <path d="M0 120C80 64 160 24 250 0" stroke="url(#gt-ribbon)" strokeWidth="1.2" strokeOpacity="0.7" />
        <path className="gt-glint" d="M0 150C90 80 190 30 320 0" pathLength={100} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${delay}s` }} />
      </g>
    </svg>
  );
}

// Curved gold laurel branch beside the Golden Transformation heading (leaves placed along a C-shaped stem)
const WREATH = Array.from({ length: 8 }, (_, k) => {
  const u = 0.08 + k * 0.12;
  const x = (1 - u) ** 2 * 44 + 2 * (1 - u) * u * 0 + u * u * 40;
  const y = (1 - u) ** 2 * 116 + 2 * (1 - u) * u * 60 + u * u * 4;
  const dx = 2 * (1 - u) * (0 - 44) + 2 * u * (40 - 0);
  const dy = 2 * (1 - u) * (60 - 116) + 2 * u * (4 - 60);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  // Rounded so the server and the browser produce identical numbers (avoids a hydration mismatch)
  const r = (n: number) => Math.round(n * 100) / 100;
  return { x: r(x), y: r(y), ang: r(ang), s: r(1.25 - k * 0.07) };
});
function PhaseLaurel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="phase-laurel" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff1a0" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#a8761c" /></linearGradient>
      </defs>
      <path d="M44 116Q0 60 40 4" fill="none" stroke="url(#phase-laurel)" strokeWidth="2" strokeLinecap="round" />
      {WREATH.map((w, i) => (
        <g key={i}>
          <path d="M0 0C4-4.5 11-5.5 16-2C11 1.5 4 2 0 0Z" fill="url(#phase-laurel)" transform={`translate(${w.x} ${w.y}) rotate(${w.ang - 40}) scale(${w.s})`} />
          <path d="M0 0C4-4.5 11-5.5 16-2C11 1.5 4 2 0 0Z" fill="url(#phase-laurel)" transform={`translate(${w.x} ${w.y}) rotate(${w.ang + 40}) scale(${w.s * 0.9})`} />
        </g>
      ))}
    </svg>
  );
}

export default function Journey25() {
  return (
    <MotionConfig reducedMotion="user">
      {/* ── Prologue ── */}
      <section className="relative overflow-hidden pt-14 sm:pt-20 pb-24 sm:pb-32 bg-[linear-gradient(180deg,#fffdf8_0%,#fdf6e8_55%,#f8ecd4_100%)]">
        {/* Gold silk swooshes, gently swaying */}
        <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
          <path d="M-40 520C260 380 520 640 820 470S1260 300 1500 380" stroke="#e8c46a" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M-40 560C280 430 540 680 840 510S1280 340 1500 420" stroke="#e8c46a" strokeOpacity="0.22" strokeWidth="1.2" />
          <path d="M600 -20C760 120 1000 80 1180 180S1420 320 1500 300" stroke="#e8c46a" strokeOpacity="0.25" strokeWidth="1.5" />
        </svg>
        {/* Maroon and gold ribbons sweeping in from the top-right corner */}
        <svg viewBox="0 0 600 260" preserveAspectRatio="none" className="pointer-events-none absolute top-0 right-0 w-[60%] sm:w-[42%] h-40 sm:h-56" aria-hidden="true">
          <defs>
            <linearGradient id="journey-ribbon-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c9971c" stopOpacity="0" /><stop offset="0.5" stopColor="#fbe36a" /><stop offset="1" stopColor="#d9a520" />
            </linearGradient>
          </defs>
          <path d="M600 0V150C470 70 330 30 120 0Z" fill="#98141a" opacity="0.92" />
          <path className="growth-wave" d="M600 165C460 90 320 46 90 0" fill="none" stroke="url(#journey-ribbon-gold)" strokeWidth="5" />
          <path className="growth-wave" style={{ animationDelay: "-2s" }} d="M600 200C440 120 290 70 40 18" fill="none" stroke="url(#journey-ribbon-gold)" strokeWidth="2" strokeOpacity="0.7" />
        </svg>
        {/* Faded campus on the right, melting into the cream */}
        <div className="pointer-events-none absolute -right-[7%] top-[51%] hidden lg:block w-[27%] max-w-[520px] aspect-[16/9] opacity-95 [mask-image:linear-gradient(90deg,transparent_0%,#000_40%),linear-gradient(180deg,transparent_0%,#000_25%,#000_62%,transparent_92%)] [mask-composite:intersect]" aria-hidden="true">
          <Image src={campusPhoto} alt="" fill sizes="40vw" className="object-cover" />
        </div>

        <div className="relative site-container grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-14 items-center">
          {/* Cover in a glowing gold frame */}
          <Reveal className="relative mx-auto w-full max-w-[400px]">
            <span className="rr-halo absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(240,191,60,0.55)_0%,transparent_70%)] blur-xl" aria-hidden="true" />
            {[[-4, 8, 0], [104, 18, 1.1], [-6, 70, 2], [102, 82, 0.6]].map(([x, y, d]) => (
              <svg key={`${x}${y}`} viewBox="-10 -10 20 20" className="absolute w-5 h-5 z-10" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
                <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
              </svg>
            ))}
            <div className="legacy-float relative rounded-[1.75rem] p-[5px] bg-[linear-gradient(145deg,#fff6c4_0%,#e8b531_30%,#a86a05_55%,#f6dc8f_80%,#c9962c_100%)] shadow-[0_0_40px_rgba(240,191,60,0.55),0_30px_60px_-30px_rgba(120,75,0,0.9)]">
              <div className="relative overflow-hidden rounded-[1.45rem] ring-1 ring-[#fff0b8]">
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" aria-hidden="true" />
                <Image src={coverPhoto} alt="Golden Transformation, Soul Evolution Path: Dr. J. Arawindhan Ji as a child and today" className="w-full h-auto [filter:brightness(1.1)_saturate(1.35)_contrast(1.05)]" sizes="(min-width: 1024px) 400px, 90vw" />
              </div>
            </div>
            {/* Since 2000 badge */}
            <span className="absolute -bottom-7 -right-3 sm:-right-8 flex items-center gap-1.5 rounded-xl p-[2px] bg-[linear-gradient(140deg,#fff3b0_0%,#e8b531_40%,#a86a05_70%,#f6dc8f_100%)] shadow-[0_0_22px_rgba(240,191,60,0.5),0_14px_28px_-10px_rgba(122,15,20,0.85)]">
              <span className="flex items-center gap-1.5 rounded-[10px] bg-[radial-gradient(ellipse_at_50%_0%,#9e1a20_0%,#6e0c12_60%,#4f080d_100%)] px-3 py-2 text-center">
                <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="w-8 h-auto [filter:brightness(1.35)_saturate(1.2)_drop-shadow(0_0_5px_rgba(240,191,60,0.7))]" aria-hidden="true" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6dc8f]">Since</span>
                  <span className="block text-[2rem] font-bold text-white lining-nums leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" style={SERIF}>2000</span>
                </span>
                <Image src="/images/rankings/laurel-right-v2.webp" alt="" width={288} height={342} className="w-[38px] h-auto [filter:brightness(1.35)_saturate(1.2)_drop-shadow(0_0_5px_rgba(240,191,60,0.7))]" aria-hidden="true" />
              </span>
            </span>
          </Reveal>

          <div>
            <Reveal>
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#98141a]">Prologue<span className="h-px w-14 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
              <h2 className="mt-3 font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-[1.05]">
                <span className="block text-[#14183a]">The Conviction</span>
                <span className="block text-[#98141a]">That Started It</span>
              </h2>
              <span className="mt-5 block h-[3px] w-20 rounded-full bg-gradient-to-r from-[#c9962c] to-[#f2cf63]" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-slate-700 leading-relaxed sm:text-lg">
                In 2000, a Mechanical Engineer by training sat down with one conviction: <strong className="text-[#14183a]">every child carries a unique kingdom of intelligences</strong>, and school should help each child discover, express and master it.
              </p>
              <p className="mt-4 text-slate-700 leading-relaxed">
                Twenty-five years later, that single conviction has grown into what its founder calls <strong className="text-[#98141a]">One Parent with Four Children:</strong> 18 colleges, 101 schools, 67+ companies and 302+ initiatives, educating more than 14,000 students with over 2,000 educators and professionals behind them.
              </p>
              <p className="mt-4 text-slate-700 leading-relaxed">
                He calls his own life&apos;s arc through this a <strong className="text-[#14183a]">Golden Transformation</strong>, from positivity to peak possibilities. This is that journey, and the family of institutions, enterprises and accolades it produced.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="relative mt-10 sm:ml-6 rounded-2xl bg-[linear-gradient(100deg,#5a0a10_0%,#7a0f14_35%,#98141a_70%,#7a0f14_100%)] px-8 sm:px-12 pt-6 pb-5 shadow-[0_22px_40px_-20px_rgba(90,10,16,0.9)] ring-1 ring-[#e8b531]/40">
                {/* Gold quote medallion on the top-left edge */}
                <span className="absolute -top-5 -left-3 sm:-left-6 flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] ring-2 ring-[#fff0b8] text-[#5a0a10] shadow-[0_0_16px_rgba(240,191,60,0.7)]">
                  <Quote size={20} className="fill-current rotate-180" aria-hidden="true" />
                </span>
                <span className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none" aria-hidden="true">
                  <span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} />
                </span>
                <p className="relative text-center text-xl sm:text-[1.65rem] italic font-semibold text-[#f6dc8f] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]" style={SERIF}>&ldquo;From a little more, to a Lot more.&rdquo;</p>
                {/* Glowing gold edge along the bottom */}
                <span className="absolute -bottom-px left-6 right-2 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#f6dc8f] to-[#e8b531] shadow-[0_0_12px_rgba(246,220,143,0.9)]" aria-hidden="true" />
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* The journey in numbers */}
        <div className="relative site-container mt-16 sm:mt-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {JOURNEY_STATS.map((s, i) => {
              const Icon = STAT_ICONS[i];
              return (
                <Reveal key={s.label} delay={i * 0.06}>
                  {/* Gold-edged card: gold frame, glowing medallion, light sweep, lifts and glows on hover */}
                  <div className="group relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_30%,#fff6dc_55%,#d9a520_100%)] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.45),0_28px_48px_-24px_rgba(120,80,0,0.8)]">
                    <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[radial-gradient(ellipse_at_50%_0%,#fffdf6_0%,#ffffff_55%,#fdf6e6_100%)] px-3 pt-6 pb-5 text-center">
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#fff3c4]/70 to-transparent" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                      <span className="relative mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#7a0f14_70%)] ring-2 ring-[#e8b531] text-[#f6dc8f] shadow-[0_8px_18px_-6px_rgba(122,15,20,0.7)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]">
                        <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.5}s` }} aria-hidden="true" />
                        <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span className="relative mt-3 block text-3xl sm:text-[2.4rem] font-bold leading-none lining-nums bg-[linear-gradient(180deg,#b3262c_0%,#7a0f14_100%)] bg-clip-text text-transparent" style={SERIF}><CountUp value={s.value} /></span>
                      <span className="relative mt-2 block text-xs sm:text-sm font-bold text-[#14183a] leading-snug">{s.label}</span>
                      <span className="relative mx-auto mt-3 flex items-center justify-center gap-1.5" aria-hidden="true">
                        <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#c9962c] transition-all duration-500 group-hover:w-8" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-[#e8b531]" />
                        <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#c9962c] transition-all duration-500 group-hover:w-8" />
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Maroon and gold wave along the bottom */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 sm:h-24" aria-hidden="true">
          <defs>
            <linearGradient id="journey-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c9971c" /><stop offset="0.4" stopColor="#fbe36a" /><stop offset="0.75" stopColor="#d9a520" /><stop offset="1" stopColor="#fff1a0" />
            </linearGradient>
          </defs>
          <path d="M0 70C300 20 620 120 940 80S1300 30 1440 50V120H0Z" fill="#98141a" />
          <path d="M0 84C300 36 620 134 940 94S1300 46 1440 66V120H0Z" fill="url(#journey-gold)" />
          <path d="M0 96C300 50 620 146 940 108S1300 62 1440 80V120H0Z" fill="#7a0f14" />
        </svg>
      </section>

      {/* ── 1. Ten phases ── */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 bg-[radial-gradient(ellipse_at_50%_20%,#2c3184_0%,#1c1f63_45%,#11133f_100%)] text-white">
        {/* Glossy gold ribbons in all four corners */}
        <CornerRibbon className="top-0 left-0" />
        <CornerRibbon className="top-0 right-0 -scale-x-100" delay={-2} />
        <CornerRibbon className="bottom-0 left-0 -scale-y-100" delay={-4} />
        <CornerRibbon className="bottom-0 right-0 -scale-100" delay={-6} />
        {/* Faint twinkling stars */}
        {[[8, 30], [16, 62], [24, 44], [76, 36], [86, 58], [92, 28], [12, 82], [88, 80]].map(([x, y], i) => (
          <span key={`${x}-${y}`} className="why-star pointer-events-none absolute w-1 h-1 rounded-full bg-[#f6dc8f] shadow-[0_0_8px_2px_rgba(246,220,143,0.6)]" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.45em] text-[#f0cf7a]">
              <span className="h-px w-10 bg-[#f0cf7a]" aria-hidden="true" />Achariya<span className="h-px w-10 bg-[#f0cf7a]" aria-hidden="true" />
            </span>
            <div className="mt-3 flex items-center justify-center gap-3 sm:gap-6">
              <PhaseLaurel className="legacy-float w-10 h-24 sm:w-16 sm:h-36 shrink-0" />
              <h2 className="font-bold uppercase text-3xl sm:text-5xl leading-[1.08] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
                <span className="block text-white">The Golden</span>
                <span className="rr-title block bg-[linear-gradient(100deg,#f6dc8f_0%,#f6dc8f_38%,#fff8d6_46%,#ffffff_50%,#fff8d6_54%,#f0c94a_62%,#e8b531_100%)] bg-[length:250%_100%] bg-clip-text text-transparent">Transformation</span>
              </h2>
              <PhaseLaurel className="legacy-float w-10 h-24 sm:w-16 sm:h-36 shrink-0 -scale-x-100" />
            </div>
            <p className="mt-4 max-w-4xl mx-auto text-sm sm:text-base text-white/85 leading-relaxed">
              Before ACHARIYA could grow outward, its founder grew through ten recognisable phases himself. Each carries an avatar name: not titles handed to him, but stages he moved through as the institution moved with him.
            </p>
            <span className="relative mx-auto mt-4 block h-[2px] w-56 bg-gradient-to-r from-transparent via-[#f0cf7a] to-transparent" aria-hidden="true"><span className="rr-halo absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-2 rounded-full bg-[#fff1a0] blur-[3px]" /></span>
          </Reveal>

          <ol className="mt-9 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 max-w-[1180px] mx-auto">
            {PHASES.map((ph, i) => {
              const Icon = PHASE_ICONS[i];
              const last = i === PHASES.length - 1;
              return (
                <Reveal key={ph.avatar} delay={(i % 5) * 0.08}>
                  <li
                    className={`group relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-500 hover:-translate-y-2 ${
                      last
                        ? "bg-[linear-gradient(140deg,#fff3b0_0%,#f0c94a_35%,#d39a1d_70%,#f6dc8f_100%)] text-[#14183a] ring-1 ring-[#fff0b8] shadow-[0_0_34px_rgba(240,191,60,0.55)]"
                        : "bg-[linear-gradient(160deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_60%,rgba(240,191,60,0.08)_100%)] backdrop-blur-[2px] ring-1 ring-[#e8c46a]/75 shadow-[inset_0_0_22px_rgba(240,191,60,0.12),0_18px_40px_-24px_rgba(0,0,0,0.9)] hover:ring-[#fff0b8] hover:shadow-[inset_0_0_26px_rgba(240,191,60,0.25),0_0_30px_rgba(240,191,60,0.4)]"
                    }`}
                  >
                    <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
                    <div className="flex items-start justify-between">
                      <span className={`flex items-center justify-center w-12 h-12 rounded-xl shadow-[0_6px_16px_-6px_rgba(240,191,60,0.8)] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${last ? "bg-[#14183a] text-[#f0cf7a]" : "bg-[linear-gradient(140deg,#fff0a8_0%,#e8b531_55%,#b57f12_100%)] text-[#14183a]"}`}>
                        <Icon size={24} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className={`text-lg font-bold lining-nums ${last ? "text-[#14183a]" : "text-white"}`} style={SERIF}>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className={`mt-4 font-bold text-lg leading-snug ${last ? "text-[#14183a]" : "text-[#f0cf7a]"}`} style={SERIF}>{ph.avatar}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${last ? "text-[#14183a]/85" : "text-white/80"}`}>{ph.essence}</p>
                    <span className={`mt-4 block h-[2px] w-8 rounded-full transition-all duration-500 group-hover:w-16 ${last ? "bg-[#14183a]/60" : "bg-[#e8b531]"}`} aria-hidden="true" />
                  </li>
                </Reveal>
              );
            })}
          </ol>
          <p className="mt-5 text-center text-xs text-white/50">Phases are shown in the order the founder frames them.</p>
        </div>
        {/* Night-lit campus with a pulsing gold glow */}
        <div className="pointer-events-none relative mt-2 h-[120px] sm:h-[190px] lg:h-[220px]" aria-hidden="true">
          <span className="rr-halo absolute left-1/2 -translate-x-1/2 bottom-0 w-[80%] h-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,191,60,0.5)_0%,rgba(240,191,60,0.12)_40%,transparent_68%)]" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-full aspect-[810/103] [mask-image:linear-gradient(90deg,transparent_0%,#000_14%,#000_86%,transparent_100%),linear-gradient(180deg,transparent_0%,#000_22%)] [mask-composite:intersect]">
            <Image src={nightCampus} alt="" fill sizes="(min-width: 1024px) 1730px, 100vw" className="object-cover" />
          </div>
          <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#f6dc8f] to-transparent shadow-[0_0_14px_rgba(246,220,143,0.9)]" />
        </div>
      </section>

      {/* ── 2. One parent, four children ── */}
      <section className="relative overflow-hidden pt-14 sm:pt-20 bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)]">
        {/* Gold silk lines */}
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 top-24 w-full h-72" fill="none" aria-hidden="true">
          <path d="M-20 300C300 160 640 360 980 220S1360 120 1460 160" stroke="#e8c46a" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M-20 330C320 200 660 390 1000 250S1380 160 1460 200" stroke="#e8c46a" strokeOpacity="0.2" strokeWidth="1.2" />
        </svg>

        {/* Animated gold ornaments filling both sides of the heading */}
        <HeadingSideDecor />

        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full bg-[linear-gradient(90deg,#c9962c,#f6dc8f,#c9962c)] px-5 py-1 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#14183a] shadow-sm">The ACHARIYA Journey</span>
            <h2 className="mt-4 font-bold uppercase text-3xl sm:text-5xl leading-tight text-[#14183a]">One Parent, <span className="text-[#98141a]">Four Children</span></h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">ACHARIYA World Class Education is the one parent. Over 25 years it raised four children: Colleges, Schools, Companies and Initiatives. They in turn produced 400+ grandchildren across 302+ dimensions, and 540+ national awards and accolades as great-grandchildren.</p>
          </Reveal>

          {/* The one parent, with branches down to the four children */}
          <Reveal className="mt-8 flex flex-col items-center">
            <div className="flex items-center gap-3">
              <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="w-7 sm:w-9 h-auto" aria-hidden="true" />
              <div className={`rounded-2xl ${GOLD} p-[2px] shadow-[0_18px_36px_-16px_rgba(20,24,58,0.7)]`}>
                <div className="rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#2a3270_0%,#14183a_80%)] px-6 sm:px-10 py-3 text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-[#f0cf7a]">The One Parent</span>
                  <span className="block text-lg sm:text-2xl font-bold text-white" style={SERIF}>ACHARIYA World Class Education</span>
                </div>
              </div>
              <Image src="/images/rankings/laurel-right-v2.webp" alt="" width={288} height={342} className="w-8 sm:w-10 h-auto" aria-hidden="true" />
            </div>
            <span className="h-7 w-[2px] bg-gradient-to-b from-[#c9962c] to-[#e8c46a]" aria-hidden="true" />
            <span className="hidden lg:block h-[2px] w-[76%] bg-gradient-to-r from-transparent via-[#c9962c] to-transparent" aria-hidden="true" />
          </Reveal>

          {/* Four children: photo cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {CHILDREN.map((c, i) => {
              const Icon = CHILD_ICONS[i];
              return (
                <Reveal key={c.label} delay={i * 0.1} className="relative lg:pt-7">
                  <span className="hidden lg:block absolute left-1/2 top-0 h-7 w-[2px] bg-[#c9962c]" aria-hidden="true" />
                  <a href={`#child-${i + 1}`} className="group relative block h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_35%,#fff6dc_60%,#d9a520_100%)] shadow-[0_26px_46px_-28px_rgba(120,80,0,0.9)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.45),0_30px_50px_-26px_rgba(120,80,0,0.9)]">
                    <span className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white">
                      <span className="relative px-5 pt-6 pb-4 text-center">
                        <span className="relative mx-auto flex items-center justify-center w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#14183a] ring-4 ring-[#fdf3dc] shadow-md transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                          <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
                          <Icon size={24} aria-hidden="true" />
                        </span>
                        <span className="mt-3 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#c9962c]">{c.order}</span>
                        <span className="block text-5xl font-bold leading-tight text-[#98141a] lining-nums" style={SERIF}>{c.value}</span>
                        <span className="block text-lg font-bold text-[#14183a]" style={SERIF}>{c.label}</span>
                        <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{c.text}</p>
                      </span>
                      <span className="relative mt-auto block aspect-[16/9] overflow-hidden">
                        <Image src={CHILD_PHOTOS[i]} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-110 [mask-image:linear-gradient(180deg,transparent_0%,#000_30%)]" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* First child: colleges, with a student photo */}
        <div id="child-1" className="relative mt-16 scroll-mt-32">
          <div className="site-container">
            <div className="relative lg:pl-[150px]">
            <div className="relative rounded-[2rem] bg-[linear-gradient(100deg,#fbf0d8_0%,#fffaf0_45%,#fff7e6_100%)] ring-1 ring-[#f0e2c0] shadow-[0_24px_50px_-34px_rgba(120,80,0,0.8)] lg:min-h-[330px] lg:pl-[230px] flex items-center">
              <div className="flex-1 min-w-0 p-6 sm:p-8 lg:py-8 lg:pr-8">
                <Reveal>
                  <h3 className="font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>First Child <span className="text-[#98141a]">— 18 Colleges</span></h3>
                  <p className="mt-2 text-sm text-slate-600">Spanning D.T.Ed and B.Ed streams, and reaching into engineering, arts and science, business, hospitality, medicine and teacher training.</p>
                </Reveal>
                <ul className="mt-5 grid sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                  {COLLEGES.map((c, i) => (
                    <Reveal key={c} delay={(i % 4) * 0.05}>
                      <li className="group flex h-full items-center gap-2.5 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] ring-1 ring-[#f0e2c0] px-3 py-2.5 text-[13px] font-semibold text-[#14183a] shadow-[0_10px_20px_-14px_rgba(120,80,0,0.7),inset_0_1px_0_#fff] transition-all hover:-translate-y-0.5 hover:ring-[#c9962c] hover:shadow-[0_0_16px_rgba(240,191,60,0.35)]">
                        <span className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_60%,#a86a05_100%)] text-[#14183a]"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                        {c}
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
              {/* Student in a large round frame that breaks out of the panel, wrapped by a sweeping gold arc */}
              <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 hidden lg:block w-[360px] h-[360px] z-10">
                <span className="absolute -inset-4 rounded-full border-[10px] border-transparent border-t-[#e8b531] border-l-[#f0c94a] -rotate-12 drop-shadow-[0_4px_10px_rgba(181,127,18,0.45)]" aria-hidden="true" />
                <span className="absolute -inset-1 rounded-full bg-[linear-gradient(140deg,#fff3b0,#e8b531_45%,#a86a05)]" aria-hidden="true" />
                <span className="relative block w-full h-full overflow-hidden rounded-full ring-[6px] ring-[#fffaf0] shadow-[0_24px_44px_-18px_rgba(120,80,0,0.7)]">
                  <Image src="/images/Smiling Student at Achariya School.webp" alt="A smiling ACHARIYA student" fill sizes="360px" className="object-cover object-[45%_20%]" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Second child: schools in a rounded navy panel with a campus photo on the left */}
        <div id="child-2" className="relative mt-16 scroll-mt-32">
          <div className="w-full">
            <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_0%,#3a2f86_0%,#232067_45%,#15134a_100%)] text-white shadow-[0_30px_60px_-30px_rgba(20,19,74,0.9)]">
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
              {/* Campus building in the bottom-left corner, under the heading, melting into the navy */}
              <div className="pointer-events-none absolute left-0 bottom-0 hidden lg:block w-[24%] max-w-[460px] aspect-[1000/766] [mask-image:linear-gradient(90deg,#000_64%,transparent_100%),linear-gradient(180deg,transparent_0%,#000_40%)] [mask-composite:intersect]" aria-hidden="true">
                <Image src={schoolsCampus} alt="" fill sizes="24vw" className="object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,19,74,0.7)_0%,rgba(21,19,74,0.2)_45%,rgba(21,19,74,0)_70%)]" />
              </div>

              {/* Two rows: heading + brand counts, then (under the photo) the three relationship models */}
              <div className="relative site-container grid lg:grid-cols-[25%_minmax(0,1fr)] gap-x-7 gap-y-4 py-9 sm:py-11">
                <Reveal className="lg:pr-3 lg:pt-1">
                  <h3 className="font-bold text-2xl sm:text-[1.7rem] leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" style={SERIF}>Second Child <span className="text-[#f0cf7a]">— 101 Schools</span></h3>
                  <p className="mt-2.5 text-[13.5px] text-white/90 leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">Grown through four relationship models (Owned, Powered, Partnered and Parented) across Puducherry, Karaikal, Villupuram, Chennai, Erode, Coimbatore, Trichy and beyond.</p>
                  <span className="mt-3 block h-[2px] w-16 bg-gradient-to-r from-[#f0cf7a] to-transparent" aria-hidden="true" />
                </Reveal>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {SCHOOL_BRANDS.map((s, i) => (
                    <Reveal key={s.name} delay={i * 0.06}>
                      <div className="group relative h-full overflow-hidden rounded-xl bg-[linear-gradient(160deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.04)_100%)] ring-1 ring-[#e8c46a]/70 px-3.5 pt-3 pb-3.5 shadow-[inset_0_0_22px_rgba(240,191,60,0.12)] backdrop-blur-[2px] transition-all duration-500 hover:-translate-y-1 hover:ring-[#fff0b8] hover:shadow-[0_0_26px_rgba(240,191,60,0.4)]">
                        <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
                        <span className="block text-3xl font-bold leading-none text-[#f0cf7a] lining-nums" style={SERIF}><CountUp value={s.count} /></span>
                        <span className="mt-1.5 block text-[13px] font-bold leading-snug">{s.name}</span>
                        <p className="mt-1 text-[10.5px] text-white/75 leading-snug">{s.where}</p>
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#e8c46a]/70 to-transparent transition-all duration-500 group-hover:via-[#fff0b8]" aria-hidden="true" />
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="lg:col-start-2 grid md:grid-cols-3 gap-3">
                  {SCHOOL_MODELS.map((m, i) => {
                    const Icon = MODEL_ICONS[i];
                    return (
                      <Reveal key={m.model} delay={i * 0.1}>
                        <div className="group flex h-full gap-3 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] px-4 py-3.5 text-[#14183a] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.6)] ring-1 ring-[#f0e2c0] transition-all duration-500 hover:-translate-y-1">
                          <span className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14] shadow-[0_6px_14px_-4px_rgba(181,127,18,0.7)] transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[12.5px] font-extrabold uppercase tracking-[0.03em] text-[#98141a] whitespace-nowrap">{m.model}</span>
                            <ul className="mt-1.5 space-y-0.5">
                              {m.schools.map((s) => (
                                <li key={s} className="flex gap-1.5 text-[12px] leading-snug text-slate-700"><Check size={13} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />{s}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Third child: companies */}
        <div id="child-3" className="relative scroll-mt-32 py-12 sm:py-14">
          <div className="site-container grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 items-center">
            <Reveal>
              <h3 className="font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>Third Child <span className="text-[#98141a]">— 67+ Companies in Eight Sectors</span></h3>
              <p className="mt-2 text-sm text-slate-600">Enterprise carrying ACHARIYA&apos;s values beyond education, operating from Pondicherry to Karaikal, Chennai, Trichy, Bangalore, Pune and Hyderabad.</p>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {SECTORS.map((s, i) => {
                const Icon = SECTOR_ICONS[i];
                return (
                  <Reveal key={s.sector} delay={i * 0.08}>
                    <div className="group relative h-full rounded-2xl bg-white ring-1 ring-[#ecdcb4] p-4 text-center shadow-[0_16px_30px_-24px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#c9962c]">
                      <span className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#7a0f14_70%)] ring-2 ring-[#e8b531] text-[#f6dc8f] transition-transform duration-500 group-hover:scale-110">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="mt-2 block text-sm font-bold text-[#14183a]">{s.sector}</span>
                      {/* Companies appear on hover / focus */}
                      <span className="mt-2 flex flex-wrap justify-center gap-1">
                        {s.items.map((it) => (
                          <span key={it} className="rounded-full bg-[#fdf3dc] px-2 py-0.5 text-[10.5px] font-semibold text-[#7a5a12]">{it}</span>
                        ))}
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fourth child: initiatives on maroon */}
        <div id="child-4" className="relative scroll-mt-32 py-12 sm:py-16 bg-[radial-gradient(ellipse_at_30%_0%,#b3262c_0%,#98141a_45%,#6e0c12_100%)] text-white">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-10" aria-hidden="true">
            <path d="M0 40C360 0 720 70 1080 30S1380 10 1440 20" fill="none" stroke="#f6dc8f" strokeWidth="2" strokeOpacity="0.8" />
          </svg>
          <div className="relative site-container grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] gap-8 items-center">
            <Reveal>
              <h3 className="font-bold text-2xl sm:text-3xl" style={SERIF}>Fourth Child <span className="text-[#f6dc8f]">— 302+ Initiatives</span></h3>
              <p className="mt-3 text-sm text-white/85 leading-relaxed">The invisible curriculum, built across six domains: Basic, Enriching, Lifting, Progressive, Advanced and WOW.</p>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {INITIATIVES.map((it, i) => {
                const Icon = INIT_ICONS[i];
                return (
                  <Reveal key={it.name} delay={i * 0.08}>
                    <div className="group h-full rounded-2xl bg-white/[0.08] ring-1 ring-[#f6dc8f]/50 p-4 text-center transition-all hover:-translate-y-1.5 hover:bg-white/[0.14] hover:ring-[#fff0b8]">
                      <Icon className="mx-auto text-[#f6dc8f] transition-transform duration-500 group-hover:scale-110" size={26} aria-hidden="true" />
                      <span className="mt-2 block text-3xl font-bold text-[#f6dc8f] lining-nums" style={SERIF}>{it.count}</span>
                      <span className="mt-1 block text-[13px] font-bold leading-snug">{it.name}</span>
                      <p className="mt-2 text-[11px] text-white/75 leading-relaxed">{it.examples}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Credentials wall ── */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] text-white">
        <div className="site-container">
          <Heading dark kicker="Chapter 3" first="The Credentials" accent="Wall" sub="Twenty-five years of recognition: everything earned by students, institutions and the founder himself." />

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HEADLINE.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white/10 ring-1 ring-[#f0cf7a]/40 backdrop-blur-sm px-4 py-6 text-center">
                  <Trophy className="mx-auto text-[#f0cf7a]" size={26} aria-hidden="true" />
                  <span className="mt-2 block text-4xl sm:text-5xl font-bold text-[#f0cf7a] lining-nums" style={SERIF}>{h.value}</span>
                  <span className="mt-1 block text-sm font-semibold text-white/90">{h.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-white/75">Of the 600+ world records, 222 are Guinness &amp; World Records earned through open and blindfolded activities. Students have also produced 310+ national achievements.</p>

          {/* Achievement pyramid: the top tier is narrowest */}
          <div className="mt-14">
            <Reveal><h3 className="text-center font-bold text-2xl sm:text-3xl">The Achievement <span className="text-[#f0cf7a]">Pyramid</span></h3></Reveal>
            <ol className="mt-8 flex flex-col items-center gap-2">
              {PYRAMID.map((p, i) => (
                <motion.li
                  key={p}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm sm:text-base font-semibold ${i === 0 ? `${GOLD} text-[#14183a]` : "bg-white/10 ring-1 ring-[#f0cf7a]/35 text-white"}`}
                  style={{ width: `min(100%, ${44 + i * 8}%)` }}
                  initial={{ opacity: 0, scaleX: 0.6 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                >
                  <span className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full font-bold ${i === 0 ? "bg-[#14183a] text-[#f0cf7a]" : `${GOLD} text-[#14183a]`}`}>{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1 text-center">{p}</span>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="mt-14 grid lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-3xl bg-white p-6 sm:p-8 text-[#14183a]">
                <span className="flex items-center gap-3">
                  <span className={`flex items-center justify-center w-11 h-11 rounded-full ${GOLD}`}><Award size={22} aria-hidden="true" /></span>
                  <h3 className="font-bold text-xl sm:text-2xl">Personal Recognition — <span className="text-[#98141a]">Dr. J. Arawindhan Ji</span></h3>
                </span>
                <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                  {PERSONAL_AWARDS.map((a) => (
                    <li key={a} className="flex gap-2 text-sm font-semibold"><Star size={16} className="mt-0.5 shrink-0 fill-[#e8b531] text-[#e8b531]" aria-hidden="true" />{a}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-[#14183a] p-6 sm:p-8 ring-1 ring-[#f0cf7a]/40">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">Campus Spotlight</span>
                <h3 className="mt-1 font-bold text-xl sm:text-2xl">Achariya Bala Siksha Mandir, Thengaithittu</h3>
                <p className="mt-2 text-sm text-white/70">One campus, closely reported, shows how the group-wide credentials reach a classroom.</p>
                <ul className="mt-4 space-y-2.5">
                  {SPOTLIGHT.map((s) => (
                    <li key={s} className="flex gap-2 text-sm text-white/90"><Check size={16} className="mt-0.5 shrink-0 text-[#f0cf7a]" aria-hidden="true" />{s}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-white/50">These figures are specific to the Thengaithittu campus, not the whole network.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 4. Beyond borders & 5. System ── */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <Reveal>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#c9962c]">Chapter 4</span>
              <h2 className="mt-2 font-bold uppercase text-3xl sm:text-4xl text-[#14183a]">Beyond <span className="text-[#98141a]">Borders</span></h2>
              <p className="mt-3 text-slate-600">The journey that began with one conviction now reaches learners and educators well outside India.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-5 flex flex-wrap gap-2">
                {COUNTRIES.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-[#14183a] px-3 py-1.5 text-xs font-bold text-[#f0cf7a]"><Globe2 size={13} aria-hidden="true" />{c}</span>
                ))}
              </div>
              <ul className="mt-5 space-y-3">
                {BORDERS.map((b) => (
                  <li key={b} className="flex gap-3 rounded-xl bg-white ring-1 ring-[#ecdcb4] px-4 py-3 text-sm text-slate-700"><Sparkles size={16} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />{b}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#c9962c]">Chapter 5</span>
              <h2 className="mt-2 font-bold uppercase text-3xl sm:text-4xl text-[#14183a]">The System <span className="text-[#98141a]">Behind the Scale</span></h2>
              <p className="mt-3 text-slate-600">A family this large stays consistent only through a deliberate governance chain: the machinery that turns one founder&apos;s conviction into the same standard on every campus.</p>
            </Reveal>
            <ol className="mt-6 space-y-2">
              {CHAIN.map((c, i) => (
                <Reveal key={c.step} delay={i * 0.08}>
                  <li className="flex items-center gap-3">
                    <span className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-full ${GOLD} font-bold text-[#14183a]`}>{i + 1}</span>
                    <span className="flex-1 flex items-center justify-between gap-3 rounded-xl bg-[#14183a] px-4 py-3 text-white">
                      <span className="font-bold text-[#f0cf7a]">{c.step}</span>
                      <span className="text-sm text-white/80">{c.by}</span>
                    </span>
                    {i < CHAIN.length - 1 && <ArrowRight size={16} className="hidden sm:block rotate-90 text-[#c9962c]" aria-hidden="true" />}
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.2}>
              <p className="mt-5 text-sm text-slate-600">This runs across six engines, with every business unit reviewed monthly and every campus tracked on a weekly achievement ladder from Zonal to International:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ENGINES.map((e) => (
                  <span key={e} className="rounded-full bg-white ring-1 ring-[#c9962c] px-3 py-1.5 text-xs font-bold text-[#98141a]">{e}</span>
                ))}
              </div>
              <blockquote className="mt-5 rounded-2xl border-l-4 border-[#c9962c] bg-white px-5 py-4 text-lg italic text-[#14183a]" style={SERIF}>
                &ldquo;For doing repair work, we need to do prepare work.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 6. Shambala & the next chapter ── */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
        <div className="site-container grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-3xl bg-white/[0.06] ring-1 ring-[#e3b64a]/40 p-6 sm:p-8">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">Chapter 6</span>
              <h2 className="mt-2 font-bold uppercase text-2xl sm:text-3xl">Shambala — <span className="text-[#f0cf7a]">The Inner Journey</span></h2>
              <p className="mt-4 text-white/80 leading-relaxed">Alongside the outward growth runs a quieter thread: Shambala gatherings, held every year since 2012, building through Pournami gatherings and mala practice toward Maha Shambala, ACHARIYA&apos;s flagship event in Puducherry each December.</p>
              <p className="mt-4 rounded-xl bg-[#14183a] ring-1 ring-[#e3b64a]/50 px-4 py-3 text-sm text-[#f0cf7a]">Maha Shambala 2026 takes place on 21 December 2026 in Puducherry, the latest chapter in a practice thirteen years in the making.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={`h-full rounded-3xl ${GOLD} p-6 sm:p-8 text-[#14183a]`}>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#14183a]/70">The Next Chapter</span>
              <h2 className="mt-2 font-bold uppercase text-2xl sm:text-3xl">Future Ready 2035</h2>
              <p className="mt-4 leading-relaxed">Twenty-five years brought one conviction to 400+ institutions, companies and initiatives, and 540+ national awards and accolades. The journey continues into Future Ready 2035, including a commitment to build a minimum of 100 age-appropriate real-life simulators per class, from Pre-KG to Grade 12, across the entire ACHARIYA network.</p>
              <p className="mt-5 text-2xl italic font-bold" style={SERIF}>From a little more, to a Lot more — the journey goes on.</p>
            </div>
          </Reveal>
        </div>
        <p className="site-container mt-10 text-center text-xs text-white/50">
          All frameworks, programmes and terminology herein are conceived by Dr. J. Arawindhan Ji and are the intellectual property of the ACHARIYA Group. © Dr. J. Arawindhan. All rights reserved.
        </p>
      </section>
    </MotionConfig>
  );
}
