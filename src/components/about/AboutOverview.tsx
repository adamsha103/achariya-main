import React from "react";
import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Building2,
  CalendarDays,
  Dumbbell,
  Flag,
  Globe,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Landmark,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  Users,
  Rocket,
  PartyPopper,
} from "lucide-react";
import AboutStory from "@/components/about/AboutStory";
import AchievementStats from "@/components/about/AchievementStats";
import { LegacyTimeline } from "@/components/about/LegacySections";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import CountUp from "@/components/awards/CountUp";
import SparklesBg from "@/components/awards/Sparkles";
import Reveal from "@/components/ui/Reveal";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const TOPICS = [
  {
    icon: BookOpen,
    title: "Learning for Every Stage",
    text: "ICSE, CBSE and State Board schools and career-focused colleges in Arts & Science, Engineering and Hotel Management.",
    href: "/#find-campuses",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033197/02A_What_Makes_ACHARIYA_Unique_cvbqol.webp",
    position: "object-[50%_30%]",
  },
  {
    icon: Layers,
    title: "A Curriculum Built Around the Child",
    text: "Dasavadani curriculum that integrates academics, leadership, creativity, physical development and life skills.",
    href: "/academics/curriculum",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033199/02B_What_Makes_ACHARIYA_Unique_gbjvd2.webp",
    position: "object-top",
  },
  {
    icon: Users,
    title: "Learning Together with Parents",
    text: "WOW Parenting Programme has engaged and empowered 10,000+ parents, strengthening home-school learning.",
    href: "#programmes",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033202/02C_What_Makes_ACHARIYA_Unique_jhgdt7.webp",
    position: "object-[50%_25%]",
  },
  {
    icon: Globe,
    title: "Learning Beyond Borders",
    text: "Heguru early learning with 9 centres and 21 more partnerships, and global collaborations with Finland, UK, Japan and France (Indo-French exchange).",
    href: "#global",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033204/02D_What_Makes_ACHARIYA_Unique_w3pdfa.webp",
    position: "object-[50%_20%]",
  },
  {
    icon: Trophy,
    title: "A Culture of Excellence",
    text: "Our students have earned 600+ world records, 300+ national championships and 1,000+ state-level titles.",
    href: "/awards",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033205/02E_What_Makes_ACHARIYA_Unique_ublhvj.webp",
    position: "object-[50%_20%]",
  },
  {
    icon: Rocket,
    title: "The Journey Ahead",
    text: "From Shambala and Maha Shambala towards Future Ready 2035, with real-life learning simulators for every class, from Pre-KG to Grade 12.",
    href: "#future-ready",
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033206/02F_What_Makes_ACHARIYA_Unique_whplu5.webp",
    position: "object-[50%_20%]",
  },
];

const AT_A_GLANCE = [
  { icon: Building2, value: "25+", label: "Years of Excellence" },
  { icon: Layers, value: "43", label: "Schools" },
  { icon: UserRound, value: "12,000+", label: "Students" },
  { icon: Users, value: "1,000+", label: "Educators & Professionals" },
];

const JOURNEY = [
  { when: "2000", icon: Flag, desc: "The ACHARIYA journey begins." },
  { when: "2010", icon: Landmark, desc: "Expansion into multiple institutions, reaching more learners across regions." },
  { when: "2015", icon: Users, desc: "Programmes like WOW Parenting and Heguru strengthen our holistic ecosystem." },
  { when: "2020", icon: Trophy, desc: "Landmark achievements with world records, national and state-level titles." },
  { when: "2035", icon: Rocket, desc: "Towards Future Ready 2035 with real-life learning simulators for every class." },
];

const VALUES_LEFT = [
  { icon: GraduationCap, label: "Academic Excellence", color: "#0ea5e9" },
  { icon: ShieldCheck, label: "Character & Values", color: "#16a34a" },
  { icon: Lightbulb, label: "Creativity & Innovation", color: "#84cc16" },
  { icon: Dumbbell, label: "Physical Wellbeing", color: "#c026d3" },
];

const VALUES_RIGHT = [
  { icon: Brain, label: "Multiple Intelligences", color: "#98141a" },
  { icon: Users, label: "Leadership", color: "#f97316" },
  { icon: HandHeart, label: "Social Responsibility", color: "#7c3aed" },
  { icon: BookOpen, label: "Lifelong Learning", color: "#f59e0b" },
];

// Pixel offsets of each circle from the centre, top to bottom; both sides mirror these
const ARC_SPOTS = [
  { x: 160, y: -120 },
  { x: 210, y: -40 },
  { x: 210, y: 40 },
  { x: 160, y: 120 },
];

