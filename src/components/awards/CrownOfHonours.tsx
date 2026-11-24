import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Gem, Globe, GraduationCap, HeartHandshake, Landmark, Leaf, Lightbulb, Medal, Star as StarIcon, Trophy, UserRound, Users, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import CountUp from "./CountUp";
import NotableAwards from "./NotableAwards";
import Sparkles from "./Sparkles";

// Content from the ACHARIYA core content, "3. Awards & Honours"

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const NUMBERS: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "600+", label: "World Records", icon: Globe },
  { value: "540+", label: "National Awards and Accolades", icon: Trophy },
  { value: "300+", label: "National Champions", icon: Medal },
  { value: "1,000+", label: "State-Level Champions", icon: StarIcon },
];

const JEWELS: { award: string; by: string; icon: LucideIcon }[] = [
  { award: "Rashtriya Ratna Award", by: "Global Economic Council", icon: Gem },
  { award: "Indira Gandhi Sadbhavana Award", by: "Global Economic Council", icon: HeartHandshake },
  { award: "Edu Icon Award", by: "The Times of India", icon: GraduationCap },
  { award: "Trendsetter Award", by: "Times Interact", icon: Lightbulb },
  { award: "Holistic Education Award", by: "News7, Aatral Migu Asiriyar Virudhugal 2026", icon: Leaf },
  { award: "Best Educator Award", by: "Youth Peace Centre, Puducherry", icon: Users },
  { award: "Outstanding Youth Award in Academics & Leadership", by: "JCI India", icon: Award },
  { award: "Alumnus of the Decade Award", by: "Infinite Thoughts Journal", icon: StarIcon },
];

const GROUPS: { icon: LucideIcon; title: string; items: string[] }[] = [
  {
    icon: Globe,
    title: "The World Takes Note",
    items: ["British Council International School Award 2019–22", "Elite World Records", "Guinness World Records"],
  },
  {
    icon: Landmark,
    title: "The Nation Recognises",
    items: [
      "NITI Aayog Atal Innovation Mission IBM Award",
      "G20 & Fit India Certificate of Appreciation",
      "Swachh Bharat Swachh Vidyalaya Puraskar, 5 Star Rating 2017–18",
      "Great Place to Study Certified",
      "ACHARIYA Siksha Mandir: 7 Star Rated School",
      "ACHARIYA Bala Siksha Mandir: 5 Star Rated School",
    ],
  },
  {
    icon: Trophy,
    title: "Ranked Among the Best",
    items: [
      "Careers 360 India's Best Schools 2024",
      "Education World India School Rankings 2022–23",
      "Asian Education Best School of the Year 2022",
      "Education Icon Awards Best School of the Year 2022",
      "All India Citizens Development Centre Best School Award 2023",
      "SA Indian School Best School of the Year Award, New Delhi",
    ],
  },
  {
    icon: Medal,
    title: "Where Leaders and Champions Are Made",
    items: [
      "Leader in Me Leadership School",
      "Child Leader Awards 2015",
      "National Astronomy & Science Olympiad",
      "SOF Olympiads Letter of Appreciation 2022–23",
      "Pondicherry District Yogasana Sports Championship 2022",
    ],
  },
];


function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] ${light ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>
      <span className={`h-px w-8 sm:w-12 ${light ? "bg-[#f0cf7a]" : "bg-[#98141a]"}`} aria-hidden="true" />
      {children}
      <span className={`h-px w-8 sm:w-12 ${light ? "bg-[#f0cf7a]" : "bg-[#98141a]"}`} aria-hidden="true" />
    </span>
  );
}


