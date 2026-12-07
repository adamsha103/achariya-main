"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Trophy } from "lucide-react";
import { awardsList } from "@/data/awardsData";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Highlighted awards for the home carousel; the full list lives on the Awards & Honours page.
const HIGHLIGHTS = awardsList.slice(0, 10);

// Gold laurel half-wreaths (transparent PNGs), beside the title and on the plaques.
function Laurel({ side, className }: { side: "left" | "right"; className: string }) {
  return (
    <Image
      src={side === "left" ? "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014856/laurel-left_nngvz4.webp" : "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014858/laurel-right_qqvevj.webp"}
      alt=""
      width={52}
      height={82}
      className={`h-auto shrink-0 ${className}`}
    />
  );
}

// Where an award stands on the stage for its distance from the active one. Sizes come from
// the --w, --near, --far and --far-o variables set per screen width on the stage.
function slotStyle(offset: number): React.CSSProperties {
  const dist = Math.abs(offset);
  const sign = Math.sign(offset);
  if (dist === 0) return { transform: "translateX(0) scale(1)", opacity: 1, zIndex: 30 };
  if (dist === 1) return { transform: `translateX(calc(var(--near) * ${sign})) translateY(calc(var(--w) * -0.05)) scale(0.74)`, opacity: 1, zIndex: 20 };
  if (dist === 2) return { transform: `translateX(calc(var(--far) * ${sign})) translateY(calc(var(--w) * -0.13)) scale(0.56)`, opacity: "var(--far-o)", zIndex: 10 };
  return { transform: `translateX(calc(var(--far) * ${sign || 1} * 1.2)) translateY(calc(var(--w) * -0.15)) scale(0.45)`, opacity: 0, zIndex: 0 };
}