const VALUE_SHINE = "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.5), rgba(255,255,255,0) 55%), linear-gradient(160deg, rgba(255,255,255,0.12), rgba(0,0,0,0.18))";

function FlagFinland({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 11" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="18" height="11" fill="#fff" />
      <path d="M0 4h18v3H0zM5 0h3v11H5z" fill="#003580" />
    </svg>
  );
}

function FlagUK({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" strokeWidth="2.4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

function FlagJapan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="18" height="12" fill="#fff" />
      <circle cx="9" cy="6" r="3.6" fill="#bc002d" />
    </svg>
  );
}

function FlagFrance({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="6" height="12" fill="#002395" />
      <rect x="6" width="6" height="12" fill="#fff" />
      <rect x="12" width="6" height="12" fill="#ed2939" />
    </svg>
  );
}

const PARTNER_COUNTRIES = [
  { flag: FlagFinland, name: "Finland", note: "Collaboration" },
  { flag: FlagUK, name: "United Kingdom", note: "Partnership" },
  { flag: FlagJapan, name: "Japan", note: "Early Learning (Heguru)" },
  { flag: FlagFrance, name: "France", note: "Indo-French Exchange" },
];

// Whole numbers only, so server and client render the same markup
const LAUREL = Array.from({ length: 9 }, (_, k) => {
  const deg = 228 - k * 14;
  const a = (deg * Math.PI) / 180;
  return { x: Math.round(130 + 108 * Math.cos(a)), y: Math.round(100 - 92 * Math.sin(a)), rot: 180 - deg };
});
const BAND_SPARKS = [[4, 30], [9, 75], [15, 12], [30, 92], [44, 8], [58, 94], [72, 7], [85, 93], [93, 20], [97, 70]];

function GoldTrophy() {
  return (
    <svg viewBox="0 0 260 220" className="w-52 sm:w-60 lg:w-64 drop-shadow-[0_18px_22px_rgba(0,0,0,0.5)]" aria-hidden="true">
      <defs>
        <linearGradient id="about-trophy-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.45" stopColor="#f4c430" />
          <stop offset="1" stopColor="#a86c06" />
        </linearGradient>
      </defs>
      {LAUREL.map((leaf) => (
        <g key={leaf.x + "-" + leaf.y}>
          <ellipse cx={leaf.x} cy={leaf.y} rx="7" ry="14" fill="url(#about-trophy-gold)" transform={`rotate(${leaf.rot} ${leaf.x} ${leaf.y})`} />
          <ellipse cx={260 - leaf.x} cy={leaf.y} rx="7" ry="14" fill="url(#about-trophy-gold)" transform={`rotate(${-leaf.rot} ${260 - leaf.x} ${leaf.y})`} />
        </g>
      ))}
      <path d="M92 34H68c0 30 12 48 34 52" fill="none" stroke="url(#about-trophy-gold)" strokeWidth="8" strokeLinecap="round" />
      <path d="M168 34h24c0 30-12 48-34 52" fill="none" stroke="url(#about-trophy-gold)" strokeWidth="8" strokeLinecap="round" />
      <path d="M88 18h84v48c0 30-18 50-42 50S88 96 88 66z" fill="url(#about-trophy-gold)" />
      <path d="M101 28v38c0 16 7 28 17 34-14-3-22-17-22-34V28z" fill="#fff6c7" opacity="0.7" />
      <circle cx="130" cy="58" r="17" fill="#fff6c7" opacity="0.28" />
      <path d="M130 40l5.5 11.500 12.500 1.800-9 8.800 2.100 12.500-11.100-5.900-11.100 5.900 2.100-12.500-9-8.800 12.500-1.800z" fill="#fff6c7" />
      <path d="M122 114h16v30h-16z" fill="url(#about-trophy-gold)" />
      <path d="M102 144h56l6 18H96z" fill="url(#about-trophy-gold)" />
      <rect x="78" y="162" width="104" height="22" rx="4" fill="#3a0a0d" />
      <rect x="84" y="168" width="92" height="3" rx="1.500" fill="#fad000" opacity="0.5" />
    </svg>
  );
}

// Round white arrow with a gold ring, used on the dark feature cards
function ArrowRing() {
  return (
    <span className="absolute right-5 bottom-5 w-10 h-10 rounded-full bg-white ring-2 ring-brand-gold text-brand-red flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
      <ArrowRight size={18} className="stroke-[2.5]" />
    </span>
  );
}

