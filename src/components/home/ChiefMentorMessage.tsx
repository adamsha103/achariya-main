"use client";

import React, { useState } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Play, ArrowRight, GraduationCap, Quote } from "lucide-react";
import { Alex_Brush } from "next/font/google";
import { assetImg } from "@/data/assetImages";

const thumbnail = assetImg("md/chief-mentor-portrait.webp");

const logo = assetImg("achariya-logos/Achariya-Logo-01.webp");

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
});

// premium: the serif, maroon and gold look used on the Founder page
const ChiefMentorMessage = ({
  showReadMore = true,
  showCurves = true,
  premium = false,
  children,
}: {
  showReadMore?: boolean;
  showCurves?: boolean;
  premium?: boolean;
  children?: React.ReactNode;
}) => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  return (
    <section
      id="why-achariya"
      className={`relative overflow-hidden pt-5 sm:pt-6 ${showCurves ? "pb-20 sm:pb-36" : "pb-10 sm:pb-14"} ${premium ? "bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]" : "bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]"} scroll-mt-20`}
    >
      {/* Gold campus illustration in the wide left margin, home page only and on very wide screens */}
      {!premium && (
        <div className="aw-float hidden min-[1600px]:block pointer-events-none absolute left-[24px] top-[30%] w-[min(calc((100%-var(--site-width))/2-30px),330px)]" aria-hidden="true">
          <Image
            src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015683/campus-sketch-2_weufbe.webp"
            alt=""
            width={1000}
            height={851}
            sizes="330px"
            className="w-full h-auto mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_70%,transparent_100%)]"
          />
        </div>
      )}

      <div className="relative site-container grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 items-center">
        {/* Left: message */}
        <div>
          <div className="flex items-center gap-3">
            <span className={`h-[3px] w-10 rounded-full ${premium ? "bg-[#98141a]" : "bg-brand-red"}`} />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">
              Chief Mentor&apos;s Message
            </span>
          </div>
          {premium ? (
            <h2 className="serif-heading mt-3 font-bold text-[1.4rem] sm:text-[2.35rem] leading-[1.15] tracking-tight text-[#14183a]">
              A Heartfelt Message
              <br />
              from Our <span className="text-[#98141a]">Chief Mentor</span>
            </h2>
          ) : (
  <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold min-[400px]:text-3xl leading-[1.12] tracking-tight text-[#14183a]">
            A Heartfelt Message from{" "}
            <br className="hidden sm:block" />
            <span className="text-brand-red">
              Our Chief{" "}
              <span className="relative inline-block">
                Mentor
              </span>
            </span>
          </h2>
          )}

          <div className="relative mt-5 sm:mt-8 pl-8 sm:pl-12 pr-3 sm:pr-6">
            <Quote className={`absolute left-0 top-0 w-6 h-6 sm:w-8 sm:h-8 rotate-180 ${premium ? "text-[#98141a] fill-[#98141a]" : "text-brand-red/25 fill-brand-red/25"}`} aria-hidden="true" />
            <div className="space-y-3 sm:space-y-4 italic text-[#14183a]/85 leading-relaxed text-[13.5px] sm:text-sm md:text-[15px]">
              {/* Key ideas highlighted: maroon for the vision, navy for the method */}
              <p>
                At ACHARIYA, everything &ndash; our educational design, methodology, infrastructure and systems &ndash;
                begins with one intention: <strong className="font-bold text-brand-red">the holistic development of the child</strong>. Having researched educational
                models across the world, our vision is to establish a next-generation system that nurtures both{" "}
                <strong className="font-bold text-[#14183a]">intellectual capacity and human values</strong>.
              </p>
              <p>
                We are moving from traditional, information-based schooling to{" "}
                <strong className="font-bold text-brand-red">21st-century, intelligence-based learning</strong>. A highly motivated faculty and a serene, state-of-the-art environment bring{" "}
                <strong className="font-bold text-[#14183a]">Intention, Attention and Action</strong> together &ndash; so that every student moves from a little more to lot more,{" "}
                <strong className="font-bold text-brand-red">from I CAN to ICON</strong>.
              </p>
              <p>
                We believe the <strong className="font-bold text-brand-red">Mahashakthi &ndash; Peak Possibility</strong> is within every child. We invite you to join the
                ACHARIYA family as partners in nurturing <strong className="font-bold text-[#14183a]">character, leadership and critical thinking</strong> &ndash; raising{" "}
                <strong className="font-bold text-brand-red">Change-makers, Choice-makers and Chance-makers</strong> who meet the future with choice and abundance.
              </p>
            </div>
            <Quote className={`absolute right-0 bottom-0 w-6 h-6 sm:w-8 sm:h-8 ${premium ? "text-[#98141a] fill-[#98141a]" : "text-brand-red/25 fill-brand-red/25"}`} aria-hidden="true" />
          </div>

          {/* Signature */}
          <div className={`mt-6 flex items-center gap-3 sm:gap-4 ${premium ? "pl-8 sm:pl-12" : "pt-5 sm:pt-6 border-t border-slate-200 mt-6 sm:mt-8"}`}>
            {!premium && (
              <span className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-full bg-rose-50 text-brand-red flex items-center justify-center">
                <GraduationCap className="w-5 h-5 sm:w-[26px] sm:h-[26px]" />
              </span>
            )}
            <div>
              <span className={`${alexBrush.className} block text-[#14183a] text-[1.6rem] min-[400px]:text-[1.9rem] sm:text-4xl md:text-5xl leading-tight whitespace-nowrap`}>
                Dr. J. Arawindhan
              </span>
              <span className={`block mt-1 font-bold text-[10.5px] sm:text-xs md:text-sm uppercase tracking-wider ${premium ? "text-[#98141a]" : "text-brand-red"}`}>
                {premium ? "Founder, Chief Mentor & Managing Director" : "Founder & Chief Mentor, ACHARIYA Group"}
              </span>
            </div>
          </div>

          {showReadMore && (
            <Link
              href="/founder"
              className="mt-5 sm:mt-6 inline-flex items-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark text-white font-bold text-[13px] sm:text-sm px-6 py-3 sm:px-7 sm:py-3.5 shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5"
            >
              Read the Full Message <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* Right: video card with gold and red accent blocks behind it */}
        <div className="relative mx-auto w-full max-w-[600px] xl:max-w-none px-3 sm:px-5 py-3 sm:py-5">
          <span className={`absolute left-0 top-0 w-28 h-28 sm:w-36 sm:h-36 rounded-3xl ${premium ? "w-1/3 sm:w-1/3 bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" : "bg-brand-gold"}`} aria-hidden="true" />
          <span className={`absolute right-0 bottom-0 w-28 h-44 sm:w-36 sm:h-56 rounded-3xl ${premium ? "w-2/5 sm:w-2/5 bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" : "bg-brand-red"}`} aria-hidden="true" />

          <div className="relative rounded-3xl bg-white p-2.5 shadow-[0_30px_60px_-28px_rgba(20,24,58,0.45)]">
            <div className={`relative ${premium ? "aspect-[16/10]" : "aspect-[5/4]"} rounded-2xl overflow-hidden bg-[#0b1430]`}>
              {isPlayerOpen ? (
                <iframe
                  src="https://www.youtube.com/embed/WbP0xBV-0hw?autoplay=1&controls=0"
                  title="Message from the Founder & Chief Mentor"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <Image
                    src={thumbnail}
                    alt="Dr. J. Arawindhan, Founder and Chief Mentor of ACHARIYA"
                    fill
                    sizes="(min-width: 1280px) 40vw, 90vw"
                    className={`object-cover ${premium ? "object-[50%_30%]" : "object-[50%_30%]"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setIsPlayerOpen(true)}
                    aria-label="Play the Chief Mentor's video message"
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${premium ? "top-[68%] w-12 h-12 sm:w-16 sm:h-16" : "top-[60%] w-16 h-16 sm:w-20 sm:h-20"} bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center shadow-2xl ring-8 ring-white/20 transition-transform hover:scale-110 cursor-pointer`}
                  >
                    <span className="absolute inset-0 rounded-full border-2 border-brand-red/60 animate-ping" />
                    <Play size={premium ? 22 : 28} className="fill-current ml-1" />
                  </button>
                </>
              )}
            </div>

            {/* Name plate */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4">
              <div>
                <p className="font-heading font-black text-[#14183a] text-base sm:text-lg whitespace-nowrap">Dr. J. Arawindhan</p>
                <p className="text-xs sm:text-sm text-slate-600">{premium ? "Founder, Chief Mentor & Managing Director" : "Founder & Chief Mentor"}</p>
              </div>
              <span className="h-10 w-px bg-slate-200" />
              <span className="flex items-center gap-2 shrink-0">
                <Image src={logo} alt="ACHARIYA World Class Education" className="h-10 sm:h-12 w-auto object-contain" />
                {premium && (
                  <span className="hidden sm:block leading-tight">
                    <span className="block font-black text-lg tracking-wide text-[#98141a]">ACHARIYA</span>
                    <span className="block text-[11px] font-medium text-slate-600">World Class Education</span>
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {children && <div className="relative site-container mt-10 sm:mt-12">{children}</div>}

      {/* Layered red waves with a gold ribbon dipping in the middle */}
      {showCurves && (
        <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-28" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cm-ribbon" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#f6d33c" />
              <stop offset="0.2" stopColor="#c9971c" />
              <stop offset="0.42" stopColor="#fbe36a" />
              <stop offset="0.68" stopColor="#c9971c" />
              <stop offset="0.86" stopColor="#fbe36a" />
              <stop offset="1" stopColor="#d9a520" />
            </linearGradient>
            <linearGradient id="cm-sheen" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#f6d33c" stopOpacity="0" />
              <stop offset="0.6" stopColor="#f6d33c" stopOpacity="0.32" />
              <stop offset="1" stopColor="#f6d33c" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="cm-red" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#98141a" />
              <stop offset="0.5" stopColor="#7a0f14" />
              <stop offset="0.82" stopColor="#a81a20" />
              <stop offset="1" stopColor="#7a0f14" />
            </linearGradient>
          </defs>
          {/* Pale sheen rising behind the ribbon on the right */}
          <path d="M520 112C720 96 880 42 1090 26C1230 16 1350 18 1440 26V70C1300 52 1160 72 980 96C820 114 660 120 520 112Z" fill="url(#cm-sheen)" />
          <path d="M0 18C120 22 220 40 330 66C520 106 760 104 980 76C1160 52 1300 28 1440 42V70C1300 54 1160 74 980 98C760 124 520 122 330 86C220 64 120 48 0 44Z" fill="url(#cm-ribbon)" />
          <path d="M0 44C120 48 220 64 330 86C520 122 760 124 980 98C1160 74 1300 54 1440 70V130H0Z" fill="url(#cm-red)" />
          <path d="M0 44C120 48 220 64 330 86C520 122 760 124 980 98C1160 74 1300 54 1440 70" fill="none" stroke="#fff3b0" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          {/* Darker folds inside the red */}
          <path d="M0 76C170 66 340 96 560 130H0Z" fill="#6d0d12" fillOpacity="0.55" />
          <path d="M880 130C1060 92 1270 76 1440 96V130Z" fill="#6d0d12" fillOpacity="0.5" />
        </svg>
      )}
    </section>
  );
};

export default ChiefMentorMessage;
