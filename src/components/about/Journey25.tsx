"use client";

import Image from "@/components/ui/SmartImage";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import Sparkles from "@/components/awards/Sparkles";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight, ArrowRight, Calendar, CircleCheck, Handshake, Landmark, Medal, Rocket, Settings, Shield, ShieldCheck, Zap, Award, BookOpen, Building2, Dumbbell, Factory, FerrisWheel, FlaskConical, HeartPulse, Utensils, ChartNoAxesCombined, Check, Crown, Flag, Flower2, Globe2, GraduationCap, Layers, Lightbulb, Mountain, Quote, Sprout, Star, Trophy, UserCog, UserRound, Users } from "lucide-react";
import {
  BORDERS, CHAIN, CHILDREN, COLLEGES, COUNTRIES, ENGINES, HEADLINE, INITIATIVES, JOURNEY_STATS, PERSONAL_AWARDS,
  PHASES, PYRAMID, SCHOOL_BRANDS, SCHOOL_MODELS, SECTORS, SPOTLIGHT,
} from "@/data/journey";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import { rankingsImg } from "@/data/rankingsImages";
import { assetImg } from "@/data/assetImages";

const coverPhoto = assetImg("md/golden-transformation.webp");

const campusPhoto = assetImg("campus/achariya-entrance.webp");
const schoolsCampus = assetImg("campus/campus-courtyard-building.webp");
const goldenCampus = assetImg("campus/campus-golden-hour.webp");

const EASE = [0.2, 0.8, 0.2, 1] as const;
const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD = "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)]";

