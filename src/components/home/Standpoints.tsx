"use client";

import React from "react";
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
  return (
    <section className="relative w-full overflow-hidden pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#fff7f8_0%,#ffffff_50%,#fff4ef_100%)]">
      <div className="site-container grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT: WOW Schooling artwork */}
        <div className="lg:col-span-6">
          <Image
            src="/images/values/wow-schooling.webp"
            alt="WOW Schooling: Happiness Index, Multiple Intelligence, Leader in Me and 21st Century Skills, around Excellence Through Elite Expressions"
            width={610}
            height={532}
            className="w-full max-w-[640px] mx-auto h-auto mix-blend-multiply"
          />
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

          <ul className="mt-7 space-y-2.5">
            {valuesList.map((item, idx) => {
              const IconComponent = item.icon;
              const isLightBlue = item.color === "#A8D8E8";
              const isYellow = item.color === "#F6E600";
              const iconColor = isLightBlue ? "#1E3A8A" : isYellow ? "#14183a" : "#FFFFFF";
              return (
                <li
                  key={idx}
                  className="group flex items-center gap-4 rounded-full bg-white border border-slate-100 pl-2 pr-5 py-2 shadow-[0_6px_18px_-12px_rgba(20,24,58,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/70 hover:bg-amber-50/60"
                >
                  <span
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: item.color }}
                  >
                    <IconComponent color={iconColor} style={{ color: iconColor }} className="w-[18px] h-[18px]" strokeWidth={2.4} />
                  </span>
                  <span className="text-sm sm:text-[15px] font-semibold text-[#14183a]">{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