function GlowingPlant() {
  return (
    <svg className="pointer-events-none absolute right-0 top-0 h-full w-[58%]" viewBox="0 0 340 280" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="about-plant-glow">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="about-leaf" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.75" />
          <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <circle cx="180" cy="130" r="125" fill="url(#about-plant-glow)" />
      <ellipse cx="180" cy="232" rx="118" ry="24" stroke="#7dd3fc" strokeOpacity="0.35" />
      <ellipse cx="180" cy="232" rx="82" ry="16" stroke="#7dd3fc" strokeOpacity="0.55" />
      <ellipse cx="180" cy="232" rx="44" ry="8" fill="#7dd3fc" fillOpacity="0.55" />
      <g stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_8px_rgba(125,211,252,0.95)]">
        <path d="M180 232V128" strokeWidth="3" />
        <path d="M180 142C150 142 104 122 92 56c60-4 98 28 88 86z" fill="url(#about-leaf)" />
        <path d="M180 124c-4-52 34-88 96-86-6 62-50 92-96 86z" fill="url(#about-leaf)" />
        <path d="M180 142c-26-30-50-56-74-74M150 118l-2-24M128 92l-18 2" strokeWidth="1.200" />
        <path d="M180 124c26-30 50-54 80-72M214 90l-2-22M238 70l18 2" strokeWidth="1.200" />
      </g>
      {[[138, 62], [108, 110], [252, 112], [290, 66], [84, 172], [282, 180]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.500" fill="#bae6fd" />
      ))}
    </svg>
  );
}

function Eyebrow({ children, center = false, light = false }: { children: React.ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className={`h-[2px] w-8 rounded-full ${light ? "bg-brand-gold" : "bg-brand-red"}`} />
      <span className={`text-xs font-bold uppercase tracking-[0.15em] ${light ? "text-white" : "text-brand-red"}`}>{children}</span>
      {center && <span className={`h-[2px] w-8 rounded-full ${light ? "bg-brand-gold" : "bg-brand-red"}`} />}
    </div>
  );
}

// Open book turning its pages, with letters and numbers rising out of it
function TurningBook() {
  return (
    <svg className="w-full h-auto overflow-visible" viewBox="0 0 200 200" fill="none" stroke="#f0cf7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle className="cv-spin" style={{ transformBox: "view-box", transformOrigin: "100px 100px" }} cx="100" cy="100" r="96" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 8" />
      {[
        { x: 66, text: "A", delay: 0 },
        { x: 100, text: "1", delay: -1.5 },
        { x: 134, text: "B", delay: -3 },
        { x: 84, text: "2", delay: -4.5 },
      ].map((c) => (
        <text key={c.text} className="prog-rise" style={{ animationDelay: `${c.delay}s` }} x={c.x} y="92" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffe28a" stroke="none">
          {c.text}
        </text>
      ))}
      <path d="M100 96C82 84 56 84 34 90V150C56 144 82 144 100 156Z" fill="#f0cf7a" fillOpacity="0.14" />
      <path d="M100 96C118 84 144 84 166 90V150C144 144 118 144 100 156Z" fill="#f0cf7a" fillOpacity="0.14" />
      <path d="M46 104C60 101 76 102 88 108M46 118C60 115 76 116 88 122M46 132C60 129 76 130 88 136M154 104C140 101 124 102 112 108M154 118C140 115 124 116 112 122M154 132C140 129 124 130 112 136" strokeOpacity="0.7" strokeWidth="1.4" />
      {/* The page that turns over from right to left */}
      <path className="prog-page" d="M100 96C118 84 144 84 166 90V150C144 144 118 144 100 156Z" fill="#c9962c" fillOpacity="0.55" stroke="#fff0a8" />
      <path d="M100 96V156" />
    </svg>
  );
}

// Parent and child holding hands, with a heart beating above them
function ParentAndChild() {
  return (
    <svg className="w-full h-auto overflow-visible" viewBox="0 0 200 200" fill="none" stroke="#f0cf7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle className="cv-spin" style={{ transformBox: "view-box", transformOrigin: "100px 100px" }} cx="100" cy="100" r="96" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 8" />
      <path className="prog-heart" d="M104 66C84 52 82 32 95 31C100 31 104 35 104 39C104 35 108 31 113 31C126 32 124 52 104 66Z" fill="#ffe28a" stroke="#fff0a8" />
      <circle cx="74" cy="78" r="14" fill="#f0cf7a" fillOpacity="0.14" />
      <path d="M52 168V122C52 106 62 97 74 97C86 97 96 106 96 122V168Z" fill="#f0cf7a" fillOpacity="0.14" />
      <circle cx="134" cy="108" r="11" fill="#f0cf7a" fillOpacity="0.14" />
      <path d="M116 168V142C116 130 124 124 134 124C144 124 152 130 152 142V168Z" fill="#f0cf7a" fillOpacity="0.14" />
      {/* Joined hands */}
      <path d="M96 128C102 138 110 140 118 136" />
      <path d="M36 168H168" strokeOpacity="0.7" />
    </svg>
  );
}