export default function AchievementsHighlights() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const count = HIGHLIGHTS.length;
  const isPaused = paused || hovered;
  const go = (step: number) => setActive((a) => (a + step + count) % count);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), 1500);
    return () => clearInterval(t);
  }, [isPaused, count]);

  return (
    <section className="relative isolate overflow-hidden pt-6 sm:pt-10 pb-16 sm:pb-40 bg-[linear-gradient(180deg,#fff3ef_0%,#fffaf5_55%,#fff6ea_100%)]">
      {/* Moving gold backdrop behind the section, as on the inner pages */}
      <FlowArt id="achieve-flow" lines={false} className="-z-10" />
      {/* Animated gold medals at both sides, as on the inner pages */}
      <StageArt tone="medal" kind="brain" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="compass" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.2s" />
      {/* Warm light from the corners */}
      <span className="pointer-events-none absolute -left-40 top-1/3 w-[620px] h-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(250,208,0,0.16),transparent)]" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-40 top-1/4 w-[620px] h-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(250,208,0,0.14),transparent)]" aria-hidden="true" />

      {/* Stars and sparks in the space on both sides */}
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <SideSparks rise={620} pace={1.5} />
        </div>
      ))}
      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-14 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Recognition &amp; Glory</span>
            <span className="h-[2px] w-8 sm:w-14 rounded-full bg-brand-red" />
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 sm:gap-7">
            <Laurel side="left" className="w-6 min-[400px]:w-8 sm:w-14 lg:w-[68px] drop-shadow-[0_3px_4px_rgba(180,120,0,0.3)]" />
            <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} font-bold min-[400px]:text-[1.9rem] leading-tight text-[#14183a]`}>
              Achievements &amp; <span className={`${pageSerif.className} text-brand-red`}>Awards</span>
            </h2>
            <Laurel side="right" className="w-6 min-[400px]:w-8 sm:w-14 lg:w-[68px] drop-shadow-[0_3px_4px_rgba(180,120,0,0.3)]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-slate-700 max-w-2xl mx-auto">
            Every recognition is a milestone in our journey from a little more to lot more &ndash; celebrating leadership and excellence in education.
          </p>
        </div>

        {/* Awards on the stage */}
        <div
          className="relative mt-6 sm:mt-10 max-w-6xl mx-auto [--w:170px] min-[400px]:[--w:190px] [--near:100px] min-[400px]:[--near:118px] [--far:100px] min-[400px]:[--far:118px] [--far-o:0] sm:[--w:230px] sm:[--near:205px] sm:[--far:205px] lg:[--w:250px] lg:[--near:232px] lg:[--far:405px] lg:[--far-o:1] xl:[--w:290px] xl:[--near:268px] xl:[--far:465px]"
          style={{ height: "calc(var(--w) * 1.58)" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-roledescription="carousel"
        >
          {/* Light behind the centre award */}
          <span
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 rounded-full bg-[radial-gradient(closest-side,rgba(250,208,0,0.4),rgba(250,208,0,0.1)_60%,transparent)]"
            style={{ width: "calc(var(--w) * 2)", height: "calc(var(--w) * 1.5)" }}
            aria-hidden="true"
          />

          {/* Gold-edged round stage */}
          <span
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 max-w-full rounded-[50%] bg-[linear-gradient(180deg,#b8862a_0%,#fad000_45%,#fff3b8_60%,#c9962c_100%)] shadow-[0_18px_34px_-10px_rgba(200,140,0,0.55)]"
            style={{ width: "calc(var(--w) * 4.1)", height: "calc(var(--w) * 0.4)" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 max-w-[calc(100%-6px)] rounded-[50%] bg-[linear-gradient(180deg,#f3e9d8_0%,#fffdf8_60%,#f7ecd6_100%)]"
            style={{ width: "calc(var(--w) * 4.08)", height: "calc(var(--w) * 0.37)", bottom: "calc(var(--w) * 0.025)" }}
            aria-hidden="true"
          />

          {HIGHLIGHTS.map((award, i) => {
            const offset = ((i - active + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
            const isCenter = offset === 0;
            const isNear = Math.abs(offset) === 1;
            return (
              <button
                key={award.id}
                type="button"
                onClick={() => (isCenter ? undefined : go(offset))}
                tabIndex={Math.abs(offset) <= 1 ? 0 : -1}
                aria-hidden={Math.abs(offset) > 2}
                aria-label={isCenter ? award.title : `Show ${award.title}`}
                className="absolute block origin-bottom cursor-pointer transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none"
                style={{
                  width: "var(--w)",
                  left: "calc(50% - var(--w) / 2)",
                  bottom: "calc(var(--w) * 0.09)",
                  ...slotStyle(offset),
                  pointerEvents: Math.abs(offset) > 2 ? "none" : undefined,
                }}
              >
                {/* Framed award */}
                <span
                  className="relative z-10 block left-1/2 -translate-x-1/2 drop-shadow-[0_14px_14px_rgba(90,50,0,0.35)]"
                  style={{ width: "calc(var(--w) * 1.12)", height: "calc(var(--w) * 1.12)", marginBottom: "calc(var(--w) * -0.03)" }}
                >
                  <Image src={award.img} alt="" fill sizes="(min-width: 1280px) 330px, 280px" className="object-contain" />
                </span>

                {/* Plaque: cream at the sides, red and gold in the centre */}
                <span className="relative block" style={{ height: "calc(var(--w) * 0.3)" }}>
                  <span className={`absolute inset-0 transition-opacity duration-500 ${isCenter ? "opacity-0" : "opacity-100"}`}>
                    <span className="absolute inset-x-0 bottom-0 top-[12%] rounded-b-[50%_24%] bg-[linear-gradient(90deg,#e4dac9_0%,#fffdf8_28%,#fffdf8_72%,#e4dac9_100%)] shadow-[0_10px_16px_-8px_rgba(90,50,0,0.4)]" />
                    <span className="absolute inset-x-0 top-0 h-[30%] rounded-[50%] bg-[linear-gradient(180deg,#fffefb,#f1e8d8)] ring-1 ring-[#e8dcc6]" />
                    <span
                      className={`absolute inset-x-[3%] top-[30%] bottom-[6%] flex items-center justify-center gap-[2%] transition-opacity duration-500 max-sm:hidden ${isNear ? "opacity-100" : "opacity-0"}`}
                    >
                      <Laurel side="left" className="w-[8%]" />
                      <span className="font-heading font-black uppercase leading-[1.05] text-brand-red text-center [text-wrap:balance]" style={{ fontSize: `calc(var(--w) * ${award.title.length > 26 ? 0.044 : 0.054})` }}>
                        {award.title}
                      </span>
                      <Laurel side="right" className="w-[8%]" />
                    </span>
                  </span>

                  <span className={`absolute inset-0 transition-opacity duration-500 ${isCenter ? "opacity-100" : "opacity-0"}`}>
                    <span className="absolute inset-x-0 bottom-0 top-[12%] rounded-b-[50%_24%] border-b-[3px] border-brand-gold bg-[linear-gradient(90deg,var(--color-brand-red-dark)_0%,var(--color-brand-red)_30%,var(--color-brand-red)_70%,var(--color-brand-red-dark)_100%)] shadow-[0_12px_20px_-8px_rgba(90,10,10,0.6)]" />
                    <span className="absolute inset-x-0 top-0 h-[30%] rounded-[50%] bg-[linear-gradient(180deg,#fff3b8,#d4a437)]" />
                    <span className="absolute inset-x-[5%] top-[34%] bottom-[8%] flex items-center justify-center gap-[3%]">
                      <Laurel side="left" className="w-[9%]" />
                      <span className="font-heading font-black uppercase leading-[1.1] text-white text-center [text-wrap:balance]" style={{ fontSize: `calc(var(--w) * ${award.title.length > 26 ? 0.046 : award.title.length > 20 ? 0.052 : 0.058})` }}>
                        {award.title}
                      </span>
                      <Laurel side="right" className="w-[9%]" />
                    </span>
                  </span>
                </span>
              </button>
            );
          })}

          {/* Arrows */}
          <button type="button" onClick={() => go(-1)} aria-label="Previous award" className="absolute left-0 xl:-left-5 top-[38%] -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg text-brand-red flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors cursor-pointer z-40">
            <ChevronLeft size={24} strokeWidth={2.75} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next award" className="absolute right-0 xl:-right-5 top-[38%] -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg text-brand-red flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors cursor-pointer z-40">
            <ChevronRight size={24} strokeWidth={2.75} />
          </button>
        </div>

        {/* Dots + pause */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {HIGHLIGHTS.map((a, i) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to award ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${i === active ? "w-6 bg-brand-red" : "w-2 bg-rose-200 hover:bg-rose-300"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className="w-7 h-7 rounded-full border border-brand-red/50 text-brand-red flex items-center justify-center hover:bg-rose-50 cursor-pointer"
          >
            {paused ? <Play size={11} className="fill-current" /> : <Pause size={11} className="fill-current" />}
          </button>
        </div>

        <div className="relative z-10 mt-6 text-center">
          <Link
            href="/awards"
            className="inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[linear-gradient(180deg,var(--color-brand-red)_0%,var(--color-brand-red-dark)_100%)] whitespace-nowrap text-white font-bold text-[12px] min-[360px]:text-[13px] sm:text-base px-5 min-[360px]:px-6 sm:px-9 py-2.5 sm:py-3.5 ring-2 ring-[#e3b64a] shadow-[0_4px_0_#c9962c,0_16px_26px_-10px_rgba(90,10,10,0.6)] hover:-translate-y-0.5 transition-transform"
          >
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-brand-gold fill-brand-gold" />
            View All Awards &amp; Honours
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Gold and red wave along the bottom */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-32" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 26C300 74 540 110 760 110S1200 76 1440 8V130H0Z" fill="#e3b64a" />
        <path d="M0 42C310 86 550 118 770 118S1210 88 1440 26V130H0Z" fill="var(--color-brand-red)" />
      </svg>
    </section>
  );
}
