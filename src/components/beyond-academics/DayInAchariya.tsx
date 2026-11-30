"use client";

import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, useId } from "react";
import { createPortal } from "react-dom";
import { CtaDecor } from "@/components/ui/Premium";
import Reveal from "@/components/ui/Reveal";
import { CreamSection, LAUREL } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import {
  ArrowRight, BedDouble, BookOpen, CalendarDays, ChevronLeft, ChevronRight, X, ZoomIn, ClipboardCheck, Dumbbell, Flower2, Home, Lightbulb, MapPin, Moon, Palette, PlayCircle, Quote, Sparkles, Trophy, Users, UtensilsCrossed, type LucideIcon,
} from "lucide-react";

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD = "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)]";

type Step = {
  title: [string, string]; // navy part, then the maroon part
  text: string;
  icon: LucideIcon;
  photo: StaticImageData | string;
  alt: string;
  link?: { label: string; href: string };
};

// The seven moves of a school day, from the ACHARIYA core content ("A Day in ACHARIYA Life")
const STEPS: Step[] = [
  {
    title: ["Arrive and", "Align"],
    text: "The day opens with Golden Smile Meditation. A calm mind is a focused mind, and it is the survival of the focused.",
    icon: Flower2,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/step-1-morning-prayer_vqptd1.webp",
    alt: "ACHARIYA students standing with folded hands at the start of the school day",
    link: { label: "Our methodology", href: "/academics/methods-and-learning-styles" },
  },
  {
    title: ["Assemble and", "Affirm"],
    text: "Assembly, the Students' Anthem and WOW Practices set the intention for the day: I Can Do – You Can Do – We Can Do.",
    icon: Users,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/step-2-assembly_fhr539.webp",
    alt: "ACHARIYA students standing in rows at the morning assembly",
  },
  {
    title: ["Learn with", "Power Teaching"],
    text: "Concept-first classes in 3D Learning (digital, direct and task-based), so that no child merely memorises.",
    icon: BookOpen,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015947/step-3-task-learning_gnirvh.webp",
    alt: "A young ACHARIYA child fitting coloured shapes into a learning board",
    link: { label: "Our curriculum", href: "/academics/curriculum" },
  },
  {
    title: ["Think and", "Thinker"],
    text: "Think Labs, ICON Labs and Innovation Labs turn questions into ideas, and ideas into projects.",
    icon: Lightbulb,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015949/step-4-thinking-hats_rovcwp.webp",
    alt: "Three ACHARIYA students behind a row of coloured thinking caps",
    link: { label: "Our advanced labs", href: "/academics/advanced-laboratories" },
  },
  {
    title: ["Move and", "Master"],
    text: "The 5 Arts and the sports hours strengthen the body and awaken the Mahashakthi within.",
    icon: Dumbbell,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015950/step-5-archery_vix7q0.webp",
    alt: "An ACHARIYA student drawing a bow at archery practice on the school lawn",
    link: { label: "Explore the 5 Arts", href: "/campus-life/five-arts" },
  },
  {
    title: ["Express and", "Excel"],
    text: "ICON Academy, JAIHO tasks and club hours give every child a stage of their own.",
    icon: Palette,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/step-6-dance_t5ldhw.webp",
    alt: "An ACHARIYA student performing a classical dance",
    link: { label: "ICON Academy", href: "/academics/academic-initiatives/icon-academy" },
  },
  {
    title: ["Reflect and", "Record"],
    text: "The day closes with My Habit-o-Meter and the Smart Goal Sheet. Learning then continues at home, because SCHOOL + HOME = Complete CHILD Development.",
    icon: ClipboardCheck,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/step-7-record-sheets_h5rmqu.webp",
    alt: "Three young ACHARIYA students at a table with their record sheets",
  },
];

// The four parts of a hostel evening; the times are a guide to the order of the evening
const EVENING: { title: string; text: string; icon: LucideIcon; time: string }[] = [
  { title: "Home-Style Meals", text: "Wholesome, hygienic food curated by nutritionists.", icon: UtensilsCrossed, time: "Dinner" },
  { title: "Fitness and Group Games", text: "Physical activity and time with friends.", icon: Trophy, time: "Games Hour" },
  { title: "Meditation and Skill Workshops", text: "A planned routine beyond academics.", icon: Flower2, time: "Workshop Hour" },
  { title: "Evening Reflections", text: "A quiet close to the day, with caring wardens close by.", icon: Moon, time: "Night" },
];