function ProgrammeCard({
  href,
  icon: Icon,
  title,
  text,
  photo,
  photoPosition = "object-center",
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  text: string;
  photo: StaticImageData | string;
  photoPosition?: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_30px_50px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_38px_60px_-22px_rgba(0,0,0,0.85)]"
    >
      <span className="relative block aspect-[16/11] lg:aspect-[4/4.2] overflow-hidden rounded-[calc(1.5rem-2px)] bg-[#14183a] text-white">
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className={`object-cover ${photoPosition} transition-transform duration-700 group-hover:scale-110`} />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,48,0)_35%,rgba(14,17,48,0.8)_65%,rgba(14,17,48,0.97)_100%)]" aria-hidden="true" />
        {/* Gold medal in the top corner */}
        <span className="absolute top-4 left-4 w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-white text-[#14183a] shadow-[0_10px_18px_-8px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
          <Icon size={25} strokeWidth={1.8} />
        </span>
        <span className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5 sm:p-6">
          <span className="flex-1">
            <span className={`${pageSerif.className} block font-bold text-xl sm:text-2xl leading-tight`}>{title}</span>
            <span className="mt-2 block h-[2px] w-10 rounded-full bg-[#e8b531] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
            <span className="mt-2 block text-sm text-white/90 leading-snug">{text}</span>
          </span>
          <span className="w-10 h-10 shrink-0 rounded-full bg-[#f0cf7a] text-[#14183a] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={17} />
          </span>
        </span>
      </span>
    </Link>
  );
}

function LotusMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 44" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M32 4c-7 8-7 22 0 32 7-10 7-24 0-32z" />
      <path d="M32 36C25 28 19 22 12 20c0 9 8 17 20 16z" />
      <path d="M32 36c7-8 13-14 20-16 0 9-8 17-20 16z" />
      <path d="M12 26c-3 0-6 1-9 3 5 6 16 9 29 7" />
      <path d="M52 26c3 0 6 1 9 3-5 6-16 9-29 7" />
    </svg>
  );
}

function ValueCircle({ value, large = false, delay = 0 }: { value: (typeof VALUES_LEFT)[number]; large?: boolean; delay?: number }) {
  return (
    <span
      className={`legacy-float shrink-0 rounded-full text-white ring-4 ring-white shadow-[0_12px_22px_-8px_rgba(20,24,58,0.55)] flex items-center justify-center ${large ? "w-16 h-16" : "w-12 h-12"}`}
      style={{ backgroundColor: value.color, backgroundImage: VALUE_SHINE, animationDelay: `${delay}s` }}
    >
      <value.icon size={large ? 27 : 21} />
    </span>
  );
}

// Centre circle of the Core Values arc
function ValuesCentre({ className = "" }: { className?: string }) {
  return (
    <div className={`relative rounded-full bg-white ring-[3px] ring-brand-gold/70 shadow-[0_0_0_10px_rgba(250,208,0,0.12),0_24px_44px_-18px_rgba(122,15,20,0.45)] flex flex-col items-center justify-center text-center ${className}`}>
      <LotusMark className="w-14 lg:w-16 text-brand-red" />
      <span className="mt-1.5 font-heading font-black text-base lg:text-lg text-brand-red leading-tight">ACHARIYA</span>
      <span className="font-heading font-black text-sm lg:text-base text-[#14183a] leading-tight">CORE VALUES</span>
    </div>
  );
}

