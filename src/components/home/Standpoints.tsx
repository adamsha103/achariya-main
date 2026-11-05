"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  { text: "Intention, Attention and Action", icon: Target, color: "#4F80C7" },
  { text: "Integrity, Authenticity and Responsibility", icon: Compass, color: "var(--home-red,#98141a)" },
  { text: "Connect - Create - Co-Create - Collaborate - Celebrate", icon: Users, color: "#8BC53F" },
  { text: "Empower - Enliven - Enrich - Ensure - Enable", icon: Sparkles, color: "#7C3EA1" },
  { text: "Self-discipline, Self-esteem & Signature Effect", icon: Award, color: "#F58220" },
  { text: "Positivity - Possibility - Peak Possibility", icon: TrendingUp, color: "#9CCB3B" },
  { text: "I Can do - You Can do - We Can do", icon: ThumbsUp, color: "#EC267C" },
  { text: "Buddham & Dhammam path", icon: BookOpen, color: "#A8D8E8" },
  { text: "Students Anthem", icon: Music, color: "var(--home-red,#98141a)" },
  { text: "I CAN to ICON transformation", icon: GraduationCap, color: "#F6E600" }
];

export default function StandpointsWheel() {
  const listRef = useRef<HTMLUListElement>(null);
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
    <section className="relative w-full overflow-hidden pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#fff7f8_0%,#ffffff_50%,#fff4ef_100%)]">
      <div className="site-container grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT: WOW Schooling artwork */}
        <div className="lg:col-span-6">
          {/* The four leaves turn around the centre circle, which stays still; both images share one square canvas */}
          <div className="relative w-full max-w-[640px] mx-auto aspect-square">
          {/* Soft shadow on the ground, which breathes as the picture floats */}
          <span className="val-shadow pointer-events-none absolute left-[22%] right-[22%] top-[85%] h-[5%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,24,58,0.28),transparent)]" aria-hidden="true" />
          <div className="val-float wow-spin absolute inset-0">
            <Image
              src="/images/values/wow-four-leaves.webp"
              alt="WOW Schooling: Happiness Index, Multiple Intelligence, Leader in Me and 21st Century Skills, around Excellence Through Elite Expressions"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="wow-leaves object-contain"
            />
            {/* Gold rings pulsing out from behind the centre circle */}
            {[0, 1.3].map((delay) => (
              <span key={delay} className="val-pulse pointer-events-none absolute left-[37.5%] top-[37.5%] w-1/4 h-1/4 rounded-full border-2 border-[#e8b531]" style={{ animationDelay: `${delay}s` }} aria-hidden="true" />
            ))}
            <Image src="/images/values/wow-centre.webp" alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-contain" />
          </div>
          </div>
        </div>

        {/* RIGHT: values list */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-brand-red" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#14183a]">Core Philosophy</span>
            <span className="h-[2px] w-10 rounded-full bg-brand-red" />
          </div>
          <h2 className="mt-3 font-heading font-black uppercase text-3xl sm:text-5xl tracking-tight text-[#14183a]">
            Achariya <span className="text-brand-red">Values</span>
          </h2>

          <ul ref={listRef} className={`mt-7 space-y-2.5 ${rows}`}>
            {valuesList.map((item, idx) => {
              const IconComponent = item.icon;
              const isLightBlue = item.color === "#A8D8E8";
              const isYellow = item.color === "#F6E600";
              const iconColor = isLightBlue ? "#1E3A8A" : isYellow ? "#14183a" : "#FFFFFF";
              return (
                <li
                  key={idx}
                  style={{ ["--val-delay" as string]: `${idx * 90}ms` }}
                  className="val-row group flex items-center gap-4 rounded-full bg-white border border-slate-100 pl-2 pr-5 py-2 shadow-[0_6px_18px_-12px_rgba(20,24,58,0.35)] transition-all duration-300 hover:translate-x-2 hover:border-brand-gold/70 hover:bg-amber-50/60 hover:shadow-[0_12px_24px_-14px_rgba(180,120,0,0.7)]"
                >
                  <span
                    className="val-icon flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-[0_0_0_4px_var(--val-tint)]"
                    style={{ backgroundColor: item.color, ["--val-tint" as string]: `color-mix(in srgb, ${item.color} 25%, transparent)` }}
                  >
                    <IconComponent color={iconColor} style={{ color: iconColor }} className="w-[18px] h-[18px]" strokeWidth={2.4} />
                  </span>
                  <span className="relative text-sm sm:text-[15px] font-semibold text-[#14183a]">
                    {item.text}
                    <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 rounded-full bg-brand-gold transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
