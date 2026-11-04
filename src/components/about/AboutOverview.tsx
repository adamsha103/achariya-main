import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Building2,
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
  Flower2,
} from "lucide-react";
import AboutStory from "@/components/about/AboutStory";
import { pageSerif } from "@/components/about/PageHero";
import ctaPhoto from "@/assets/images/campus/AASC-Build.webp";
import curriculumPhoto from "@/assets/images/students/Middle.webp";
import parentingPhoto from "@/assets/images/wow-students/Wow-12.webp";
import schoolingPhoto from "@/assets/images/wow-students/Wow-6.webp";
import heguruPhoto from "@/assets/images/students/primarygirl.webp";

const TOPICS = [
  {
    icon: BookOpen,
    title: "Learning for Every Stage",
    text: "State Board, CBSE and ICSE schools and career-focused colleges in Arts & Science, Engineering and Hotel Management.",
    href: "/#find-campuses",
  },
  {
    icon: Layers,
    title: "A Curriculum Built Around the Child",
    text: "Dasavadani curriculum that integrates academics, leadership, creativity, physical development and life skills.",
    href: "/academics/curriculam",
  },
  {
    icon: Users,
    title: "Learning Together with Parents",
    text: "WOW Parenting Program has engaged and empowered 10,000+ parents, strengthening home-school learning.",
    href: "#programmes",
  },
  {
    icon: Globe,
    title: "Learning Beyond Borders",
    text: "Heguru early learning with 9 centres and 21 more partnerships, and global collaborations with Finland, UK, Japan and France (Indo-French exchange).",
    href: "#global",
  },
  {
    icon: Trophy,
    title: "A Culture of Excellence",
    text: "Our students have earned 600+ world records, 300+ national championships and 1,000+ state-level titles.",
    href: "/awards",
  },
  {
    icon: Rocket,
    title: "The Journey Ahead",
    text: "From Shambala and Maha Shambala towards Future Ready 2035, with real-life learning simulators for every class, from Pre-KG to Grade 12.",
    href: "#future-ready",
  },
];

const AT_A_GLANCE = [
  { icon: Building2, value: "25+", label: "Years of Excellence" },
  { icon: Layers, value: "45+", label: "Institutions" },
  { icon: UserRound, value: "14,000+", label: "Students" },
  { icon: Users, value: "2,000+", label: "Educators & Professionals" },
];

// Fan of curves for the gold mesh; whole numbers only, so server and client render the same markup
const MESH_PATHS = Array.from(
  { length: 14 },
  (_, i) => `M0 ${120 + i * 6}C${40 + i * 3} ${130 + i * 6} ${80 + i * 4} ${190 + i * 3} ${130 + i * 6} 240`
);

