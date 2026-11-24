"use client";

import Image from "next/image";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpenText, Brain, Check, Eye, Fingerprint, FlaskConical, Gauge, Heart, Home, Lightbulb, Palette, Play, Quote, Rocket, Sparkles, Target, Users, Zap,
} from "lucide-react";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import SideRails from "@/components/ui/SideRails";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

// Methodology & Learning page: "The Truly Intelligent Schooling", from the ACHARIYA core content.
// Needs .founder-page and pageSerif.variable around it for the serif headings.

const SERIF = { fontFamily: "var(--font-founder), serif" };
const EASE = [0.2, 0.8, 0.2, 1] as const;

// Fades and lifts its content in once it scrolls into view
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

// Counts a figure such as "6+1" or "10" up from zero when it first scrolls into view
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const suffix = m ? m[2] : value;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, target, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, target]);
  return <span ref={ref}>{n}{suffix}</span>;
}

// Gold corner ribbons, twinkling stars and rising sparks for the dark bands
function BandDecor({ sparkColor = "#f2cf63" }: { sparkColor?: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[false, true].map((right) => (
        <svg key={String(right)} viewBox="0 0 420 220" preserveAspectRatio="none" className={`growth-wave absolute top-0 w-[46%] sm:w-[30%] h-24 sm:h-40 ${right ? "right-0 -scale-x-100" : "left-0"}`} style={{ animationDelay: right ? "-3s" : "0s" }} fill="none">
          <path d="M0 150C90 80 190 30 320 0" stroke="#f6dc8f" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 176C110 104 220 52 380 22" stroke="#e8b531" strokeOpacity="0.5" strokeWidth="2" />
        </svg>
      ))}
      {[[8, 30], [18, 70], [50, 15], [78, 60], [92, 25]].map(([x, y], i) => (
        <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="absolute w-4 h-4" style={{ left: `${x}%`, top: `${y}%` }}>
          <path className="why-star" style={{ animationDelay: `${i * 0.6}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#f0cf7a" />
        </svg>
      ))}
      {[12, 30, 48, 66, 84].map((x, i) => (
        <span key={x} className="cta-spark absolute bottom-0 rounded-full" style={{ left: `${x}%`, width: 3, height: 3, background: sparkColor, boxShadow: `0 0 8px 2px ${sparkColor}80`, animationDelay: `${-i * 1.6}s`, animationDuration: `${8 + (i % 3)}s` }} />
      ))}
    </div>
  );
}
const GOLD = "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)]";

const XYZ = [
  {
    letter: "X",
    name: "Academic Intelligence",
    icon: BookOpenText,
    text: "Logic, language, mathematics, writing and analysis, built through deep practice and daily evaluation.",
    gain: "A strong foundation and examination excellence.",
    theme: "from-[#2a3270] to-[#14183a]",
  },
  {
    letter: "Y",
    name: "Creative & Sensory Intelligence",
    icon: Palette,
    text: "Visualisation, imagination, observation, speed learning, music and rhythm.",
    gain: "Faster grasp, creativity and joy in learning.",
    theme: "from-[#b3262c] to-[#7a0f14]",
  },
  {
    letter: "Z",
    name: "Inner Intelligence",
    icon: Heart,
    text: "Concentration, calmness, self-awareness and mind-body coordination, through focus, breath and awareness practices.",
    gain: "Emotional balance and unshakeable confidence.",
    theme: "from-[#c9962c] to-[#8f6c22]",
  },
];

const FLOW = [
  { step: "Concept & practice", icon: BookOpenText },
  { step: "Visual & creative recall", icon: Eye },
  { step: "Calm focus", icon: Brain },
];

const ICON_ROLES = [
  { name: "Initiator", text: "Triggers new ideas and sets projects in motion.", icon: Zap },
  { name: "Influencer", text: "Inspires peers and guides collaboration.", icon: Users },
  { name: "Innovator", text: "Applies design thinking to solve real problems.", icon: Lightbulb },
  { name: "Imaginator", text: "Visualises creative solutions beyond constraints.", icon: Sparkles },
  { name: "Impact Creator", text: "Delivers tangible, positive outcomes for others.", icon: Rocket },
];

const WOW_NUMBERS = [
  { n: "5", label: "ICONs" },
  { n: "6+1", label: "Thinking Hats, plus the ACHARIYA Orange Hat" },
  { n: "7", label: "Habits" },
  { n: "8", label: "Skillsets of Life" },
  { n: "9", label: "Life Values" },
  { n: "10", label: "Dasavadhani Domains" },
];

const PILLAR_CHIPS = [
  { label: "MiWay Academic Systems", icon: BookOpenText },
  { label: "HEGURU Right-Brain Education", icon: Brain },
  { label: "Q School Learning Framework", icon: Fingerprint },
];

const PANCHATANTRA = ["MiWay Learning", "WOW Enrichment", "SKILL Projects", "EXAM Excellence", "The Home System"];

const PILLARS = [
  { icon: FlaskConical, title: "Labs that build 21st-century skills", text: "Think Labs, ICON Labs, Innovation Labs and Enriching Labs, with skills nurtured through 108 activities." },
  { icon: Gauge, title: "Every child owns their progress", text: "My Habit-o-Meter and Smart Goal Sheets make each child the owner of their own growth." },
  { icon: Home, title: "School + Home = Complete child development", text: "The Home System brings parents into the learning loop, so growth continues beyond the school gate." },
];

const PARENTS_SEE = ["Better memory", "Sharper focus", "Confident communication", "Creativity", "A love for learning"];

// Video in the gold frame: the students photo as its poster with a big gold play button; native controls once it plays
function MethodVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] ring-4 ring-white shadow-[0_30px_60px_-30px_rgba(20,24,58,0.8)] bg-[#14183a]">
      <video
        ref={ref}
        className="block w-full aspect-[16/10] object-cover"
        poster="/images/methodology/video-cover-blocks.webp"
        controls
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src="/videos/PhotoSlideshow.mp4" type="video/mp4" />
      </video>
      {!playing && (
        <>
          <span className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(180deg,rgba(20,24,58,0.35)_0%,rgba(20,24,58,0)_100%)]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => ref.current?.play()}
            className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-20 h-20 rounded-full bg-white/95 shadow-[0_0_0_12px_rgba(255,255,255,0.25),0_20px_40px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-110"
            aria-label="Play the ACHARIYA XYZ – 3D Method video"
          >
            <span className="rr-halo absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.6)_0%,transparent_70%)]" aria-hidden="true" />
            <Play size={32} className="relative ml-1 fill-[#98141a] text-[#98141a]" aria-hidden="true" />
          </button>
          <span className="pointer-events-none absolute left-5 top-4 text-left text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-[#f0cf7a]">Whole-brain learning</span>
            <span className="block font-bold text-lg" style={SERIF}>ACHARIYA XYZ – 3D Method</span>
          </span>
        </>
      )}
    </div>
  );
}

// Three gold strokes bursting from the top-right corner of a frame, each brightening in turn
function GoldBurst({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={`pointer-events-none absolute z-10 w-14 h-14 sm:w-[72px] sm:h-[72px] ${className}`} aria-hidden="true">
      <g stroke="#e8b531" strokeWidth="5" strokeLinecap="round">
        <path className="legacy-pulse-line" d="M14 44L26 22" />
        <path className="legacy-pulse-line" d="M30 48L46 30" style={{ animationDelay: "0.3s" }} />
        <path className="legacy-pulse-line" d="M8 30L18 10" style={{ animationDelay: "0.6s" }} />
      </g>
    </svg>
  );
}

// Rising gold sparks and twinkling stars that stay inside a card (the card must be relative and overflow-hidden)
function CardSparks({ seed = 0 }: { seed?: number }) {
  return (
    <span className="pointer-events-none absolute inset-0" aria-hidden="true">
      {[15, 40, 65, 88].map((x, k) => (
        <span key={x} className="cta-spark absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: k % 2 ? 3 : 4, height: k % 2 ? 3 : 4, animationDelay: `${-(k + seed) * 1.7}s`, animationDuration: `${7 + ((k + seed) % 3)}s` }} />
      ))}
      {[[82, 14], [10, 70], [90, 60]].map(([x, y], k) => (
        <svg key={`${x}-${y}`} viewBox="-10 -10 20 20" className="absolute w-3.5 h-3.5" style={{ left: `${x}%`, top: `${y}%` }}>
          <path className="why-star" style={{ animationDelay: `${(k + seed) * 0.7}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#f0cf7a" />
        </svg>
      ))}
    </span>
  );
}

function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] ${dark ? "text-[#f0cf7a]" : "text-[#c9962c]"}`}>
      <span className={`h-px w-8 ${dark ? "bg-[#f0cf7a]" : "bg-[#c9962c]"}`} aria-hidden="true" />
      {children}
      <span className={`h-px w-8 ${dark ? "bg-[#f0cf7a]" : "bg-[#c9962c]"}`} aria-hidden="true" />
    </span>
  );
}

export default function Methodology() {
  return (
    <MotionConfig reducedMotion="user">
      {/* ── The truly intelligent schooling ── */}
      <section className="relative isolate overflow-hidden pt-12 lg:pt-16 pb-8 lg:pb-14 bg-[linear-gradient(180deg,#fffdf8_0%,#fdf6e8_55%,#f8ecd4_100%)]">
        {/* Red corners, moving gold backdrop and the side lines, as on the other inner pages */}
        <CreamDecor id="method-decor" bottom={false} className="-z-10" />
        <FlowArt id="method-flow" lines={false} className="-z-10" />
        <SideRails />
        {/* Gold silk swooshes behind the video and along the bottom */}
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
          <path d="M700 620C900 480 1100 560 1250 420S1420 240 1500 300" stroke="#e8c46a" strokeOpacity="0.45" strokeWidth="3" />
          <path d="M760 640C960 500 1160 580 1300 450S1440 280 1500 340" stroke="#e8c46a" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M-20 560C300 500 700 620 1000 540S1360 440 1460 470" stroke="#e8c46a" strokeOpacity="0.3" strokeWidth="2" />
        </svg>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-10 sm:h-14" aria-hidden="true">
          <path d="M0 90C300 40 620 130 940 90S1300 40 1440 60V120H0Z" fill="#f0c94a" fillOpacity="0.55" />
          <path d="M0 104C300 60 620 146 940 108S1300 62 1440 80V120H0Z" fill="#c9962c" fillOpacity="0.5" />
        </svg>
        <div className="relative site-container grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-14 items-center">
          <Reveal>
            <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#c9962c]">Methodology &amp; Learning<span className="h-px w-12 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" /></span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-[1.1]">
              <span className="block text-[#14183a]">The Truly</span>
              <span className="block"><span className="text-[#14183a]">Intelligent </span><span className="text-[#98141a]">Schooling</span></span>
            </h2>
            <p className="mt-3 text-base sm:text-lg italic text-[#98141a]" style={SERIF}>
              A holistic learning path that discovers, develops and expresses every child&apos;s intelligence.
            </p>
            <p className="mt-3 text-[13px] font-bold text-[#14183a]">Traditional schooling trains one dimension of a child. ACHARIYA awakens all three.</p>
            <p className="mt-4 text-slate-700 leading-relaxed text-[15px]">
              At ACHARIYA, learning is not limited to textbooks, memorisation or marks. Every learning path begins with the child: <strong className="text-[#14183a]">BMIT</strong>, our fingerprint-based brain-map profiling, reveals each child&apos;s dominant intelligences before the first lesson is planned.
            </p>
            <p className="mt-3 text-slate-700 leading-relaxed text-[15px]">
              Then the <strong className="text-[#98141a]">ACHARIYA XYZ – 3D Method</strong> takes over: a whole-brain learning ecosystem envisioned by Dr. J. Arawindhan, bringing together <strong className="text-[#14183a]">MiWay Academic Systems</strong>, <strong className="text-[#14183a]">HEGURU</strong> right-brain education and the <strong className="text-[#14183a]">Q School</strong> learning framework.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PILLAR_CHIPS.map((c) => (
                <span key={c.label} className="inline-flex items-center gap-2 rounded-full bg-white ring-1 ring-[#e6cf9a] pl-1.5 pr-4 py-1.5 text-xs font-bold text-[#14183a] shadow-sm transition-all hover:-translate-y-0.5 hover:ring-[#c9962c]">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff3b0,#e8b531_55%,#a86a05_100%)] text-[#7a0f14]"><c.icon size={13} aria-hidden="true" /></span>{c.label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-xl">
            <span className="rr-halo absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(240,191,60,0.4)_0%,transparent_70%)] blur-xl" aria-hidden="true" />
            <span className={`absolute -inset-3 rounded-[2rem] ${GOLD} opacity-80 -rotate-2`} aria-hidden="true" />
            <MethodVideo />
            <GoldBurst className="-top-16 -right-14 sm:-right-[72px]" />
          </Reveal>
        </div>
      </section>

      {/* ── X, Y, Z ── */}
      <section className="relative isolate overflow-hidden py-8 lg:py-14 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
        <FlowArt id="xyz-flow" lines={false} className="-z-10" />
        <BandDecor />
        {/* Gold drawings at the sides: the academic, creative and inner intelligences */}
        <StageArt tone="medal" kind="book" className="sg-bob left-[3%] top-[16%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="brain" className="aw-float left-[5%] top-[44%] w-16 h-16" delay="-1.2s" />
        <StageArt tone="medal" kind="abacus" className="sg-bob left-[3%] top-[74%] w-14 h-14" delay="-2s" />
        <StageArt tone="medal" kind="notes" className="au-note right-[4%] top-[16%] w-16 h-16" delay="-0.5s" />
        <StageArt tone="medal" kind="lotus" className="sg-bob right-[3%] top-[46%] w-16 h-16" delay="-1.6s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[5%] top-[74%] w-14 h-14" delay="-2.4s" />
        <div className="relative z-10 site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Kicker dark>The XYZ – 3D Method</Kicker>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight">
              Three Intelligences, <span className="text-[#f0cf7a]">One Child</span>
            </h2>
          </Reveal>
          <ol className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-5 lg:gap-6">
            {XYZ.map((d, i) => (
              <li key={d.letter} style={enterDelay(i, 3)} className={`${enter(i, 3)} group relative h-full overflow-hidden rounded-3xl bg-white/[0.06] ring-1 ring-[#e3b64a]/40 p-6 sm:p-7 transition-all duration-500 hover:-translate-y-2 hover:ring-[#f0cf7a] hover:bg-white/10`}>
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} aria-hidden="true" />
                <CardSparks seed={i} />
                <div className="relative flex items-center gap-4">
                  <span className={`flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${d.theme} ring-2 ring-[#e8b531] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f6dc8f] shadow-lg transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110`} style={SERIF}>
                    {d.letter}
                  </span>
                  <span className={`flex items-center justify-center w-11 h-11 rounded-full ${GOLD} text-[#14183a]`}><d.icon size={22} aria-hidden="true" /></span>
                </div>
                <h3 className="mt-5 font-bold text-xl sm:text-2xl text-[#f0cf7a]" style={SERIF}>{d.name}</h3>
                <p className="mt-3 text-sm sm:text-[15px] text-white/85 leading-relaxed">{d.text}</p>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#14183a]/70 ring-1 ring-[#e3b64a]/50 px-4 py-3 text-sm">
                  <Target size={16} className="mt-0.5 shrink-0 text-[#f0cf7a]" aria-hidden="true" />
                  <span><span className="font-bold text-[#f0cf7a]">The child gains: </span>{d.gain}</span>
                </p>
              </li>
            ))}
          </ol>

          {/* How a class flows */}
          <Reveal delay={0.1} className="mt-8 lg:mt-12 rounded-3xl bg-white/[0.05] ring-1 ring-[#e3b64a]/30 p-6 sm:p-8">
            <p className="text-center text-sm sm:text-base text-white/85 leading-relaxed max-w-3xl mx-auto">
              Every class flows through all three, so that children <span className="font-bold text-[#f0cf7a]">feel learning, not just hear it</span>.
            </p>
            <ol className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0">
              {FLOW.map((f, i) => (
                <li key={f.step} className="flex items-center gap-3">
                  <span className="flex items-center gap-3 rounded-full bg-[#14183a] ring-1 ring-[#e8b531]/60 pl-1.5 pr-5 py-1.5">
                    <span className={`flex items-center justify-center w-9 h-9 rounded-full ${GOLD} text-[#14183a]`}><f.icon size={18} aria-hidden="true" /></span>
                    <span className="text-sm font-bold">{f.step}</span>
                  </span>
                  {i < FLOW.length - 1 && <span className="hidden sm:block h-px w-8 bg-gradient-to-r from-[#e8b531] to-transparent" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ── ICON roles ── */}
      <section className="relative isolate overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        <CreamDecor id="roles-decor" className="-z-10" />
        <FlowArt id="roles-flow" lines={false} className="-z-10" />
        <SideRails />
        <div className="site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Kicker>From I CAN to ICON</Kicker>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">
              Five Roles <span className="text-[#98141a]">Every Child Grows Through</span>
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-slate-600 leading-relaxed">In ICON-based learning, each student grows through five roles. This is how I CAN becomes ICON, and how every child moves from a little more to a lot more.</p>
          </Reveal>
          <ol className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {ICON_ROLES.map((r, i) => (
              <li key={r.name} style={enterDelay(i, 5)} className={`${enter(i, 5)} group relative h-full overflow-hidden rounded-2xl bg-white ring-1 ring-[#ecdcb4] p-5 text-center shadow-[0_18px_34px_-28px_rgba(120,80,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#c9962c]`}>
                <span className="absolute top-3 right-3 text-xs font-bold text-[#c9962c] lining-nums" style={SERIF}>0{i + 1}</span>
                <span className="mx-auto flex items-center justify-center w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_28%,#b3262c,#7a0f14_70%)] ring-2 ring-[#e8b531] text-[#f6dc8f] shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]">
                  <r.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-lg text-[#14183a]" style={SERIF}>{r.name}</h3>
                <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">{r.text}</p>
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#fff3c4]/70 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WOW Schooling & Panchatantra ── */}
      <section className="relative isolate overflow-hidden py-8 lg:py-14 bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] text-white">
        <FlowArt id="wow-flow" lines={false} className="-z-10" />
        <BandDecor sparkColor="#fad000" />
        {/* Gold drawings at the sides: WOW Schooling and the five layers of learning */}
        <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[16%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="puzzle" className="ce-spin left-[4%] top-[48%] w-12 h-12" delay="0s" />
        <StageArt tone="medal" kind="school" className="sg-bob left-[3%] top-[76%] w-16 h-16" delay="-1.6s" />
        <StageArt tone="medal" kind="cap" className="aw-float right-[3%] top-[16%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="checklist" className="sg-bob right-[4%] top-[48%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="badge" className="aw-float right-[3%] top-[76%] w-14 h-14" delay="-2.2s" />
        <div className="relative z-10 site-container grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <Reveal>
            <Kicker dark>WOW Schooling</Kicker>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight">Spinning on <span className="text-[#f0cf7a]">5 to 10</span></h2>
            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">WOW Schooling spins on 5 ICONs, 6 Thinking Hats + 1 (the ACHARIYA Orange Hat), 7 Habits, 8 Skillsets of Life, 9 Life Values and 10 Dasavadhani domains.</p>
            <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {WOW_NUMBERS.map((w, i) => (
                <li key={w.label} style={enterDelay(i, 3)} className={`${enter(i, 3)} rounded-2xl bg-white/10 ring-1 ring-[#f0cf7a]/40 px-3 py-4 text-center transition-all hover:bg-white/15 hover:-translate-y-1`}>
                  <span className="block text-3xl sm:text-4xl font-bold text-[#f0cf7a] lining-nums" style={SERIF}><CountUp value={w.n} /></span>
                  <span className="mt-1 block text-xs font-semibold text-white/90 leading-snug">{w.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <Kicker dark>The ACHARIYA Panchatantra</Kicker>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight">Five <span className="text-[#f0cf7a]">Layers of Learning</span></h2>
            <ol className="mt-6 space-y-2.5">
              {PANCHATANTRA.map((l, i) => (
                <li key={l} style={enterDelay(i, 1)} className={`${enter(i, 1)} flex items-center gap-3 rounded-full bg-white pl-1.5 pr-5 py-1.5 text-[#14183a] shadow-[0_12px_24px_-16px_rgba(0,0,0,0.6)]`}>
                  <span className={`flex items-center justify-center w-9 h-9 rounded-full ${GOLD} text-sm font-bold`} style={SERIF}>{i + 1}</span>
                  <span className="font-bold">{l}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-2xl bg-[#14183a] ring-1 ring-[#e8b531]/60 px-5 py-4 text-center text-lg font-bold text-[#f0cf7a]" style={SERIF}>
              SCHOOL + HOME = Complete CHILD Development
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Labs, ownership, what parents see ── */}
      <section className="relative isolate overflow-hidden pt-8 lg:pt-14 pb-8 lg:pb-16 bg-[linear-gradient(180deg,#fffdf8_0%,#fdf6e8_55%,#f8ecd4_100%)]">
        <FlowArt id="labs-flow" lines={false} className="-z-10" />
        <SideRails />
        {/* Gold wave along the top, matching the one along the bottom */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-10 sm:h-14 rotate-180" aria-hidden="true">
          <path d="M0 90C300 40 620 130 940 90S1300 40 1440 60V120H0Z" fill="#f0c94a" fillOpacity="0.55" />
          <path d="M0 104C300 60 620 146 940 108S1300 62 1440 80V120H0Z" fill="#c9962c" fillOpacity="0.5" />
        </svg>
        {/* Gold silk swooshes behind the video and along the bottom */}
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="growth-wave pointer-events-none absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
          <path d="M700 620C900 480 1100 560 1250 420S1420 240 1500 300" stroke="#e8c46a" strokeOpacity="0.45" strokeWidth="3" />
          <path d="M760 640C960 500 1160 580 1300 450S1440 280 1500 340" stroke="#e8c46a" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M-20 560C300 500 700 620 1000 540S1360 440 1460 470" stroke="#e8c46a" strokeOpacity="0.3" strokeWidth="2" />
        </svg>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-10 sm:h-14" aria-hidden="true">
          <path d="M0 90C300 40 620 130 940 90S1300 40 1440 60V120H0Z" fill="#f0c94a" fillOpacity="0.55" />
          <path d="M0 104C300 60 620 146 940 108S1300 62 1440 80V120H0Z" fill="#c9962c" fillOpacity="0.5" />
        </svg>
        <div className="relative site-container grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 lg:gap-14 items-center">
          <Reveal className="relative mx-auto w-full max-w-md order-last lg:order-first">
            <span className="rr-halo absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(240,191,60,0.4)_0%,transparent_70%)] blur-xl" aria-hidden="true" />
            <span className={`absolute -inset-3 rounded-[2rem] ${GOLD} opacity-80 rotate-2`} aria-hidden="true" />
            <div className="legacy-float relative overflow-hidden rounded-[1.75rem] ring-4 ring-white shadow-[0_30px_60px_-30px_rgba(20,24,58,0.8)]" style={{ animationDelay: "-2s" }}>
              <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animationDelay: "3s" }} aria-hidden="true" />
              <Image src="/images/methodology/physics-lab.webp" alt="An ACHARIYA physics lab with apparatus on the benches and a green board" width={1600} height={1067} className="w-full h-auto object-cover aspect-[4/3]" sizes="(min-width: 1024px) 440px, 90vw" />
            </div>
            <GoldBurst className="-top-16 -left-14 sm:-left-[72px] -scale-x-100" />
          </Reveal>
          <Reveal delay={0.15}>
            <Kicker>Built into every day</Kicker>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">Labs, Habits <span className="text-[#98141a]">and Ownership</span></h2>
            <ul className="mt-6 space-y-4">
              {PILLARS.map((p, i) => (
                <li key={p.title} style={enterDelay(i, 1)} className={`${enter(i, 1)} flex gap-4 rounded-2xl bg-white ring-1 ring-[#ecdcb4] p-5 shadow-[0_18px_34px_-28px_rgba(120,80,0,0.9)]`}>
                  <span className={`shrink-0 flex items-center justify-center w-12 h-12 rounded-full ${GOLD} text-[#14183a]`}><p.icon size={22} aria-hidden="true" /></span>
                  <div>
                    <h3 className="font-bold text-lg text-[#14183a]" style={SERIF}>{p.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-[#14183a] p-5 text-white">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">What parents see</span>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PARENTS_SEE.map((s) => (
                  <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 ring-1 ring-[#e8b531]/50 px-3 py-1.5 text-sm font-semibold"><Check size={14} className="text-[#f0cf7a]" aria-hidden="true" />{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Closing line */}
        <Reveal className="site-container mt-10 lg:mt-14">
          <blockquote className="relative mx-auto max-w-3xl overflow-visible rounded-3xl bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-1 ring-[#e8b531]/60">
            <Quote className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#e8b531] p-2 text-[#7a0f14]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-xl sm:text-2xl italic text-[#f6dc8f]" style={SERIF}>The goal is not just marks. The goal is to awaken the full human potential of every child.</p>
          </blockquote>
        </Reveal>
      </section>
    </MotionConfig>
  );
}