function Laurel({ className = "", flip }: { className?: string; flip?: boolean }) {
  return (
    <Image
      src="/images/rankings/laurel-left-v2.webp"
      alt=""
      width={246}
      height={342}
      className={`pointer-events-none absolute w-36 lg:w-52 h-auto opacity-40 sepia-[0.2] ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}

// Solid black crown with a ball on each point
function BlackCrown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} aria-hidden="true">
      <path d="M5 11l9 9 10-14 10 14 9-9-3 18H8z" fill="#14140f" />
      <rect x="8" y="30" width="32" height="4" rx="1.5" fill="#14140f" />
      <circle cx="5" cy="9.5" r="3" fill="#14140f" />
      <circle cx="24" cy="4" r="3.2" fill="#14140f" />
      <circle cx="43" cy="9.5" r="3" fill="#14140f" />
    </svg>
  );
}

// Soft satin folds across the cream background
function Silk() {
  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="silk-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="silk-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ecd3a0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ecd3a0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ecd3a0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 120C300 40 520 220 820 140S1260 30 1440 90V0H0Z" fill="url(#silk-a)" opacity="0.7" />
      <path d="M0 330C260 250 560 400 900 300S1300 230 1440 280V400H0Z" fill="url(#silk-b)" opacity="0.6" />
      <path d="M0 170C320 90 560 260 860 180S1280 80 1440 140" fill="none" stroke="url(#silk-a)" strokeWidth="18" opacity="0.8" />
      <path d="M0 260C340 190 600 330 900 250S1290 170 1440 220" fill="none" stroke="url(#silk-b)" strokeWidth="10" opacity="0.6" />
      <path d="M0 300C360 230 620 360 920 280S1300 200 1440 250" fill="none" stroke="url(#silk-a)" strokeWidth="6" opacity="0.9" />
    </svg>
  );
}

function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" className={`block w-40 sm:w-48 h-auto ${className}`} aria-hidden="true">
      <path d="M2 10H74M126 10H198" stroke="#98141a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M100 3l6 7-6 7-6-7z" fill="#98141a" />
      <path d="M92 10c-4-6-12-6-14 0 2 6 10 6 14 0zM108 10c4-6 12-6 14 0-2 6-10 6-14 0z" fill="none" stroke="#98141a" strokeWidth="1.5" />
      <circle cx="74" cy="10" r="2" fill="#98141a" />
      <circle cx="126" cy="10" r="2" fill="#98141a" />
    </svg>
  );
}

export default function CrownOfHonours() {
  return (
    <>
      {/* Intro */}
      <section className="relative isolate overflow-hidden pt-12 pb-14 lg:pt-16 lg:pb-20 bg-[linear-gradient(180deg,#fdf9f1_0%,#fbf3e4_55%,#f7ecd6_100%)]">
        {/* Red corners and the moving gold backdrop, as on Colleges and Schools */}
        <CreamDecor id="crown-decor" className="-z-10" />
        <FlowArt id="crown-flow" lines={false} className="-z-10" />
        {/* Gold dots rising through the section, as in the numbers band below */}
        {[5, 14, 23, 33, 44, 56, 67, 77, 86, 95].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#e8b531] shadow-[0_0_10px_3px_rgba(232,181,49,0.6)]" style={{ left: `${x}%`, width: 5 + (i % 3) * 2, height: 5 + (i % 3) * 2, animationDelay: `${-i * 1.1}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Silk />
        <Laurel className="hidden md:block left-6 lg:left-[5%] top-1/2 -translate-y-1/2" />
        <Laurel className="hidden md:block right-6 lg:right-[5%] top-1/2 -translate-y-1/2" flip />
        <div className="relative site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 sm:gap-6" aria-hidden="true">
              <span className="h-[2px] w-16 sm:w-28 rounded-full bg-gradient-to-r from-transparent to-[#d9b45a]" />
              <span className="legacy-float relative flex items-center justify-center w-40 h-28 sm:w-48 sm:h-32">
                <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="absolute left-0 bottom-0 h-full w-auto" />
                <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="absolute right-0 bottom-0 h-full w-auto -scale-x-100" />
                <span className="relative flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-full overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#fff3a6_0%,#ffd84a_35%,#f2b51c_70%,#d18f0a_100%)] shadow-[0_12px_24px_-10px_rgba(150,95,0,0.9),inset_0_-4px_8px_rgba(170,100,0,0.35)]">
                  <span className="absolute inset-x-2 top-1 h-1/2 rounded-full bg-gradient-to-b from-white/70 to-transparent" />
                  <BlackCrown className="relative w-10 sm:w-12 h-auto mt-1" />
                </span>
              </span>
              <span className="h-[2px] w-16 sm:w-28 rounded-full bg-gradient-to-l from-transparent to-[#d9b45a]" />
            </div>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-5 font-bold leading-[1.05] tracking-tight text-[#14183a]" style={SERIF}>
              The Crown of <span className="text-[#98141a]">Honours</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl font-medium leading-snug text-[#1f2550]">
              A testament to our unwavering pursuit of excellence.
            </p>
            <Flourish className="mt-5 mx-auto" />
            <p className="mt-6 text-sm sm:text-[17px] leading-relaxed text-[#2a2f4f]">
              ACHARIYA has been consistently recognized at national, state, and regional levels for
              <br className="hidden lg:block" /> academic leadership, innovative learning, student achievements, and impactful community initiatives.
            </p>
          </Reveal>
        </div>
      </section>

      {/* A story written in numbers */}
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-12 text-white bg-[radial-gradient(ellipse_at_50%_0%,#26307a_0%,#161d5a_50%,#0d1240_100%)]">
        <span className="pointer-events-none absolute -right-20 -bottom-24 w-96 h-60 rounded-full bg-[radial-gradient(ellipse,rgba(255,170,60,0.35)_0%,transparent_65%)]" aria-hidden="true" />
        <span className="pointer-events-none absolute -left-24 -top-24 w-80 h-60 rounded-full bg-[radial-gradient(ellipse,rgba(120,140,255,0.18)_0%,transparent_65%)]" aria-hidden="true" />
        {[4, 11, 18, 26, 34, 42, 50, 58, 66, 74, 82, 89, 96].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, animationDelay: `${-i * 0.9}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="text-center"><Label light>A Story Written in Numbers</Label></Reveal>
          <ul className="mt-8 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 sm:gap-x-6">
            {NUMBERS.map((n, i) => (
              <li key={n.label} style={{ animationDelay: `${(i % 4) * 0.15}s` }} className={`he-enter ${i % 4 === 0 ? "he-enter-0" : i % 4 === 3 ? "he-enter-2" : "he-enter-1"} group relative transition-transform duration-300 hover:-translate-y-1.5`}>
                <div className="relative h-full overflow-hidden rounded-2xl bg-[linear-gradient(170deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.03)_100%)] ring-1 ring-white/15 backdrop-blur-sm px-4 pt-11 pb-7 text-center shadow-[0_24px_44px_-22px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:ring-[#e8b531]/60 group-hover:shadow-[0_0_30px_rgba(240,191,60,0.25)]">
                  <span className="pointer-events-none absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#f0cf7a] to-transparent" aria-hidden="true" />
                  <span className="pointer-events-none absolute bottom-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#f2a93b] to-transparent blur-[1px]" aria-hidden="true" />
                  <CountUp value={n.value} className={`relative block font-bold text-4xl sm:text-5xl lining-nums ${GOLD_TEXT}`} style={SERIF} />
                  <span className="relative mt-2 block text-sm sm:text-base font-semibold text-white/90">{n.label}</span>
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animationDelay: `${i * 1.1}s` }} aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-[#161d5a] ring-1 ring-white/15 text-[#f2c94c] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                  <n.icon size={28} strokeWidth={2.1} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eight jewels conferred on the Founder */}
      <section className="relative isolate overflow-hidden pt-10 lg:pt-20 pb-10 lg:pb-24 bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#fdf8ef_50%,#f6ead2_100%)]">
        <FlowArt id="jewels-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="badge" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="shield" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        {/* Red and gold waves along the top and bottom edges */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-14 sm:h-24" aria-hidden="true">
          <defs>
            <linearGradient id="jw-red" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6e0b10" />
              <stop offset="1" stopColor="#a8161d" />
            </linearGradient>
            <linearGradient id="jw-goldband" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff0a8" />
              <stop offset="0.25" stopColor="#d9a21b" />
              <stop offset="0.5" stopColor="#fff4c2" />
              <stop offset="0.75" stopColor="#d9a21b" />
              <stop offset="1" stopColor="#fff0a8" />
            </linearGradient>
          </defs>
          <path d="M0 0H1440V40C1080 110 360 110 0 40Z" fill="url(#jw-red)" />
          <path d="M0 40C360 110 1080 110 1440 40" fill="none" stroke="url(#jw-goldband)" strokeWidth="6" />
          <path d="M0 58C360 122 1080 122 1440 58" fill="none" stroke="url(#jw-goldband)" strokeWidth="1.5" opacity="0.7" />
        </svg>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-24" aria-hidden="true">
          <path d="M0 120H1440V80C1080 10 360 10 0 80Z" fill="url(#jw-red)" />
          <path d="M0 80C360 10 1080 10 1440 80" fill="none" stroke="url(#jw-goldband)" strokeWidth="6" />
          <path d="M0 62C360 -2 1080 -2 1440 62" fill="none" stroke="url(#jw-goldband)" strokeWidth="1.5" opacity="0.7" />
        </svg>
        <Sparkles />
        {/* Gold trophy on the left and the star trophy on the right */}
        <Image src="/images/awards/jewels-trophy.webp" alt="" width={270} height={180} className="aw-float hidden xl:block pointer-events-none absolute -left-4 top-[42%] w-[19rem] h-auto [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]" aria-hidden="true" />
        <Image src="/images/awards/jewels-star.webp" alt="" width={207} height={225} style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-2 top-[36%] w-[15rem] h-auto [mask-image:radial-gradient(closest-side,#000_60%,transparent_100%)]" aria-hidden="true" />


        <div className="relative site-container">
          <Reveal className="relative text-center max-w-5xl mx-auto sm:px-28">
            <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-0 h-28 lg:h-32 w-auto" aria-hidden="true" />
            <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-0 h-28 lg:h-32 w-auto -scale-x-100" aria-hidden="true" />
            <Label>Eight Jewels</Label>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Conferred on <span className="text-[#98141a] whitespace-nowrap">Dr. J. Arawindhan</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#2a2f4f]">Founder &amp; Chief Mentor, ACHARIYA</p>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-20 sm:w-28 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-3 h-3 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c] shadow-[0_0_8px_rgba(201,150,44,0.6)]" />
              <span className="h-[2px] w-20 sm:w-28 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <ol className="mt-10 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
            {JEWELS.map((j, i) => (
              <li key={j.award} style={{ animationDelay: `${(i % 4) * 0.12}s` }} className={`he-enter ${i % 4 === 0 ? "he-enter-0" : i % 4 === 3 ? "he-enter-2" : "he-enter-1"} group relative h-full`}>
                <div className="relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f6e3b0_0%,#e3c27a_50%,#c9962c_100%)] shadow-[0_18px_34px_-20px_rgba(150,95,0,0.6)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_44px_-18px_rgba(152,20,26,0.45)] group-hover:bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#c9962c_100%)]">
                  <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(170deg,#ffffff_0%,#fffaf0_70%,#fbf1dc_100%)] px-5 pt-5 pb-7 text-center">
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%]" aria-hidden="true" />
                    {/* Red and gold sweep in the bottom-right corner */}
                    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 w-3/4 h-10" aria-hidden="true">
                      <path d="M200 0C150 30 90 50 0 60H200Z" fill="#98141a" />
                      <path d="M200 8C150 36 90 54 10 60" fill="none" stroke="#e8b531" strokeWidth="4" />
                      <path d="M200 22C160 42 110 56 60 60" fill="none" stroke="#fff0a8" strokeWidth="1.5" />
                    </svg>
                    {/* Red medal inside a gold laurel wreath */}
                    <span className="relative mx-auto flex items-center justify-center w-24 h-16" aria-hidden="true">
                      <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="absolute left-0 bottom-0 h-full w-auto" />
                      <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="absolute right-0 bottom-0 h-full w-auto -scale-x-100" />
                      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-2 ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <j.icon size={26} strokeWidth={1.9} />
                      </span>
                    </span>
                    <h3 className="relative mt-3 font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{j.award}</h3>
                    <p className="relative mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600" style={SERIF}>{j.by}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <Reveal className="mt-8 lg:mt-10 text-center">
            <Link href="/founder" className="group/btn inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-2 ring-[#e8b531] text-white font-bold text-sm sm:text-base px-8 py-3 shadow-[0_12px_26px_-10px_rgba(122,15,20,0.9),inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform hover:-translate-y-0.5">
              <UserRound size={18} aria-hidden="true" /> Meet the Founder <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Honours by category */}
      <section className="relative isolate overflow-hidden pt-8 lg:pt-12 pb-10 lg:pb-24 bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#fdf8ef_50%,#f6ead2_100%)]">
        <FlowArt id="groups-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="compass" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="diya" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="brain" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        <Sparkles />
        {/* Gold globe on the left and the gold medal on the right */}
        <Image src="/images/awards/recognition-globe.webp" alt="" width={273} height={183} style={{ animationDelay: "-1.5s" }} className="aw-float hidden xl:block pointer-events-none absolute -left-6 top-[38%] w-[20rem] h-auto [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]" aria-hidden="true" />
        <Image src="/images/awards/recognition-medal.webp" alt="" width={188} height={224} style={{ animationDelay: "-4.5s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-2 top-[40%] w-[15rem] h-auto [mask-image:radial-gradient(closest-side,#000_60%,transparent_100%)]" aria-hidden="true" />
        {/* Red and gold wave along the bottom edge */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-24" aria-hidden="true">
          <path d="M0 120H1440V80C1080 10 360 10 0 80Z" fill="url(#jw-red)" />
          <path d="M0 80C360 10 1080 10 1440 80" fill="none" stroke="url(#jw-goldband)" strokeWidth="6" />
          <path d="M0 62C360 -2 1080 -2 1440 62" fill="none" stroke="url(#jw-goldband)" strokeWidth="1.5" opacity="0.7" />
        </svg>

        <div className="relative site-container">
          <Reveal className="relative text-center max-w-6xl mx-auto sm:px-28">
            <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-0 h-28 lg:h-32 w-auto" aria-hidden="true" />
            <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-0 h-28 lg:h-32 w-auto -scale-x-100" aria-hidden="true" />
            <Label>Recognition</Label>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Honoured by the <span className="text-[#98141a] sm:whitespace-nowrap">World and the Nation</span>
            </h2>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-20 sm:w-28 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-3 h-3 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c] shadow-[0_0_8px_rgba(201,150,44,0.6)]" />
              <span className="h-[2px] w-20 sm:w-28 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid md:grid-cols-2 gap-5 sm:gap-7 max-w-5xl mx-auto">
            {GROUPS.map((g, i) => (
              <div key={g.title} style={{ animationDelay: `${(i % 2) * 0.15}s` }} className={`he-enter ${i % 2 ? "he-enter-2" : "he-enter-0"} group relative h-full`}>
                <div className="relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f6e3b0_0%,#e3c27a_50%,#c9962c_100%)] shadow-[0_18px_36px_-20px_rgba(150,95,0,0.6)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_44px_-18px_rgba(152,20,26,0.4)] group-hover:bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#c9962c_100%)]">
                  <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(165deg,#ffffff_0%,#fffaf0_70%,#fbf1dc_100%)] px-5 sm:px-7 pt-5 sm:pt-6 pb-12">
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%]" aria-hidden="true" />
                    {/* Red and gold sweep in the bottom-right corner */}
                    <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 w-2/3 h-14" aria-hidden="true">
                      <path d="M200 0C150 40 90 66 0 80H200Z" fill="#98141a" />
                      <path d="M200 10C150 48 90 72 10 80" fill="none" stroke="#e8b531" strokeWidth="5" />
                      <path d="M200 26C160 56 110 74 60 80" fill="none" stroke="#fff0a8" strokeWidth="1.5" />
                    </svg>

                    {/* Gold medal and the title on a red ribbon */}
                    <div className="relative flex items-center">
                      <span className="relative z-10 shrink-0 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[3px] bg-[linear-gradient(145deg,#fff4c2_0%,#d9a21b_45%,#8f6c22_70%,#f0cf7a_100%)] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.7)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true">
                        <span className="flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] text-[#fbe7b0]">
                          <g.icon size={24} strokeWidth={2} />
                        </span>
                      </span>
                      <h3 className="-ml-5 pl-8 pr-6 py-2 rounded-r-full font-bold text-base sm:text-lg leading-tight text-white bg-[linear-gradient(90deg,#7a0f14_0%,#a8161d_60%,#c0272e_100%)] ring-1 ring-[#e8b531]/70 shadow-[0_8px_18px_-10px_rgba(110,11,16,0.8)]" style={SERIF}>
                        {g.title}
                      </h3>
                    </div>
                    <ul className="relative mt-4 space-y-2 sm:pl-4">
                      {g.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm sm:text-[15px] leading-snug text-slate-700">
                          <Award size={16} className="mt-0.5 shrink-0 text-[#b3262c]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NotableAwards />
    </>
  );
}
