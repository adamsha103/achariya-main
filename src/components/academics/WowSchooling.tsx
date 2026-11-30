import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Brain, ChevronRight, Flag, Hand, Lightbulb, MapPin, MonitorPlay, School, Smile, ThumbsUp, Wrench, Zap, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { Band, CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";

// Content from pages 21 to 24 of the ACHARIYA prospectus

const WOW_LEVELS = [
  { level: "WOW Level 1", meaning: "World of Wonders", steps: ["Curiosity", "Connectivity", "Creativity"] },
  { level: "WOW Level 2", meaning: "Working out Wonders", steps: ["Confidence", "Command", "Comfort"] },
  { level: "WOW Level 3", meaning: "Wonder of the World", steps: ["Clarity", "Competency", "Culture"] },
];

const THREE_D: { word: string; lead: string; bold: string; rest: string; icon: LucideIcon }[] = [
  { word: "Digital", lead: "Digital learning", bold: "outside", rest: "the classroom", icon: MonitorPlay },
  { word: "Direct", lead: "Direct learning", bold: "inside", rest: "the classroom", icon: School },
  { word: "Delivery", lead: "Delivery of learning", bold: "outcome", rest: "through activities", icon: Wrench },
];

const CAREER = [
  "Career means the part of life that is concerned with employment.",
  "Career can be defined as the sum total of decisions that direct your educational, social, economic, political and spiritual dimensions, and reflect your unique personality characteristics and basic life values.",
  "A career is the job or profession that someone does for a long period of their life.",
  "Career is what you do for a living and how you advance through a profession or company.",
  "Career is one's professional achievements.",
];

const CALLING = [
  "Your life calling is something you are meant to do or become in life.",
  "Your true calling will emerge as you combine your top strengths and interests with what benefits others.",
  "When you do that, you are doing what you were meant to do.",
  "A calling is magnetic and will engage both your mind and your heart: your natural gifts and the issues you care about most.",
  "Life calling is one's personal lifetime accomplishment.",
];

const EQUATIONS = [
  ["Education", "Excellence"],
  ["Education", "Expression"],
  ["Peak Energy", "Peak Expression"],
];

const CIRCUITS = ["Negative Circuit", "Positive Circuit", "Possibility Circuit", "Peak Possibility Circuit"];

type Milestone = { title: string; note?: string; icon: LucideIcon; x: number };

const JOURNEY: Milestone[] = [
  { title: "Entry at KG", icon: Flag, x: 6 },
  { title: "Fine Motor Skills", icon: Hand, x: 20 },
  { title: "BMIT", note: "at Grade 2", icon: Brain, x: 34 },
  { title: "MI", note: "Multiple Intelligence", icon: Lightbulb, x: 49 },
  { title: "WOW Skilling", icon: ThumbsUp, x: 63 },
  { title: "ICON Practices", icon: BadgeCheck, x: 78 },
  { title: "Exit at G12", note: "ICAN to ICON", icon: MapPin, x: 94 },
];

const DOMAINS = [
  { name: "WOW-1", domain: "Knowing Domain", from: 0, to: 3 },
  { name: "WOW-2", domain: "Doing Domain", from: 3, to: 5 },
  { name: "WOW-3", domain: "Being Domain", from: 5, to: 7 },
];

// The road's height at a point along it, in the drawing's 1200 by 460 units
const ROAD_W = 1200;
const roadY = (percent: number) => 230 + 62 * Math.sin((percent / 100) * Math.PI * 3);
const ROAD_PATH = Array.from({ length: 101 }, (_, i) => `${i === 0 ? "M" : "L"}${((i / 100) * ROAD_W).toFixed(1)} ${roadY(i).toFixed(1)}`).join(" ");

export function WowIntro() {
  return (
    <CreamSection flow id="wow-0" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
      <StageArt tone="medal" kind="brain" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="bulb" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="star" className="sg-swing right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="puzzle" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <SectionHeading label="WOW School" align="left">
            Class to <span className="text-[#98141a]">World Class Education</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-lg font-semibold leading-relaxed text-[#14183a]">Happily join the consortium of class to world class education.</p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
            WOW Schooling is how an Achariyan grows from Avadhany to Dasavadhany, from &ldquo;ICAN&rdquo; to &ldquo;ICON&rdquo;, with a visible learning curve from KG to Grade 12.
          </p>
        </div>
        <div className="group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796012863/intro-class-to-world-class_jhp1mh.webp" alt="ACHARIYA students of different ages standing together outdoors, looking ahead" fill preload sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </div>
    </CreamSection>
  );
}

export function ThreeCPractices() {
  return (
    <Band id="three-c">
      <StageArt tone="medal" kind="star" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="puzzle" className="sg-swing left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="compass" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="lotus" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="ACHARIYA's" dark intro="A behavioural system to understand, align and execute.">
          3C <span className="text-[#f0cf7a]">Practices</span>
        </SectionHeading>
        <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 flex justify-center">
            <span className="cur-glow w-32 h-32 sm:w-44 sm:h-44 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#d43a40,#98141a_60%,#7a0f14_100%)] ring-4 ring-[#e8b531] font-bold text-6xl sm:text-7xl lining-nums" style={{ fontFamily: "var(--font-founder), serif" }}>
              3C
            </span>
          </div>
          <div className="lg:col-span-9 space-y-4">
            {WOW_LEVELS.map((wow) => (
              <div key={wow.level} className="rounded-2xl bg-white/[0.06] ring-1 ring-white/15 p-4 sm:p-5 grid sm:grid-cols-12 gap-3 items-center transition-colors duration-300 hover:ring-[#e8b531]">
                <div className="sm:col-span-4">
                  <h3 className="font-bold text-xl text-[#f0cf7a]">{wow.level}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-white/90">{wow.meaning}</p>
                </div>
                <div className="sm:col-span-8 flex flex-wrap items-center gap-2">
                  {wow.steps.map((step, i) => (
                    <span key={step} className="contents">
                      {i > 0 && <ArrowRight size={16} className="text-[#e8b531]" aria-hidden="true" />}
                      <span style={{ "--i": i * 2 } as React.CSSProperties} className="cur-chip rounded-full bg-white text-[#14183a] px-4 py-2 text-xs sm:text-sm font-bold">{step}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Band>
  );
}

export function ThreeDEducation() {
  return (
    <CreamSection flow id="three-d" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
      <StageArt tone="medal" kind="compass" className="sg-swing left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="lotus" className="aw-float left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="gear" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="book" className="sg-bob right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="ACHARIYA's">
          3D <span className="text-[#98141a]">Education</span>
        </SectionHeading>
        <div className="mt-8 lg:mt-10 grid md:grid-cols-3 gap-5">
          {THREE_D.map((d) => (
            <div key={d.word} className="group relative overflow-hidden rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-6 sm:p-8 text-center shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#c9962c]">
              <span className="absolute -right-3 -top-8 font-bold text-[9rem] leading-none text-[#fbf3e2]" style={{ fontFamily: "var(--font-founder), serif" }} aria-hidden="true">D</span>
              <span className="relative mx-auto w-16 h-16 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] text-[#f0cf7a] transition-transform duration-300 group-hover:scale-110">
                <d.icon size={26} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="relative mt-4 font-bold text-2xl text-[#98141a]">{d.word}</h3>
              <p className="relative mt-2 text-sm sm:text-base leading-relaxed text-slate-700">
                {d.lead} <strong className="text-[#14183a]">{d.bold}</strong> {d.rest}
              </p>
            </div>
          ))}
        </div>
      </div>
    </CreamSection>
  );
}

function CompareColumn({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <div className={`rounded-3xl p-5 sm:p-7 text-white ${tone}`}>
      <h3 className="font-bold uppercase text-xl sm:text-2xl tracking-wide text-[#f0cf7a]">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/90">
            <span className="mt-[7px] w-2 h-2 shrink-0 rotate-45 bg-[#e8b531]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LifeBlueprint() {
  return (
    <CreamSection flow id="life-blueprint" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
      <StageArt tone="medal" kind="gear" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="book" className="aw-float left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="cap" className="sg-bob right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="thought" className="sg-swing right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="Life Blueprint" intro="ICAN to ICON: doing things out of happiness.">
          Career vs. <span className="text-[#98141a]">Life Calling</span>
        </SectionHeading>
        <div className="mt-8 lg:mt-10 grid md:grid-cols-2 gap-5">
          <CompareColumn title="Career" items={CAREER} tone="bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]" />
          <CompareColumn title="Life Calling" items={CALLING} tone="bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)]" />
        </div>
        <div className="mt-6 text-center">
          <p className="font-bold text-xl sm:text-3xl leading-snug text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>
            Plan your career... <span className="text-[#98141a]" style={{ fontFamily: "var(--font-founder), serif" }}>Prepare for your calling</span>
          </p>
          <div className="mt-4 inline-block rounded-2xl bg-white ring-1 ring-[#e6cf9a] px-5 py-3">
            <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#8f6c22]">ACHARIYA ICON Formula</h3>
            <p className="mt-1 font-bold text-sm sm:text-lg text-[#14183a]">Interests + Intelligence = I CAN (Career)</p>
          </div>
        </div>
      </div>
    </CreamSection>
  );
}

function FlowStep({ icon: Icon, title, note }: { icon: LucideIcon; title: string; note?: string }) {
  return (
    <div className="flex-1 min-w-0 flex flex-col items-center text-center">
      <span className="cur-glow w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#7a0f14]">
        <Icon size={38} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h3 className="mt-3 font-bold text-lg sm:text-xl">{title}</h3>
      {note && <p className="text-xs sm:text-sm font-semibold text-[#f2cf63]">{note}</p>}
    </div>
  );
}

export function EnergyToExpression() {
  return (
    <Band id="energy">
      <StageArt tone="medal" kind="cap" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="thought" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="brain" className="sg-swing right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="bulb" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="Expression Begins with Energy" dark>
          Energy to <span className="text-[#f2cf63]">Expression</span>
        </SectionHeading>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {EQUATIONS.map(([a, b], i) => (
            <span key={b} style={{ "--i": i * 2 } as React.CSSProperties} className="cur-chip rounded-full bg-white/10 ring-1 ring-[#f2cf63]/50 px-4 py-2 text-xs sm:text-sm font-bold">
              {a} = <span className="text-[#f2cf63]">{b}</span>
            </span>
          ))}
        </div>
        <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-2">
          <FlowStep icon={Zap} title="Energy" />
          <ArrowRight size={30} className="cur-nudge shrink-0 rotate-90 sm:rotate-0 text-[#f2cf63]" aria-hidden="true" />
          <FlowStep icon={Brain} title="Mind & Perception" note="As Filters" />
          <ArrowRight size={30} className="cur-nudge shrink-0 rotate-90 sm:rotate-0 text-[#f2cf63]" aria-hidden="true" />
          <FlowStep icon={Smile} title="Expression" />
        </div>
        <div className="mt-8 lg:mt-10 max-w-2xl mx-auto">
          <h3 className="text-center font-bold uppercase text-sm tracking-[0.18em] text-[#f2cf63]">Result In</h3>
          <ol className="mt-4 space-y-2.5">
            {CIRCUITS.map((circuit, i) => (
              <li key={circuit} className="mx-auto rounded-xl px-4 py-3 text-center font-bold text-sm sm:text-base text-[#14183a] bg-gradient-to-r from-[#f6dc8f] to-[#e8b531]" style={{ width: `${70 + i * 10}%`, opacity: 0.7 + i * 0.1 }}>
                {circuit}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Band>
  );
}

export function WowJourney() {
  return (
    <CreamSection flow id="journey" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
      <style>{`
        .wj-dash { animation: wjDash 1.6s linear infinite; }
        @keyframes wjDash { to { stroke-dashoffset: -48; } }
        .wj-pulse { animation: wjPulse 2.6s ease-out infinite; }
        @keyframes wjPulse { 0% { transform: scale(1); opacity: 0.9; } 100% { transform: scale(1.6); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .wj-dash, .wj-pulse { animation: none; } }
      `}</style>
      <StageArt tone="medal" kind="brain" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="bulb" className="sg-swing left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="star" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="puzzle" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="Avadhany to Dasavadhany" intro="The road every WOW School student travels from KG to Grade 12, showing a visible learning curve.">
          The WOW <span className="text-[#98141a]">Journey</span>
        </SectionHeading>

        {/* Winding road on wide screens */}
        <div className="hidden lg:block mt-8 lg:mt-10">
          <div className="relative w-full aspect-[1200/460]">
            {/* The three domains as soft bands behind the road */}
            <div className="absolute inset-0 grid grid-cols-[42fr_28fr_30fr] gap-0 rounded-3xl overflow-hidden" aria-hidden="true">
              <span className="bg-[linear-gradient(180deg,rgba(152,20,26,0.06),rgba(152,20,26,0.02))] border-r-2 border-dashed border-[#e6cf9a]" />
              <span className="bg-[linear-gradient(180deg,rgba(232,181,49,0.10),rgba(232,181,49,0.03))] border-r-2 border-dashed border-[#e6cf9a]" />
              <span className="bg-[linear-gradient(180deg,rgba(20,24,58,0.06),rgba(20,24,58,0.02))]" />
            </div>
            <svg viewBox={`0 0 ${ROAD_W} 460`} className="absolute inset-0 w-full h-full drop-shadow-[0_14px_18px_rgba(20,24,58,0.25)]" aria-hidden="true">
              <defs>
                <linearGradient id="road-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.6" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
                <radialGradient id="road-glow"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.5" stopColor="#f6c945" stopOpacity="0.6" /><stop offset="1" stopColor="#f6c945" stopOpacity="0" /></radialGradient>
              </defs>
              {/* Gold kerbs, the road, a thin white edge and the centre line */}
              <path d={ROAD_PATH} fill="none" stroke="url(#road-gold)" strokeWidth="62" strokeLinecap="round" strokeLinejoin="round" />
              <path d={ROAD_PATH} fill="none" stroke="#1b1d2b" strokeWidth="52" strokeLinecap="round" strokeLinejoin="round" />
              <path d={ROAD_PATH} fill="none" stroke="#2c2f45" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
              <path d={ROAD_PATH} fill="none" stroke="#f4c430" strokeWidth="4" strokeDasharray="26 22" className="wj-dash" />
              {/* A glowing traveller moving along the road, with a soft trail */}
              {[0, 0.35, 0.7].map((d, k) => (
                <g key={k} opacity={1 - k * 0.3}>
                  <circle r={k ? 16 - k * 4 : 26} fill="url(#road-glow)" />
                  <circle r={k ? 6 - k * 1.5 : 10} fill="#fff0a8" stroke="#98141a" strokeWidth={k ? 0 : 4} />
                  <animateMotion dur="16s" begin={`-${d}s`} repeatCount="indefinite" path={ROAD_PATH} />
                </g>
              ))}
            </svg>
            {/* Start and finish */}
            <span className="absolute left-0 top-[44%] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#c0313a,#7a0f14)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white ring-2 ring-[#f0cf7a] shadow-md">KG</span>
            <span className="absolute right-0 top-[44%] translate-x-1/2 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#5e0a0e] ring-2 ring-white shadow-md">G12</span>
            {JOURNEY.map((m, i) => {
              const up = i % 2 === 0;
              return (
                <div key={m.title} className={`group absolute -translate-x-1/2 w-[15%] flex items-center text-center ${up ? "flex-col-reverse -translate-y-full" : "flex-col"}`} style={{ left: `${m.x}%`, top: `${(roadY(m.x) / 460) * 100}%` }}>
                  <span className={`w-[3px] h-10 ${up ? "bg-gradient-to-t" : "bg-gradient-to-b"} from-[#e8b531] to-[#98141a]`} aria-hidden="true" />
                  <span className="relative">
                    <span className="wj-pulse absolute inset-0 rounded-full ring-4 ring-[#f6c945]/50" style={{ animationDelay: `${-i * 0.6}s` }} aria-hidden="true" />
                    <span className="relative w-16 h-16 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_10px_18px_-8px_rgba(110,11,16,0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[360deg]">
                      <m.icon size={26} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="absolute -right-1.5 -top-1.5 flex w-6 h-6 items-center justify-center rounded-full bg-[#14183a] ring-2 ring-[#f0cf7a] text-[11px] font-bold lining-nums text-[#f6c945]" style={{ fontFamily: "var(--font-founder), serif" }}>{i + 1}</span>
                  </span>
                  <span className={`block rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#e6cf9a] shadow-[0_10px_20px_-14px_rgba(120,80,0,0.8)] transition-all duration-300 group-hover:ring-[#c9962c] group-hover:-translate-y-0.5 ${up ? "mb-2" : "mt-2"}`}>
                    <span className="block font-bold text-sm leading-tight text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{m.title}</span>
                    {m.note && <span className="block font-semibold text-[11px] text-[#98141a]">{m.note}</span>}
                  </span>
                </div>
              );
            })}
          </div>
          {/* The three domains under their part of the road */}
          <div className="mt-6 grid grid-cols-[42fr_28fr_30fr] gap-3">
            {DOMAINS.map((d, i) => (
              <div key={d.name} className="group relative rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_20px_rgba(240,191,60,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(240,191,60,0.5)]">
                <div className="relative flex items-center justify-center gap-3 overflow-hidden rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] px-4 py-3 text-white">
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: `${i * 1.5}s` }} aria-hidden="true" />
                  <span className="relative flex w-10 h-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] font-bold text-[#7a0f14] lining-nums" style={{ fontFamily: "var(--font-founder), serif" }}>{i + 1}</span>
                  <span className="relative text-left">
                    <span className="block font-bold text-lg leading-tight" style={{ fontFamily: "var(--font-founder), serif" }}>{d.name}</span>
                    <span className="block text-xs font-semibold text-[#f2cf63]">{d.domain}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The same road as a list on phones */}
        <div className="lg:hidden mt-8 space-y-6">
          {DOMAINS.map((d) => (
            <div key={d.name}>
              <div className="rounded-2xl bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] px-4 py-2.5 text-center text-white">
                <span className="font-bold text-lg" style={{ fontFamily: "var(--font-founder), serif" }}>{d.name}</span>
                <span className="block text-xs font-semibold text-[#f2cf63]">{d.domain}</span>
              </div>
              <ol className="mt-3 ml-[22px] border-l-4 border-[#1b1d2b] space-y-3 py-1">
                {JOURNEY.slice(d.from, d.to).map((m) => (
                  <li key={m.title} className="-ml-[24px] flex items-center gap-3">
                    <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] text-[#f0cf7a]">
                      <m.icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-bold text-sm text-[#14183a]">
                      {m.title}
                      {m.note && <span className="block font-semibold text-xs text-[#98141a]">{m.note}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:mt-10 text-center">
          <Link href="/campus-life/five-arts" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_10px_20px_-10px_rgba(110,11,16,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(240,191,60,0.5)]">
            Explore the Top 5 Arts <ChevronRight size={16} className="text-[#f6c945]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </CreamSection>
  );
}
