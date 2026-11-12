import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChefHat,
  ChevronRight,
  Cpu,
  FlaskConical,
  GraduationCap,
  Home,
  MapPin,
  MessagesSquare,
  Phone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { higherEducationData, type HigherEducationCollege } from "@/data/collegesData";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import bannerPhoto from "@/assets/images/campus/he-banner-4.webp";

// Site colours only: each college gets one ACHARIYA accent (maroon, navy, gold) on the same cream cards. Buttons stay maroon.
const THEME: Record<HigherEducationCollege["stream"], { icon: LucideIcon; solid: string; ink: string; tint: string; ring: string; glow: string }> = {
  "Arts & Science": {
    icon: BookOpen,
    solid: "from-[#c0262c] to-[#98141a]",
    ink: "text-[#98141a]",
    tint: "bg-[linear-gradient(180deg,#ffffff_0%,#fdf8ef_100%)]",
    ring: "ring-[#ecdfc6]",
    glow: "hover:shadow-[0_26px_50px_-24px_rgba(152,20,26,0.5)]",
  },
  Engineering: {
    icon: Cpu,
    solid: "from-[#27306f] to-[#14183a]",
    ink: "text-[#14183a]",
    tint: "bg-[linear-gradient(180deg,#ffffff_0%,#fdf8ef_100%)]",
    ring: "ring-[#ecdfc6]",
    glow: "hover:shadow-[0_26px_50px_-24px_rgba(20,24,58,0.55)]",
  },
  "Hotel Management": {
    icon: ChefHat,
    solid: "from-[#e8b531] to-[#b57f12]",
    ink: "text-[#8f6c22]",
    tint: "bg-[linear-gradient(180deg,#ffffff_0%,#fdf8ef_100%)]",
    ring: "ring-[#ecdfc6]",
    glow: "hover:shadow-[0_26px_50px_-24px_rgba(181,127,18,0.55)]",
  },
};

const HIGHLIGHTS: { icon: LucideIcon; text: string }[] = [
  { icon: Award, text: "Affiliated & Approved Programmes" },
  { icon: FlaskConical, text: "State-of-the-Art Labs & Infrastructure" },
  { icon: Briefcase, text: "Excellent Placement Track Record" },
  { icon: Sparkles, text: "Holistic Personality Development" },
];

const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

