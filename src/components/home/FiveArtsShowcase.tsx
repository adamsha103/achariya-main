"use client";

import { useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { pageSerif } from "@/components/about/PageHero";
import artMalkhamb from "@/assets/images/art-elements/art-1.webp";
import artYoga from "@/assets/images/art-elements/art-2.webp";
import artMeditation from "@/assets/images/art-elements/art-3-1.webp";
import artSilambam from "@/assets/images/art-elements/art-4.webp";
import artChess from "@/assets/images/art-elements/art-5.webp";
import "./five-arts-showcase.css";

const ARTS_HREF = "/campus-life/five-arts";

// x and y are percentages of the stage, chosen to sit on the gold arc
const ARTS: { name: string; slug?: string; x: number; y: number; art?: StaticImageData; color: string; glow: string }[] = [
  { name: "Mallakhamb", slug: "malkhamb", x: 11, y: 61, art: artMalkhamb, color: "#9d2f9b", glow: "rgba(236,110,233,0.75)" },
  { name: "Yoga", x: 27, y: 26, art: artYoga, color: "#c8243f", glow: "rgba(255,120,140,0.75)" },
  { name: "Meditation", x: 50, y: 8, color: "#e8920f", glow: "rgba(255,214,90,0.9)" },
  { name: "Silambam", x: 73, y: 26, art: artSilambam, color: "#2a5fb0", glow: "rgba(120,180,255,0.75)" },
  { name: "Chess", x: 89, y: 61, art: artChess, color: "#3f8a22", glow: "rgba(160,235,110,0.75)" },
];

// Fixed values, so server and client render the same markup
const SPARKS = [
  [6, 0], [14, -3], [23, -6], [31, -1], [39, -8], [46, -4], [54, -10], [61, -2], [69, -7], [77, -5], [85, -9], [93, -1],
];
const LEAVES = [
  { left: 8, delay: 0, size: 18 }, { left: 24, delay: -5, size: 14 }, { left: 41, delay: -10, size: 12 },
  { left: 62, delay: -3, size: 15 }, { left: 79, delay: -8, size: 18 }, { left: 92, delay: -13, size: 13 },
];
const LOTUS_PETALS = [-72, -48, -24, 0, 24, 48, 72];

function Lotus({ className = "", fill = "none", stroke = "#fff3b0" }: { className?: string; fill?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      {LOTUS_PETALS.map((deg) => (
        <path key={deg} d="M100 116C72 88 72 44 100 6C128 44 128 88 100 116Z" transform={`rotate(${deg} 100 116)`} />
      ))}
    </svg>
  );
}

function Laurel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 60" className={className} fill="currentColor" aria-hidden="true">
      <path d="M24 58C10 48 6 28 14 4" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" />
      {[[15, 5, 14], [7, 13, -28], [18, 16, 34], [4, 25, -38], [17, 28, 46], [6, 37, -52], [19, 40, 58], [12, 48, -66]].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.800" ry="6" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  );
}

// Simple campus block in warm evening colours, sitting behind the hill
function CampusBlock({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 130" className={className} aria-hidden="true">
      <rect x="10" y="30" width="300" height="100" fill="#f6dfae" />
      <rect x="4" y="22" width="312" height="10" fill="#fff1cf" />
      {[44, 72, 100].flatMap((y) =>
        [24, 62, 100, 138, 176, 214, 252, 286].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="20" height="16" fill="#b9782f" />)
      )}
      {[0, 40, 92, 250, 290].map((x, i) => (
        <circle key={x} cx={x + 14} cy={118 - (i % 2) * 8} r={20 + (i % 2) * 6} fill="#8f7f1e" />
      ))}
    </svg>
  );
}

