import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Building2,
  ChevronRight,
  Dumbbell,
  Eye,
  GraduationCap,
  HeartHandshake,
  RefreshCw,
  Rocket,
  Search,
  PersonStanding,
  Sprout,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import ctaPhoto from "@/assets/images/campus/TT-Building-front.webp";

export const metadata = {
  title: "Vision & Mission | ACHARIYA World Class Education",
  description: "Why Achariya exists, and who we help every child become.",
};

const MAROON = "text-[#98141a]";

const STATEMENTS = [
  {
    icon: Eye,
    title: "Vision",
    text: "To be a world-class educational institution that develops the physical, mental, intellectual, emotional and spiritual personality of every individual. We do this by empowering minds, enriching lives and enlivening each person to celebrate life and to be a cause for celebration.",
  },
  {
    icon: Target,
    title: "Mission",
    text: "To empower minds and enrich lives by providing the best of world-class infrastructure, with opportunities for educational, vocational, social, cultural and leadership development. These opportunities build skills for lifelong personal and collaborative achievement, and bring out human potential to meet the diverse and changing needs of humanity.",
  },
];

const MOTTO = [
  { icon: RefreshCw, word: "Change", text: "We make the right changes in every child’s physical, mental, intellectual, emotional and spiritual personality." },
  { icon: Sprout, word: "Evolve", text: "We help each child grow and excel in their own nature." },
  { icon: ArrowUpRight, word: "Transcend", text: "We raise every child to a higher life, and to become an Achariyan." },
];

// Wording for the next two lists comes from the design mockup, not the Vision & Mission document.
const FutureIcon = ({ className }: { className?: string }) => <GraduationCap className={className} strokeWidth={1.5} />;

const PROMISE = [
  { icon: LotusIcon, title: "Holistic Growth", text: "A balanced development of mind, body, heart and values for a complete and meaningful life." },
  { icon: PotentialIcon, title: "Individual Potential", text: "Identifying and nurturing the unique strengths, interests and talents in every child." },
  { icon: FutureIcon, title: "Future-Ready Learning", text: "Equipping learners with the skills, mindset and confidence to thrive in a changing world." },
];

const STEPS = [
  { icon: Search, title: "Discover Potential", text: "Understand each child’s unique abilities, interests and learning style." },
  { icon: Sprout, title: "Nurture Strengths", text: "Provide the right environment, mentoring and opportunities to grow." },
  { icon: Trophy, title: "Inspire Excellence", text: "Build confidence, discipline and a mindset to strive for the best." },
  { icon: Rocket, title: "Shape the Future", text: "Prepare responsible, value-driven, future-ready global citizens." },
];

const FOCUS = [
  { icon: PersonStanding, title: "Overall Development", text: "We promote the overall development of every child.", tile: "from-[#fff0f0] to-[#fdd9d9] text-[#98141a] ring-[#f8c9c9] shadow-red-300/60" },
  { icon: BookOpen, title: "Love of Learning", text: "We encourage a lifelong love of learning.", tile: "from-[#fff8e6] to-[#fde7b8] text-[#d97706] ring-[#f8dfa6] shadow-amber-300/60" },
  { icon: Dumbbell, title: "Five Strengths", text: "We build physical, mental, social, emotional and spiritual strength.", tile: "from-[#ecfdf3] to-[#c9f2d9] text-[#15803d] ring-[#b6e8ca] shadow-emerald-300/60" },
  { icon: Users, title: "Team Spirit & Excellence", text: "We foster team spirit, and individual and group excellence.", tile: "from-[#eff3ff] to-[#d5dfff] text-[#2743c9] ring-[#c6d3fb] shadow-indigo-300/60" },
  { icon: Building2, title: "World-Class Facilities", text: "We provide world-class infrastructure and faculty.", tile: "from-[#faf0ff] to-[#edd6fb] text-[#9016c9] ring-[#e5c7f7] shadow-purple-300/60" },
  { icon: Brain, title: "Multiple Intelligences", text: "We bring up children with a focus on Multiple Intelligences.", tile: "from-[#fff3ea] to-[#ffdcc4] text-[#dc4a0c] ring-[#fbd0b3] shadow-orange-300/60" },
  { icon: HeartHandshake, title: "Human Values", text: "We inculcate human values that help students face life’s challenges and succeed in life.", tile: "from-[#fff0f5] to-[#fdd5e3] text-[#d3124f] ring-[#f9c6d8] shadow-pink-300/60" },
];