// Fades and lifts its content in once it scrolls into view
function Reveal({ children, delay = 0, className = "", from }: { children: ReactNode; delay?: number; className?: string; from?: "left" | "right" }) {
  return (
    <motion.div
      className={className}
      initial={from ? { opacity: 0, x: from === "left" ? -80 : 80 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const CHILD_ICONS = [GraduationCap, Users, Building2, Lightbulb];
// One photo per child: college students across streams, a school campus, the enterprises, and an activity beyond the textbook
// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });
const CHILD_PHOTOS = ["https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032422/higher-college-2_ujkv5n.webp", "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030611/aklavya-campus_bezn7u.webp", "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033416/10D_Third_Child_x8nwv6.webp", "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032984/thumb2_yfubom.webp"];
const CHILD_FOCUS = ["object-[50%_45%]", "object-[50%_60%]", "object-[50%_50%]", "object-[50%_45%]"];
const MODEL_ICONS = [Zap, Handshake, Users];
const HEADLINE_ICONS = ["stat-trophy-v2", "medal-star-v2", "stat-crown-v2", "medal-no1-v2"];
const PYRAMID_ICONS = [Star, GraduationCap, Award, Trophy, Medal, Flower2, Globe2, ShieldCheck];
// Flag colours for the country pills, drawn as gradients so they show on every device
const FLAGS: Record<string, string> = {
  India: "linear-gradient(180deg,#ff9933 0 33%,#ffffff 33% 66%,#138808 66%)",
  Finland: "linear-gradient(180deg,#ffffff 0 40%,#003580 40% 60%,#ffffff 60%), linear-gradient(90deg,#ffffff 0 30%,#003580 30% 50%,#ffffff 50%)",
  "United Kingdom": "linear-gradient(180deg,transparent 0 40%,#c8102e 40% 60%,transparent 60%), linear-gradient(90deg,transparent 0 40%,#c8102e 40% 60%,transparent 60%), #012169",
  Japan: "radial-gradient(circle,#bc002d 0 32%,#ffffff 33%)",
  France: "linear-gradient(90deg,#0055a4 0 33%,#ffffff 33% 66%,#ef4135 66%)",
  Argentina: "linear-gradient(180deg,#74acdf 0 33%,#ffffff 33% 66%,#74acdf 66%)",
  Afghanistan: "linear-gradient(90deg,#000000 0 33%,#d32011 33% 66%,#007a36 66%)",
  Nepal: "linear-gradient(135deg,#dc143c 0 70%,#003893 70%)",
  "South Korea": "radial-gradient(circle,#cd2e3a 0 18%,#0047a0 18% 32%,#ffffff 33%)",
  Indonesia: "linear-gradient(180deg,#ce1126 0 50%,#ffffff 50%)",
  Poland: "linear-gradient(180deg,#ffffff 0 50%,#dc143c 50%)",
};
const BORDER_ICONS = [Globe2, ArrowLeftRight, GraduationCap, Users, Landmark];
const CHAIN_ICONS = [CircleCheck, Layers, Settings, Rocket, Shield];
const ENGINE_ICONS = [GraduationCap, Users, Trophy, Building2, ChartNoAxesCombined, Zap];
const SECTOR_PHOTOS = [
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033413/10A_Third_Child_j1yied.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033415/10C_Third_Child_qtveor.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033416/10D_Third_Child_x8nwv6.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033414/10B_Third_Child_ik9vjv.webp",
];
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

// A gold star trophy drawn in code: a shining five-point star on a stem and a dark pedestal with a gold band
function StarTrophy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="st-gold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff6c4" /><stop offset="0.45" stopColor="#f0c94a" /><stop offset="1" stopColor="#a86a05" /></linearGradient>
        <linearGradient id="st-base" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#3b2a12" /><stop offset="0.5" stopColor="#1f1608" /><stop offset="1" stopColor="#3b2a12" /></linearGradient>
        <linearGradient id="st-band" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#a86a05" /><stop offset="0.5" stopColor="#fff1a0" /><stop offset="1" stopColor="#a86a05" /></linearGradient>
      </defs>
      {/* Pedestal */}
      <rect x="28" y="150" width="64" height="14" rx="4" fill="url(#st-base)" />
      <rect x="36" y="140" width="48" height="12" rx="3" fill="url(#st-base)" />
      <rect x="36" y="134" width="48" height="7" rx="2" fill="url(#st-band)" />
      {/* Stem and cup collar */}
      <path d="M52 134V112C52 106 68 106 68 112V134Z" fill="url(#st-gold)" />
      <path d="M40 112C40 100 80 100 80 112C80 118 40 118 40 112Z" fill="url(#st-gold)" />
      {/* Star: turns slowly */}
      <g className="cv-spin" style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "14s" }}>
        <path d="M60 8L72.5 40L106 42L80 63L89 96L60 78L31 96L40 63L14 42L47.5 40Z" fill="url(#st-gold)" stroke="#fff1a0" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M60 24L67 44L88 45L71 58L77 79L60 67L43 79L49 58L32 45L53 44Z" fill="#fff6c4" fillOpacity="0.55" />
      </g>
      {/* Light sweep across the trophy */}
      <rect className="ll-shine" x="-10" y="0" width="30" height="170" fill="#ffffff" fillOpacity="0.45" style={{ animationDuration: "6s" }} />
    </svg>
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
      <section className="relative isolate overflow-hidden pt-8 lg:pt-14 pb-10 lg:pb-24 bg-[linear-gradient(180deg,#fffdf8_0%,#fdf6e8_55%,#f8ecd4_100%)]">
        {/* Moving gold backdrop, as on Colleges, Schools and Awards */}
        <FlowArt id="j25-prologue-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Sparkles />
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
        <div className="aw-float pointer-events-none absolute -right-[7%] top-[51%] hidden lg:block w-[27%] max-w-[520px] aspect-[16/9] opacity-95 [mask-image:linear-gradient(90deg,transparent_0%,#000_40%),linear-gradient(180deg,transparent_0%,#000_25%,#000_62%,transparent_92%)] [mask-composite:intersect]" aria-hidden="true">
          <Image src={campusPhoto} alt="" fill sizes="40vw" className="object-cover" />
        </div>

        <div className="relative site-container grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-14 items-center">
          {/* Cover in a glowing gold frame */}
          <Reveal from="left" className="relative mx-auto w-full max-w-[400px]">
            <span className="rr-halo absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(240,191,60,0.55)_0%,transparent_70%)] blur-xl" aria-hidden="true" />
            {[[-4, 8, 0], [104, 18, 1.1], [-6, 70, 2], [102, 82, 0.6]].map(([x, y, d]) => (
              <svg key={`${x}${y}`} viewBox="-10 -10 20 20" className="absolute w-5 h-5 z-10" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
                <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
              </svg>
            ))}
            <div className="legacy-float relative rounded-[1.75rem] p-[5px] bg-[linear-gradient(145deg,#fff6c4_0%,#e8b531_30%,#a86a05_55%,#f6dc8f_80%,#c9962c_100%)] shadow-[0_0_40px_rgba(240,191,60,0.55),0_30px_60px_-30px_rgba(120,75,0,0.9)]">
              <div className="relative overflow-hidden rounded-[1.45rem] ring-1 ring-[#fff0b8]">
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" aria-hidden="true" />
                <Image src={coverPhoto} alt="Golden Transformation, Soul Evolution Path: Dr. J. Arawindhan as a child and today" className="w-full h-auto [filter:brightness(1.1)_saturate(1.35)_contrast(1.05)]" sizes="(min-width: 1024px) 400px, 90vw" />
              </div>
            </div>
            {/* Since 2000 badge */}
            <span className="absolute -bottom-7 -right-3 sm:-right-8 flex items-center gap-1.5 rounded-xl p-[2px] bg-[linear-gradient(140deg,#fff3b0_0%,#e8b531_40%,#a86a05_70%,#f6dc8f_100%)] shadow-[0_0_22px_rgba(240,191,60,0.5),0_14px_28px_-10px_rgba(122,15,20,0.85)]">
              <span className="flex items-center gap-1.5 rounded-[10px] bg-[radial-gradient(ellipse_at_50%_0%,#9e1a20_0%,#6e0c12_60%,#4f080d_100%)] px-3 py-2 text-center">
                <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="aw-sway w-8 h-auto [filter:brightness(1.35)_saturate(1.2)_drop-shadow(0_0_5px_rgba(240,191,60,0.7))]" aria-hidden="true" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6dc8f]">Since</span>
                  <span className="block text-[2rem] font-bold text-white lining-nums leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" style={SERIF}>2000</span>
                </span>
                <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="aw-sway w-[38px] h-auto [filter:brightness(1.35)_saturate(1.2)_drop-shadow(0_0_5px_rgba(240,191,60,0.7))]" aria-hidden="true" />
              </span>
            </span>
          </Reveal>

          <div>
            <Reveal from="right">
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#98141a]">Prologue<span className="h-px w-14 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-[1.05]">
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
              <blockquote className="relative mt-8 lg:mt-10 sm:ml-6 rounded-2xl bg-[linear-gradient(100deg,#5a0a10_0%,#7a0f14_35%,#98141a_70%,#7a0f14_100%)] px-8 sm:px-12 pt-6 pb-5 shadow-[0_22px_40px_-20px_rgba(90,10,16,0.9)] ring-1 ring-[#e8b531]/40">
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
                <div key={s.label} style={enterDelay(i, 6)} className={`${enter(i, 6)} relative`}>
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
                </div>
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
      <section className="relative overflow-hidden pt-8 lg:pt-12 bg-[radial-gradient(ellipse_at_50%_20%,#2c3184_0%,#1c1f63_45%,#11133f_100%)] text-white">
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
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase leading-[1.08] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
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
                <div key={ph.avatar} style={enterDelay(i, 5)} className={`${enter(i, 5)} relative`}>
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
                </div>
              );
            })}
          </ol>
          <p className="mt-5 text-center text-xs text-white/50">Phases are shown in the order the founder frames them.</p>
        </div>
        {/* Night-lit campus with a pulsing gold glow */}
        <div className="pointer-events-none relative mt-2 h-[120px] sm:h-[190px] lg:h-[220px]" aria-hidden="true">
          <span className="rr-halo absolute left-1/2 -translate-x-1/2 bottom-0 w-[80%] h-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,191,60,0.5)_0%,rgba(240,191,60,0.12)_40%,transparent_68%)]" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-full aspect-[1920/300] [mask-image:linear-gradient(90deg,transparent_0%,#000_14%,#000_86%,transparent_100%),linear-gradient(180deg,transparent_0%,#000_22%)] [mask-composite:intersect]">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033410/06_The_Golden_Transformation_djtwko.webp" alt="" fill sizes="(min-width: 1024px) 1410px, 100vw" className="object-cover" />
          </div>
          <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#f6dc8f] to-transparent shadow-[0_0_14px_rgba(246,220,143,0.9)]" />
        </div>
      </section>

      {/* ── 2. One parent, four children ── */}
      <section className="relative isolate overflow-hidden pt-12 lg:pt-20 bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)]">
        {/* Moving gold backdrop and red corners, as on Colleges, Schools and Awards */}
        <CreamDecor id="j25-children-decor" bottom={false} className="-z-10" />
        <FlowArt id="j25-children-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="badge" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="shield" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Sparkles />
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
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-4 font-bold uppercase leading-tight text-[#14183a]">One Parent, <span className="text-[#98141a]">Four Children</span></h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">ACHARIYA World Class Education is the one parent. Over 25 years it raised four children: Colleges, Schools, Companies and Initiatives. They in turn produced 400+ grandchildren across 302+ dimensions, and 540+ national awards and accolades as great-grandchildren.</p>
          </Reveal>

          {/* The one parent, with branches down to the four children */}
          <Reveal className="mt-8 flex flex-col items-center">
            <div className="flex items-center gap-3">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="aw-sway w-7 sm:w-9 h-auto" aria-hidden="true" />
              <div className={`rounded-2xl ${GOLD} p-[2px] shadow-[0_18px_36px_-16px_rgba(20,24,58,0.7)]`}>
                <div className="rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#2a3270_0%,#14183a_80%)] px-6 sm:px-10 py-3 text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-[#f0cf7a]">The One Parent</span>
                  <span className="block text-lg sm:text-2xl font-bold text-white" style={SERIF}>ACHARIYA World Class Education</span>
                </div>
              </div>
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="aw-sway w-8 sm:w-10 h-auto" aria-hidden="true" />
            </div>
            <span className="h-7 w-[2px] bg-gradient-to-b from-[#c9962c] to-[#e8c46a]" aria-hidden="true" />
            <span className="hidden lg:block h-[2px] w-[76%] bg-gradient-to-r from-transparent via-[#c9962c] to-transparent" aria-hidden="true" />
          </Reveal>

          {/* Four children: photo cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {CHILDREN.map((c, i) => {
              const Icon = CHILD_ICONS[i];
              return (
                <div key={c.label} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative lg:pt-7`}>
                  <span className="hidden lg:block absolute left-1/2 top-0 h-7 w-[2px] bg-[#c9962c]" aria-hidden="true" />
                  <a href={`#child-${i + 1}`} className="group relative block h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_35%,#fff6dc_60%,#d9a520_100%)] shadow-[0_26px_46px_-28px_rgba(120,80,0,0.9)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.45),0_30px_50px_-26px_rgba(120,80,0,0.9)]">
                    <span className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white">
                      <span className="relative px-5 pt-6 pb-4 text-center">
                        <span className="relative mx-auto flex items-center justify-center w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#14183a] ring-4 ring-[#fdf3dc] shadow-md transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                          <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
                          <Icon size={24} aria-hidden="true" />
                        </span>
                        <span className="mt-3 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#c9962c]">{c.order}</span>
                        <span className="block text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#98141a] lining-nums" style={SERIF}>{c.value}</span>
                        <span className="block text-lg font-bold text-[#14183a]" style={SERIF}>{c.label}</span>
                        <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{c.text}</p>
                      </span>
                      <span className="relative mt-auto block aspect-[16/9] overflow-hidden">
                        <Image src={CHILD_PHOTOS[i]} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className={`object-cover ${CHILD_FOCUS[i]} transition-transform duration-700 group-hover:scale-110 [mask-image:linear-gradient(180deg,transparent_0%,#000_14%)]`} />
                      </span>
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* First child: colleges, with a student photo */}
        <div id="child-1" className="relative mt-10 lg:mt-16 scroll-mt-32">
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
                  <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033435/first-child-18-colleges-v2_p3uung.webp" alt="A smiling ACHARIYA student" fill sizes="360px" className="object-cover scale-[1.05]" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Second child: a full-width navy band. The campus building fills the bottom-left, the heading sits over its sky,
            and the cards sit to the right. Gold ribbons, stars and sparks give it the same finish as the other chapters. */}
        <div id="child-2" className="relative mt-10 lg:mt-16 scroll-mt-32 overflow-hidden bg-[radial-gradient(ellipse_at_70%_0%,#3a2f86_0%,#232067_45%,#15134a_100%)] text-white">
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
          <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
          {/* Premium finish: gold corner ribbons, drifting sparks and twinkling stars */}
          <CornerRibbon className="top-0 right-0 -scale-x-100" delay={-1} />
          <CornerRibbon className="bottom-0 right-0 -scale-100" delay={-4} />
          {[[42, 18, 0], [58, 78, 0.9], [74, 12, 1.7], [90, 50, 0.4], [50, 50, 2.3]].map(([x, y, d]) => (
            <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="pointer-events-none absolute w-4 h-4" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
              <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#f0cf7a" />
            </svg>
          ))}
          {[38, 55, 70, 86].map((x, i) => (
            <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.7}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
          ))}

          {/* Campus building: anchored to the bottom-left edge, big enough to read, melting into the navy on its top and right */}
          <div className="aw-float pointer-events-none absolute left-0 bottom-0 hidden lg:block w-[31%] max-w-[620px] aspect-[1000/766] [mask-image:linear-gradient(90deg,#000_55%,transparent_100%),linear-gradient(180deg,transparent_0%,#000_42%)] [mask-composite:intersect]" aria-hidden="true">
            <Image src={schoolsCampus} alt="" fill sizes="31vw" className="object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,19,74,0.75)_0%,rgba(21,19,74,0.25)_40%,rgba(21,19,74,0)_65%)]" />
          </div>

          <div className="relative grid lg:grid-cols-[22%_minmax(0,1fr)] gap-x-8 gap-y-3 py-8 sm:py-9 px-5 sm:px-8 lg:pl-[30%] lg:pr-10 xl:pr-16 2xl:pr-24">
            {/* Heading over the sky of the photo */}
            <Reveal className="lg:pr-2">
              <h3 className="font-bold text-2xl sm:text-[1.7rem] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]" style={SERIF}>Second Child <span className="text-[#f0cf7a]">— 101 Schools</span></h3>
              <p className="mt-2.5 text-[13.5px] text-white/90 leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">Grown through four relationship models (Owned, Powered, Partnered and Parented) across Puducherry, Karaikal, Villupuram, Chennai, Erode, Coimbatore, Trichy and beyond.</p>
              <span className="mt-3 block h-[2px] w-16 bg-gradient-to-r from-[#f0cf7a] to-transparent" aria-hidden="true" />
            </Reveal>

            {/* Brand counts: short glass cards with a gold edge, the number counting up */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-start">
              {SCHOOL_BRANDS.map((s, i) => (
                <div key={s.name} style={enterDelay(i, 5)} className={`${enter(i, 5)} relative`}>
                  <div className="group relative overflow-hidden rounded-xl p-[1px] bg-[linear-gradient(160deg,#f6dc8f_0%,rgba(232,196,106,0.35)_40%,rgba(232,196,106,0.15)_100%)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.4)]">
                    <div className="relative h-full rounded-[11px] bg-[linear-gradient(160deg,rgba(60,52,140,0.9)_0%,rgba(28,26,90,0.95)_100%)] px-3.5 pt-3 pb-3.5 backdrop-blur-[2px]">
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
                      <span className="block text-2xl sm:text-3xl font-bold leading-none text-[#f0cf7a] lining-nums drop-shadow-[0_0_10px_rgba(240,207,122,0.45)]" style={SERIF}><CountUp value={s.count} /></span>
                      <span className="mt-1.5 block text-[13px] font-bold leading-snug">{s.name}</span>
                      <p className="mt-1 text-[10.5px] text-white/75 leading-snug">{s.where}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Relationship models: compact cream cards under the counts */}
            <div className="lg:col-start-2 grid md:grid-cols-3 gap-3">
              {SCHOOL_MODELS.map((m, i) => {
                const Icon = MODEL_ICONS[i];
                return (
                  <div key={m.model} style={enterDelay(i, 3)} className={`${enter(i, 3)} relative`}>
                    <div className="group relative flex h-full gap-3 overflow-hidden rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] px-4 py-3.5 text-[#14183a] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.7)] ring-1 ring-[#f0e2c0] transition-all duration-500 hover:-translate-y-1 hover:ring-[#e8b531]">
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#fff3c4]/70 to-transparent" style={{ animationDelay: `${1.5 + i}s` }} aria-hidden="true" />
                      <span className="relative shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14] shadow-[0_6px_14px_-4px_rgba(181,127,18,0.7)] transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div className="relative min-w-0">
                        <span className="block text-[12.5px] font-extrabold uppercase tracking-[0.03em] text-[#98141a]">{m.model}</span>
                        <ul className="mt-1.5 space-y-0.5">
                          {m.schools.map((s) => (
                            <li key={s} className="flex gap-1.5 text-[12px] leading-snug text-slate-700"><Check size={13} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Third child: companies on cream, with a photo at the foot of each sector card */}
        <div id="child-3" className="relative scroll-mt-32 overflow-hidden py-12 sm:py-14 bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)]">
          <div className="relative site-container grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.9fr)] gap-8 lg:gap-10 items-center">
            <Reveal>
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#c9962c]">The ACHARIYA Journey<span className="h-px w-12 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
              <h3 className="mt-3 font-bold text-3xl sm:text-4xl leading-tight text-[#14183a]" style={SERIF}>Third Child <span className="text-[#98141a]">— 67+ Companies in Eight Sectors</span></h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">Enterprise carrying ACHARIYA&apos;s values beyond education, operating from Pondicherry to Karaikal, Chennai, Trichy, Bangalore, Pune and Hyderabad.</p>
              <span className="mt-4 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#e8b531] to-[#c9962c]" aria-hidden="true" />
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {SECTORS.map((s, i) => {
                const Icon = SECTOR_ICONS[i];
                return (
                  <div key={s.sector} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative h-full`}>
                    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-[#ecdcb4] shadow-[0_22px_40px_-26px_rgba(120,80,0,0.9)] transition-all duration-500 hover:-translate-y-2 hover:ring-[#c9962c] hover:shadow-[0_0_28px_rgba(240,191,60,0.35),0_28px_48px_-26px_rgba(120,80,0,0.9)]">
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-[#fff3c4]/60 to-transparent" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                      <div className="flex-1 px-3 pt-5 pb-4 text-center">
                        <span className="relative mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#7a0f14_70%)] ring-2 ring-[#e8b531] text-[#f6dc8f] shadow-[0_8px_18px_-6px_rgba(122,15,20,0.7)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]">
                          <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <span className="mt-2.5 block text-base font-bold leading-tight text-[#98141a]">{s.sector}</span>
                        <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{s.items.join(", ")}</p>
                      </div>
                      <span className="relative mx-3 mb-3 block aspect-[4/3] overflow-hidden rounded-xl ring-2 ring-[#e8c46a] shadow-[0_10px_20px_-12px_rgba(120,80,0,0.8)]">
                        <Image src={SECTOR_PHOTOS[i]} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fourth child: initiatives on maroon, with gold swooshes */}
        <div id="child-4" className="relative scroll-mt-32 overflow-hidden py-12 sm:py-16 bg-[radial-gradient(ellipse_at_30%_0%,#b3262c_0%,#98141a_45%,#6e0c12_100%)] text-white">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-10" aria-hidden="true">
            <path d="M0 40C360 0 720 70 1080 30S1380 10 1440 20" fill="none" stroke="#f6dc8f" strokeWidth="2" strokeOpacity="0.8" />
          </svg>
          {/* Gold silk swooshes along the bottom */}
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 bottom-0 w-full h-40" fill="none" aria-hidden="true">
            <path d="M-20 200C300 60 700 230 1000 120S1300 40 1460 90" stroke="#f6dc8f" strokeOpacity="0.55" strokeWidth="3" />
            <path d="M-20 220C320 90 720 250 1020 150S1320 70 1460 120" stroke="#e8b531" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M-20 170C280 40 680 210 980 100S1280 20 1460 60" stroke="#fff1a0" strokeOpacity="0.25" strokeWidth="1" />
          </svg>
          {[20, 44, 62, 80, 92].map((x, i) => (
            <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f6dc8f] shadow-[0_0_8px_2px_rgba(246,220,143,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.6}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
          ))}
          <div className="relative site-container grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2.1fr)] gap-8 lg:gap-10 items-center">
            <Reveal>
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#f6dc8f]">The ACHARIYA Journey<span className="h-px w-12 bg-gradient-to-r from-[#f6dc8f] to-transparent" aria-hidden="true" /></span>
              <h3 className="mt-3 font-bold text-3xl sm:text-4xl leading-tight" style={SERIF}>Fourth Child <span className="text-[#f6dc8f]">— 302+ Initiatives</span></h3>
              <p className="mt-3 text-sm sm:text-[15px] text-white/85 leading-relaxed">The invisible curriculum, built across six domains: Basic, Enriching, Lifting, Progressive, Advanced and WOW.</p>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {INITIATIVES.map((it, i) => {
                const Icon = INIT_ICONS[i];
                return (
                  <div key={it.name} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative`}>
                    <div className="group relative h-full overflow-hidden rounded-2xl p-[1.5px] bg-[linear-gradient(160deg,#f6dc8f_0%,rgba(246,220,143,0.35)_45%,#e8b531_100%)] shadow-[0_22px_40px_-24px_rgba(0,0,0,0.8)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(246,220,143,0.45)]">
                      <div className="relative h-full rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#a3191f_0%,#7a0f14_100%)] px-4 pt-5 pb-5 text-center">
                        <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
                        <Icon className="mx-auto text-[#f6dc8f] transition-transform duration-500 group-hover:scale-110" size={28} strokeWidth={1.8} aria-hidden="true" />
                        <span className="mt-2 block text-2xl sm:text-3xl lg:text-4xl font-bold leading-none text-[#f6dc8f] lining-nums drop-shadow-[0_0_12px_rgba(246,220,143,0.45)]" style={SERIF}><CountUp value={it.count} /></span>
                        <span className="mt-2 block text-[13.5px] font-bold leading-snug">{it.name}</span>
                        <span className="mx-auto mt-2.5 block h-[2px] w-10 rounded-full bg-[#e8b531] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                        <p className="mt-2.5 text-[11.5px] text-white/80 leading-relaxed [overflow-wrap:anywhere]">{it.examples}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Credentials wall ── */}
      <section className="relative isolate overflow-hidden pt-12 lg:pt-20 bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_60%,#f8ecd4_100%)]">
        {/* Moving gold backdrop and red corners, as on Colleges, Schools and Awards */}
        <CreamDecor id="j25-honours-decor" bottom={false} className="-z-10" />
        <FlowArt id="j25-honours-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="compass" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="diya" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="brain" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Sparkles />
        {/* Gold silk lines */}
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 top-10 w-full h-80" fill="none" aria-hidden="true">
          <path d="M-20 380C280 220 620 420 960 260S1360 120 1460 180" stroke="#e8c46a" strokeOpacity="0.4" strokeWidth="2" />
          <path d="M-20 420C300 260 640 460 980 300S1380 160 1460 220" stroke="#e8c46a" strokeOpacity="0.22" strokeWidth="1.2" />
        </svg>
        {/* Faint campus on the right */}
        <div className="aw-float pointer-events-none absolute right-0 top-0 hidden xl:block w-[24%] aspect-[16/9] opacity-30 [mask-image:linear-gradient(90deg,transparent_0%,#000_40%),linear-gradient(180deg,#000_55%,transparent_100%)] [mask-composite:intersect]" aria-hidden="true">
          <Image src={campusPhoto} alt="" fill sizes="24vw" className="object-cover" />
        </div>

        <div className="relative site-container">
          {/* Heading between laurels */}
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#c9962c]">
              <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />Chapter 3<span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
            </span>
            <div className="mt-3 flex items-center justify-center gap-3 sm:gap-5">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="legacy-float w-8 sm:w-11 h-auto" aria-hidden="true" />
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase leading-tight bg-[linear-gradient(180deg,#b3262c_0%,#7a0f14_100%)] bg-clip-text text-transparent">The Credentials Wall</h2>
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="legacy-float w-9 sm:w-12 h-auto" style={{ animationDelay: "-2s" }} aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">Twenty-five years of recognition: everything earned by students, institutions and the founder himself.</p>
          </Reveal>

          {/* Headline numbers: cream cards with a gold medallion sitting on the top edge */}
          <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {HEADLINE.map((h, i) => (
              <div key={h.label} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative`}>
                <div className="group relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_30%,#fff6dc_55%,#d9a520_100%)] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.45)]">
                  <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[radial-gradient(ellipse_at_50%_0%,#fffdf6_0%,#ffffff_55%,#fdf6e6_100%)] px-3 pt-9 pb-5 text-center">
                    <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#fff3c4]/70 to-transparent" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                    <span className="relative block text-3xl sm:text-[2.5rem] font-bold leading-none lining-nums bg-[linear-gradient(180deg,#b3262c_0%,#7a0f14_100%)] bg-clip-text text-transparent" style={SERIF}><CountUp value={h.value} /></span>
                    <span className="relative mt-2 block text-xs sm:text-sm font-bold text-[#14183a] leading-snug">{h.label}</span>
                  </div>
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] ring-4 ring-[#fffaf0] shadow-[0_8px_18px_-6px_rgba(181,127,18,0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]" aria-hidden="true">
                    <Image src={rankingsImg(HEADLINE_ICONS[i])} alt="" width={144} height={108} className="h-7 w-auto" />
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-xs sm:text-sm text-slate-600">Of the 600+ world records, 222 are Guinness &amp; World Records earned through open and blindfolded activities. Students have also produced 310+ national achievements.</p>

          {/* Achievement pyramid in a maroon panel */}
          <Reveal className="mt-8 lg:mt-10">
            <div className="relative overflow-hidden rounded-[2rem] p-[2px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_35%,#a86a05_65%,#f6dc8f_100%)] shadow-[0_30px_60px_-30px_rgba(122,15,20,0.9)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#8a1218_45%,#5a0a10_100%)] px-4 sm:px-8 pt-8 pb-10 text-white">
                {/* Gold glow and swooshes */}
                <span className="rr-halo pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[70%] h-40 bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,191,60,0.45)_0%,transparent_65%)]" aria-hidden="true" />
                <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 bottom-0 w-full h-32" fill="none" aria-hidden="true">
                  <path d="M-20 170C300 60 700 200 1000 110S1300 30 1460 80" stroke="#f6dc8f" strokeOpacity="0.55" strokeWidth="2.5" />
                  <path d="M-20 190C320 90 720 220 1020 140S1320 60 1460 110" stroke="#e8b531" strokeOpacity="0.35" strokeWidth="1.3" />
                </svg>
                <h3 className="relative text-center font-bold text-2xl sm:text-3xl text-[#f6dc8f] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" style={SERIF}>The Achievement Pyramid</h3>
                <span className="relative mx-auto mt-3 block h-[2px] w-40 bg-gradient-to-r from-transparent via-[#f0cf7a] to-transparent" aria-hidden="true" />

                <ol className="relative mt-8 flex flex-col items-center gap-2.5">
                  {PYRAMID.map((p, i) => {
                    const Icon = PYRAMID_ICONS[i];
                    return (
                      <motion.li
                        key={p}
                        className="relative flex items-center"
                        style={{ width: `min(100%, ${46 + i * 7.5}%)` }}
                        initial={{ opacity: 0, scaleX: 0.6 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                      >
                        {i === 0 && (
                          <>
                            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="aw-sway absolute -left-9 sm:-left-12 top-1/2 -translate-y-1/2 w-6 sm:w-9 h-auto" aria-hidden="true" />
                            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="aw-sway absolute -right-9 sm:-right-12 top-1/2 -translate-y-1/2 w-7 sm:w-10 h-auto" aria-hidden="true" />
                          </>
                        )}
                        <div className={`group flex w-full items-center gap-3 rounded-full pl-1.5 pr-5 py-1.5 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:scale-[1.02] ${i === 0 ? "bg-[linear-gradient(90deg,#fff3b0_0%,#f0c94a_50%,#e8b531_100%)]" : "bg-[linear-gradient(90deg,#fffdf6_0%,#fff7e6_100%)]"}`}>
                          <span className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#6e0c12_70%)] ring-2 ring-[#f0cf7a] text-sm font-bold text-[#f6dc8f]">{String.fromCharCode(65 + i)}</span>
                          <Icon size={18} className="shrink-0 text-[#b57f12]" aria-hidden="true" />
                          <span className="flex-1 text-center text-[13px] sm:text-[15px] font-bold text-[#14183a]">{p}</span>
                        </div>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Personal recognition and campus spotlight */}
          <div className="mt-8 grid lg:grid-cols-2 gap-6 pb-10 sm:pb-12">
            <Reveal from="left">
              <div className="relative h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,#e8c46a_35%,#fff6dc_60%,#d9a520_100%)] shadow-[0_26px_50px_-30px_rgba(120,80,0,0.9)]">
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_50%_0%,#fffdf6_0%,#ffffff_60%,#fdf6e6_100%)] p-6 sm:p-8 text-[#14183a]">
                  <span className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14] shadow-md"><Award size={22} aria-hidden="true" /></span>
                    <h3 className="font-bold text-xl sm:text-2xl" style={SERIF}>Personal Recognition — <span className="text-[#98141a]">Dr. J. Arawindhan</span></h3>
                  </span>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-3">
                    {PERSONAL_AWARDS.map((aw) => (
                      <li key={aw} className="flex gap-2 text-sm font-semibold"><Star size={16} className="mt-0.5 shrink-0 fill-[#e8b531] text-[#e8b531]" aria-hidden="true" />{aw}</li>
                    ))}
                  </ul>
                  {/* His own website, opened in a new tab */}
                  <div className="mt-6 text-center">
                    <a href="https://arawindhan.com" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_14px_26px_-12px_rgba(122,15,20,0.9)] transition-all hover:-translate-y-0.5">
                      <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                      <Globe2 size={17} className="relative text-[#f6d77a]" aria-hidden="true" />
                      <span className="relative">Visit arawindhan.com</span>
                      <ArrowRight size={16} className="relative transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                  <span className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
                    <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9962c]" />
                    <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="aw-sway w-4 h-auto" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#e8b531]" />
                    <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="aw-sway w-[18px] h-auto" />
                    <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9962c]" />
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <div className="relative h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,rgba(232,196,106,0.5)_40%,#e8b531_100%)] shadow-[0_26px_50px_-30px_rgba(20,24,58,0.9)]">
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_30%_0%,#2a3270_0%,#14183a_55%,#0e1130_100%)] p-6 sm:p-8 text-white">
                  {/* Star trophy glowing in the corner: the star turns gently, light sweeps across it, sparkles twinkle */}
                  <span className="pointer-events-none absolute -right-2 -bottom-4 w-44 h-48" aria-hidden="true">
                    <span className="rr-halo absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.5)_0%,transparent_65%)] blur-md" />
                    <StarTrophy className="legacy-float absolute inset-0 m-auto h-40 w-auto drop-shadow-[0_0_18px_rgba(240,191,60,0.7)]" />
                    {[[14, 18, 0], [82, 12, 0.9], [8, 70, 1.6], [88, 60, 0.5]].map(([x, y, d]) => (
                      <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="absolute w-4 h-4" style={{ left: `${x}%`, top: `${y}%` }}>
                        <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#fff1a0" />
                      </svg>
                    ))}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#f0cf7a]">Campus Spotlight</span>
                  <h3 className="mt-1 font-bold text-xl sm:text-2xl" style={SERIF}>Achariya Bala Siksha Mandir, Thengaithittu</h3>
                  <p className="mt-2 text-sm text-white/70">One campus, closely reported, shows how the group-wide credentials reach a classroom.</p>
                  <ul className="relative mt-4 space-y-2.5 lg:pr-32">
                    {SPOTLIGHT.map((s) => (
                      <li key={s} className="flex gap-2 text-sm text-white/90"><span className="mt-0.5 shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-[#e8b531] text-[#14183a]"><Check size={11} strokeWidth={3} aria-hidden="true" /></span>{s}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs italic text-white/50">These figures are specific to the Thengaithittu campus, not the whole network.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </section>

      {/* ── 4. Beyond borders & 5. System ── */}
      <section className="relative isolate overflow-hidden pt-6 lg:pt-8 pb-8 lg:pb-14 bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_60%,#f8ecd4_100%)]">
        {/* Moving gold backdrop, as on Colleges, Schools and Awards */}
        <FlowArt id="j25-world-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="tree" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="notes" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="pencil" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="laptop" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Sparkles />

        {/* Golden world map from the design, rising from the bottom-left with its pins and plane */}
        <div className="aw-float pointer-events-none absolute left-0 bottom-6 sm:bottom-10 hidden lg:block w-[42%] max-w-[720px] aspect-[1514/418]" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033436/journey-globe-v2_yy5qqj.webp" alt="" fill sizes="44vw" className="object-contain object-bottom" />
        </div>

        <div className="relative site-container grid lg:grid-cols-2 gap-12 lg:gap-14 lg:pb-24">
          {/* Chapter 4 */}
          <div className="relative">
            <Reveal>
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#c9962c]">The ACHARIYA Journey<span className="h-px w-12 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">Beyond <span className="text-[#98141a]">Borders</span></h2>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">The journey that began with one conviction now reaches learners and educators well outside India.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-5 flex flex-wrap gap-2">
                {COUNTRIES.map((c, i) => (
                  <span key={c} className="group inline-flex items-center gap-1.5 rounded-full bg-[#14183a] pl-1 pr-3 py-1 text-[11px] font-bold text-white ring-1 ring-[#e8b531]/60 transition-all hover:-translate-y-0.5 hover:ring-[#f6dc8f]">
                    <span className="block w-5 h-5 rounded-full ring-1 ring-white/70 shadow-sm" style={{ background: FLAGS[c] ?? "#e8b531", animationDelay: `${i * 40}ms` }} aria-hidden="true" />
                    {c}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-2.5">
                {BORDERS.map((bd, i) => {
                  const Icon = BORDER_ICONS[i];
                  return (
                    <li key={bd} className="group flex items-center gap-3 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] ring-1 ring-[#f0e2c0] px-3.5 py-2.5 text-[13px] text-slate-700 shadow-[0_12px_24px_-18px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#c9962c]">
                      <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14] shadow-md transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110"><Icon size={17} aria-hidden="true" /></span>
                      {bd}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          {/* Chapter 5 */}
          <div>
            <Reveal>
              <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#c9962c]">The ACHARIYA Journey<span className="h-px w-12 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">The System <span className="text-[#98141a]">Behind the Scale</span></h2>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">A family this large stays consistent only through a deliberate governance chain: the machinery that turns one founder&apos;s conviction into the same standard on every campus.</p>
            </Reveal>
            <ol className="mt-6 space-y-2.5">
              {CHAIN.map((c, i) => {
                const Icon = CHAIN_ICONS[i];
                return (
                  <div key={c.step} style={enterDelay(i, 1)} className={`${enter(i, 1)} relative`}>
                    <li className="group flex items-center gap-3">
                      <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] font-bold text-[#14183a] shadow-md transition-transform duration-500 group-hover:scale-110">{i + 1}</span>
                      <span className="relative flex-1 flex items-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1c2258_0%,#14183a_100%)] ring-1 ring-[#e8b531]/50 pl-2.5 pr-5 py-2 text-white shadow-[0_12px_24px_-16px_rgba(20,24,58,0.9)] transition-all duration-300 group-hover:ring-[#f6dc8f]">
                        <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.1}s` }} aria-hidden="true" />
                        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#e8b531]/20 text-[#f6dc8f]"><Icon size={15} aria-hidden="true" /></span>
                        <span className="font-bold text-[#f0cf7a]">{c.step}</span>
                        <span className="ml-auto flex items-center gap-3 text-xs text-white/80"><span className="h-4 w-px bg-white/30" aria-hidden="true" />{c.by}</span>
                      </span>
                    </li>
                  </div>
                );
              })}
            </ol>
            <Reveal delay={0.2}>
              <p className="mt-5 text-[13px] text-slate-600 leading-relaxed">This runs across six engines, with every business unit reviewed monthly and every campus tracked on a weekly achievement ladder from Zonal to International:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ENGINES.map((e, i) => {
                  const Icon = ENGINE_ICONS[i];
                  return (
                    <span key={e} className="inline-flex items-center gap-1.5 rounded-full bg-white ring-1 ring-[#c9962c] px-3 py-1.5 text-xs font-bold text-[#98141a] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#fff7e6]">
                      <Icon size={14} className="text-[#c9962c]" aria-hidden="true" />{e}
                    </span>
                  );
                })}
              </div>
              <blockquote className="mt-5 rounded-2xl border-l-4 border-[#c9962c] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] ring-1 ring-[#f0e2c0] px-5 py-4 text-lg italic text-[#98141a] shadow-[0_14px_28px_-20px_rgba(120,80,0,0.8)]" style={SERIF}>
                &ldquo;For doing repair work, we need to do prepare work.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Gold wave into the dark closing chapter */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-20" aria-hidden="true">
          <path d="M0 70C300 20 620 120 940 80S1300 30 1440 50V120H0Z" fill="url(#journey-gold)" />
          <path d="M0 88C300 40 620 138 940 98S1300 50 1440 70V120H0Z" fill="#1d1a4f" />
        </svg>
      </section>

      {/* ── 6. Shambala & the next chapter ── */}
      <section className="relative overflow-hidden pt-8 lg:pt-14 pb-8 bg-[radial-gradient(ellipse_at_50%_0%,#2f2a7a_0%,#1d1a4f_45%,#120f36_100%)] text-white">
        {/* Gold silk swooshes */}
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 bottom-0 w-full h-56" fill="none" aria-hidden="true">
          <path d="M-20 250C300 120 700 280 1000 170S1300 60 1460 120" stroke="#f6dc8f" strokeOpacity="0.5" strokeWidth="2.5" />
          <path d="M-20 280C320 150 720 300 1020 200S1320 90 1460 150" stroke="#e8b531" strokeOpacity="0.3" strokeWidth="1.3" />
        </svg>
        {[12, 30, 48, 66, 84].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f6dc8f] shadow-[0_0_8px_2px_rgba(246,220,143,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.6}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}

        <div className="relative site-container grid lg:grid-cols-2 gap-6">
          {/* Shambala */}
          <Reveal from="left">
            <div className="relative h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f6dc8f_0%,rgba(232,196,106,0.4)_40%,#e8b531_100%)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_30%_0%,#2a3270_0%,#14183a_55%,#0e1130_100%)]">
                <span className="legacy-float absolute right-5 top-5 flex items-center justify-center w-14 h-14 rounded-full" aria-hidden="true">
                  <span className="rr-halo absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.5)_0%,transparent_70%)] blur-sm" />
                  <span className="cv-spin absolute inset-0 rounded-full border border-dashed border-[#f0cf7a]/70" style={{ animationDuration: "30s" }} />
                  <span className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14] shadow-[0_8px_18px_-6px_rgba(240,191,60,0.9)]"><Flower2 size={22} strokeWidth={1.8} /></span>
                </span>
                <div className="p-6 sm:p-8">
                  <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#f0cf7a]">Chapter 6</span>
                  <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold uppercase leading-tight pr-16">Shambala — <span className="text-[#f0cf7a]">The Inner Journey</span></h2>
                  <p className="mt-4 text-sm sm:text-[15px] text-white/85 leading-relaxed">Alongside the outward growth runs a quieter thread: Shambala gatherings, held every year since 2012, building through Pournami gatherings and mala practice toward Maha Shambala, ACHARIYA&apos;s flagship event in Puducherry each December.</p>
                  <p className="mt-4 flex items-start gap-3 rounded-xl bg-[#14183a]/80 ring-1 ring-[#e3b64a]/60 px-4 py-3 text-sm text-[#f6dc8f]">
                    <Calendar size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    Maha Shambala 2026 takes place on 21 December 2026 in Puducherry, the latest chapter in a practice thirteen years in the making.
                  </p>
                </div>
                <span className="relative mt-auto block h-40 sm:h-48 overflow-hidden">
                  <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp" alt="Maha Shambala gathering, a crowd holding candles at night" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-[50%_60%] [mask-image:linear-gradient(180deg,transparent_0%,#000_45%)]" />
                </span>
              </div>
            </div>
          </Reveal>

          {/* Future Ready 2035 */}
          <Reveal from="right" delay={0.1}>
            <div className="relative h-full rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#fff6c4_0%,#e8b531_40%,#a86a05_70%,#f6dc8f_100%)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(180deg,#fffaf0_0%,#fdf3dc_100%)] text-[#14183a]">
                <span className="legacy-float absolute right-5 top-5 flex items-center justify-center w-14 h-14 rounded-full" style={{ animationDelay: "-2s" }} aria-hidden="true">
                  <span className="rr-halo absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.45)_0%,transparent_70%)] blur-sm" />
                  <span className="cv-spin absolute inset-0 rounded-full border border-dashed border-[#c9962c]/70" style={{ animationDuration: "30s", animationDirection: "reverse" }} />
                  <span className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#7a0f14_70%)] ring-2 ring-[#e8b531] text-[#f6dc8f] shadow-[0_8px_18px_-6px_rgba(122,15,20,0.8)]"><Mountain size={22} strokeWidth={1.8} /></span>
                </span>
                <div className="p-6 sm:p-8">
                  <span className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#98141a]">The Next Chapter<span className="h-px w-10 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
                  <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold uppercase leading-tight pr-16">Future <span className="text-[#98141a]">Ready 2035</span></h2>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">Twenty-five years brought one conviction to 400+ institutions, companies and initiatives, and 540+ national awards and accolades. The journey continues into Future Ready 2035, including a commitment to build a minimum of 100 age-appropriate real-life simulators per class, from Pre-KG to Grade 12, across the entire ACHARIYA network.</p>
                  <p className="mt-5 text-xl sm:text-2xl italic font-bold text-[#98141a]" style={SERIF}>From a little more, to a Lot more — the journey goes on.</p>
                </div>
                <span className="relative mt-auto block h-40 sm:h-48 overflow-hidden">
                  <Image src={goldenCampus} alt="The ACHARIYA campus at golden hour" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-[50%_40%] [mask-image:linear-gradient(180deg,transparent_0%,#000_45%)]" />
                </span>
              </div>
            </div>
          </Reveal>
        </div>
        <p className="relative site-container mt-8 lg:mt-10 text-center text-xs text-white/50">
          All frameworks, programmes and terminology herein are conceived by Dr. J. Arawindhan and are the intellectual property of the ACHARIYA Group. © Dr. J. Arawindhan. All rights reserved.
        </p>
      </section>
    </MotionConfig>
  );
}