// Hostel photos for the Evening at the Hostel grid: the courtyard first (shown wide), then a room and the dormitory
const HOSTEL_PHOTOS = [
  { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015947/evening-courtyard_f7kygp.webp", label: "The Courtyard", alt: "ACHARIYA hostel building around a central courtyard" },
  { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/evening-room_l4cmga.webp", label: "Rooms", alt: "A tidy hostel room with beds, a wardrobe and a study chair" },
  { photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015951/evening-dormitory_esouzc.webp", label: "Dormitory", alt: "A bright hostel dormitory with rows of bunk beds" },
];

// The roadmap on wide screens (xl and up) is laid out on a fixed 1080 x 1250 board, as in the design:
// the road runs from the START flag (top left) down the centre and ends at the GOAL pin (bottom right),
// and the seven cards alternate right and left of it, each one a little lower than the last.
const BOARD = { w: 1080, h: 1300 };
const CARD = { w: 470, h: 150 };
const TOP = 150; // top of the first card
const STEP = 112; // how much lower each card sits than the one before
const ROAD_X = 540; // centre line of the road
const SWING = 42; // how far the road leans towards the card beside it
const START_DISK = { x: 210, y: 116 }; // where the START flag's base sits on the road
const GOAL_DISK = { x: 880, y: 1255 }; // where the GOAL pin's base sits on the road

// The point on the road beside step i (where its location pin stands)
function pinAt(i: number) {
  return { x: ROAD_X + (i % 2 === 0 ? SWING : -SWING), y: TOP + i * STEP + CARD.h / 2 };
}

function roadPath(n: number) {
  const first = pinAt(0);
  let d = `M${START_DISK.x} ${START_DISK.y} L${ROAD_X - 100} ${START_DISK.y} C${ROAD_X - 30} ${START_DISK.y} ${first.x} ${first.y - 80} ${first.x} ${first.y}`;
  for (let i = 1; i < n; i++) {
    const a = pinAt(i - 1), b = pinAt(i);
    d += ` C${a.x} ${a.y + STEP / 2} ${b.x} ${b.y - STEP / 2} ${b.x} ${b.y}`;
  }
  const last = pinAt(n - 1);
  const bend = ROAD_X - 10;
  d += ` C${last.x} ${last.y + 80} ${bend} ${GOAL_DISK.y - 160} ${bend} ${GOAL_DISK.y - 100}`;
  d += ` C${bend} ${GOAL_DISK.y - 30} ${bend + 50} ${GOAL_DISK.y} ${bend + 120} ${GOAL_DISK.y} L${GOAL_DISK.x - 10} ${GOAL_DISK.y}`;
  return d;
}

// The glossy maroon road with gold kerbs, a soft shine down the middle and white dashes
function Road() {
  const d = roadPath(STEPS.length);
  return (
    <svg viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} className="hidden xl:block pointer-events-none absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="day-kerb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#e8b531" /><stop offset="0.55" stopColor="#a86a05" /><stop offset="0.75" stopColor="#f6d36b" /><stop offset="1" stopColor="#c9962c" />
        </linearGradient>
        <linearGradient id="day-tarmac" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c0313a" /><stop offset="0.5" stopColor="#98141a" /><stop offset="1" stopColor="#7a0f14" />
        </linearGradient>
        <filter id="day-road-shadow" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="day-road-glow" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <path d={d} stroke="#5a2a00" strokeOpacity="0.28" strokeWidth="50" strokeLinecap="round" filter="url(#day-road-shadow)" transform="translate(4 10)" />
      <path d={d} stroke="#f0bf3c" strokeOpacity="0.45" strokeWidth="58" strokeLinecap="round" filter="url(#day-road-glow)" />
      <path d={d} stroke="url(#day-kerb)" strokeWidth="50" strokeLinecap="round" />
      <path d={d} stroke="#fff3c4" strokeWidth="44" strokeLinecap="round" />
      <path d={d} stroke="#d9a32c" strokeWidth="41" strokeLinecap="round" />
      <path d={d} stroke="url(#day-tarmac)" strokeWidth="37" strokeLinecap="round" />
      <path d={d} stroke="#ffffff" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" transform="translate(-4 -3)" />
      <motion.path d={d} stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2.5" strokeDasharray="14 12" strokeLinecap="round" initial={{ strokeDashoffset: 0 }} animate={{ strokeDashoffset: -260 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
    </svg>
  );
}

// A glossy gold location pin whose point stands on the road. It lifts, grows and sends out a gold ripple
// while its card is hovered.
function RoadPin({ i, active }: { i: number; active: boolean }) {
  const p = pinAt(i);
  return (
    <motion.span
      className="hidden xl:block absolute z-20 w-9 h-9 -ml-[18px] -mt-[44px]"
      style={{ left: p.x, top: p.y }}
      initial={{ opacity: 0, y: -30, scale: 0.6 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.25 }}
      aria-hidden="true"
    >
      <span className={`absolute inset-0 transition-transform duration-300 origin-bottom ${active ? "-translate-y-2 scale-125" : ""}`}>
        {active && <span className="absolute left-1/2 top-[45%] -ml-5 -mt-5 w-10 h-10 rounded-full bg-[#f0bf3c]/50 animate-ping" />}
        <span className={`absolute inset-0 rotate-[-45deg] rounded-[50%_50%_50%_0] bg-[linear-gradient(135deg,#fff3b0_0%,#e8b531_45%,#a86a05_100%)] transition-shadow duration-300 ${active ? "shadow-[0_0_22px_6px_rgba(240,191,60,0.75)]" : "shadow-[0_6px_10px_-2px_rgba(90,40,0,0.6)]"}`} />
        <span className={`absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full ring-2 ring-[#fff3c4] flex items-center justify-center transition-colors duration-300 ${active ? "bg-[#14183a]" : "bg-[#b3262c]"}`}>
          <span className={`rounded-full bg-white shadow-[inset_0_-1px_2px_rgba(0,0,0,0.3)] transition-all duration-300 ${active ? "w-3 h-3 bg-[#fad000]" : "w-2.5 h-2.5"}`} />
        </span>
      </span>
    </motion.span>
  );
}

// When each step happens, shown on the photo when the card is hovered
const TIME_OF_DAY = ["Early Morning", "Morning Assembly", "Mid-Morning", "Midday", "Afternoon", "Late Afternoon", "Evening"];

// One step of the day: a gold-edged card with its number, icon, text and photo. The active card (the autoplay's
// current step, or the one under the pointer) lifts and glows, light sweeps across it, the number turns gold, the
// icon spins into a maroon medallion, the photo widens and shows the time of day, a gold bar fills along the bottom
// and its pin on the road lights up.
function StepCard({ step, i, active, dimmed, onHover, byScroll, onZoom }: { step: Step; i: number; active: boolean; dimmed: boolean; onHover: (i: number | null) => void; byScroll: boolean; onZoom: (i: number) => void }) {
  const right = i % 2 === 0;
  const spot = { "--x": `${right ? BOARD.w - CARD.w : 0}px`, "--y": `${TOP + i * STEP}px`, "--w": `${CARD.w}px`, "--h": `${CARD.h}px` } as CSSProperties;
  return (
    <motion.article
      className={`relative xl:absolute xl:left-[var(--x)] xl:top-[var(--y)] xl:w-[var(--w)] transition-[opacity,filter] duration-500 ${active ? "z-30" : "z-10"} ${dimmed ? "xl:opacity-60 xl:saturate-50" : ""} ${byScroll && !active ? "max-xl:opacity-70 max-xl:saturate-[0.8]" : ""}`}
      style={spot}
      initial={{ opacity: 0, x: right ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      onMouseEnter={byScroll ? undefined : () => onHover(i)}
      onMouseLeave={byScroll ? undefined : () => onHover(null)}
      onFocus={byScroll ? undefined : () => onHover(i)}
      onBlur={byScroll ? undefined : () => onHover(null)}
    >
      {/* Soft gold halo behind the card */}
      <span className={`pointer-events-none absolute -inset-3 rounded-[2rem] bg-[radial-gradient(ellipse,rgba(240,191,60,0.45)_0%,transparent_70%)] blur-lg transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      <div data-on={active} className="group relative rounded-[1.25rem] p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_30%,#c9962c_55%,#f0cf7a_80%,#c9962c_100%)] bg-[length:200%_200%] bg-[position:0%_0%] shadow-[0_22px_40px_-22px_rgba(120,60,0,0.6)] transition-all duration-500 data-[on=true]:-translate-y-2 data-[on=true]:scale-[1.02] data-[on=true]:bg-[position:100%_100%] data-[on=true]:shadow-[0_0_34px_rgba(240,191,60,0.55),0_34px_60px_-24px_rgba(120,60,0,0.75)]">
        {/* Step number: maroon, turning gold on hover */}
        <span className="absolute -top-3.5 left-4 z-10 rounded-full bg-[linear-gradient(180deg,#c0313a,#7a0f14)] px-3.5 py-1 text-base font-bold leading-none lining-nums text-white ring-2 ring-[#f0cf7a] shadow-md transition-all duration-500 group-data-[on=true]:scale-115 group-data-[on=true]:-rotate-6 group-data-[on=true]:bg-[linear-gradient(180deg,#fff0a8,#e8b531_50%,#b57f12)] group-data-[on=true]:text-[#7a0f14] group-data-[on=true]:ring-white" style={SERIF}>
          {String(i + 1).padStart(2, "0")}
        </span>
        {/* Gold sparkles that appear at the corners */}
        {[["-top-2", "right-[34%]", 0], ["-bottom-2", "left-[40%]", 0.5]].map(([y, x, d]) => (
          <svg key={`${y}${x}`} viewBox="-10 -10 20 20" className={`pointer-events-none absolute z-10 w-5 h-5 ${y} ${x} opacity-0 scale-0 transition-all duration-500 group-data-[on=true]:opacity-100 group-data-[on=true]:scale-100`} aria-hidden="true">
            <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
          </svg>
        ))}
        <div className="relative flex items-stretch overflow-hidden rounded-[calc(1.25rem-2px)] bg-[linear-gradient(100deg,#ffffff_0%,#fffaf0_100%)] min-h-[136px] xl:min-h-[var(--h)] transition-colors duration-500 group-data-[on=true]:bg-[linear-gradient(100deg,#ffffff_0%,#fff3d6_100%)]">
          {/* Band of light that crosses on hover */}
          <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 group-data-[on=true]:translate-x-[520%]" aria-hidden="true" />

          {/* Icon that spins into a maroon medallion */}
          <span className="hidden sm:flex shrink-0 self-center ml-4 w-14 h-14 items-center justify-center rounded-full text-[#b3262c] ring-1 ring-transparent transition-all duration-700 group-data-[on=true]:rotate-[360deg] group-data-[on=true]:bg-[linear-gradient(135deg,#c0313a,#7a0f14)] group-data-[on=true]:text-[#fad000] group-data-[on=true]:ring-[#f0cf7a] group-data-[on=true]:shadow-[0_8px_18px_-6px_rgba(122,15,20,0.8)]" aria-hidden="true">
            <step.icon size={32} strokeWidth={1.6} />
          </span>
          <div className="flex-1 min-w-0 self-center py-4 pl-3 pr-2">
            <h3 className="font-bold text-lg sm:text-xl leading-tight text-[#14183a]" style={SERIF}>
              {step.title[0]} <span className="text-[#b3262c] transition-colors duration-500 group-data-[on=true]:text-[#c9962c]">{step.title[1]}</span>
            </h3>
            <span className="mt-1.5 block h-[3px] w-6 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-data-[on=true]:w-16" aria-hidden="true" />
            <p className="mt-1.5 text-[13px] leading-snug text-slate-700 transition-all duration-500 group-data-[on=true]:text-[#14183a] max-xl:group-data-[on=false]:line-clamp-1 max-xl:group-data-[on=false]:opacity-60">{step.text}</p>
            {step.link && (
              <Link href={step.link.href} className="inline-flex items-center gap-1 overflow-hidden text-xs font-bold text-[#98141a] hover:text-[#14183a] transition-all duration-500 mt-1.5 xl:mt-0 xl:max-h-0 xl:opacity-0 xl:translate-y-2 xl:group-data-[on=true]:mt-1.5 xl:group-data-[on=true]:max-h-6 xl:group-data-[on=true]:opacity-100 xl:group-data-[on=true]:translate-y-0">
                {step.link.label} <ArrowRight size={13} className="transition-transform group-data-[on=true]:translate-x-1" aria-hidden="true" />
              </Link>
            )}
          </div>
          {/* Photo that widens on hover and shows the time of day */}
          <button type="button" onClick={() => onZoom(i)} aria-label={`View photo larger: ${step.title.join(" ")}`} className="group/ph relative w-[30%] shrink-0 overflow-hidden cursor-zoom-in transition-[width] duration-700 group-data-[on=true]:w-[38%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#98141a]">
            <span className="absolute left-2 top-2 z-10 flex items-center justify-center w-7 h-7 rounded-full bg-[#14183a]/75 text-[#f0cf7a] ring-1 ring-[#e8b531]/60 backdrop-blur opacity-0 scale-75 transition-all duration-300 group-data-[on=true]:opacity-100 group-data-[on=true]:scale-100 group-hover/ph:opacity-100 group-hover/ph:scale-100" aria-hidden="true"><ZoomIn size={14} /></span>
            <Image src={step.photo} alt={step.alt} fill sizes="(min-width: 1280px) 180px, (min-width: 768px) 18vw, 38vw" className="object-cover transition-transform duration-[1200ms] group-data-[on=true]:scale-110" />
            <span className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#fffaf0] to-transparent transition-opacity duration-500 group-data-[on=true]:opacity-30" aria-hidden="true" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(20,24,58,0.65)_100%)] opacity-0 transition-opacity duration-500 group-data-[on=true]:opacity-100" aria-hidden="true" />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[#14183a]/85 backdrop-blur px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#f0cf7a] ring-1 ring-[#e8b531]/60 opacity-0 translate-y-3 transition-all duration-500 group-data-[on=true]:opacity-100 group-data-[on=true]:translate-y-0">
              <span className={`w-1.5 h-1.5 rounded-full ${i < 5 ? "bg-[#fad000] shadow-[0_0_6px_2px_rgba(250,208,0,0.7)]" : "bg-[#cfc7f0] shadow-[0_0_6px_2px_rgba(207,199,240,0.7)]"}`} aria-hidden="true" />
              {TIME_OF_DAY[i]}
            </span>
          </button>
          {/* Gold bar filling along the bottom: how far through the day this step is */}
          <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#f3e6c4]" aria-hidden="true">
            <span className="block h-full w-0 bg-gradient-to-r from-[#e8b531] via-[#fff0a8] to-[#b3262c] transition-[width] duration-700 ease-out group-data-[on=true]:w-[var(--fill)]" style={{ "--fill": `${((i + 1) / STEPS.length) * 100}%` } as CSSProperties} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// The START flag and GOAL pin, cut from the ACHARIYA journey artwork
function StartFlag({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033434/day-journey-start_dwbveb.webp" alt="Start: a new day" width={330} height={230} className={className} style={style} />;
}
// The GOAL pin, drawn in code so its edges are crisp: a maroon map pin with a gold rim and a flag on top, standing
// on a gold base. Drawn in a 140 x 250 box; the base's centre is at (70, 226).
function GoalPin({ className = "", style }: { className?: string; style?: CSSProperties }) {
  // The pin is on the page twice (wide and narrow layouts); each copy needs its own gradient names, or the visible
  // copy would point at the hidden one and lose its colours
  const uid = `goal-${useId().replace(/:/g, "")}`;
  const pin = "M70 220C55 196 16 162 16 110A54 54 0 1 1 124 110C124 162 85 196 70 220Z";
  return (
    <svg viewBox="0 0 140 250" className={className} style={style} role="img" aria-label="Goal: I CAN to ICON">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" /><stop offset="0.35" stopColor="#f0bf3c" /><stop offset="0.65" stopColor="#b57f12" /><stop offset="1" stopColor="#f6d36b" />
        </linearGradient>
        <radialGradient id={`${uid}-body`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#d23a42" /><stop offset="0.5" stopColor="#a3161d" /><stop offset="1" stopColor="#6d0d12" />
        </radialGradient>
        <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0a8" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#a86a05" />
        </linearGradient>
        <linearGradient id={`${uid}-flag`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2343c" /><stop offset="1" stopColor="#98141a" />
        </linearGradient>
      </defs>
      {/* Gold base */}
      <ellipse cx="70" cy="230" rx="64" ry="16" fill="#a86a05" />
      <ellipse cx="70" cy="226" rx="64" ry="15" fill={`url(#${uid}-base)`} />
      <ellipse cx="70" cy="224" rx="50" ry="9" fill="#fff3c4" fillOpacity="0.55" />
      {/* Flag pole and flag */}
      <rect x="66" y="12" width="5" height="50" rx="2.5" fill={`url(#${uid}-gold)`} />
      <circle cx="68.5" cy="12" r="5.5" fill={`url(#${uid}-gold)`} />
      <path d="M71 16C84 10 94 22 112 14C106 22 108 30 112 36C96 42 86 32 71 38Z" fill={`url(#${uid}-flag)`} />
      {/* Pin with a gold rim and a glossy shine */}
      <path d={pin} fill={`url(#${uid}-body)`} stroke={`url(#${uid}-gold)`} strokeWidth="5" strokeLinejoin="round" />
      <path d="M30 92C36 70 54 60 72 60C56 66 44 78 40 98Z" fill="#ffffff" fillOpacity="0.22" />
      <g fontFamily="var(--font-poppins), Poppins, sans-serif" fontWeight="800" textAnchor="middle">
        <text x="70" y="102" fontSize="22" fill="#ffffff">GOAL</text>
        <text x="70" y="123" fontSize="14" fill="#ffffff">I CAN to</text>
        <text x="70" y="150" fontSize="25" fill="#fad000">ICON</text>
      </g>
    </svg>
  );
}

// A step's photo shown large over the page, with its title and time of day. Arrows (and the left and right keys) move
// through the seven photos; the X, the Escape key or a click outside the photo closes it.
function PhotoZoom({ index, onChange }: { index: number; onChange: (i: number | null) => void }) {
  const step = STEPS[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      else if (e.key === "ArrowRight") onChange((index + 1) % STEPS.length);
      else if (e.key === "ArrowLeft") onChange((index - 1 + STEPS.length) % STEPS.length);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [index, onChange]);
  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 text-[#98141a] ring-2 ring-[#e8b531] shadow-lg transition hover:bg-[#98141a] hover:text-white cursor-pointer";
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-8" role="dialog" aria-modal="true" aria-label={`Photo: ${step.title.join(" ")}`}>
      <div className="absolute inset-0 bg-[#0e1130]/90 backdrop-blur-sm cursor-zoom-out" onClick={() => onChange(null)} />
      <figure className="relative w-full max-w-5xl">
        <div className="relative rounded-2xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
          <div className="relative h-[58dvh] sm:h-[72dvh] overflow-hidden rounded-[calc(1rem-3px)] bg-[#14183a]">
            <Image key={index} src={step.photo} alt={step.alt} fill sizes="(min-width: 1024px) 1000px, 96vw" className="object-contain" />
          </div>
        </div>
        <button type="button" onClick={() => onChange((index - 1 + STEPS.length) % STEPS.length)} aria-label="Previous photo" className={`${arrow} left-2 sm:-left-5`}><ChevronLeft size={22} /></button>
        <button type="button" onClick={() => onChange((index + 1) % STEPS.length)} aria-label="Next photo" className={`${arrow} right-2 sm:-right-5`}><ChevronRight size={22} /></button>
        <button ref={closeRef} type="button" onClick={() => onChange(null)} aria-label="Close photo" className="absolute -top-3 -right-1 sm:-top-4 sm:-right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#98141a] text-white ring-2 ring-[#f0cf7a] shadow-lg transition hover:bg-white hover:text-[#98141a] cursor-pointer"><X size={18} /></button>
        <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-white">
          <span className="rounded-full bg-[linear-gradient(180deg,#fff0a8,#e8b531_50%,#b57f12)] px-3 py-0.5 text-sm font-bold lining-nums text-[#7a0f14]" style={SERIF}>{String(index + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}</span>
          <span className="font-bold text-lg sm:text-xl" style={SERIF}>{step.title[0]} <span className="text-[#f0cf7a]">{step.title[1]}</span></span>
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#f0cf7a]/90">{TIME_OF_DAY[index]}</span>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}

// The seven steps as a roadmap. On wide screens it is the full board; below that the cards stack
// between the START flag and the GOAL pin.
function DayJourney() {
  // Autoplay: the highlight moves from step to step on its own while the roadmap is on screen. Hovering a card
  // stops it on that card; moving the pointer away lets it carry on from there.
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef, { amount: 0.2 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // The photo shown large (its step number), or null when the large view is closed
  const [zoom, setZoom] = useState<number | null>(null);
  // Phones and tablets (below 1280px): no autoplay. The card that opens follows the scroll: the first card opens as the
  // list reaches the middle of the screen, then closes as the second opens, and so on down to the last.
  const listRef = useRef<HTMLDivElement>(null);
  const [byScroll, setByScroll] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279.98px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      if (!mq.matches || !list) return;
      const r = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.5 - r.top) / Math.max(1, r.height);
      setActive(Math.max(0, Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onMode = () => { setByScroll(mq.matches); setPaused(false); update(); };
    onMode();
    mq.addEventListener("change", onMode);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mq.removeEventListener("change", onMode);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (paused || !inView || byScroll || zoom !== null) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2800);
    return () => clearInterval(timer);
  }, [paused, inView, byScroll, zoom]);
  const hover = (i: number | null) => {
    if (i === null) return setPaused(false);
    setActive(i);
    setPaused(true);
  };
  // START image is drawn 200px wide (scale 200/330); its base disk centre is at (72, 192) in the artwork
  const s = 200 / 330;
  // GOAL pin is drawn 130px wide (scale 130/140); its base centre is at (70, 226) in its box
  const g = 130 / 140;
  return (
    <div id="day-journey" className="mt-8 lg:mt-10 scroll-mt-28">
      <div ref={boardRef} className="relative mx-auto xl:w-[1080px] xl:h-[1300px]">
        <Road />
        <Reveal className="hidden xl:block absolute z-20 legacy-float" style={{ left: START_DISK.x - 72 * s, top: START_DISK.y - 192 * s, width: 200 }}>
          <StartFlag className="w-full h-auto drop-shadow-[0_10px_14px_rgba(122,15,20,0.35)]" />
        </Reveal>
        <div className="hidden xl:block absolute z-20" style={{ left: GOAL_DISK.x - 70 * g, top: GOAL_DISK.y - 226 * g, width: 130 }}>
          <span className="rr-halo absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.45)_0%,transparent_70%)] blur-md" aria-hidden="true" />
          <GoalPin className="relative w-full h-auto drop-shadow-[0_14px_18px_rgba(122,15,20,0.4)]" />
        </div>
        {STEPS.map((_, i) => <RoadPin key={i} i={i} active={active === i} />)}

        {/* Cards: stacked below xl, placed on the board at xl */}
        <StartFlag className="xl:hidden w-40 sm:w-48 h-auto mb-6" />
        <div ref={listRef} className="grid gap-x-6 gap-y-9 md:grid-cols-2 xl:contents">
          {STEPS.map((step, i) => (
            <StepCard key={step.title.join(" ")} step={step} i={i} active={active === i} dimmed={paused && active !== i} onHover={hover} byScroll={byScroll} onZoom={setZoom} />
          ))}
        </div>
        <GoalPin className="xl:hidden mx-auto mt-8 w-24 sm:w-28 h-auto" />
      </div>
      {zoom !== null && <PhotoZoom index={zoom} onChange={setZoom} />}
    </div>
  );
}

const ACTIONS: { label: string; href: string; icon: LucideIcon; style: string }[] = [
  { label: "View Daily Schedule", href: "#day-journey", icon: CalendarDays, style: "bg-gradient-to-b from-[#fbe07a] to-[#e8b531] text-[#14183a] ring-1 ring-[#c9962c]" },
  { label: "Watch Campus Life", href: "/campus-life", icon: PlayCircle, style: "bg-white text-[#14183a] ring-1 ring-[#c9962c] hover:bg-[#fff6dc]" },
  { label: "Book a Campus Tour", href: "/#find-campuses", icon: MapPin, style: "bg-white text-[#14183a] ring-1 ring-[#c9962c] hover:bg-[#fff6dc]" },
  { label: "Enquire Now", href: "/contact", icon: Sparkles, style: "bg-[linear-gradient(180deg,#b3262c,#7a0f14)] text-white ring-1 ring-[#f0cf7a]/70" },
];

// The school day as a seven-step journey
export default function DayInAchariya() {
  return (
    <>
      {/* Intro and the journey of the day, on the same cream section as Careers and Alumni: red and gold corners,
          gold wave lines, sparkles and floating gold icons along the sides */}
      <CreamSection id="day-journey" tone="navy">
        <FlowArt id="day-journey-flow" className="overflow-visible!" />
        <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[6%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[4%] top-[30%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="bulb" className="aw-float left-[3%] top-[55%] w-14 h-14" delay="-2.4s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[80%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="compass" className="aw-float right-[3%] top-[6%] w-14 h-14" delay="-0.6s" />
        <StageArt tone="medal" kind="notes" className="sg-bob right-[4%] top-[30%] w-14 h-14" delay="-1.8s" />
        <StageArt tone="medal" kind="trophy" className="aw-float right-[3%] top-[55%] w-14 h-14" delay="-3s" />
        <StageArt tone="medal" kind="checklist" className="sg-bob right-[4%] top-[80%] w-14 h-14" delay="-1.4s" />
        {/* Faint gold silk lines */}
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-x-0 top-0 w-full h-[600px]" fill="none" aria-hidden="true">
          <path d="M-20 420C260 300 560 520 860 380S1300 220 1460 300" stroke="#e8c46a" strokeOpacity="0.3" strokeWidth="2" />
          <path d="M-20 460C300 340 600 560 900 420S1340 260 1460 340" stroke="#e8c46a" strokeOpacity="0.18" strokeWidth="1.2" />
        </svg>
        {[[4, 18], [10, 48], [6, 78], [94, 22], [90, 55], [95, 84]].map(([x, y], i) => (
          <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="pointer-events-none absolute hidden lg:block w-5 h-5" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
            <path className="why-star" style={{ animationDelay: `${i * 0.6}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
          </svg>
        ))}

        <div className="relative site-container">
          <Reveal className="relative text-center max-w-3xl mx-auto">
            {/* Gold laurels either side of the heading, swaying gently */}
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute -left-28 top-1 h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute -right-28 top-1 h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.35em] text-[#98141a]">
              <span className="h-px w-8 sm:w-12 bg-[#98141a]" aria-hidden="true" />Campus Life<span className="h-px w-8 sm:w-12 bg-[#98141a]" aria-hidden="true" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight text-[#14183a]" style={SERIF}>
              A Day in <span className="rr-title inline-block bg-[linear-gradient(100deg,#98141a_0%,#98141a_38%,#e8b531_50%,#98141a_62%,#98141a_100%)] bg-[length:250%_100%] bg-clip-text text-transparent">ACHARIYA</span> Life
            </h2>
            <p className="mt-2 text-lg sm:text-2xl font-semibold text-[#14183a]">Every Day, from a Little More to Lot More</p>
            <p className="mt-4 text-base sm:text-xl font-bold italic text-[#b3262c]" style={SERIF}>A school day designed as a journey</p>
            <p className="mt-1 text-sm sm:text-base text-slate-700">calm at the start, curious through the middle, confident at the close.</p>
          </Reveal>

          <DayJourney />

          {/* Closing line */}
          <Reveal className="mt-10 lg:mt-14">
            <blockquote className="relative mx-auto max-w-3xl overflow-visible rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-7 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
              <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
              <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
              <p className="relative text-lg sm:text-2xl italic text-white" style={SERIF}>
                A day at ACHARIYA is ordinary only on the calendar. For the child, it is one more step from <span className="font-bold text-[#fad000]">I CAN to ICON.</span>
              </p>
            </blockquote>
          </Reveal>

          {/* Actions */}
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {ACTIONS.map((a) => (
              <Link key={a.label} href={a.href} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-[0_10px_20px_-10px_rgba(120,60,0,0.6)] transition-all hover:-translate-y-0.5 ${a.style}`}>
                <a.icon size={17} aria-hidden="true" /> {a.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </Reveal>
        </div>
      </CreamSection>

      {/* Evening at the hostel: the day carries on after the GOAL, on the same cream section as the roadmap, with a
          crescent moon, stars and floating gold icons */}
      <CreamSection id="day-hostel" tone="navy">
        <FlowArt id="day-hostel-flow" className="overflow-visible!" />
        <StageArt tone="medal" kind="diya" className="aw-float left-[3%] top-[24%] w-14 h-14" delay="-0.4s" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="lotus" className="sg-bob right-[4%] top-[66%] w-14 h-14" delay="-2.2s" />
        {/* Crescent moon with a soft glow */}
        <span className="legacy-float pointer-events-none absolute right-[6%] top-10 hidden md:block w-20 h-20" aria-hidden="true">
          <span className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.35)_0%,transparent_70%)] blur-md" />
          <svg viewBox="0 0 64 64" className="relative w-full h-full drop-shadow-[0_6px_14px_rgba(168,106,5,0.45)]">
            <defs>
              <linearGradient id="eve-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset="0.6" stopColor="#f0bf3c" /><stop offset="1" stopColor="#b57f12" /></linearGradient>
            </defs>
            <path d="M44 6A27 27 0 1 0 58 44 22 22 0 1 1 44 6Z" fill="url(#eve-moon)" />
          </svg>
        </span>
        {/* Twinkling stars */}
        {[[4, 14], [12, 70], [30, 8], [52, 92], [70, 12], [88, 62], [95, 30], [40, 55]].map(([x, y], i) => (
          <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className={`pointer-events-none absolute w-3.5 h-3.5 ${i > 4 ? "hidden lg:block" : ""}`} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
            <path className="why-star" style={{ animationDelay: `${i * 0.5}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill={i % 2 ? "#a99be0" : "#e8b531"} />
          </svg>
        ))}

        <div className="relative site-container">
          {/* Heading, in the same style as the roadmap's */}
          <Reveal className="relative text-center max-w-3xl mx-auto">
            {/* Gold laurels either side of the heading, swaying gently */}
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute -left-28 top-1 h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute -right-28 top-1 h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.35em] text-[#98141a]">
              <span className="h-px w-8 sm:w-12 bg-[#98141a]" aria-hidden="true" />
              <BedDouble size={16} aria-hidden="true" /> For Hostel Students
              <span className="h-px w-8 sm:w-12 bg-[#98141a]" aria-hidden="true" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Evening at the <span className="text-[#98141a]">Hostel</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              After school, hostel life balances learning with personal growth. Peer bonding, emotional care and weekend
              recreation make it joyful and full of memories.
            </p>
          </Reveal>

          <div className="mt-8 lg:mt-12 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
            {/* Photo grid: the courtyard across the top, a room and the dormitory below it */}
            <Reveal className="relative">
              <span className="rr-halo pointer-events-none absolute -inset-4 rounded-[3rem] bg-[radial-gradient(circle,rgba(240,191,60,0.25)_0%,transparent_70%)] blur-xl" aria-hidden="true" />
              <ul className="relative grid grid-cols-2 gap-3 sm:gap-4">
                {HOSTEL_PHOTOS.map((p, i) => (
                  <li key={p.label} className={`group rounded-2xl p-[2.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_22px_40px_-22px_rgba(80,40,0,0.7)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.45),0_26px_44px_-22px_rgba(80,40,0,0.75)] ${i === 0 ? "col-span-2" : ""}`}>
                    <div className={`relative overflow-hidden rounded-[calc(1rem-2.5px)] ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                      <Image src={p.photo} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 420px, 50vw"} className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0)_50%,rgba(20,24,58,0.6)_100%)]" aria-hidden="true" />
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                      {i === 0 && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#14183a]/85 backdrop-blur px-3 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#f0cf7a] ring-1 ring-[#e8b531]/60">
                          <Moon size={12} aria-hidden="true" /> After the School Bell
                        </span>
                      )}
                      <span className="absolute bottom-3 left-3 font-bold text-sm sm:text-base text-white drop-shadow" style={SERIF}>{p.label}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* The four parts of the evening as a short timeline */}
            <div>
              <ol className="relative space-y-5">
                <span className="absolute left-[27px] top-6 bottom-6 w-[2px] bg-[repeating-linear-gradient(180deg,#d4a437_0_6px,transparent_6px_12px)]" aria-hidden="true" />
                {EVENING.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={i * 0.1} className="group relative flex items-center gap-4">
                    <span className={`relative z-10 shrink-0 flex items-center justify-center w-14 h-14 rounded-full ${GOLD} ring-4 ring-white text-[#7a0f14] shadow-[0_10px_20px_-8px_rgba(150,95,0,0.8)] transition-transform duration-700 group-hover:rotate-[360deg] group-hover:scale-110`}>
                      <item.icon size={24} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="relative flex-1 rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_18px_34px_-22px_rgba(120,60,0,0.65)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_0_26px_rgba(240,191,60,0.45),0_24px_40px_-22px_rgba(120,60,0,0.7)]">
                      <div className="relative overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(100deg,#ffffff_0%,#fffaf0_100%)] px-5 py-4 transition-colors duration-500 group-hover:bg-[linear-gradient(100deg,#ffffff_0%,#fff3d6_100%)]">
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                        <span className="block mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8a7cd0]">{item.time}</span>
                        <h3 className="font-bold text-lg sm:text-xl leading-tight text-[#14183a]" style={SERIF}>{item.title}</h3>
                        <span className="mt-1.5 block h-[3px] w-6 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                        <p className="mt-1.5 text-sm leading-snug text-slate-700">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={0.4} className="mt-8 flex flex-wrap items-center gap-3 sm:pl-[72px]">
                <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14,#b3262c)] ring-2 ring-[#e8b531]/70 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_12px_24px_-12px_rgba(122,15,20,0.9)]">
                  <Home size={16} className="text-[#fad000]" aria-hidden="true" /> SCHOOL + HOME = <span className="text-[#fad000]">Complete CHILD Development</span>
                </span>
                <Link href="/campus-life/infrastructure/residential-facilities" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fbe07a] to-[#e8b531] ring-1 ring-[#c9962c] px-5 py-2.5 text-sm font-bold text-[#14183a] shadow-[0_10px_20px_-10px_rgba(120,60,0,0.6)] transition-all hover:-translate-y-0.5">
                  About Hostel Life <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </CreamSection>
    </>
  );
}

export function DayCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-8 lg:py-12">
      <CtaDecor />
      <div className="relative site-container text-center">
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">
          See a Day at ACHARIYA <span className="text-[#f2cf63]">for Yourself</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Visit your nearest campus, meet the team and ask us anything about school life.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Enquire Now <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