function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-[2px] w-10 sm:w-14 bg-[#d4a437]" />
      <span className={`text-xs sm:text-sm font-bold uppercase tracking-[0.2em] ${light ? "text-white" : "text-[#14183a]"}`}>{children}</span>
      <span className="h-[2px] w-10 sm:w-14 bg-[#d4a437]" />
    </div>
  );
}

// Fine maroon line icons for the Educational Promise
function LotusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M24 10c5 5 6.500 12 0 22-6.500-10-5-17 0-22z" />
      <path d="M13 16c6 1 10 6 11 16-8-1-13-7-11-16z" />
      <path d="M35 16c-6 1-10 6-11 16 8-1 13-7 11-16z" />
      <path d="M4 25c6-1 12 1 20 7-8 4-16 2-20-7z" />
      <path d="M44 25c-6-1-12 1-20 7 8 4 16 2 20-7z" />
      <path d="M12 39c8 2 16 2 24 0" />
    </svg>
  );
}

function PotentialIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M24 2.500l1.900 4 4.400.6-3.200 3 .8 4.300-3.900-2.100-3.900 2.100.8-4.300-3.200-3 4.400-.6z" fill="currentColor" stroke="none" />
      <circle cx="24" cy="21" r="5.500" />
      <path d="M12 38c0-7.500 5-11.500 12-11.500S36 30.500 36 38" />
      <path d="M7 44h34M12 38h24M18 32l-3 6M30 32l3 6" />
    </svg>
  );
}

// Fine gold line art for the Vision and Mission cards
function SunriseMountains({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 66" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="vm-ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8c063" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#e8c063" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Sun and rays */}
      <g stroke="#c9962c" strokeWidth="1.3">
        <path d="M106 34a15 15 0 0 1 30 0" fill="#f6dc8f" fillOpacity="0.45" />
        <path d="M121 6v8M104 12l4.5 6.5M138 12l-4.5 6.5M92 25l7 3.5M150 25l-7 3.5" />
      </g>
      {/* Back ridge */}
      <path d="M58 64L92 38l13 8 16-14 18 14 12-8 29 26z" fill="url(#vm-ridge)" stroke="#c9962c" strokeWidth="1.1" />
      {/* Front ridge */}
      <path d="M2 65c14-3 26-10 36-19l12 7 14-13 20 15 12-5 30 15z" fill="#fdf9f1" stroke="#b98519" strokeWidth="1.3" />
      {/* Shading strokes on the slopes */}
      <path d="M64 46l-5 12M68 49l-3 11M72 52l-2 9M38 52l-4 8M42 54l-2 7M121 38l-5 13M125 41l-3 11M129 44l-2 8" stroke="#c9962c" strokeWidth="0.8" opacity="0.7" />
    </svg>
  );
}

function SaplingArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 72" fill="none" stroke="#b98519" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M36 62C36 50 35 42 36 32" strokeWidth="1.8" />
      {/* Leaves */}
      <path d="M36 34C33 20 22 12 7 12c0 15 12 24 29 22z" fill="#f6dc8f" fillOpacity="0.4" strokeWidth="1.5" />
      <path d="M36 42c2-13 13-21 29-21 0 15-13 24-29 21z" fill="#f6dc8f" fillOpacity="0.4" strokeWidth="1.5" />
      {/* Veins */}
      <path d="M12 16c7 3 15 9 22 16M17 16l2 6M24 20l1 6M15 22l6 1M60 25c-7 3-15 8-22 15M54 26l-2 6M47 30l-1 6M57 31l-6 1" strokeWidth="0.8" />
      {/* Ground */}
      <path d="M12 64c8-4 40-4 48 0" strokeWidth="1.8" />
      <path d="M20 68h32" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

