"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/SmartImage";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import {
  Target,
  Compass,
  Users,
  Sparkles,
  Award,
  TrendingUp,
  ThumbsUp,
  BookOpen,
  Music,
  GraduationCap
} from "lucide-react";

const valuesList = [
  { text: "Intention – Attention – Action", icon: Target, color: "#4F80C7" },
  { text: "Integrity – Authenticity – Responsibility", icon: Compass, color: "var(--home-red,#98141a)" },
  { text: "Connect – Create – Co-Create – Collaborate – Celebrate", icon: Users, color: "#8BC53F" },
  { text: "Empower – Enliven – Enrich – Ensure – Enable", icon: Sparkles, color: "#7C3EA1" },
  { text: "Self-discipline – Self-esteem – Signature Effect", icon: Award, color: "#F58220" },
  { text: "Positivity – Possibility – Peak Possibility", icon: TrendingUp, color: "#9CCB3B" },
  { text: "I Can Do – You Can Do – We Can Do", icon: ThumbsUp, color: "#EC267C" },
  { text: "The Buddham & Dhammam Path", icon: BookOpen, color: "#A8D8E8" },
  { text: "Students’ Anthem", icon: Music, color: "var(--home-red,#98141a)" },
  { text: "I CAN to ICON Transformation", icon: GraduationCap, color: "#F6E600" }
];

// Seats on the giant wheel, placed on its rim
const WHEEL_LEAVES = [
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033005/wow-leaf-happiness-2_vf4jhl.webp", width: 420, height: 298, left: "29%", top: "29%", alt: "WOW Schooling exploring Happiness Index" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033033/wow-leaf-intelligence-2_htif3y.webp", width: 420, height: 298, left: "71%", top: "29%", alt: "WOW Schooling focusing on Multiple Intelligence" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033082/wow-leaf-skills-2_cjtssx.webp", width: 420, height: 306, left: "71%", top: "71%", alt: "WOW Schooling nurturing 21st Century Skills" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033034/wow-leaf-leader-2_dy2ill.webp", width: 420, height: 313, left: "29%", top: "71%", alt: "WOW Schooling based on Leader in Me practices" },
];

// One value: on wide screens the left column is mirrored, so every icon and gold connector faces the picture
function ValueRow({ item, idx, left }: { item: (typeof valuesList)[number]; idx: number; left: boolean }) {
  const IconComponent = item.icon;
  const isLightBlue = item.color === "#A8D8E8";
  const isYellow = item.color === "#F6E600";
  const iconColor = isLightBlue ? "#1E3A8A" : isYellow ? "#14183a" : "#FFFFFF";
  return (
    <li
      style={{ ["--val-delay" as string]: `${(idx % 5) * 110}ms`, ["--val-from" as string]: left ? "-40px" : "40px" }}
      className={`val-row group relative rounded-2xl p-[2px] bg-[linear-gradient(145deg,#e8b531_0%,#d4a437_45%,#a87a18_100%)] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:shadow-[0_20px_32px_-16px_rgba(120,80,0,0.85)] hover:-translate-y-0.5 ${left ? "xl:hover:translate-x-2" : "xl:hover:-translate-x-2"}`}
    >
      {/* Gold connector and dot towards the picture */}
      <span className={`hidden xl:block absolute top-1/2 w-6 h-[2px] bg-[#c9962c] ${left ? "left-full" : "right-full"}`} aria-hidden="true">
        <span className={`absolute -top-[3px] w-2 h-2 rounded-full bg-[#e8b531] ${left ? "right-0" : "left-0"}`} />
      </span>
      <div className={`h-full flex items-center gap-2.5 sm:gap-3 rounded-[calc(1rem-2px)] bg-white px-2.5 py-2 sm:px-3 sm:py-2.5 ${left ? "xl:flex-row-reverse xl:text-right" : ""}`}>
        <span
          className="val-icon val-icon-size flex-shrink-0 rounded-full ring-2 ring-white flex items-center justify-center shadow-[0_8px_14px_-6px_rgba(20,24,58,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
          style={{ backgroundColor: item.color }}
        >
          <IconComponent color={iconColor} style={{ color: iconColor }} className="w-1/2 h-1/2" strokeWidth={2.2} />
        </span>
        <span className="val-text relative font-bold leading-snug text-[#14183a]">
          {item.text}
          <span className={`absolute -bottom-0.5 h-[2px] w-0 rounded-full bg-brand-gold transition-all duration-300 group-hover:w-full left-0 ${left ? "xl:left-auto xl:right-0" : ""}`} aria-hidden="true" />
        </span>
      </div>
    </li>
  );
}