// Navy banner (the footer blue): title on the left, a college building on the right, a gold wave along the bottom
function Banner() {
  return (
    <section className="relative overflow-hidden text-white bg-[radial-gradient(ellipse_at_top_left,#22285a_0%,#14183A_55%,#0f1230_100%)]">
      {/* Building photo fading into the navy from the left */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[60%] md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.35)_10%,rgba(0,0,0,0.8)_20%,#000_30%)]" aria-hidden="true">
        <Image src={bannerPhoto} alt="" fill preload sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[50%_20%]" />
        <span className="absolute inset-0 max-md:bg-[linear-gradient(90deg,rgba(15,18,48,0.92)_0%,rgba(20,24,58,0.7)_100%)]" />
      </div>

      <div className="relative site-container min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] flex items-center pb-16 sm:pb-20 pt-10">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#f2cf63]">Academics</span>
            <span className="h-px w-12 bg-gradient-to-r from-[#f2cf63] to-transparent" aria-hidden="true" />
          </div>
          <h1 className={`${pageSerif.className} mt-3 font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight drop-shadow-lg`}>Higher Education</h1>
          <p className="mt-4 text-sm sm:text-lg text-white/90 leading-relaxed">
            A range of UG &amp; PG programmes across Arts, Science, Engineering and Hospitality.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {higherEducationData.map((c) => (
              <span key={c.id} className="rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm px-3.5 py-1.5 text-xs sm:text-sm font-semibold">
                {c.stream}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Gold wave into the page */}
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px w-full h-[50px] sm:h-[76px]" aria-hidden="true">
        <defs>
          <linearGradient id="he-gold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9971c" />
            <stop offset="0.35" stopColor="#fbe36a" />
            <stop offset="0.7" stopColor="#d9a520" />
            <stop offset="1" stopColor="#fff1a0" />
          </linearGradient>
        </defs>
        <path d="M0 50C260 104 520 92 760 62C1000 32 1220 22 1440 46V100H0Z" fill="url(#he-gold)" />
        <path d="M0 64C260 116 520 104 760 76C1000 46 1220 38 1440 60V100H0Z" fill="#fdf8ef" />
      </svg>
    </section>
  );
}

// Either side of the content (wide screens only): rising gold sparks and a dotted gold line with a light running down it.

function SideDecor() {
  return (
    <>
      {[false, true].map((flip) => (
        <div
          key={String(flip)}
          className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`}
          aria-hidden="true"
        >
          {/* Dotted gold line with a light running down it */}
          <span className="absolute top-0 bottom-0 left-[46%] w-px bg-[repeating-linear-gradient(180deg,#d4a437_0_4px,transparent_4px_12px)] opacity-50">
            <span className="he-runner absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#e8b531] shadow-[0_0_10px_3px_rgba(232,181,49,0.6)]" style={{ animationDelay: flip ? "-4s" : "0s" }} />
          </span>
          <SideSparks rise={900} pace={1.6} stars={false} />
        </div>
      ))}
    </>
  );
}

// Orbit emblem shown in the side space next to its own college card (wide screens only):
// a gold medallion with the college icon, three college dots circling it, and the stream name below.
function CollegeEmblem({ icon: Icon, label, side, delay }: { icon: LucideIcon; label: string; side: "left" | "right"; delay: number }) {
  // Centred in the margin between the card and the screen edge
  const offset = "calc(100% + max(16px, ((100vw - var(--site-width)) / 2 - 144px) / 2))";
  return (
    <span
      className="hidden min-[1600px]:block pointer-events-none absolute top-1/2 -translate-y-1/2 w-36 h-36"
      style={side === "left" ? { right: offset } : { left: offset }}
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full border-2 border-dashed border-[#d4a437]/50" />
      <span className="absolute inset-5 rounded-full bg-[radial-gradient(circle,rgba(240,207,122,0.25)_0%,transparent_70%)]" />
      <span className="he-orbit absolute inset-0" style={{ animationDelay: `${delay}s` }}>
        <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-[#98141a] ring-2 ring-white shadow" />
        <span className="absolute bottom-[10%] left-[3%] w-3 h-3 rounded-full bg-[#14183a] ring-2 ring-white shadow" />
        <span className="absolute bottom-[10%] right-[3%] w-3 h-3 rounded-full bg-[#e8b531] ring-2 ring-white shadow" />
      </span>
      <span className="he-cap-soft absolute inset-0 m-auto w-16 h-16 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_55%,#b57f12_100%)] text-[#6d0d12] flex items-center justify-center shadow-[0_14px_26px_-12px_rgba(181,127,18,0.8)] ring-4 ring-white">
        <Icon size={28} strokeWidth={1.9} />
      </span>
      <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#14183a] ring-1 ring-[#ecdfc6] shadow-sm">{label}</span>
    </span>
  );
}

// Centred in the side space between the college cards and the screen edge (wide screens only)
const SIDE_OFFSET = "calc(100% + max(16px, ((100vw - var(--site-width)) / 2 - 160px) / 2))";

// Left of the college cards: the path from classroom to career, each step lighting up in turn
const LADDER: { icon: LucideIcon; label: string }[] = [
  { icon: BookOpen, label: "Learn" },
  { icon: FlaskConical, label: "Practise" },
  { icon: GraduationCap, label: "Graduate" },
  { icon: Briefcase, label: "Get Placed" },
];

function CareerLadder() {
  return (
    <div className="hidden min-[1600px]:flex pointer-events-none absolute top-1/2 -translate-y-1/2 w-40 flex-col items-center" style={{ right: SIDE_OFFSET }} aria-hidden="true">
      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#98141a]">Classroom to Career</span>
      <div className="relative mt-4 flex flex-col items-center gap-5">
        {/* Dotted gold track with a light climbing it */}
        <span className="absolute top-5 bottom-5 left-1/2 -translate-x-1/2 w-px bg-[repeating-linear-gradient(180deg,#d4a437_0_4px,transparent_4px_10px)]">
          <span className="he-climb absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#e8b531] shadow-[0_0_10px_3px_rgba(232,181,49,0.7)]" />
        </span>
        {[...LADDER].reverse().map((step, i, arr) => (
          <span key={step.label} className="relative flex flex-col items-center">
            <span
              className="he-step w-11 h-11 rounded-full bg-white ring-2 ring-[#ecdfc6] text-[#14183a] flex items-center justify-center shadow-[0_10px_20px_-12px_rgba(20,24,58,0.6)]"
              style={{ animationDelay: `${(arr.length - 1 - i) * 1}s` }}
            >
              <step.icon size={19} strokeWidth={1.9} />
            </span>
            <span className="mt-1 rounded-full bg-[#fdf8ef] px-2 text-[11px] font-bold text-[#14183a]">{step.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Right of the college cards: a graduation cap tossed in the air with gold confetti
const CONFETTI = [
  { x: -46, y: -30, c: "#98141a" },
  { x: 44, y: -38, c: "#e8b531" },
  { x: -30, y: -62, c: "#e8b531" },
  { x: 30, y: -66, c: "#14183a" },
  { x: 0, y: -80, c: "#98141a" },
  { x: -56, y: -6, c: "#14183a" },
  { x: 56, y: -10, c: "#98141a" },
];

function CapToss() {
  return (
    <div className="hidden min-[1600px]:flex pointer-events-none absolute top-1/2 -translate-y-1/2 w-40 flex-col items-center" style={{ left: SIDE_OFFSET }} aria-hidden="true">
      <div className="relative w-40 h-48">
        {/* Confetti bursting from the top of the toss */}
        <span className="absolute left-1/2 top-16">
          {CONFETTI.map((p) => (
            <span
              key={`${p.x}${p.y}`}
              className="he-confetti absolute w-2 h-2 rounded-[2px]"
              style={{ background: p.c, ["--cx" as string]: `${p.x}px`, ["--cy" as string]: `${p.y}px` }}
            />
          ))}
        </span>
        {/* The cap */}
        <span className="he-toss absolute left-1/2 top-20 -ml-8 w-16 h-16 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_55%,#b57f12_100%)] ring-4 ring-white text-[#14183a] flex items-center justify-center shadow-[0_14px_26px_-12px_rgba(181,127,18,0.8)]">
          <GraduationCap size={32} strokeWidth={2} />
        </span>
        {/* Shadow on the ground, shrinking as the cap rises */}
        <span className="he-toss-shadow absolute left-1/2 bottom-3 -ml-10 w-20 h-3 rounded-[50%] bg-[#14183a]/15" />
      </div>
      <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#98141a] ring-1 ring-[#ecdfc6] shadow-sm">Celebrate Success</span>
    </div>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="bg-[#fdf8ef]">
      <ol className="site-container flex flex-wrap items-center gap-1.5 pt-1 pb-3 text-xs sm:text-sm font-semibold text-[#14183a]/70">
        <li><Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#98141a]"><Home size={14} aria-hidden="true" /> Home</Link></li>
        <li aria-hidden="true"><ChevronRight size={14} className="text-[#c9962c]" /></li>
        <li><Link href="/academics" className="hover:text-[#98141a]">Academics</Link></li>
        <li aria-hidden="true"><ChevronRight size={14} className="text-[#c9962c]" /></li>
        <li aria-current="page" className="text-[#98141a]">Higher Education</li>
      </ol>
    </nav>
  );
}

export default function HigherEducation() {
  return (
    <>
      <Banner />
      <Breadcrumb />

      <div className="relative overflow-hidden bg-[#fdf8ef] pb-14 sm:pb-20">
        <SideDecor />
        <div className="relative site-container">
          {/* ── The three colleges at a glance ── */}
          <div className="mt-10 sm:mt-14 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
              <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Three colleges, one promise</span>
              <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            </div>
            <h2 className={`${pageSerif.className} mt-3 font-bold text-3xl sm:text-5xl tracking-tight text-[#14183a]`}>
              Our{" "}
              <span className={`${pageSerif.className} relative inline-block text-brand-red`}>
                Colleges
                {/* Gold cap bobbing past the last letter */}
                <GraduationCap className="he-cap absolute -top-[0.45em] -right-[0.6em] w-[0.7em] h-[0.7em] text-brand-gold" strokeWidth={2.2} aria-hidden="true" />
              </span>
            </h2>
            {/* Three dots, one per college, lighting up in turn */}
            <span className="mt-4 flex items-center justify-center gap-2" aria-hidden="true">
              {["bg-[#98141a]", "bg-[#14183a]", "bg-[#e8b531]"].map((c, i) => (
                <span key={c} className={`he-dot w-2.5 h-2.5 rounded-full ${c}`} style={{ animationDelay: `${i * 0.5}s` }} />
              ))}
            </span>
          </div>

          <div className="relative mt-8 sm:mt-10 grid grid-cols-1 max-lg:max-w-xl max-lg:mx-auto lg:grid-cols-3 gap-6">
            <CareerLadder />
            <CapToss />
            {higherEducationData.map((college, i) => {
              const theme = THEME[college.stream];
              return (
                <a
                  key={college.id}
                  href={`#${college.href}`}
                  className={`group relative flex flex-col rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_22px_40px_-28px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-2 ${theme.glow}`}
                >
                  <span className="relative flex flex-1 flex-col overflow-hidden rounded-[calc(1.5rem-2px)] bg-[linear-gradient(180deg,#ffffff_0%,#fdf8ef_100%)]">
                    {/* Coloured header: stream, running number and a band of light */}
                    <span className={`relative overflow-hidden h-24 bg-gradient-to-br ${theme.solid} px-5 pt-4 text-white`}>
                      <span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-white/20" style={{ animationDelay: `${i * 1.6}s` }} aria-hidden="true" />
                      <span className="relative flex items-center gap-2">
                        <theme.icon size={18} aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-[0.16em]">{college.stream}</span>
                      </span>
                      <span className={`${pageSerif.className} lining-nums absolute -top-2 right-3 font-black text-7xl text-white/15 select-none`} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>

                    {/* Logo tile overlapping the header */}
                    <span className="relative -mt-12 mx-auto flex items-center justify-center h-24 w-[78%] max-w-[230px] rounded-2xl bg-white ring-1 ring-[#ecdfc6] p-3 shadow-[0_16px_30px_-16px_rgba(20,24,58,0.55)] transition-transform duration-500 group-hover:scale-[1.04]">
                      <Image src={college.logo} alt={`${college.name} logo`} className="max-h-full w-auto object-contain" sizes="230px" />
                    </span>

                    <span className="flex flex-1 flex-col items-center text-center px-5 sm:px-6 pt-5 pb-6">
                      <span className={`${pageSerif.className} block font-bold text-[#14183a] text-lg sm:text-xl leading-snug min-h-[3.2em] flex items-center`}>{college.name}</span>
                      <span className="mt-3 flex items-center gap-2" aria-hidden="true">
                        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#c9962c]" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-[#c9962c]" />
                        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#c9962c]" />
                      </span>
                      <span className="mt-3 block text-[13.5px] sm:text-sm text-slate-600 leading-relaxed">{college.smallDesc}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14183a]/70">
                        <MapPin size={14} className="text-brand-red" aria-hidden="true" /> {college.city}
                      </span>
                      <span className="mt-auto pt-5 w-full">
                        <span className="relative overflow-hidden flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_20px_-10px_rgba(122,15,20,0.9)] transition-all duration-300 group-hover:gap-3">
                          Know More <ArrowRight size={16} aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </span>
                </a>
              );
            })}
          </div>

          {/* ── One card per college: poster on the left (right on every second card), details beside it ── */}
          <div className="mt-12 sm:mt-16 space-y-8 sm:space-y-10">
            {higherEducationData.map((college, i) => {
              const theme = THEME[college.stream];
              const flip = i % 2 === 1;
              return (
                <article
                  key={college.id}
                  id={college.href}
                  className="scroll-mt-32 group/card relative rounded-[1.75rem] p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_30px_60px_-36px_rgba(20,24,58,0.7)] transition-shadow duration-500 hover:shadow-[0_36px_70px_-34px_rgba(20,24,58,0.8)]"
                >
                  {/* This college's emblem in the side space: left of AASC and ASTHM, right of ACET */}
                  <CollegeEmblem icon={theme.icon} label={college.stream} side={flip ? "right" : "left"} delay={i * -2.5} />
                  <div className="relative overflow-hidden rounded-[calc(1.75rem-2px)] bg-[linear-gradient(160deg,#ffffff_0%,#fdf8ef_100%)]">
                    {/* Coloured strip along the top, with a gold glint running across it */}
                    <span className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.solid}`} aria-hidden="true">
                      <span className="he-glint absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-[#fff3b0] to-transparent" style={{ animationDelay: `${i * 1.2}s` }} />
                    </span>
                    {/* Big faded number and a soft dotted pattern in the corner */}
                    <span className={`${pageSerif.className} lining-nums pointer-events-none absolute ${flip ? "left-4" : "right-4"} -top-4 font-black text-[9rem] leading-none text-[#c9962c]/10 select-none`} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`pointer-events-none absolute ${flip ? "left-6" : "right-6"} bottom-6 w-28 h-20 opacity-40 bg-[radial-gradient(#c9962c_1.2px,transparent_1.3px)] [background-size:12px_12px]`} aria-hidden="true" />

                    <div className="relative grid grid-cols-1 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 xl:gap-10 items-center p-4 pt-6 sm:p-7 xl:p-9">
                      {/* Poster: floats gently, lifts on hover */}
                      <div className={`relative w-full max-w-md mx-auto xl:max-w-none ${flip ? "xl:order-2" : ""}`}>
                        <div className="he-float relative" style={{ animationDelay: `${i * 0.8}s` }}>
                          <span className={`absolute -inset-2.5 rounded-[1.4rem] bg-gradient-to-br ${theme.solid} opacity-15 ${flip ? "rotate-2" : "-rotate-2"} transition-transform duration-500 group-hover/card:rotate-0`} aria-hidden="true" />
                          <div className="group relative aspect-square overflow-hidden rounded-2xl ring-2 ring-white bg-[#14183a] shadow-[0_24px_44px_-24px_rgba(20,24,58,0.8)]">
                            <Image
                              src={college.poster}
                              alt={`${college.name} admissions poster`}
                              fill
                              sizes="(min-width: 768px) 40vw, 100vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-white/20" style={{ animationDelay: `${i * 2}s` }} aria-hidden="true" />
                          </div>
                        </div>
                        {/* Stream badge */}
                        <span className={`absolute -bottom-4 ${flip ? "-right-2 sm:-right-4" : "-left-2 sm:-left-4"} flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_18px_36px_-18px_rgba(20,24,58,0.7)] ring-1 ring-[#ecdfc6]`}>
                          <span className={`legacy-pulse w-9 h-9 rounded-full bg-gradient-to-br ${theme.solid} text-white flex items-center justify-center`}>
                            <theme.icon size={18} aria-hidden="true" />
                          </span>
                          <span className="text-left leading-tight">
                            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">College {String(i + 1).padStart(2, "0")}</span>
                            <span className="block text-sm font-extrabold text-[#14183a]">{college.stream}</span>
                          </span>
                        </span>
                      </div>

                      {/* Details */}
                      <div className={`relative ${flip ? "xl:order-1" : ""}`}>
                        <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${theme.solid} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm`}>
                          <Sparkles size={12} aria-hidden="true" /> Admissions Open 2026–27
                        </span>
                        <h3 className={`${pageSerif.className} mt-3 font-bold text-[#14183a] text-2xl sm:text-[1.9rem] leading-tight`}>{college.name}</h3>
                        <p className="mt-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#c0262c]">{college.tagline}</p>
                        <span className="mt-4 flex items-center gap-2" aria-hidden="true">
                          <span className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#c9962c] to-[#f0cf7a]" />
                          <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
                        </span>
                        <p className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">{college.fullDesc}</p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {HIGHLIGHTS.map((h, j) => (
                            <li
                              key={h.text}
                              className="he-chip group/h relative overflow-hidden flex items-center gap-3 rounded-xl bg-white ring-1 ring-[#ecdfc6] px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#e8b531] hover:shadow-[0_12px_22px_-16px_rgba(152,20,26,0.6)]"
                              style={{ animationDelay: `${j * 0.6}s` }}
                            >
                              <span className={`w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br ${theme.solid} text-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover/h:scale-110 group-hover/h:-rotate-6`}>
                                <h.icon size={15} aria-hidden="true" />
                              </span>
                              <span className="text-[13px] font-semibold text-[#14183a]">{h.text}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 rounded-2xl bg-[#fdf8ef] ring-1 ring-[#ecdfc6] px-4 py-3 flex flex-col gap-2.5 text-sm text-slate-700">
                          <span className="flex items-start gap-2.5">
                            <Phone size={17} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
                            <span className="flex flex-wrap gap-x-2 gap-y-1">
                              {college.phones.map((phone) => (
                                <a key={phone} href={tel(phone)} className="font-semibold text-[#14183a] hover:text-brand-red transition-colors">{phone}</a>
                              ))}
                              {college.landline && <span className="text-slate-500">({college.landline})</span>}
                            </span>
                          </span>
                          <span className="flex items-start gap-2.5">
                            <MapPin size={17} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
                            <span className="leading-relaxed">{college.location}</span>
                          </span>
                        </div>

                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                          <a
                            href={college.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/b relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] px-7 py-3 text-sm font-bold text-white shadow-[0_14px_26px_-12px_rgba(122,15,20,0.9)] transition-all hover:-translate-y-0.5"
                          >
                            <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                            <span className="relative inline-flex items-center gap-2">Know More <ArrowRight size={16} className="transition-transform group-hover/b:translate-x-1" aria-hidden="true" /></span>
                          </a>
                          <a
                            href={tel(college.phones[0])}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white ring-1 ring-[#e6dccb] px-7 py-3 text-sm font-bold text-[#14183a] shadow-[0_10px_22px_-14px_rgba(20,24,58,0.6)] transition-all hover:-translate-y-0.5 hover:ring-brand-red/40 hover:text-brand-red"
                          >
                            <MessagesSquare size={16} aria-hidden="true" /> Enquire Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