const JOURNEY = [
  { when: "2000", icon: Flag, desc: "The Achariya journey begins with a vision to reimagine education." },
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

const ACHIEVEMENTS = [
  { value: "600+", label: "World Records" },
  { value: "300+", label: "National Championships" },
  { value: "1,000+", label: "State-level Titles" },
];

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
const STAGE_LIGHTS = [
  { x: 372, tilt: -70, color: "#f472b6" },
  { x: 430, tilt: -24, color: "#fad000" },
  { x: 490, tilt: 12, color: "#fb7185" },
  { x: 548, tilt: 44, color: "#fad000" },
  { x: 606, tilt: 90, color: "#f472b6" },
];
const CROWD = Array.from({ length: 19 }, (_, i) => ({ x: 280 + i * 20, y: 246 + ((i * 7) % 3) * 7, arm: i % 4 === 1 }));
const STAGE_SPARKS = [[408, 34], [444, 20], [472, 44], [506, 16], [536, 40], [566, 24], [590, 48], [456, 66], [522, 70]];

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

function ConcertStage() {
  return (
    <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 640 280" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="about-stage-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fda4af" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#be123c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#be123c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="490" cy="120" rx="210" ry="125" fill="url(#about-stage-glow)" />
      {STAGE_LIGHTS.map((light) => (
        <path key={light.x} d={`M${light.x} 0l${light.tilt - 26} 200h52z`} fill={light.color} opacity="0.3" />
      ))}
      <rect x="350" y="6" width="280" height="4" rx="2" fill="#f8fafc" opacity="0.65" />
      {STAGE_LIGHTS.map((light) => (
        <circle key={light.x} cx={light.x} cy="9" r="5" fill="#fff7ed" />
      ))}
      {STAGE_SPARKS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="#fff7ed" />
      ))}
      <g fill="#070919">
        {CROWD.map((person) => (
          <g key={person.x}>
            <circle cx={person.x} cy={person.y - 20} r="11" />
            <rect x={person.x - 14} y={person.y - 9} width="28" height="50" rx="10" />
            {person.arm && <rect x={person.x + 9} y={person.y - 52} width="6" height="46" rx="3" />}
          </g>
        ))}
      </g>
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

function ArrowDot({ tone = "light" }: { tone?: "light" | "gold" }) {
  return (
    <span
      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 ${
        tone === "gold" ? "bg-brand-gold text-[#14183a]" : "bg-amber-100 text-brand-red group-hover:bg-brand-gold"
      }`}
    >
      <ArrowRight size={15} className="stroke-[2.5]" />
    </span>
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
  photo: StaticImageData;
  photoPosition?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[4/3.7] rounded-2xl overflow-hidden bg-[#14183a] text-white ring-1 ring-black/5 shadow-[0_20px_40px_-22px_rgba(20,24,58,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-2 hover:ring-brand-gold hover:shadow-[0_28px_50px_-20px_rgba(122,15,20,0.6)]"
    >
      <Image src={photo} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${photoPosition} transition-transform duration-700 group-hover:scale-110`} />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,30,0)_30%,rgba(10,12,30,0.72)_62%,rgba(10,12,30,0.95)_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="shrink-0 w-11 h-11 rounded-xl bg-black/30 ring-1 ring-brand-gold/80 text-brand-gold flex items-center justify-center backdrop-blur-[2px]">
            <Icon size={23} strokeWidth={1.7} />
          </span>
          <h3 className="font-heading font-black text-lg leading-tight">{title}</h3>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-white/85 leading-snug">{text}</p>
          <span className="shrink-0 w-9 h-9 rounded-full bg-white ring-2 ring-brand-gold text-brand-red flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={17} className="stroke-[2.5]" />
          </span>
        </div>
      </div>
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

// About Us page content, following the "Achariya World Class Education Journey" design.
export default function AboutOverview() {
  return (
    <>
      <AboutStory />

      {/* What makes Achariya unique */}
      <section className="pt-5 sm:pt-6 pb-12 sm:pb-14 bg-[linear-gradient(180deg,#fffaf6_0%,#ffffff_100%)]">
        <div className="site-container">
          <Eyebrow center>Our Approach</Eyebrow>
          <h2 className={`${pageSerif.className} mt-3 text-center font-bold uppercase text-2xl sm:text-4xl tracking-tight text-[#14183a]`}>
            What Makes <span className={`${pageSerif.className} text-brand-red`}>Achariya Unique</span>
          </h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {TOPICS.map((topic) => (
              <Link
                key={topic.title}
                href={topic.href}
                className="group flex items-start gap-3.5 rounded-2xl bg-white ring-1 ring-slate-100 p-5 shadow-[0_14px_32px_-22px_rgba(120,0,8,0.45)] transition-all duration-300 hover:-translate-y-1 hover:ring-brand-red/30"
              >
                <topic.icon size={30} strokeWidth={1.6} className="shrink-0 text-brand-red" />
                <div className="min-w-0">
                  <h3 className="font-heading font-black text-base text-[#14183a] leading-snug">{topic.title}</h3>
                  <div className="mt-2 flex items-center gap-3">
                    <p className="flex-1 text-[13px] sm:text-sm text-slate-600 leading-relaxed">{topic.text}</p>
                    <ArrowDot />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-brand-gold" aria-hidden="true" />
            <p className={`${pageSerif.className} text-center font-bold italic text-lg sm:text-2xl text-[#14183a]`}>
              From a little more, to a <span className={`${pageSerif.className} text-brand-red`}>Lot more.</span> The journey goes on.
            </p>
            <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-brand-gold" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Group at a glance */}
      <section className="relative overflow-hidden py-10 sm:py-14 bg-[radial-gradient(ellipse_at_center,#20275c_0%,#14183a_60%,#0f1230_100%)] text-white">
        {/* Gold mesh waves in the bottom corners, wide screens only so they stay clear of the figures */}
        <svg className="hidden xl:block pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 1440 240" preserveAspectRatio="none" fill="none" stroke="#fad000" strokeWidth="1" aria-hidden="true">
          <g opacity="0.45">
            {MESH_PATHS.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g opacity="0.45" transform="translate(1440 0) scale(-1 1)">
            {MESH_PATHS.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </svg>
        <div className="relative site-container">
          <h2 className="text-center font-heading font-black uppercase text-2xl sm:text-4xl tracking-tight">
            The Group <span className="text-brand-gold">at a Glance</span>
          </h2>
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8">
            {AT_A_GLANCE.map((item, i) => (
              <div key={item.label} className={`group px-3 text-center ${i % 2 ? "border-l border-white/25" : ""} ${i === 2 ? "lg:border-l lg:border-white/25" : ""}`}>
                <item.icon size={38} strokeWidth={1.5} className="mx-auto text-brand-gold drop-shadow-[0_0_10px_rgba(250,208,0,0.35)] transition-transform duration-300 group-hover:-translate-y-1" />
                <div className="mt-3 font-heading font-black text-3xl sm:text-[2.6rem] leading-none">{item.value}</div>
                <div className="mt-2 text-xs sm:text-sm font-medium text-white/85">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 25-year journey */}
      <section id="journey" className="relative overflow-hidden pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[linear-gradient(180deg,#fffaf6_0%,#ffffff_100%)] scroll-mt-28">
        {/* Faint contour lines behind the timeline */}
        <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="none" fill="none" stroke="#98141a" strokeWidth="1" aria-hidden="true">
          <g opacity="0.07">
            <path d="M0 250C240 340 480 380 720 380S1200 340 1440 250" vectorEffect="non-scaling-stroke" />
            <path d="M0 280C240 360 480 396 720 396S1200 360 1440 280" vectorEffect="non-scaling-stroke" />
            <path d="M0 220C240 320 480 364 720 364S1200 320 1440 220" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <div className="relative site-container">
          <Eyebrow center>Our Legacy</Eyebrow>
          <h2 className="mt-3 text-center font-heading font-black uppercase text-3xl sm:text-5xl tracking-tight text-[#14183a]">
            Our 25-Year <span className="text-brand-red">Journey</span>
          </h2>
          {/* Vertical on phones and tablets, horizontal from 1024px */}
          <ol className="relative mt-10 grid gap-8 lg:grid-cols-5 lg:gap-0">
            <span className="absolute left-[27px] top-2 bottom-2 w-[2px] bg-brand-red/50 lg:left-[10%] lg:right-[10%] lg:top-[31px] lg:bottom-auto lg:w-auto lg:h-[2px]" aria-hidden="true" />
            {/* Small dots halfway between the circles */}
            {["left-[20%]", "left-[40%]", "left-[60%]", "left-[80%]"].map((pos) => (
              <span key={pos} className={`hidden lg:block absolute ${pos} top-[32px] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white ring-[3px] ring-brand-red`} aria-hidden="true" />
            ))}
            {JOURNEY.map((step) => (
              <li key={step.when} className="group relative flex gap-4 lg:flex-col lg:gap-0 lg:items-center lg:text-center lg:px-3">
                <span className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 shrink-0 rounded-full bg-[linear-gradient(140deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] text-white ring-4 ring-white shadow-[0_0_0_7px_rgba(152,20,26,0.10),0_12px_22px_-8px_rgba(122,15,20,0.65)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <step.icon size={25} strokeWidth={1.8} />
                </span>
                <div className="lg:mt-5">
                  <div className="flex items-center lg:justify-center gap-2.5">
                    <span className="hidden lg:block h-[2px] w-7 bg-gradient-to-r from-transparent to-brand-red/70" aria-hidden="true" />
                    <span className="font-heading font-black text-xl lg:text-2xl text-[#14183a]">{step.when}</span>
                    <span className="hidden lg:block h-[2px] w-7 bg-gradient-to-l from-transparent to-brand-red/70" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Programmes and initiatives */}
      <section id="programmes" className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-white scroll-mt-28">
        <div className="site-container">
          <h2 className="text-center font-heading font-black uppercase text-3xl sm:text-5xl tracking-tight text-[#14183a]">
            Our <span className="text-brand-red">Programmes</span> &amp; <span className="text-brand-red">Initiatives</span>
          </h2>
          <p className="mt-3 text-center text-sm sm:text-base text-slate-600">
            A comprehensive ecosystem that nurtures academic excellence, life skills and future readiness.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <ProgrammeCard
              href="/academics/curriculam"
              icon={BookOpen}
              title="Dasavadani Curriculum"
              text="Multiple-intelligence-based holistic learning."
              photo={curriculumPhoto}
              photoPosition="object-[50%_20%]"
            />
            <ProgrammeCard
              href="/contact"
              icon={HeartHandshake}
              title="WOW Parenting Program"
              text="10,000+ parents empowered for better learning outcomes."
              photo={parentingPhoto}
              photoPosition="object-[60%_30%]"
            />
            <ProgrammeCard
              href="/academics/methods-and-learning-styles"
              icon={Sparkles}
              title="WOW Schooling"
              text="Wellbeing-focused, joyful learning."
              photo={schoolingPhoto}
              photoPosition="object-[50%_25%]"
            />
            <ProgrammeCard
              href="/contact"
              icon={Flower2}
              title="Heguru Centres"
              text="Japanese early learning (9 centres)."
              photo={heguruPhoto}
              photoPosition="object-[50%_20%]"
            />
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[radial-gradient(ellipse_at_65%_50%,#ffffff_0%,#fff8f1_70%)]">
        <div className="site-container grid xl:grid-cols-[1fr_3fr] gap-8 xl:gap-10 items-center">
          <div>
            <Eyebrow>The Achariya Way</Eyebrow>
            <h2 className="mt-3 font-heading font-black uppercase text-3xl sm:text-4xl leading-tight tracking-tight text-[#14183a]">
              Achariya <span className="block text-brand-red">Core Values</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              The values that guide our people, programmes and every learning experience.
            </p>
          </div>

          {/* Arc around the centre circle from 1024px */}
          <div className="relative hidden lg:block h-[340px]">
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
          </div>

          {/* Phones and tablets: centre circle above a two-column list */}
          <div className="lg:hidden">
            <ValuesCentre className="mx-auto w-44 h-44" />
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 max-w-xl mx-auto">
              {VALUES_LEFT.flatMap((value, i) => [value, VALUES_RIGHT[i]]).map((value, i) => (
                <div key={value.label} className="flex items-center gap-3">
                  <ValueCircle value={value} delay={-i * 0.5} />
                  <span className="font-bold text-xs sm:text-sm text-[#14183a] leading-snug">{value.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements: the trophy rises above the top edge of the band */}
      <section className="relative z-10 pb-6 sm:pb-7 bg-[radial-gradient(ellipse_at_18%_50%,#c8353a_0%,#98141a_42%,#6d0d12_100%)] text-white">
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
          <div className="justify-self-center -mt-10 sm:-mt-14">
            <GoldTrophy />
          </div>
          <div className="pt-1 lg:pt-6 lg:self-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-brand-gold" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em]">Our Achievements</span>
            </div>
            <div className="mt-4 grid grid-cols-3">
              {ACHIEVEMENTS.map((item, i) => (
                <div key={item.label} className={`px-2 sm:px-6 text-center ${i ? "border-l border-white/35" : ""}`}>
                  <div className="font-heading font-black text-2xl sm:text-5xl drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]">{item.value}</div>
                  <div className="mt-1 text-xs sm:text-base font-medium text-white/90">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global ecosystem */}
      <section id="global" className="pt-8 sm:pt-10 pb-8 sm:pb-10 bg-white scroll-mt-28">
        <div className="site-container grid lg:grid-cols-[1fr_2.2fr] gap-8 items-center">
          <div>
            <h2 className="font-heading font-black uppercase text-2xl sm:text-4xl lg:text-2xl xl:text-[1.75rem] leading-tight tracking-tight text-[#14183a]">
              A Global <span className="block">Learning <span className="text-brand-red">Ecosystem</span></span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              International partnerships and exposure that prepare our learners for a connected world.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PARTNER_COUNTRIES.map((country) => (
              <div key={country.name} className="group rounded-2xl bg-white ring-1 ring-slate-100 px-3 py-5 text-center shadow-[0_18px_36px_-22px_rgba(20,24,58,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-gold">
                <country.flag className="mx-auto w-14 h-14 rounded-full shadow-md ring-2 ring-white outline outline-1 outline-slate-200 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-3 font-heading font-black text-sm sm:text-base text-[#14183a] leading-snug">{country.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{country.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Ready and Shambala */}
      <section id="future-ready" className="pb-12 sm:pb-16 bg-white scroll-mt-28">
        <div className="site-container grid lg:grid-cols-2 gap-5">
          <Link
            href="/academics/methods-and-learning-styles"
            className="group relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_80%_45%,#14508f_0%,#10255c_50%,#0c1236_100%)] text-white p-6 sm:p-8 min-h-[260px] flex flex-col justify-center ring-1 ring-sky-300/20 shadow-[0_24px_44px_-24px_rgba(14,80,143,0.9)] transition-all duration-300 hover:-translate-y-1 hover:ring-brand-gold"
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
          <Link
            href="/beyond-academics/celebration"
            className="group relative overflow-hidden rounded-3xl bg-[#14183a] text-white p-6 sm:p-8 min-h-[260px] flex flex-col justify-center ring-1 ring-white/10 shadow-[0_24px_44px_-24px_rgba(20,24,58,0.9)] transition-all duration-300 hover:-translate-y-1 hover:ring-brand-gold"
          >
            <ConcertStage />
            <span className="absolute inset-0 bg-[linear-gradient(90deg,#14183a_0%,#14183a_38%,rgba(20,24,58,0.75)_55%,rgba(20,24,58,0)_78%)]" aria-hidden="true" />
            <div className="relative max-w-[62%]">
              <PartyPopper size={32} strokeWidth={1.7} className="text-brand-gold" />
              <h3 className="mt-3 font-heading font-black uppercase text-xl sm:text-3xl tracking-tight leading-tight">
                Shambala &amp; <span className="block text-brand-gold">Maha Shambala</span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed">
                Annual gatherings that bring our community together and celebrate learning, leadership and life.
              </p>
            </div>
            <ArrowRing />
          </Link>
        </div>
      </section>
    </>
  );
}

// Closing band after the Chief Mentor's Message.
export function AboutCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(100deg,#14183a_0%,#3a1030_55%,#98141a_100%)] text-white">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[42%] opacity-25 lg:opacity-100 lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
        <Image src={ctaPhoto} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
      </div>
      <div className="relative site-container py-10 sm:py-14">
        <div className="lg:max-w-[56%]">
          <h2 className="font-heading font-black uppercase text-2xl sm:text-4xl tracking-tight">
            Be a Part of the <span className="text-brand-gold">Achariya Journey</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
            Experience an education that develops character, capability and a great future for every child.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 font-bold text-sm px-6 py-3 transition-colors">
              Explore Our Institutions <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/70 hover:bg-white hover:text-brand-red text-white font-bold text-sm px-6 py-3 transition-colors">
              Admissions Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