export default function StandpointsWheel() {
  const listRef = useRef<HTMLDivElement>(null);
  // Rows are only hidden when they start below the screen, and slide in once the list is reached
  const [rows, setRows] = useState<"" | "val-wait" | "val-in">("");

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (list.getBoundingClientRect().top < window.innerHeight) return;
    setRows("val-wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) return;
        observer.disconnect();
        setRows(entry.isIntersecting ? "val-in" : "");
      },
      { threshold: 0.15 }
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full overflow-hidden pt-6 pb-8 lg:pt-8 lg:pb-14 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
      {/* Stars and sparks in the space on both sides */}
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <SideSparks rise={560} pace={1.5} />
        </div>
      ))}
      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">WOW Schooling</span>
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2.5 sm:mt-3 font-bold min-[400px]:text-3xl leading-tight tracking-tight text-[#14183a]`}>
            ACHARIYA <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#6d0d12_100%)] bg-clip-text text-transparent`}>Values</span>
          </h2>
        </div>

        {/* Five values on each side of the picture; below 1280px the picture comes first */}
        <div ref={listRef} className={`val-grid mt-4 sm:mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 sm:gap-y-3 items-stretch ${rows}`}>
          {/* WOW Schooling giant wheel: the leaves ride round the still centre circle and stay upright, so their text can always be read */}
          <div className="sm:col-span-2 xl:col-span-1 xl:order-2 self-center">
            {/* The inline cap keeps the wheel within the screen on every device, even if a size class is missing */}
            <div className="relative w-full max-w-[300px] min-[400px]:max-w-[340px] sm:max-w-[520px] lg:max-w-[400px] xl:max-w-[480px] mx-auto aspect-square" style={{ maxWidth: "min(480px, 88vw)" }}>
              <span className="cv-spin pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#c9962c]/70" aria-hidden="true" />
              <span className="val-shadow pointer-events-none absolute left-[26%] right-[26%] top-[82%] h-[4%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,24,58,0.28),transparent)]" aria-hidden="true" />
              <div className="val-float wow-spin absolute inset-[4%]">
                <div className="wow-wheel absolute inset-0">
                  {/* Rim and spokes */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="29.700" stroke="#d4a437" strokeWidth="0.500" />
                    <path d="M29 29L71 71M71 29L29 71" stroke="#d4a437" strokeWidth="0.500" />
                  </svg>
                  {WHEEL_LEAVES.map((leaf) => (
                    <div
                      key={leaf.src}
                      className="absolute w-[35%] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: leaf.left, top: leaf.top }}
                    >
                      <div className="wow-seat">
                        <Image src={leaf.src} alt={leaf.alt} width={leaf.width} height={leaf.height} sizes="(min-width: 640px) 210px, 40vw" className="w-full h-auto" />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Gold rings pulsing out from behind the centre circle */}
                {[0, 1.3].map((delay) => (
                  <span key={delay} className="val-pulse pointer-events-none absolute left-[37.5%] top-[37.5%] w-1/4 h-1/4 rounded-full border-2 border-[#e8b531]" style={{ animationDelay: `${delay}s` }} aria-hidden="true" />
                ))}
                <span className="absolute left-[38%] top-[38%] w-[24%] h-[24%] rounded-full shadow-[0_8px_22px_-6px_rgba(110,11,16,0.6)]">
                  <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033000/wow-centre-2_vaitri.webp" alt="Excellence through Elite Expressions" fill sizes="(min-width: 640px) 140px, 25vw" className="object-contain" />
                </span>
              </div>
            </div>
          </div>

          <ul data-no-reveal className="xl:order-1 grid auto-rows-fr gap-3">
            {valuesList.slice(0, 5).map((item, idx) => (
              <ValueRow key={item.text} item={item} idx={idx} left />
            ))}
          </ul>
          <ul data-no-reveal className="xl:order-3 grid auto-rows-fr gap-3">
            {valuesList.slice(5).map((item, idx) => (
              <ValueRow key={item.text} item={item} idx={idx} left={false} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
