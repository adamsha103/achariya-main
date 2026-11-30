"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, GraduationCap, Play, Presentation, Users, X } from "lucide-react";
import CountUp from "@/components/awards/CountUp";
import Sparkles from "@/components/awards/Sparkles";
import Reveal from "@/components/ui/Reveal";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import { assetImg } from "@/data/assetImages";

const campusImg = assetImg("campus/ASM-VL1.webp");

const VIDEO_SRC = "/videos/PhotoSlideshow.mp4";
const KEY = "font-bold text-[#98141a]";

const STATS = [
  { icon: GraduationCap, value: "25+ Years", label: "of Educational Excellence" },
  { icon: Users, value: "12,000+", label: "Students" },
  { icon: Presentation, value: "1,000+", label: "Educators & Professionals" },
];

// Our Story block: copy, campus photo that plays the story video, and three headline figures.
export default function AboutStory() {
  // The story video plays inside the photo frame, not in a popup
  const [isPlaying, setIsPlaying] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const play = () => {
    setIsPlaying(true);
    frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="who-we-are" className="relative isolate overflow-hidden pt-12 lg:pt-16 pb-8 lg:pb-12 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)] scroll-mt-28">
      {/* Red corners and the moving gold backdrop, as on the other inner pages */}
      <CreamDecor id="story-decor" bottom={false} className="-z-10" />
      <FlowArt id="story-flow" lines={false} className="-z-10" />
      {/* Animated gold medals down both sides, as on the Academics pages */}
      <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
      <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
      <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
      <Sparkles />
      {/* Stars and sparks in the space on both sides */}
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <SideSparks rise={560} pace={1.5} />
        </div>
      ))}
      <div className="relative site-container">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-center">
          <Reveal from="left">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Our Story</span>
              <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </div>
            <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-3 font-bold uppercase leading-[1.15] tracking-wide text-[#14183a]`}>
              Celebrating TWO Decades
              <span className={`${pageSerif.className} block bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] bg-clip-text text-transparent`}>of Excellence in Education</span>
            </h2>
            <span className="mt-4 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#e3b64a] to-[#c9962c]" aria-hidden="true" />
            <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-slate-700 leading-[1.7]">
              <p>
                We at <strong className={KEY}>ACHARIYA WORLD CLASS EDUCATION</strong> made our beginnings at the dawn of the millennium, humble in origins,
                lofty in aspirations. Two decades on, we take great pride in having revolutionized the space of education, staying away from the
                outdated 20th century - INFORMATION based - schooling and embracing the updated, 21st Century, INTELLIGENCE based schooling.
              </p>
              <p>
                At the centre of ACHARIYA’s phenomenal success story lies the <strong className={KEY}>Multiple Intelligence (MI)</strong> based schooling. Our teachers see
                every child as a future Icon and using advanced tools like BMIT (Brain Mapping Intelligence Tests) map a child’s interests to their
                inherent abilities and guide them to their destination of glory.
              </p>
              <p>
                Standing tall as testimony to our approach are thousands of our alumni, excelling in their own ways across fields like academics,
                sports, fine arts, law, Business, science &amp; technology, medicine and research.
              </p>
              <p>
                Managed by the ACHARIYA Educational Public Trust, the Group now constitutes <strong className={KEY}>43 schools and 3 college streams</strong> across Puducherry and Tamil Nadu,
                with over <strong className={KEY}>12,000 happy students</strong>.
              </p>
              <p>
                As the ACHARIYA Family grows in leaps and bounds every year, our gratitude to the growing community of new age parents who chose
                ACHARIYA’S new age schooling for their children.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#e8b531] bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] text-white font-bold text-sm px-7 py-3 shadow-[0_14px_26px_-12px_rgba(120,0,8,0.8)] transition-all hover:-translate-y-0.5 hover:gap-3"
              >
                Our Journey <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={play}
                className="group inline-flex items-center gap-2.5 font-bold text-sm text-[#14183a] hover:text-[#98141a] transition-colors cursor-pointer"
              >
                <span className="w-11 h-11 rounded-full p-[2px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-[0_10px_18px_-8px_rgba(120,75,0,0.8)] transition-transform group-hover:scale-110">
                  <span className="w-full h-full rounded-full bg-white text-[#98141a] flex items-center justify-center">
                    <Play size={15} className="fill-current translate-x-px" />
                  </span>
                </span>
                Watch Our Story
              </button>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.1} className="relative p-3 sm:p-4 lg:self-stretch lg:flex lg:flex-col">
            <span className="absolute left-0 top-0 w-2/5 h-3/5 rounded-3xl bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" aria-hidden="true" />
            <span className="absolute right-0 bottom-0 w-2/5 h-3/5 rounded-3xl bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" aria-hidden="true" />
            <div className="relative lg:flex-1 rounded-3xl bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] p-1 shadow-[0_34px_60px_-26px_rgba(120,80,0,0.75)]">
              <div ref={frameRef} className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-[1.3rem] overflow-hidden ring-4 ring-white bg-black">
                {isPlaying ? (
                  <>
                    <video src={VIDEO_SRC} autoPlay controls playsInline className="absolute inset-0 w-full h-full object-contain bg-black" />
                    <button
                      type="button"
                      onClick={() => setIsPlaying(false)}
                      aria-label="Close video"
                      className="absolute top-3 left-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-brand-red text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X size={20} />
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={play} aria-label="Play our story video" className="group absolute inset-0 block w-full h-full cursor-pointer">
                    <Image
                      src={campusImg}
                      alt="ACHARIYA campus building and gardens"
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-[50%_70%] transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="legacy-pulse absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full p-[3px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <span className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <Play size={24} className="fill-[#98141a] text-[#98141a] translate-x-0.5" />
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </div>
            {/* Since 2000 seal */}
            <span className="legacy-float absolute -top-1 right-0 sm:-right-2 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
              <span className="cv-spin absolute inset-0 rounded-full border-2 border-dashed border-[#c9962c]" aria-hidden="true" />
              <span className="w-[80px] h-[80px] sm:w-[94px] sm:h-[94px] rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] shadow-[0_14px_24px_-10px_rgba(20,24,58,0.8)] text-center flex flex-col items-center justify-center">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white">Since</span>
                <span className={`${pageSerif.className} mt-0.5 font-bold text-2xl sm:text-3xl leading-none lining-nums text-[#f0cf7a]`}>2000</span>
              </span>
            </span>
          </Reveal>
        </div>

        {/* Headline figures */}
        <Reveal className="mt-10 sm:mt-12 rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_26px_46px_-24px_rgba(20,24,58,0.8)]">
          <div className="grid sm:grid-cols-3 gap-y-5 rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#2a3270_0%,#14183a_65%,#0e1130_100%)] px-4 py-6">
            {STATS.map((stat, i) => (
              <div
                key={stat.value}
                className={`group flex items-center sm:justify-center gap-4 sm:px-3 ${i ? "sm:border-l sm:border-[#e3b64a]/35" : ""}`}
              >
                <span className="w-14 h-14 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] shadow-[0_10px_18px_-8px_rgba(0,0,0,0.7)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <stat.icon size={26} strokeWidth={1.7} />
                </span>
                <div className="leading-tight">
                  <CountUp value={stat.value} className={`${pageSerif.className} block lining-nums font-bold text-2xl sm:text-3xl text-[#f0cf7a]`} />
                  <div className="mt-0.5 text-xs sm:text-sm text-white/85">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

    </section>
  );
}