// Silky gold ribbon that sweeps in from the side of the Motto band
function GoldRibbon({ flip }: { flip?: boolean }) {
  const id = flip ? "vm-ribbon-r" : "vm-ribbon-l";
  return (
    <svg
      className={`vm-ribbon hidden lg:block pointer-events-none absolute top-0 h-[64%] w-[27%] ${flip ? "right-0 -scale-x-100" : "left-0"}`}
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2c744" />
          <stop offset="55%" stopColor="#ffd968" />
          <stop offset="100%" stopColor="#d99a1c" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Fine fanned lines */}
      {Array.from({ length: 34 }, (_, i) => {
        const t = i / 33;
        return (
          <path
            key={i}
            d={`M0 ${6 + t * 190}C${90 + t * 40} ${30 + t * 150} ${190 - t * 30} ${130 + t * 70} 300 276`}
            stroke={`url(#${id})`}
            strokeOpacity={0.25 + 0.45 * Math.sin(t * Math.PI)}
            strokeWidth="0.7"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {/* Bright core of the ribbon */}
      <path d="M0 100C84 106 170 164 300 276C176 184 88 128 0 114Z" fill={`url(#${id})`} />
    </svg>
  );
}

export default function VisionMissionPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageHero
        label="Purpose • Promise • Possibility"
        title="Vision & Mission"
        subtitle="Why Achariya exists, and who we help every child become."
        crumb="Vision & Mission"
      />

      {/* Vision and Mission */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[#fbf7f0]">
        <div className="site-container grid lg:grid-cols-2 gap-6 lg:gap-8">
          {STATEMENTS.map((s) => (
            // Gold edge that glows at the top-right and bottom-left, like the mockup
            <div
              key={s.title}
              className="group rounded-3xl p-[1.5px] bg-[linear-gradient(145deg,#efe0bd_0%,#efe0bd_45%,#d4a437_72%,#b98519_100%)] shadow-[0_26px_50px_-30px_rgba(120,80,0,0.75)] transition-transform duration-300 hover:-translate-y-1"
            >
              <article className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#fffdf8_0%,#fdf8ee_100%)] p-6 sm:p-9 pb-20 sm:pb-20">
                {/* Gold sheen along the top-right edge */}
                <span className="absolute top-0 right-0 h-[3px] w-2/3 bg-gradient-to-l from-[#d4a437] to-transparent" aria-hidden="true" />
                <span className="w-14 h-14 rounded-2xl bg-[#fde8e8] ring-1 ring-[#f6cfcf] text-[#98141a] flex items-center justify-center">
                  <s.icon className="w-7 h-7" />
                </span>
                <h2 className="mt-5 font-bold uppercase text-3xl sm:text-4xl tracking-wide text-[#14183a]">
                  Our <span className="text-[#98141a]">{s.title}</span>
                </h2>
                <span className="mt-3 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#e3b64a] to-[#c9962c]" />
                <p className="mt-4 text-sm sm:text-base font-medium text-[#14183a]/85 leading-relaxed">{s.text}</p>
                {/* Corner art: sunrise for Vision, sapling for Mission */}
                {s.title === "Vision" ? (
                  <SunriseMountains className="absolute right-0 bottom-0 w-44 sm:w-52 transition-transform duration-500 origin-bottom-right group-hover:scale-105" />
                ) : (
                  <SaplingArt className="absolute right-4 bottom-1 w-14 sm:w-[72px] transition-transform duration-500 origin-bottom group-hover:scale-110" />
                )}
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Motto */}
      <section className="relative overflow-hidden pt-5 pb-12 sm:pt-6 sm:pb-16 text-white bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.018)_0,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_7px),radial-gradient(ellipse_at_center,#1d2760_0%,#121a48_60%,#0c1236_100%)]">
        <GoldRibbon />
        <GoldRibbon flip />
        <div className="relative site-container">
          <div className="text-center">
            <Label light>Our Motto</Label>
            <h2 className="mt-4 font-bold uppercase text-2xl sm:text-5xl tracking-wide">
              <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_55%,#d99a1c_100%)] bg-clip-text text-transparent">Change : Evolve : Transcend</span>
            </h2>
            <p className="mt-5 max-w-3xl mx-auto text-sm sm:text-base font-medium text-white/90 leading-relaxed">
              At Achariya, we make appropriate changes in every child’s physical, mental, intellectual, emotional and
              spiritual personality. We then develop and elevate them to lead a higher life, to excel in their own nature,
              and to become an Achariyan.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-9 md:gap-6">
            {MOTTO.map((m, i) => (
              <div
                key={m.word}
                className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="absolute z-10 -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_55%,#b57f12_100%)] ring-2 ring-[#121a48] text-[#14183a] text-sm font-black flex items-center justify-center shadow-[0_6px_12px_-4px_rgba(0,0,0,0.7)]">
                  0{i + 1}
                </span>
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] px-6 pt-10 pb-7 text-center">
                  {/* Glossy sheen across the top-left */}
                  <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
                  <m.icon size={46} strokeWidth={2.2} className="relative mx-auto text-[#f2c744] drop-shadow-[0_3px_8px_rgba(242,199,68,0.35)] transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="relative mt-3 font-bold uppercase text-xl sm:text-2xl tracking-wide">{m.word}</h3>
                  <p className="relative mt-2 text-sm sm:text-[15px] text-white/85 leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational promise */}
      <section className="relative overflow-hidden pt-5 sm:pt-6 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        {/* Fine gold contour lines in the lower corners */}
        {[false, true].map((flip) => (
          <svg
            key={String(flip)}
            className={`hidden md:block pointer-events-none absolute bottom-0 h-3/5 w-1/4 opacity-50 ${flip ? "right-0 -scale-x-100" : "left-0"}`}
            viewBox="0 0 300 300"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} d={`M0 ${20 + i * 20}C90 ${50 + i * 20} 190 ${150 + i * 12} 300 ${300 + i * 4}`} stroke="#d4a437" strokeOpacity={0.55 - i * 0.03} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ))}
        <div className="relative site-container">
          <div className="text-center">
            <Label>Our Educational Promise</Label>
            <h2 className="mt-4 font-bold uppercase text-2xl sm:text-4xl lg:text-5xl leading-tight tracking-wide text-[#14183a]">
              More Than Education,
              <br />
              A <span className="text-[#98141a]">Complete Life Preparation</span>
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-sm sm:text-base font-medium text-[#14183a]/80 leading-relaxed">
              At Achariya, education goes beyond academics. We nurture well-rounded individuals who are confident,
              compassionate, capable and ready for the opportunities of tomorrow.
            </p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-9 md:gap-0">
            {PROMISE.map((p, i) => (
              <div key={p.title} className="group relative text-center md:px-8">
                {i > 0 && (
                  <span className="hidden md:block absolute left-0 inset-y-2 w-[2px] bg-gradient-to-b from-transparent via-[#d4a437] to-transparent" aria-hidden="true" />
                )}
                <span className="legacy-float relative mx-auto w-[92px] h-[92px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#fbe9e4)] ring-1 ring-[#f3d9cf] text-[#98141a] flex items-center justify-center shadow-[0_14px_26px_-14px_rgba(150,40,20,0.55)]" style={{ animationDelay: `${i * 0.7}s` }}>
                  <p.icon className="w-12 h-12 transition-transform duration-500 group-hover:scale-110" />
                </span>
                <h3 className="mt-4 font-bold text-xl sm:text-2xl text-[#14183a]">{p.title}</h3>
                <p className="mt-2 max-w-xs mx-auto text-sm sm:text-[15px] text-slate-700 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
          {/* Campus illustration, blended into the page */}
          <div className="mt-8 sm:mt-10 -mx-4 sm:mx-0 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent),linear-gradient(180deg,transparent,#000_16%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
            <Image src="/images/visionmission/campus-illustration.webp" alt="Illustration of an Achariya campus" width={2004} height={228} sizes="(min-width: 1280px) 1280px, 100vw" className="w-full h-auto mix-blend-multiply" />
          </div>
        </div>
      </section>

      {/* What we focus on */}
      <section className="pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[linear-gradient(180deg,#f9f1e1_0%,#fffdf8_22%,#fffdf8_78%,#fbf7f0_100%)]">
        <div className="site-container">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <span className="h-[3px] w-8 sm:w-16 rounded-full bg-gradient-to-r from-transparent to-[#d4a437]" aria-hidden="true" />
              <h2 className="font-bold uppercase text-2xl sm:text-5xl tracking-wide text-[#14183a]">
                What We <span className="text-[#98141a]">Focus On</span>
              </h2>
              <span className="h-[3px] w-8 sm:w-16 rounded-full bg-gradient-to-l from-transparent to-[#d4a437]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#14183a]/80">At Achariya, our focus is on seven things.</p>
          </div>
          {/* Seven cards: flex-wrap keeps the shorter last row centred */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
            {FOCUS.map((f) => (
              <div
                key={f.title}
                className="group relative w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(25%-1.125rem)] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#ffffff_0%,#fffaf2_100%)] ring-1 ring-[#f1e6d2] p-6 shadow-[0_22px_44px_-26px_rgba(120,80,0,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#d4a437] hover:shadow-[0_30px_54px_-26px_rgba(120,80,0,0.7)]"
              >
                {/* Gold accent line that grows on hover */}
                <span className="absolute top-0 left-6 h-[3px] w-10 rounded-b-full bg-[#d4a437] transition-all duration-500 group-hover:w-[calc(100%-3rem)]" aria-hidden="true" />
                <span className={`w-[60px] h-[60px] rounded-2xl bg-gradient-to-br ring-1 shadow-lg flex items-center justify-center transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${f.tile}`}>
                  <f.icon size={30} strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 font-bold text-xl leading-snug text-[#14183a]">{f.title}</h3>
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#14183a]/70 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we bring the vision to life */}
      <section className="relative overflow-hidden pt-5 pb-12 sm:pt-6 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_65%,#faf3e6_100%)]">
        {/* Fine gold contour lines in the upper corners */}
        {[false, true].map((flip) => (
          <svg
            key={String(flip)}
            className={`hidden md:block pointer-events-none absolute top-0 h-1/2 w-1/4 opacity-50 ${flip ? "right-0 -scale-x-100" : "left-0"}`}
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M0 ${10 + i * 16}C90 ${20 + i * 12} 190 ${10 + i * 7} 300 ${-20 + i * 6}`} stroke="#d4a437" strokeOpacity={0.5 - i * 0.035} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ))}
        <div className="relative site-container">
          <div className="text-center">
            <h2 className="font-bold uppercase text-2xl sm:text-4xl lg:text-5xl tracking-wide text-[#14183a]">
              How We Bring Our <span className="text-[#98141a]">Vision to Life</span>
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-[#14183a]/80 leading-relaxed">
              A structured and purposeful learning journey that transforms young learners into confident, capable and
              compassionate individuals.
            </p>
          </div>
          <ol className="mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-14">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="group relative rounded-3xl bg-[linear-gradient(160deg,#ffffff_0%,#fffaf2_100%)] ring-1 ring-[#f1e6d2] px-5 pt-14 pb-7 text-center shadow-[0_22px_44px_-26px_rgba(120,80,0,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#d4a437] hover:shadow-[0_30px_54px_-26px_rgba(120,80,0,0.7)]"
              >
                {/* Glossy gold medallion on the card's top edge */}
                <span className="legacy-float absolute -top-9 left-1/2 -ml-9 w-[72px] h-[72px]" style={{ animationDelay: `${i * 0.6}s` }}>
                  <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#a86a05_100%)] ring-[3px] ring-white text-[#fffbe6] shadow-[0_12px_22px_-8px_rgba(150,95,0,0.75)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <s.icon size={32} strokeWidth={2} className="drop-shadow-[0_1px_1px_rgba(90,50,0,0.7)]" />
                  </span>
                </span>
                <h3 className="font-bold text-xl sm:text-2xl leading-snug text-[#14183a]">{s.title}</h3>
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#14183a]/70 leading-relaxed">{s.text}</p>
                {i < STEPS.length - 1 && (
                  <span className="hidden xl:flex absolute top-1/2 -right-[30px] -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_60%,#b57f12_100%)] text-white shadow-[0_6px_12px_-4px_rgba(150,95,0,0.8)] items-center justify-center" aria-hidden="true">
                    <ChevronRight size={16} strokeWidth={3} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action: text on maroon, campus photo behind a slanted edge */}
      <section className="relative overflow-hidden bg-[linear-gradient(110deg,#7a0f14,#98141a)] text-white">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[42%] [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <Image src={ctaPhoto} alt="An Achariya campus building" fill sizes="42vw" className="object-cover" />
        </div>
        <div className="relative site-container py-12 sm:py-14 lg:pr-[44%]">
          <h2 className="font-bold uppercase text-3xl sm:text-4xl leading-tight tracking-wide">
            Be a Part of the
            <br />
            <span className="text-[#e3b64a]">Achariya Journey</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
            Experience an education that develops character, capability and a great future for every child.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f0cf7a] to-[#c9962c] text-[#14183a] font-bold text-sm px-6 py-3 shadow-lg transition-transform hover:-translate-y-0.5">
              Explore Achariya <ArrowRight size={16} />
            </Link>
            <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/80 hover:bg-white/10 text-white font-bold text-sm px-6 py-3 transition-colors">
              Discover Our Institutions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