// About Us page content, following the "ACHARIYA World Class Education Journey" design.
export default function AboutOverview() {
  return (
    <>
      <AboutStory />

      {/* What makes ACHARIYA unique */}
      <section className="relative isolate overflow-hidden pt-2 lg:pt-4 pb-8 lg:pb-12">
        <FlowArt id="unique-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <SparklesBg />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={560} pace={1.5} />
          </div>
        ))}
        <div className="relative site-container">
          <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Our Approach</span>
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-3 text-center font-bold uppercase leading-tight tracking-wide text-[#14183a]`}>
            What Makes <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] bg-clip-text text-transparent`}>ACHARIYA Unique</span>
          </h2>
          </Reveal>
          <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {TOPICS.map((topic, i) => (
              // Gold frame around a photo and a navy or maroon panel, alternating like a checkerboard
              <div key={topic.title} style={enterDelay(i, 3)} className={`${enter(i, 3)} relative h-full`}>
              <Link
                href={topic.href}
                className="group block h-full rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_26px_46px_-26px_rgba(60,20,0,0.85)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_56px_-24px_rgba(120,80,0,0.9)]"
              >
                <span className={`relative h-full flex flex-col overflow-hidden rounded-[calc(1.5rem-2px)] text-white ${i % 2 ? "bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)]" : "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]"}`}>
                  <span className="relative block aspect-[16/9] overflow-hidden">
                    <Image
                      src={topic.photo}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-110 ${topic.position}`}
                    />
                    {/* Gold curve leading into the panel */}
                    <svg className={`absolute inset-x-0 -bottom-px w-full h-7 ${i % 2 ? "text-[#98141a]" : "text-[#1b2150]"}`} viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 8C90 28 210 28 300 6V28H0Z" fill="#e8b531" />
                      <path d="M0 13C90 32 210 32 300 11V28H0Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="relative flex-1 flex flex-col px-5 sm:px-6 pb-5 pt-1">
                    {/* Gold medal on the curve */}
                    <span className="absolute -top-9 right-5 w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-white text-[#14183a] shadow-[0_10px_18px_-8px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <topic.icon size={25} strokeWidth={1.8} />
                    </span>
                    <span className={`${pageSerif.className} block pr-14 font-bold text-xl leading-snug`}>{topic.title}</span>
                    <span className="mt-2 block h-[2px] w-10 rounded-full bg-[#e8b531] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                    <span className="mt-2.5 flex-1 flex items-end gap-3">
                      <span className="flex-1 self-start text-sm text-white/90 leading-relaxed">{topic.text}</span>
                      <span className="w-9 h-9 shrink-0 rounded-full bg-[#f0cf7a] text-[#14183a] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
              </div>
            ))}
          </div>
          <Reveal className="mt-8 sm:mt-10 mx-auto w-fit max-w-full">
          <div className="mx-auto w-fit max-w-full rounded-2xl sm:rounded-full p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_18px_32px_-18px_rgba(120,0,8,0.8)]">
            <p className={`${pageSerif.className} rounded-[calc(1rem-2px)] sm:rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] px-6 sm:px-10 py-3 text-center font-bold italic text-base sm:text-2xl text-white`}>
              From a little more, to a <span className={`${pageSerif.className} text-[#f0cf7a]`}>Lot more.</span> The journey goes on.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Group at a glance */}
      <section className="relative overflow-hidden py-8 lg:py-12 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={440} pace={1.3} />
          </div>
        ))}
        <div className="relative site-container">
          <Reveal>
          <span className="mb-3 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#e3b64a]" />
            <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
            <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#e3b64a]" />
          </span>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} text-center font-bold uppercase leading-tight tracking-wide`}>
            The Group <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}>at a Glance</span>
          </h2>
          </Reveal>
          <div className="mt-12 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-11 sm:gap-x-5">
            {AT_A_GLANCE.map((item, i) => (
              <div key={item.label} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative h-full`}>
              <div
                className="group relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-20px_rgba(232,181,49,0.45)]"
              >
                {/* Gold medal sitting on the top edge */}
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-[#14183a] text-[#14183a] shadow-[0_10px_18px_-8px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <item.icon size={25} strokeWidth={1.8} />
                </span>
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] px-3 pt-10 pb-6 text-center">
                  {/* Band of light that crosses on hover */}
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]" aria-hidden="true" />
                  <div className={`${pageSerif.className} relative font-bold text-3xl sm:text-[2.75rem] leading-none lining-nums bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}><CountUp value={item.value} /></div>
                  <span className="relative mx-auto mt-3 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <div className="relative mt-2.5 text-xs sm:text-sm font-medium text-white/90">{item.label}</div>
                </div>
              </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 25-year journey */}
      <section id="journey" className="relative isolate overflow-hidden pt-8 pb-8 lg:pt-8 lg:pb-12 scroll-mt-28">
        <FlowArt id="journey-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="badge" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="shield" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <SparklesBg />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={520} pace={1.5} />
          </div>
        ))}
        <div className="relative site-container">
          <Reveal>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Our Legacy</span>
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-3 text-center font-bold uppercase lining-nums leading-tight tracking-wide text-[#14183a]`}>
            Our 25-Year <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] bg-clip-text text-transparent`}>Journey</span>
          </h2>
          </Reveal>
          {/* Vertical on phones and tablets, horizontal from 1024px */}
          <ol className="relative mt-8 lg:mt-10 grid gap-5 lg:grid-cols-5 lg:gap-4">
            {/* Gold line through the medals */}
            <span className="absolute left-[27px] top-2 bottom-2 w-[3px] bg-gradient-to-b from-[#f0cf7a] via-[#c9962c] to-[#98141a] lg:left-[10%] lg:right-[10%] lg:top-[31px] lg:bottom-auto lg:w-auto lg:h-[3px] lg:bg-gradient-to-r" aria-hidden="true" />
            {JOURNEY.map((step, i) => {
              const last = i === JOURNEY.length - 1;
              return (
                <li key={step.when} style={enterDelay(i, 5)} className={`${enter(i, 5)} group relative flex gap-4 lg:flex-col lg:gap-0 lg:items-center lg:text-center`}>
                  <span className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 shrink-0">
                    <span className="legacy-pulse absolute inset-0 rounded-full" style={{ animationDelay: `${i * 0.8}s` }} aria-hidden="true" />
                    <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-[3px] ring-white text-[#14183a] shadow-[0_12px_22px_-8px_rgba(120,75,0,0.8)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <step.icon size={25} strokeWidth={1.8} />
                    </span>
                  </span>
                  {/* Stem joining the medal to its card */}
                  <span className="hidden lg:block h-5 w-[2px] bg-[#c9962c]" aria-hidden="true" />
                  <div className="flex-1 w-full rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1">
                    <div className={`h-full rounded-[calc(1rem-1.5px)] px-4 py-4 ${last ? "bg-[radial-gradient(ellipse_at_30%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] text-white" : "bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)]"}`}>
                      <span className={`${pageSerif.className} block font-bold text-2xl sm:text-3xl leading-tight lining-nums ${last ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>{step.when}</span>
                      <span className="mt-1.5 lg:mx-auto block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                      <p className={`mt-2 text-sm leading-relaxed ${last ? "text-white/90" : "text-slate-600"}`}>{step.desc}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* A Legacy in Action */}
      <div className={`founder-page ${pageSerif.variable}`}>
        <LegacyTimeline />
      </div>

      {/* Programmes and initiatives */}
      <section id="programmes" className="relative overflow-hidden py-8 lg:py-12 text-white bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] scroll-mt-28">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        {/* Very wide screens: the curriculum on the left and parenting on the right */}
        <div className="hidden min-[1650px]:block pointer-events-none absolute top-1/2 -translate-y-1/2 left-[64px] w-[min(calc((100%-var(--site-width))/2-84px),220px)]" aria-hidden="true">
          <TurningBook />
        </div>
        <div className="hidden min-[1650px]:block pointer-events-none absolute top-1/2 -translate-y-1/2 right-5 w-[min(calc((100%-var(--site-width))/2-40px),220px)]" aria-hidden="true">
          <ParentAndChild />
        </div>
        <div className="relative site-container">
          <Reveal>
          <span className="mb-3 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#f0cf7a]" />
            <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
            <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#f0cf7a]" />
          </span>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} text-center font-bold uppercase leading-tight tracking-wide`}>
            Our <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}>Programmes &amp; Initiatives</span>
          </h2>
          <p className="mt-3 text-center text-sm sm:text-base font-medium text-white/90">
            A comprehensive ecosystem that nurtures academic excellence, life skills and future readiness.
          </p>
          </Reveal>
          <div className="mt-9 sm:mt-10 grid lg:grid-cols-3 gap-5 sm:gap-6">
            <Reveal from="left" className="h-full">
            <ProgrammeCard
              href="/academics/curriculum"
              icon={BookOpen}
              title="Dasavadani Curriculum"
              text="Multiple-intelligence-based holistic learning."
              photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033206/03A_Our_Programmes_Initiatives_hobf9t.webp"
              photoPosition="object-[50%_20%]"
            />
            </Reveal>
            <Reveal delay={0.1} className="h-full">
            <ProgrammeCard
              href="/contact"
              icon={HeartHandshake}
              title="WOW Parenting Programme"
              text="10,000+ parents empowered for better learning outcomes."
              photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033208/03B_Our_Programmes_Initiatives_usmdgj.webp"
              photoPosition="object-[60%_30%]"
            />
            </Reveal>
            <Reveal from="right" delay={0.2} className="h-full">
            <ProgrammeCard
              href="/academics/methods-and-learning-styles"
              icon={Sparkles}
              title="WOW Schooling"
              text="Wellbeing-focused, joyful learning."
              photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033210/03C_Our_Programmes_Initiatives_hqgpjs.webp"
              photoPosition="object-[50%_25%]"
            />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="relative isolate overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-12">
        <FlowArt id="values-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="compass" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="diya" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="brain" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <SparklesBg />
        <div className="relative site-container grid xl:grid-cols-[1fr_3fr] gap-8 xl:gap-10 items-center">
          <Reveal from="left">
            <Eyebrow>The ACHARIYA Way</Eyebrow>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-heading font-black uppercase leading-tight tracking-tight text-[#14183a]">
              ACHARIYA <span className="block text-brand-red">Core Values</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              The values that guide our people, programmes and every learning experience.
            </p>
          </Reveal>

          {/* Arc around the centre circle from 1024px */}
          <Reveal from="right" delay={0.1} className="relative hidden lg:block h-[340px]">
            <svg className="absolute left-1/2 top-1/2 overflow-visible" width="1" height="1" fill="none" aria-hidden="true">
              {[1, -1].map((side) => (
                <g key={side}>
                  {ARC_SPOTS.map((spot) => (
                    <line key={spot.y} x1="0" y1="0" x2={side * spot.x} y2={spot.y} stroke="#98141a" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 6" />
                  ))}
                  <polyline points={ARC_SPOTS.map((spot) => `${side * spot.x},${spot.y}`).join(" ")} stroke="#98141a" strokeOpacity="0.2" strokeWidth="1.5" />
                </g>
              ))}
            </svg>
            <ValuesCentre className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px]" />
            {[
              { side: "right" as const, values: VALUES_LEFT },
              { side: "left" as const, values: VALUES_RIGHT },
            ].map(({ side, values }) =>
              values.map((value, i) => (
                <div
                  key={value.label}
                  className={`group absolute -translate-y-1/2 flex items-center gap-3 ${side === "right" ? "flex-row-reverse text-right" : ""}`}
                  style={{ top: `calc(50% + ${ARC_SPOTS[i].y}px)`, [side]: `calc(50% + ${ARC_SPOTS[i].x - 32}px)` }}
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <ValueCircle value={value} large delay={-i * 0.8} />
                  </span>
                  <span className="max-w-[150px] font-bold text-sm text-[#14183a] leading-snug">{value.label}</span>
                </div>
              ))
            )}
          </Reveal>

          {/* Phones and tablets: centre circle above a two-column list */}
          <Reveal className="lg:hidden">
            <ValuesCentre className="mx-auto w-44 h-44" />
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 max-w-xl mx-auto">
              {VALUES_LEFT.flatMap((value, i) => [value, VALUES_RIGHT[i]]).map((value, i) => (
                <div key={value.label} className="flex items-center gap-3">
                  <ValueCircle value={value} delay={-i * 0.5} />
                  <span className="font-bold text-xs sm:text-sm text-[#14183a] leading-snug">{value.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Achievements: the trophy rises above the top edge of the band */}
      <section className="relative z-10 pb-6 lg:pb-7 bg-[radial-gradient(ellipse_at_18%_50%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {BAND_SPARKS.map(([x, y]) => (
            <span key={x} className="legacy-float absolute w-1 h-1 rounded-full bg-brand-gold shadow-[0_0_8px_3px_rgba(250,208,0,0.6)]" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-x / 10}s` }} />
          ))}
          <svg className="absolute right-0 top-0 h-full w-1/2" viewBox="0 0 600 200" preserveAspectRatio="none" fill="none" stroke="#fad000" strokeOpacity="0.28">
            <path d="M0 200C200 170 350 90 600 20" vectorEffect="non-scaling-stroke" />
            <path d="M80 200C260 170 400 110 600 60" vectorEffect="non-scaling-stroke" />
            <path d="M180 200C320 176 460 140 600 104" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="relative site-container grid lg:grid-cols-[auto_1fr] gap-4 lg:gap-14 items-end">
          <Reveal className="justify-self-center -mt-10 sm:-mt-14">
            <div className="aw-float"><GoldTrophy /></div>
          </Reveal>
          <div className="pt-1 lg:pt-6 lg:self-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-brand-gold" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em]">Our Achievements</span>
            </div>
            <AchievementStats />
          </div>
        </div>
      </section>

      {/* Global ecosystem */}
      <section id="global" className="relative isolate overflow-x-clip pt-8 lg:pt-8 pb-8 lg:pb-8 scroll-mt-28">
        <FlowArt id="global-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="tree" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="notes" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="pencil" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="laptop" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <div className="site-container grid lg:grid-cols-[1fr_2.2fr] gap-8 items-center">
          <Reveal from="left">
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-heading font-black uppercase leading-tight tracking-tight text-[#14183a]">
              A Global <span className="block">Learning <span className="text-brand-red">Ecosystem</span></span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              International partnerships and exposure that prepare our learners for a connected world.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PARTNER_COUNTRIES.map((country, i) => (
              <div key={country.name} style={enterDelay(i, 4)} className={`${enter(i, 4)} relative h-full`}>
              <div className="group h-full rounded-2xl bg-white ring-1 ring-slate-100 px-3 py-5 text-center shadow-[0_18px_36px_-22px_rgba(20,24,58,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-gold">
                <country.flag className="mx-auto w-14 h-14 rounded-full shadow-md ring-2 ring-white outline outline-1 outline-slate-200 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-3 font-heading font-black text-sm sm:text-base text-[#14183a] leading-snug">{country.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{country.note}</p>
              </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Ready and Shambala */}
      <section id="future-ready" className="relative isolate overflow-x-clip pb-8 lg:pb-12 scroll-mt-28">
        <div className="site-container grid lg:grid-cols-2 gap-5">
          <Reveal from="left" className="h-full">
          <Link
            href="/academics/methods-and-learning-styles"
            className="group h-full relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_80%_45%,#14508f_0%,#10255c_50%,#0c1236_100%)] text-white p-6 sm:p-8 min-h-[260px] flex flex-col justify-center ring-1 ring-sky-300/20 shadow-[0_24px_44px_-24px_rgba(14,80,143,0.9)] transition-all duration-300 hover:-translate-y-1 hover:ring-brand-gold"
          >
            <GlowingPlant />
            <div className="relative max-w-[62%]">
              <Rocket size={32} strokeWidth={1.7} className="text-brand-gold" />
              <h3 className="mt-3 font-heading font-black uppercase text-xl sm:text-3xl tracking-tight">
                Future Ready <span className="text-brand-gold">2035</span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed">
                A commitment to build real-life learning simulators for every class, from Pre-KG to Grade 12.
              </p>
            </div>
            <ArrowRing />
          </Link>
          </Reveal>
          <Reveal from="right" delay={0.1} className="h-full">
          <Link
            href="https://www.divyayogam.org/happy-shambala/"
            target="_blank"
            rel="noreferrer"
            className="group h-full relative overflow-hidden rounded-3xl bg-[#14183a] text-white p-6 sm:p-8 min-h-[260px] flex flex-col justify-center ring-1 ring-white/10 shadow-[0_24px_44px_-24px_rgba(20,24,58,0.9)] transition-all duration-300 hover:-translate-y-1 hover:ring-brand-gold"
          >
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp" alt="Maha Shambala gathering, a crowd holding candles at night" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-[linear-gradient(90deg,#14183a_0%,#14183a_38%,rgba(20,24,58,0.75)_60%,rgba(20,24,58,0.1)_85%)]" aria-hidden="true" />
            <div className="relative max-w-[62%]">
              <PartyPopper size={32} strokeWidth={1.7} className="text-brand-gold" />
              <h3 className="mt-3 font-heading font-black uppercase text-xl sm:text-3xl tracking-tight leading-tight">
                Shambala &amp; <span className="block text-brand-gold">Maha Shambala</span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed">
                Join Dr. J. Arawindhan and thousands of seekers worldwide for the Maha Shambala initiation, collective meditation, and spiritual awakening.
              </p>
              <p className="mt-3 inline-flex items-start gap-2 rounded-xl sm:rounded-full border border-brand-gold/70 bg-black/30 px-3 py-1.5 text-xs sm:text-sm font-bold text-brand-gold">
                <CalendarDays size={16} className="shrink-0 mt-px" />
                12 December 2026, 5:00 PM, Villianur, Puducherry
              </p>
            </div>
            <ArrowRing />
          </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

// Closing band after the Chief Mentor's Message.
export function AboutCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(100deg,#0e1130_0%,#14183a_55%,#2a3270_100%)] text-white">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[42%] opacity-25 lg:opacity-100 lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033212/04_Be_a_Part_of_the_ACHARIYA_Journey_htyesp.webp" alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="relative site-container py-10 sm:py-14">
        <div className="lg:max-w-[56%]">
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-heading font-black uppercase tracking-tight">
            Be a Part of the <span className="text-brand-gold">ACHARIYA Journey</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
            Experience an education that develops character, capability and a great future for every child.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 font-bold text-sm px-6 py-3 transition-colors">
              Explore Our Institutions <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/70 hover:bg-white hover:text-[#14183a] text-white font-bold text-sm px-6 py-3 transition-colors">
              Admissions Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
