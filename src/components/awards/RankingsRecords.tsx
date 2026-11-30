import type React from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { Mandala } from "@/components/ui/Premium";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import Reveal from "@/components/ui/Reveal";
import { FlowArt } from "@/components/beyond-academics/StageArt";
import { influentialImg } from "@/data/influentialImages";
import { rankingsImg } from "@/data/rankingsImages";

// Rankings & Records page, drawn to the approved design: maroon hero with a gold trophy,
// value strip, navy panel of medal cards, stat row and a framed photo gallery.
// The trophy, medals and laurels are drawn in SVG, so no extra image files are needed.

const GOLD = "bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)]";

// ── Drawn decorations ──

// A laurel branch; mirror it with -scale-x-100 for the right side
function Laurel({ className = "" }: { className?: string }) {
  // Stem: quadratic curve from the base (48,106) to the tip (24,6)
  const P0 = [48, 106], C = [6, 70], P1 = [24, 6];
  const at = (s: number) => [
    (1 - s) ** 2 * P0[0] + 2 * (1 - s) * s * C[0] + s * s * P1[0],
    (1 - s) ** 2 * P0[1] + 2 * (1 - s) * s * C[1] + s * s * P1[1],
  ];
  const tangent = (s: number) => [2 * (1 - s) * (C[0] - P0[0]) + 2 * s * (P1[0] - C[0]), 2 * (1 - s) * (C[1] - P0[1]) + 2 * s * (P1[1] - C[1])];
  const leaves = Array.from({ length: 8 }, (_, i) => {
    const s = 0.08 + i * 0.12;
    const [x, y] = at(s);
    const [dx, dy] = tangent(s);
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, deg, size: 1 - i * 0.06 };
  });
  return (
    <svg viewBox="0 0 60 112" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="laurel-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff0a8" />
          <stop offset="0.5" stopColor="#e8b531" />
          <stop offset="1" stopColor="#a86a05" />
        </linearGradient>
      </defs>
      <path d={`M${P0[0]} ${P0[1]}Q${C[0]} ${C[1]} ${P1[0]} ${P1[1]}`} stroke="url(#laurel-gold)" strokeWidth="2.2" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.deg}) scale(${l.size})`}>
          <path d="M0 0C4 -9 13 -12 18 -10C14 -4 7 0 0 0Z" fill="url(#laurel-gold)" />
          <path d="M0 0C4 9 13 12 18 10C14 4 7 0 0 0Z" fill="url(#laurel-gold)" opacity="0.85" />
        </g>
      ))}
      <path d="M24 6C21 1 25 -2 28 2C29 5 26 8 24 6Z" fill="url(#laurel-gold)" />
    </svg>
  );
}



// ── Content ──

// Gold icons cropped from the approved design
const VALUES: { img: string; label: string }[] = [
  { img: "academic", label: "Academic Excellence" },
  { img: "national", label: "National Recognition" },
  { img: "holistic", label: "Holistic Development" },
  { img: "global", label: "Global Exposure" },
  { img: "innovation", label: "Innovation in Learning" },
  { img: "value", label: "Value-based Education" },
];

const ACCOLADES: { title: string; note: string; medal: string }[] = [
  { title: "Ranked No. 1 Co-Education School in Pondicherry", note: "EducationWorld India School Rankings 2021–2022", medal: "no1" },
  { title: "7 Star Rated School, Ranked 1st among 250 Schools", note: "Ranking by CED, powered by MSME", medal: "star" },
  {
    title: "British Council International School Award 2019–22",
    note: "ACHARIYA Bala Siksha Mandir, Thengaithittu; ACHARIYA Siksha Mandir, Villianur; and Aklavya International School, Thengaithittu, for embedding international learning into the curriculum.",
    medal: "globe",
  },
  {
    title: "Swachh Vidyalaya Puraskar Award",
    note: "ACHARIYA Sri Sampourna Vidyalayam, conferred by Shri Prakash Javadekar, the Hon'ble Minister of Human Resource Development. It came with a grant of Rs 50,000 from the Government of India and Rs 50,000 from the State Government of Puducherry.",
    medal: "leaf",
  },
];

// Figures as given in the approved design
const STATS: { img: string; value: string; label: string }[] = [
  { img: "trophy", value: "100+", label: "Awards & Recognitions" },
  { img: "crown", value: "No.1", label: "In Region" },
  { img: "people", value: "250+", label: "Ranked Schools" },
  { img: "star", value: "7", label: "Star Rating" },
];

// Each photo has a short caption that slides up on hover
const PHOTOS: { name: string; src?: string; caption: string; tag: string; alt: string }[] = [
  { name: "record-08a", caption: "Student Achievers", tag: "Award", alt: "ACHARIYA students with their medals and certificates, with their teachers" },
  { name: "record-08b", caption: "ACHARIYA Accreditation Award", tag: "Award", alt: "The ACHARIYA team on stage with an award plaque" },
  { name: "record-08c", caption: "World Record Certificate", tag: "Record", alt: "An ACHARIYA student receiving a world record certificate on stage" },
  { name: "record-08d", caption: "Blindfolded Chess", tag: "Record", alt: "A blindfolded ACHARIYA student playing chess" },
  { name: "record-08e", caption: "Cfore School Rankings Award", tag: "Award", alt: "ACHARIYA receiving an award at the Cfore School Rankings ceremony" },
  { name: "record-08f", caption: "Blindfolded Cup Stacking", tag: "Record", alt: "A blindfolded ACHARIYA student stacking cups" },
];

// Round gold medallion for an icon: a slowly turning gold ring, a cream face, a light sweep and a soft glow
function GoldMedallion({ children, size, delay = 0 }: { children: React.ReactNode; size: string; delay?: number }) {
  return (
    <span className={`relative block rounded-full ${size}`}>
      <span className="rr-medal-glow absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,215,90,0.55)_0%,transparent_70%)] blur-md" style={{ animationDelay: `${delay}s` }} aria-hidden="true" />
      <span className="rr-ring absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#fff6c4,#e8b531,#8f6c22,#f0cf7a,#fff6c4,#c9962c,#fff6c4)] shadow-[0_12px_24px_-10px_rgba(120,80,0,0.75)]" aria-hidden="true" />
      <span className="absolute inset-[3px] rounded-full bg-[radial-gradient(circle_at_50%_30%,#ffffff_0%,#fdf6e6_55%,#f3e2bd_100%)] shadow-[inset_0_2px_6px_rgba(120,80,0,0.25)]" aria-hidden="true" />
      <span className="absolute inset-[7px] rounded-full ring-1 ring-[#e8b531]/50" aria-hidden="true" />
      <span className="absolute inset-[3px] overflow-hidden rounded-full flex items-center justify-center">
        {children}
        <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent" style={{ animationDelay: `${delay * 1.5}s` }} aria-hidden="true" />
      </span>
    </span>
  );
}

function Heading({ label, title, accent, dark = false }: { label: string; title: string; accent: string; dark?: boolean }) {
  return (
    <div className="text-center">
      <span className={`inline-flex items-center gap-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] ${dark ? "text-[#f0cf7a]" : "text-[#8f6c22]"}`}>
        <span className="h-px w-8 sm:w-12 bg-current opacity-70" />
        {label}
        <span className="h-px w-8 sm:w-12 bg-current opacity-70" />
      </span>
      {/* Gold line with a diamond, the gold laurel, the title, and the same mirrored on the right */}
      <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2 flex items-center justify-center gap-2 sm:gap-3 font-bold uppercase tracking-wide ${dark ? "text-white" : "text-[#14183a]"}`}>
        <span className="hidden md:flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="rr-line h-[2px] w-12 lg:w-24 rounded-full bg-gradient-to-r from-transparent to-[#e8b531]" />
          <span className="w-2 h-2 rotate-45 bg-[linear-gradient(135deg,#fff0a8,#c9962c)]" />
        </span>
        <span className="rr-laurel-l hidden sm:block shrink-0">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="w-8 sm:w-10 h-auto drop-shadow-[0_2px_6px_rgba(181,127,18,0.45)]" aria-hidden="true" />
        </span>
        <span>
          {title} <span className={`${pageSerif.className} ${dark ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>{accent}</span>
        </span>
        <span className="rr-laurel-r hidden sm:block shrink-0">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="w-8 sm:w-10 h-auto drop-shadow-[0_2px_6px_rgba(181,127,18,0.45)]" aria-hidden="true" />
        </span>
        <span className="hidden md:flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 rotate-45 bg-[linear-gradient(135deg,#fff0a8,#c9962c)]" />
          <span className="rr-line h-[2px] w-12 lg:w-24 rounded-full bg-gradient-to-l from-transparent to-[#e8b531]" />
        </span>
      </h2>
    </div>
  );
}

export default function RankingsRecords() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden text-white bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_55%,#0e1130_100%)]">
        {/* Trophy, books and campus at dusk, fading into the navy on the left */}
        <div className="rr-slide-in absolute inset-y-0 right-0 w-full opacity-30 md:opacity-100 md:w-auto md:max-w-[62%] md:aspect-[1300/694] md:[mask-image:linear-gradient(90deg,transparent_0%,#000_30%)]" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032740/banner-rankings-records_es8k3g.webp" alt="" fill preload sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-[62%_50%]" />
        </div>
        <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,24,58,0.95)_0%,rgba(20,24,58,0.75)_35%,rgba(20,24,58,0)_55%)]" aria-hidden="true" />
        <div className="relative site-container grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center gap-6 pt-10 pb-20 sm:pt-14 sm:pb-28 md:min-h-[400px]">
          <div className="relative flex items-center gap-3 sm:gap-5">
            {/* Soft gold halo behind the title */}
            <span className="rr-halo pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[120%] rounded-full bg-[radial-gradient(ellipse,rgba(240,191,60,0.16)_0%,transparent_65%)]" aria-hidden="true" />
            <span className="rr-laurel-l hidden sm:block shrink-0 drop-shadow-[0_0_12px_rgba(240,191,60,0.45)]">
              <Laurel className="w-12 h-24 lg:w-16 lg:h-32" />
            </span>
            <div className="relative text-center flex-1">
              <span className="rr-rise inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.35em] text-[#f2cf63]">
                <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#f2cf63]" aria-hidden="true" />
                ACHARIYA
                <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#f2cf63]" aria-hidden="true" />
              </span>
              <h1 className={`${pageSerif.className} rr-rise rr-title mt-2 font-bold text-4xl sm:text-5xl xl:text-6xl leading-tight lg:whitespace-nowrap bg-[linear-gradient(100deg,#ffffff_0%,#ffffff_38%,#fff3c4_46%,#f0bf3c_50%,#fff3c4_54%,#ffffff_62%,#ffffff_100%)] bg-[length:250%_100%] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]`} style={{ animationDelay: "0.1s" }}>
                Rankings &amp; Records
              </h1>
              <p className={`${pageSerif.className} rr-rise mt-2 text-lg sm:text-2xl italic bg-[linear-gradient(180deg,#fff0a8_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`} style={{ animationDelay: "0.2s" }}>
                A Legacy of Excellence in Education
              </p>
              <span className="rr-rise mt-3 mx-auto flex items-center justify-center gap-2" style={{ animationDelay: "0.3s" }} aria-hidden="true">
                <span className="rr-line h-px w-16 bg-gradient-to-r from-transparent to-[#e8b531]" />
                <span className="rr-gem w-2.5 h-2.5 rotate-45 bg-[linear-gradient(135deg,#fff0a8,#e8b531)] shadow-[0_0_10px_2px_rgba(240,191,60,0.6)]" />
                <span className="rr-line h-px w-16 bg-gradient-to-l from-transparent to-[#e8b531]" />
              </span>
              <p className="rr-rise mt-3 max-w-md mx-auto text-sm sm:text-base text-white/85 leading-relaxed" style={{ animationDelay: "0.4s" }}>
                Nationally recognized for <span className="font-semibold text-[#f6dc8f]">academic rigor</span>, <span className="font-semibold text-[#f6dc8f]">holistic development</span> and <span className="font-semibold text-[#f6dc8f]">innovation in teaching</span>.
              </p>
              {/* Twinkling stars around the title */}
              {[
                { l: "4%", t: "18%", d: "0s", s: 10 },
                { l: "94%", t: "12%", d: "0.9s", s: 12 },
                { l: "10%", t: "78%", d: "1.6s", s: 8 },
                { l: "90%", t: "70%", d: "2.3s", s: 9 },
              ].map((st) => (
                <svg key={st.l + st.t} viewBox="-10 -10 20 20" className="absolute hidden sm:block pointer-events-none" style={{ left: st.l, top: st.t, width: st.s * 2, height: st.s * 2 }} aria-hidden="true">
                  <path className="why-star" style={{ animationDelay: st.d }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#fff0a8" />
                </svg>
              ))}
            </div>
            <span className="rr-laurel-r hidden sm:block shrink-0 drop-shadow-[0_0_12px_rgba(240,191,60,0.45)]">
              <Laurel className="w-12 h-24 lg:w-16 lg:h-32 -scale-x-100" />
            </span>
          </div>
          <div className="hidden md:block" aria-hidden="true" />
        </div>

        {/* Flowing gold silk: many fine lines that fan out and gather, glowing where they bunch, as in the design */}
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[62%]" fill="none" aria-hidden="true">
          <defs>
            {/* A narrow band of light that sweeps across the silk from left to right */}
            <linearGradient id="silk-shine" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0.38" stopColor="#fff6d0" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="0.62" stopColor="#fff6d0" stopOpacity="0" />
              <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="6s" repeatCount="indefinite" />
            </linearGradient>
            {/* Faint at the far left, bright in the middle, softer towards the trophy */}
            <linearGradient id="silk-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c9962c" stopOpacity="0" />
              <stop offset="0.12" stopColor="#e8b531" stopOpacity="0.5" />
              <stop offset="0.4" stopColor="#ffe28a" stopOpacity="0.9" />
              <stop offset="0.65" stopColor="#f0bf3c" stopOpacity="0.6" />
              <stop offset="1" stopColor="#fff0a8" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {/* Lines stay low under the text on the left, then lift towards the trophy.
              Each line bends between two shapes, a little after the one above it, so the silk ripples like fabric. */}
          {Array.from({ length: 28 }, (_, i) => {
            const t = i / 27;
            const a = 200 + t * 32;
            const b = 166 + t * 58;
            const c = 232 + t * 12;
            const d = 190 + t * 42;
            const e = 150 + t * 76;
            const shapeA = `M0 ${a}C260 ${b} 520 ${c} 800 ${d}S1200 ${e} 1440 ${e + 10}`;
            const shapeB = `M0 ${a + 6}C300 ${b + 22} 560 ${c - 18} 820 ${d + 14}S1220 ${e - 16} 1440 ${e}`;
            const wave = `${shapeA};${shapeB};${shapeA}`;
            const begin = `${-i * 0.18}s`;
            return (
              <g key={i}>
                <path d={shapeA} stroke="url(#silk-gold)" strokeWidth={i % 7 === 0 ? 1.4 : 0.75} strokeOpacity={0.45 + (i % 4) * 0.13} vectorEffect="non-scaling-stroke">
                  <animate attributeName="d" values={wave} dur="8s" begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
                </path>
                {/* Every third line also carries the travelling shine */}
                {i % 3 === 0 && (
                  <path d={shapeA} stroke="url(#silk-shine)" strokeWidth={i % 7 === 0 ? 1.8 : 1.1} vectorEffect="non-scaling-stroke">
                    <animate attributeName="d" values={wave} dur="8s" begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
                  </path>
                )}
              </g>
            );
          })}
        </svg>

        {/* Gold wave and breadcrumb */}
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px w-full h-[50px] sm:h-[76px] overflow-visible" aria-hidden="true">
          {/* Silk lines hugging the gold border's curve, filling the space above it with the same ripple */}
          {Array.from({ length: 14 }, (_, k) => {
            const o = (k + 1) * 3.2;
            const shapeA = `M0 ${50 - o}C260 ${104 - o} 520 ${92 - o} 760 ${62 - o}C1000 ${32 - o} 1220 ${22 - o} 1440 ${46 - o}`;
            const shapeB = `M0 ${52 - o}C280 ${96 - o} 540 ${98 - o} 780 ${58 - o}C1020 ${38 - o} 1240 ${18 - o} 1440 ${44 - o}`;
            const wave = `${shapeA};${shapeB};${shapeA}`;
            const begin = `${-k * 0.22}s`;
            return (
              <g key={k}>
                <path d={shapeA} fill="none" stroke="url(#silk-gold)" strokeWidth={k % 5 === 0 ? 1.3 : 0.7} strokeOpacity={0.9 - k * 0.05} vectorEffect="non-scaling-stroke">
                  <animate attributeName="d" values={wave} dur="8s" begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
                </path>
                {k % 3 === 0 && (
                  <path d={shapeA} fill="none" stroke="url(#silk-shine)" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
                    <animate attributeName="d" values={wave} dur="8s" begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
                  </path>
                )}
              </g>
            );
          })}
          <defs>
            <linearGradient id="rr-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c9971c" />
              <stop offset="0.35" stopColor="#fbe36a" />
              <stop offset="0.7" stopColor="#d9a520" />
              <stop offset="1" stopColor="#fff1a0" />
            </linearGradient>
          </defs>
          <path d="M0 50C260 104 520 92 760 62C1000 32 1220 22 1440 46V100H0Z" fill="url(#rr-gold)" />
          <path d="M0 64C260 116 520 104 760 76C1000 46 1220 38 1440 60V100H0Z" fill="#fdf8ef" />
        </svg>
        <nav aria-label="Breadcrumb" className="absolute z-10 left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4">
          <ol className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-[11px] sm:text-xs font-bold text-[#14183a] shadow-[0_10px_22px_-10px_rgba(20,24,58,0.7)]">
            <li><Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#98141a]"><Home size={13} aria-hidden="true" /> Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={12} className="text-[#c9962c]" /></li>
            <li><Link href="/awards" className="hover:text-[#98141a]">Awards</Link></li>
            <li aria-hidden="true"><ChevronRight size={12} className="text-[#c9962c]" /></li>
            <li aria-current="page" className="text-[#98141a]">Rankings and Records</li>
          </ol>
        </nav>
      </section>

      {/* ── Brand line and value strip ── */}
      {/* Whole body below the hero sits on the same cream, gold-wave background as the Careers, Alumni and News pages */}
      <CreamSection id="rr-body" className="pt-6 sm:pt-10 lg:pt-14 pb-16 sm:pb-24">
        {/* Moving light and gold dust behind the content, and animated gold medals down both sides (as on A Day in ACHARIYA Life) */}
        <FlowArt id="rr-body-flow" lines={false} />
      <section className="relative overflow-hidden pt-8 lg:pt-8 pb-8 lg:pb-10">
        {/* Gold dust drifting across the band */}
        {[12, 24, 38, 62, 76, 88].map((x, i) => (
          <span key={x} className="cta-spark absolute bottom-0 rounded-full bg-[#e8b531] shadow-[0_0_8px_2px_rgba(232,181,49,0.5)]" style={{ left: `${x}%`, width: i % 2 ? 3 : 4, height: i % 2 ? 3 : 4, animationDelay: `${-i * 1.4}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}

        <div className="relative site-container text-center">
          <svg viewBox="0 0 48 28" className="mx-auto w-10 h-6 text-[#c9962c]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M24 4C20 10 20 18 24 24C28 18 28 10 24 4Z" />
            <path d="M24 24C18 22 12 18 10 10C17 11 22 16 24 24Z" />
            <path d="M24 24C30 22 36 18 38 10C31 11 26 16 24 24Z" />
            <path d="M24 24C17 25 10 24 4 19C11 17 19 19 24 24Z" />
            <path d="M24 24C31 25 38 24 44 19C37 17 29 19 24 24Z" />
          </svg>
          <p className={`${pageSerif.className} rr-brand mt-1 font-bold uppercase text-xl sm:text-3xl tracking-wide bg-[linear-gradient(100deg,#98141a_0%,#98141a_40%,#d9a520_48%,#ffe28a_50%,#d9a520_52%,#98141a_60%,#98141a_100%)] bg-[length:250%_100%] bg-clip-text text-transparent`}>
            ACHARIYA World Class Education
          </p>
          <p className="mt-2 inline-flex items-center gap-3 italic font-semibold text-sm sm:text-base text-[#14183a]">
            <span className="rr-line h-[2px] w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
            Empowering Minds. Enriching Lives.
            <span className="rr-line h-[2px] w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
          </p>
          <ul className="mt-8 grid grid-cols-3 lg:grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-4 max-w-5xl mx-auto">
            {VALUES.map((v, i) => (
              <li key={v.label} className="group flex flex-col items-center gap-2.5">
                {/* Gold medallion that floats; on hover it lifts and a gold ring pulses out */}
                <span className="rr-float relative" style={{ animationDelay: `${i * 0.45}s` }}>
                  <span className="absolute inset-0 rounded-full ring-2 ring-[#e8b531]/0 transition-all duration-500 group-hover:ring-[#e8b531]/70 group-hover:scale-125 group-hover:opacity-0" aria-hidden="true" />
                  <span className="block transition-transform duration-300 group-hover:-translate-y-1.5">
                    <GoldMedallion size="w-16 h-16 sm:w-[84px] sm:h-[84px]" delay={i * 0.5}>
                      <Image src={rankingsImg(`icon-${v.img}`)} alt="" width={150} height={100} className="relative w-[118%] h-auto max-w-none mix-blend-multiply transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true" />
                    </GoldMedallion>
                  </span>
                  {/* Small gold sparkle on the corner of each tile */}
                  <svg viewBox="-10 -10 20 20" className="absolute -top-1 -right-1 w-4 h-4" aria-hidden="true">
                    <path className="why-star" style={{ animationDelay: `${i * 0.6}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
                  </svg>
                </span>
                <span className="text-[11.5px] sm:text-[12.5px] xl:text-[13px] font-bold leading-tight text-[#14183a] lg:whitespace-nowrap transition-colors group-hover:text-[#98141a]">{v.label}</span>
                <span className="h-[2px] w-0 rounded-full bg-[#e8b531] transition-all duration-300 group-hover:w-10" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Navy panel of medal cards ── */}
      <section className="pb-8 lg:pb-12">
        <div className="site-container">
          <div className={`rr-frame relative rounded-[2rem] p-[2px] ${GOLD} bg-[length:200%_200%] shadow-[0_40px_70px_-34px_rgba(20,24,58,0.85)]`}>
            <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#2f3a86_0%,#14183a_58%,#0b0e28_100%)] px-4 sm:px-8 pt-6 pb-8 sm:pb-10">
              {/* Elegant navy background: gold damask pattern, a turning mandala behind the heading, light rays and gold dust */}
              <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]" aria-hidden="true">
                <defs>
                  <pattern id="rr-damask" width="64" height="64" patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="#f0cf7a" strokeWidth="0.9">
                      <path d="M32 6C38 18 46 22 58 32C46 42 38 46 32 58C26 46 18 42 6 32C18 22 26 18 32 6Z" />
                      <path d="M32 18C35 25 39 28 46 32C39 36 35 39 32 46C29 39 25 36 18 32C25 28 29 25 32 18Z" />
                      <circle cx="32" cy="32" r="2.2" fill="#f0cf7a" />
                      <circle cx="0" cy="0" r="2" fill="#f0cf7a" />
                      <circle cx="64" cy="0" r="2" fill="#f0cf7a" />
                      <circle cx="0" cy="64" r="2" fill="#f0cf7a" />
                      <circle cx="64" cy="64" r="2" fill="#f0cf7a" />
                    </g>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#rr-damask)" />
              </svg>
              {/* Fade the pattern towards the cards so it stays a background texture */}
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(11,14,40,0.85)_0%,rgba(11,14,40,0)_70%)]" aria-hidden="true" />
              <Mandala className="cv-spin pointer-events-none absolute left-1/2 -top-40 -translate-x-1/2 w-[34rem] h-[34rem] text-[#f0cf7a]/15" />
              <span className="rr-rays pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[80%] h-80 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_0deg,rgba(240,191,60,0.10)_20deg,transparent_40deg,rgba(240,191,60,0.08)_70deg,transparent_95deg,transparent_265deg,rgba(240,191,60,0.08)_290deg,transparent_320deg,rgba(240,191,60,0.10)_340deg,transparent_360deg)] [mask-image:linear-gradient(180deg,#000_0%,transparent_100%)]" aria-hidden="true" />
              <span className="rr-halo pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[radial-gradient(ellipse,rgba(240,191,60,0.22)_0%,transparent_65%)]" aria-hidden="true" />
              {[8, 22, 41, 59, 78, 92].map((x, i) => (
                <span key={x} className="cta-spark absolute bottom-0 rounded-full bg-[#fad000] shadow-[0_0_8px_2px_rgba(250,208,0,0.6)]" style={{ left: `${x}%`, width: i % 2 ? 3 : 4, height: i % 2 ? 3 : 4, animationDelay: `${-i * 1.5}s`, animationDuration: `${9 + (i % 3)}s` }} aria-hidden="true" />
              ))}
              {/* Gold corner brackets */}
              {["left-3 top-3 border-l-2 border-t-2 rounded-tl-xl", "right-3 top-3 border-r-2 border-t-2 rounded-tr-xl", "left-3 bottom-3 border-l-2 border-b-2 rounded-bl-xl", "right-3 bottom-3 border-r-2 border-b-2 rounded-br-xl"].map((c) => (
                <span key={c} className={`pointer-events-none absolute w-8 h-8 border-[#e8b531]/70 ${c}`} aria-hidden="true" />
              ))}

              <span className="absolute left-1/2 -translate-x-1/2 top-0 overflow-hidden rounded-b-xl bg-[linear-gradient(180deg,#ffe28a_0%,#e8b531_100%)] px-6 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#14183a] shadow-[0_8px_16px_-6px_rgba(232,181,49,0.7)]">
                <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" aria-hidden="true" />
                <span className="relative">Recognition</span>
              </span>
              <div className="relative pt-5">
                <Heading label="Proud milestones" title="Rankings" accent="& Records" dark />
              </div>
              <div className="relative mt-7 grid md:grid-cols-2 gap-4 sm:gap-5">
                {ACCOLADES.map((a, i) => (
                  <article
                    key={a.title}
                    className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_40%,#8f6c22_65%,#f0cf7a_100%)] shadow-[0_18px_34px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-20px_rgba(240,191,60,0.55)]"
                  >
                    <div className="relative h-full overflow-hidden flex items-start gap-4 rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fdf8ef_60%,#f8eedb_100%)] p-4 sm:p-5">
                      {/* Light sweeping across the card */}
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/80 to-transparent" style={{ animationDelay: `${i * 1.8}s` }} aria-hidden="true" />
                      {/* Medal swings gently, with a gold glow behind it */}
                      <span className="relative block shrink-0 -mt-1">
                        <span className="rr-medal-glow absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,215,90,0.65)_0%,transparent_70%)] blur-md" style={{ animationDelay: `${i * 0.7}s` }} aria-hidden="true" />
                        <span className="rr-medal relative block" style={{ animationDelay: `${i * 0.7}s` }}>
                          <Image src={rankingsImg(`medal-${a.medal}-v2`)} alt="" width={288} height={312} className="w-20 sm:w-24 h-auto drop-shadow-[0_8px_10px_rgba(120,80,0,0.35)] transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                        </span>
                      </span>
                      <span className="relative min-w-0 pt-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#b57f12]">Honour {String(i + 1).padStart(2, "0")}</span>
                        <h3 className={`${pageSerif.className} mt-0.5 font-bold text-lg sm:text-xl leading-snug text-[#14183a] transition-colors group-hover:text-[#98141a]`}>{a.title}</h3>
                        <span className="mt-2 block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#e8b531] to-[#f6dc8f] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                        <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-slate-600">{a.note}</p>
                      </span>
                      <Laurel className="pointer-events-none absolute right-3 bottom-2 w-7 h-12 opacity-40 -scale-x-100" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Stat row: a cream ribbon framed in gold, with laurels that sway */}
          <div className="relative mt-8 lg:mt-10 flex items-center justify-center gap-3 sm:gap-6">
            <span className="rr-laurel-l hidden md:block shrink-0">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="w-20 h-auto drop-shadow-[0_6px_10px_rgba(181,127,18,0.35)]" aria-hidden="true" />
            </span>
            <div className="flex-1 max-w-4xl rounded-3xl p-[1.5px] bg-[linear-gradient(90deg,transparent_0%,#e8b531_15%,#fff0a8_50%,#e8b531_85%,transparent_100%)]">
              <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-6 rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_50%_0%,#ffffff_0%,#fdf8ef_70%)] py-5">
                {STATS.map((s, i) => (
                  <li key={s.label} className={`group relative flex flex-col items-center text-center px-3 ${i ? "md:border-l md:border-[#e3c78a]" : ""}`}>
                    <span className="rr-float relative transition-transform duration-300 group-hover:-translate-y-1" style={{ animationDelay: `${i * 0.5}s` }}>
                      <GoldMedallion size="w-14 h-14 sm:w-16 sm:h-16" delay={i * 0.6}>
                        <Image src={rankingsImg(`stat-${s.img}-v2`)} alt="" width={144} height={108} className="relative h-8 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true" />
                      </GoldMedallion>
                    </span>
                    <span className={`${pageSerif.className} rr-stat lining-nums mt-1 font-bold text-3xl sm:text-5xl bg-[linear-gradient(180deg,#c0262c_0%,#98141a_55%,#6d0d12_100%)] bg-clip-text text-transparent`}>{s.value}</span>
                    <span className="mt-0.5 text-xs sm:text-sm font-bold text-[#14183a]">{s.label}</span>
                    <span className="mt-1.5 h-[2px] w-6 rounded-full bg-[#e8b531] transition-all duration-300 group-hover:w-12" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
            <span className="rr-laurel-r hidden md:block shrink-0">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp" alt="" width={288} height={342} className="w-20 h-auto drop-shadow-[0_6px_10px_rgba(181,127,18,0.35)]" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* ── Photo gallery ── */}
      <section className="relative overflow-hidden py-8 lg:py-12">
        {/* Soft gold glows and drifting dust */}
        <span className="rr-halo pointer-events-none absolute -left-32 top-20 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.18)_0%,transparent_65%)]" aria-hidden="true" />
        <span className="rr-halo pointer-events-none absolute -right-32 bottom-10 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.16)_0%,transparent_65%)]" style={{ animationDelay: "-2.5s" }} aria-hidden="true" />
        {[10, 27, 48, 66, 84].map((x, i) => (
          <span key={x} className="cta-spark absolute bottom-0 rounded-full bg-[#e8b531] shadow-[0_0_8px_2px_rgba(232,181,49,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.7}s`, animationDuration: `${9 + (i % 3)}s` }} aria-hidden="true" />
        ))}

        {/* Gold cups floating at both sides (wide screens only, where there is room beside the photos) */}
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014856/honour-trophy_y8emqo.webp" alt="" width={800} height={700} sizes="220px" className="aw-float hidden min-[1700px]:block pointer-events-none absolute left-[4.5%] top-[36%] w-[11rem] h-auto drop-shadow-[0_16px_22px_rgba(120,80,0,0.3)]" aria-hidden="true" />
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014567/art-trophy-books_nh5azl.webp" alt="" width={700} height={685} sizes="200px" style={{ animationDelay: "-3s" }} className="aw-float hidden min-[1700px]:block pointer-events-none absolute right-[2.5%] top-[52%] w-[11rem] h-auto drop-shadow-[0_16px_22px_rgba(120,80,0,0.3)]" aria-hidden="true" />

        <div className="relative site-container">
          <Heading label="Moments of pride" title="Awards" accent="& Blindfolded Records" />
          <div className="mt-9 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {PHOTOS.map((ph, i) => (
              // Each card rises into view in turn, then bobs gently, out of step with its neighbours
              <Reveal key={ph.name} delay={(i % 3) * 0.12}>
              <div className="rr-float" style={{ animationDelay: `${-i * 0.7}s` }}>
              <figure
                className={`group relative rounded-2xl p-[2px] ${GOLD} shadow-[0_22px_40px_-24px_rgba(60,30,0,0.85)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_50px_-22px_rgba(181,127,18,0.7)]`}
              >
                <span className="relative block aspect-[3/2] overflow-hidden rounded-[calc(1rem-2px)] bg-[#14183a]">
                  <Image src={ph.src ?? influentialImg(ph.name)} alt={ph.alt} fill sizes="(min-width: 1024px) 30vw, 47vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                  {/* Light sweep */}
                  <span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animationDelay: `${i * 1.3}s` }} aria-hidden="true" />
                  {/* Navy wash from the bottom that deepens on hover */}
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,17,48,0.55)_75%,rgba(14,17,48,0.92)_100%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  {/* Inner gold frame that draws in on hover */}
                  <span className="pointer-events-none absolute inset-2.5 rounded-xl ring-1 ring-[#f0cf7a]/0 scale-95 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 group-hover:ring-[#f0cf7a]/80" aria-hidden="true" />
                  {/* Tag in the corner */}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#14183a]/75 backdrop-blur-sm ring-1 ring-[#f0cf7a]/60 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f6dc8f]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fad000]" aria-hidden="true" />
                    {ph.tag}
                  </span>
                  {/* Caption: visible at the bottom, lifts on hover with a gold rule */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-left transition-transform duration-500 translate-y-1 group-hover:translate-y-0">
                    <span className={`${pageSerif.className} block font-bold text-sm sm:text-lg leading-tight text-white drop-shadow`}>{ph.caption}</span>
                    <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-[#f0cf7a] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  </figcaption>
                </span>
                {/* Sparkle on the corner */}
                <svg viewBox="-10 -10 20 20" className="absolute -top-2 -right-2 w-5 h-5" aria-hidden="true">
                  <path className="why-star" style={{ animationDelay: `${i * 0.5}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
                </svg>
              </figure>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </CreamSection>
    </>
  );
}
