"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import type { Swiper as SwiperType } from "swiper";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, BedDouble, CalendarDays, Users, Sprout, BookOpen } from "lucide-react";

// ─── Day School images (campus) ───
import dayImg1 from "@/assets/images/campus/AASC-Build-2.webp";
import dayImg2 from "@/assets/images/campus/AASC-Build.webp";
import dayImg3 from "@/assets/images/campus/ACET-build-2.webp";
import dayImg4 from "@/assets/images/campus/ASM-VL1.webp";
import dayImg5 from "@/assets/images/campus/TT-Building.webp";
import dayImg6 from "@/assets/images/campus/campus-small.webp";
import dayImg7 from "@/assets/images/campus/ssv-build-2.webp";
import dayImg8 from "@/assets/images/campus/ssv-build.webp";

// ─── Boarding School images (hostel) ───
import boardImg1 from "@/assets/images/hostel/Hostel-1.webp";
import boardImg2 from "@/assets/images/hostel/Hostel-2.webp";
import boardImg3 from "@/assets/images/hostel/Hostel-3.webp";
import boardImg4 from "@/assets/images/hostel/Hostel-4.webp";
import boardImg5 from "@/assets/images/hostel/Hostel-5.webp";
import boardImg6 from "@/assets/images/hostel/Hostel-Banner.webp";

const dayImages = [
  { src: dayImg1, alt: "ACHARIYA Day School Campus" },
  { src: dayImg2, alt: "AASC Building" },
  { src: dayImg3, alt: "ACET Campus" },
  { src: dayImg4, alt: "ASM Campus" },
  { src: dayImg5, alt: "TT Building" },
  { src: dayImg6, alt: "ACHARIYA Campus" },
  { src: dayImg7, alt: "SSV Campus" },
  { src: dayImg8, alt: "SSV Building" },
];

const boardingImages = [
  { src: boardImg1, alt: "ACHARIYA Boarding School Hostel" },
  { src: boardImg2, alt: "Hostel Facilities" },
  { src: boardImg3, alt: "Boarding School Accommodation" },
  { src: boardImg4, alt: "Hostel Rooms" },
  { src: boardImg5, alt: "Boarding Life" },
  { src: boardImg6, alt: "Hostel Banner" },
];

// ─── Individual School Card ───
interface SchoolCardProps {
  titleTop: string;
  titleBottom: string;
  statLabel: string;
  statIcon: React.ElementType;
  features: { icon: React.ElementType; label: string; tone: string }[];
  images: { src: StaticImageData; alt: string }[];
  exploreLabel: string;
  exploreHref: string;
  accent: "red" | "purple";
}

const ACCENTS = {
  red: { pill: "bg-amber-50 text-[#14183a]", pillIcon: "text-amber-500", title: "text-brand-red", line: "bg-brand-gold", btn: "bg-brand-red hover:bg-brand-red-dark shadow-red-900/30", curve: "#fad000" },
  purple: { pill: "bg-purple-50 text-[#6d1fb0]", pillIcon: "text-[#7c3ea1]", title: "text-[#7c1fb0]", line: "bg-brand-gold", btn: "bg-[#8a1fb8] hover:bg-[#6d1fb0] shadow-purple-500/30", curve: "#c77dff" },
};