// Leafy branch hanging into the top corner of the section
function Branch({ className = "" }: { className?: string }) {
  const leaves = [
    [30, 22, 20], [62, 14, -14], [92, 34, 34], [122, 22, 8], [146, 52, 44], [38, 58, -28], [72, 70, 22], [108, 84, 50],
    [20, 96, -18], [52, 112, 26], [90, 124, 58], [150, 96, 62], [176, 76, 40], [34, 142, 10], [70, 158, 44], [124, 138, 66],
  ];
  return (
    <svg viewBox="0 0 200 190" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="fa-leaf" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe36a" />
          <stop offset="1" stopColor="#a8860f" />
        </linearGradient>
      </defs>
      <path d="M0 8C50 30 110 60 180 84M20 20C30 70 40 110 60 160M70 40C90 80 100 110 130 140" fill="none" stroke="#5a3a10" strokeWidth="3" strokeLinecap="round" />
      {leaves.map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="16" ry="8" fill="url(#fa-leaf)" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  );
}

// Home page 5 Arts section: the five arts on a glowing arc above a meditating figure at sunrise.
export default function FiveArtsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="five-arts"
      className="relative overflow-hidden scroll-mt-20 pt-8 sm:pt-10 pb-6 sm:pb-8 text-white bg-[linear-gradient(180deg,#7a0f14_0%,#98141a_24%,#c43a1c_50%,#ee8a24_70%,#fbd24a_86%,#fbd24a_100%)]"
    >
      {/* Sky: turning sun rays, clouds, branch, drifting leaves */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="fa-rays absolute left-1/2 bottom-[-40%] w-[160vmax] aspect-square -ml-[80vmax] rounded-full" />

        <svg className="fa-cloud absolute left-[-4%] top-[34%] w-[34%] opacity-40" viewBox="0 0 400 110" fill="#ffc9b0">
          <path d="M0 110C20 70 60 66 84 78C96 40 150 30 180 56C206 26 262 32 276 70C310 56 370 70 400 110Z" />
        </svg>
        <svg className="fa-cloud fa-cloud-slow absolute right-[-4%] top-[22%] w-[38%] opacity-30" viewBox="0 0 400 110" fill="#ffc9b0">
          <path d="M0 110C30 76 70 70 100 84C120 44 170 30 204 60C232 30 290 38 300 76C340 62 380 80 400 110Z" />
        </svg>

        <Branch className="fa-sway hidden sm:block absolute left-0 top-0 w-[13%] max-w-[210px] origin-top-left" />

        {LEAVES.map((leaf) => (
          <svg key={leaf.left} className="fa-leaf absolute top-[-6%] text-brand-gold" style={{ left: `${leaf.left}%`, width: leaf.size, height: leaf.size, animationDelay: `${leaf.delay}s` }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 22C2 10 10 2 22 2C22 14 14 22 2 22Z" />
          </svg>
        ))}
        {SPARKS.map(([left, delay]) => (
          <span key={left} className="fa-spark absolute bottom-[12%] w-1.5 h-1.5 rounded-full bg-[#fff3b0]" style={{ left: `${left}%`, animationDelay: `${delay}s` }} />
        ))}
      </div>

      <div className="relative site-container">
        {/* Heading */}
        <div className={`text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 sm:w-24 bg-gradient-to-r from-transparent to-brand-gold" />
            <span className="text-[11px] sm:text-sm font-bold uppercase tracking-[0.22em] text-[#ffe9a8]">The ACHARIYA Advantage</span>
            <span className="h-px w-8 sm:w-24 bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
          <h2 className={`${pageSerif.className} lining-nums mt-2 font-bold text-[2rem] sm:text-5xl lg:text-6xl tracking-tight drop-shadow-[0_3px_10px_rgba(60,0,0,0.5)]`}>
            The 5 Arts{" "}
            <span className={`${pageSerif.className} relative inline-block text-brand-gold`}>
              Curriculum
              <svg className="absolute left-[8%] -bottom-[0.14em] w-[84%] h-[0.14em]" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9C60 2 140 2 197 7" stroke="#fad000" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base font-medium text-white drop-shadow-[0_1px_4px_rgba(60,0,0,0.6)]">
            Meditation, Mallakhamb, Yoga, Silambam and Chess &ndash; five arts, one purpose: to strengthen the body, sharpen the mind and awaken the Mahashakthi within every child.
          </p>
        </div>

        {/* Stage: arc, five arts and the meditating figure */}
        <div className="fa-stage relative mx-auto mt-4 sm:mt-6 w-full max-w-[1100px] aspect-[1/1.08] sm:aspect-[16/9] lg:aspect-[1100/480] [--o:64px] sm:[--o:80px] lg:[--o:88px]">
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M2 98C10 50 30 8 50 8C70 8 90 50 98 98" stroke="#fff3b0" strokeOpacity="0.85" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* Point of light travelling along the arc */}
          <span className="fa-orbit absolute w-3.5 h-3.5 -ml-[7px] -mt-[7px] rounded-full bg-white shadow-[0_0_14px_6px_rgba(255,230,140,0.95)]" aria-hidden="true" />

          {/* Lotus and figure */}
          <div className={`absolute left-1/2 bottom-0 -translate-x-1/2 w-[64%] sm:w-[44%] lg:w-[38%] transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} aria-hidden="true">
            <Lotus className="fa-lotus w-full h-auto drop-shadow-[0_0_14px_rgba(255,240,170,0.9)]" fill="rgba(255,248,214,0.2)" />
            {/* Glow behind the head */}
            <span className="absolute left-1/2 bottom-[66%] w-[44%] aspect-square -translate-x-1/2 translate-y-1/2">
              <span className="fa-halo block w-full h-full rounded-full bg-[radial-gradient(closest-side,rgba(255,250,215,1)_0%,rgba(255,236,150,0.9)_38%,rgba(255,214,90,0.45)_66%,rgba(255,190,60,0)_100%)]" />
            </span>
            <span
              className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[62%] aspect-[530/484] bg-[linear-gradient(180deg,#a8501a_0%,#6e2a0c_55%,#3f1508_100%)] [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center_bottom]"
              style={{ maskImage: `url(${artMeditation.src})`, WebkitMaskImage: `url(${artMeditation.src})` }}
            />
          </div>

          {/* The five arts */}
          {ARTS.map((art, i) => (
            <Link
              key={art.name}
              href={`${ARTS_HREF}/${art.slug ?? art.name.toLowerCase()}`}
              className="group absolute z-10 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${art.x}%`, top: `calc(${art.y}% - var(--o) / 2)` }}
            >
              <span
                className={`transition-all duration-700 ease-out ${inView ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
                style={{ transitionDelay: `${250 + i * 130}ms` }}
              >
                <span className="fa-float block" style={{ animationDelay: `${-i * 0.7}s` }}>
                  <span
                    className="relative flex items-center justify-center rounded-full ring-[3px] ring-[#ffe9a8] transition-transform duration-300 group-hover:scale-110"
                    style={{
                      width: "var(--o)",
                      height: "var(--o)",
                      backgroundColor: art.color,
                      backgroundImage: "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.55), rgba(255,255,255,0) 52%), radial-gradient(circle at 50% 110%, rgba(0,0,0,0.4), rgba(0,0,0,0) 60%)",
                      boxShadow: `0 0 26px 7px ${art.glow}`,
                    }}
                  >
                    <span className="fa-pulse absolute inset-0 rounded-full" style={{ boxShadow: `0 0 0 2px ${art.glow}`, animationDelay: `${-i * 0.5}s` }} aria-hidden="true" />
                    {art.art ? (
                      <Image src={art.art} alt="" sizes="88px" className="w-[66%] h-auto drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" />
                    ) : (
                      <Lotus className="w-[68%] h-auto" fill="#ffe9a8" stroke="#a8600a" />
                    )}
                  </span>
                </span>
              </span>
              <span
                className={`mt-2 rounded-full bg-white px-3 sm:px-4 py-0.5 sm:py-1 font-heading font-black text-[11px] sm:text-sm text-brand-red whitespace-nowrap shadow-[0_6px_14px_-4px_rgba(60,0,0,0.6)] transition-all duration-500 group-hover:bg-brand-gold group-hover:text-[#14183a] ${inView ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: `${450 + i * 130}ms` }}
              >
                {art.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Campuses and the dark hill at the bottom */}
      <div className="relative h-[92px] sm:h-[120px] lg:h-[140px] -mt-[52px] sm:-mt-[72px] lg:-mt-[90px] pointer-events-none" aria-hidden="true">
        <CampusBlock className="hidden md:block absolute left-0 bottom-[40%] w-[20%] max-w-[300px]" />
        <CampusBlock className="hidden md:block absolute right-0 bottom-[40%] w-[20%] max-w-[300px] -scale-x-100" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 140" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fa-hill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3f4a14" />
              <stop offset="0.5" stopColor="#1c2a14" />
              <stop offset="1" stopColor="#101a14" />
            </linearGradient>
          </defs>
          <path d="M0 118C340 26 1100 26 1440 118V140H0Z" fill="url(#fa-hill)" />
          <path d="M0 118C340 26 1100 26 1440 118" fill="none" stroke="#fff3b0" strokeOpacity="0.85" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* 5 Arts badge on the hill */}
      <div className="absolute inset-x-0 bottom-3 sm:bottom-5 z-10 flex justify-center">
        <Link href={ARTS_HREF} className={`group flex items-center gap-1.5 sm:gap-2 text-[#f4c430] transition-all duration-700 delay-700 ${inView ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
          <Laurel className="w-5 h-11 sm:w-7 sm:h-14" />
          <span className="fa-badge rounded-full bg-[linear-gradient(180deg,#fffaf0_0%,#ffeec8_100%)] ring-2 ring-[#f4c430] px-7 sm:px-12 py-1.5 sm:py-2.5 font-heading font-black text-xl sm:text-4xl tracking-tight text-brand-red transition-transform duration-300 group-hover:scale-105">
            5 ARTS
          </span>
          <Laurel className="w-5 h-11 sm:w-7 sm:h-14 -scale-x-100" />
        </Link>
      </div>
    </section>
  );
}