function SchoolCard({ titleTop, titleBottom, statLabel, statIcon: StatIcon, features, images, exploreLabel, exploreHref, accent }: SchoolCardProps) {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);
  const a = ACCENTS[accent];

  return (
    <div className="group flex flex-col rounded-3xl bg-white overflow-hidden border border-slate-100 shadow-[0_20px_50px_-26px_rgba(120,0,8,0.4)] transition-shadow duration-300 hover:shadow-[0_26px_60px_-26px_rgba(120,0,8,0.5)]">
      {/* Text side */}
      <div className="relative z-10 flex flex-col p-6 sm:p-7 order-2">
        <span className={`self-start inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide ${a.pill}`}>
          <StatIcon size={18} className={a.pillIcon} /> {statLabel}
        </span>
        <h3 className="mt-5 font-heading font-black uppercase text-2xl sm:text-[1.7rem] leading-tight">
          <span className="block text-[#14183a]">{titleTop}</span>
          <span className={`block ${a.title}`}>{titleBottom}</span>
        </h3>
        <span className={`mt-3 block h-[3px] w-10 rounded-full ${a.line}`} />
        <ul className="mt-5 space-y-3.5">
          {features.map((f) => (
            <li key={f.label} className="flex items-center gap-3 text-sm font-semibold text-[#14183a]">
              <span className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${f.tone}`}>
                <f.icon size={18} />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
        <Link
          href={exploreHref}
          className={`mt-6 self-start inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-white font-bold text-xs sm:text-sm uppercase tracking-wide shadow-lg transition-all hover:-translate-y-0.5 ${a.btn}`}
        >
          {exploreLabel}
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Photo carousel side */}
      <div className="relative order-1 h-60 sm:h-72 lg:h-80">
        <Swiper
          modules={[Autoplay]}
          onSwiper={setSwiperRef}
          loop
          slidesPerView={1}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          className="!absolute inset-0 !w-full !h-full [&_.swiper-wrapper]:!h-full [&_.swiper-slide]:!h-full"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx} className="relative w-full h-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 50vw"
                className="object-cover"
                priority={idx === 0}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Curved accent edge between text and photo (tablet and up) */}
        <svg className="absolute inset-x-0 -bottom-px w-full h-8 z-10 pointer-events-none" viewBox="0 0 400 32" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 14C110 34 290 34 400 14V32H0Z" fill="#ffffff" />
          <path d="M0 14C110 34 290 34 400 14" stroke={a.curve} strokeWidth="5" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* Arrows */}
        <button
          type="button"
          onClick={() => swiperRef?.slidePrev()}
          aria-label={`Previous ${titleBottom} photo`}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#14183a] shadow-md flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => swiperRef?.slideNext()}
          aria-label={`Next ${titleBottom} photo`}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#14183a] shadow-md flex items-center justify-center cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ─── Main Section Component ───
const DayAndBoardingSchools = () => {
  return (
    <section
      id="day-and-boarding-schools"
      className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f8_0%,#ffffff_50%,#fff4ef_100%)] scroll-mt-20"
    >
      <div className="relative site-container">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Two Unique Experiences</span>
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
          </div>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-heading font-black uppercase tracking-tight text-[#14183a]">
            Day &amp; Boarding <span className="text-brand-red">Schools</span>
          </h2>
          <p className="mt-4 max-w-4xl mx-auto text-sm sm:text-base text-slate-700">
            ACHARIYA offers two distinct educational environments — vibrant day schools for daily learners and fully-equipped
            boarding schools for residential students. Both are designed to deliver world class, holistic education.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8 mt-8 lg:mt-10">
          <SchoolCard
            titleTop="ACHARIYA"
            titleBottom="Day Schools"
            statLabel="43 Schools"
            statIcon={GraduationCap}
            features={[
              { icon: CalendarDays, label: "Vibrant Learning Environment", tone: "bg-rose-50 text-brand-red" },
              { icon: Users, label: "Holistic Development", tone: "bg-blue-50 text-blue-600" },
              { icon: Sprout, label: "Daily Learning Excellence", tone: "bg-emerald-50 text-emerald-600" },
            ]}
            images={dayImages}
            exploreLabel="Explore Day Schools"
            exploreHref="/day-schools"
            accent="red"
          />
          <SchoolCard
            titleTop="ACHARIYA"
            titleBottom="Boarding School"
            statLabel="Residential Excellence"
            statIcon={BedDouble}
            features={[
              { icon: BedDouble, label: "Safe & Secure Residential Life", tone: "bg-rose-50 text-brand-red" },
              { icon: BookOpen, label: "Structured Learning & Discipline", tone: "bg-blue-50 text-blue-600" },
              { icon: Users, label: "Life Skills & Independence", tone: "bg-emerald-50 text-emerald-600" },
            ]}
            images={boardingImages}
            exploreLabel="Explore Boarding Schools"
            exploreHref="/boarding-schools"
            accent="purple"
          />
        </div>
      </div>
    </section>
  );
};

export default DayAndBoardingSchools;
