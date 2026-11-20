"use client";

import { useState } from "react";
import {
  Trophy,
  UserCheck,
  ClipboardCheck,
  HandFist,
  HandHeart,
  Lightbulb,
  Zap,
  Users,
  Handshake,
  Globe,
  Flower2,
  Brain,
} from "lucide-react";
import CoreValuesWheel from "../ui/CoreValuesWheel";
// Darker text tones for the pale value colours so titles stay readable
const TEXT_TONE: Record<string, string> = {
  Accountability: "#1E5FB8",
  Responsibility: "#1E5FB8",
  Skilfulness: "#D4A100",
  Commitment: "#3E9B2E",
  Individuality: "#3E9B2E",
};

const valuesList = [
  {
    title: "Assertiveness",
    description: "Expressing thoughts and feelings clearly and confidently.",
    color: "var(--home-red,#98141a)",
    Icon: UserCheck,
  },
  {
    title: "Accountability",
    description: "Taking ownership of actions and their outcomes.",
    color: "#A7D9E8",
    Icon: ClipboardCheck,
  },
  {
    title: "Boldness",
    description: "Having the courage to take risks and try new things.",
    color: "#F57C20",
    Icon: HandFist,
  },
  {
    title: "Commitment",
    description: "Dedicating time and effort to reach goals.",
    color: "#8BC53F",
    Icon: HandHeart,
  },
  {
    title: "Creativity",
    description: "Finding innovative solutions and thinking outside the box.",
    color: "#7C3EA1",
    Icon: Lightbulb,
  },
  {
    title: "Energy",
    description: "Bringing passion and enthusiasm to every endeavour.",
    color: "#F58220",
    Icon: Zap,
  },
  {
    title: "Individuality",
    description: "Celebrating unique strengths, perspectives, and talents.",
    color: "#9CCB3B",
    Icon: Users,
  },
  {
    title: "Integrity",
    description: "Acting with honesty, ethics, and strong moral principles.",
    color: "var(--home-red,#98141a)",
    Icon: Handshake,
  },
  {
    title: "Responsibility",
    description: "Caring for oneself, others, and the environment.",
    color: "#A8D8E8",
    Icon: Globe,
  },
  {
    title: "Spirituality",
    description: "Developing inner peace, mindfulness and a higher purpose.",
    color: "#EC267C",
    Icon: Flower2,
  },
  {
    title: "Skilfulness",
    description: "Continuously honing practical talents and expertise.",
    color: "#F6E600",
    Icon: Brain,
  },
  {
    title: "Mastery",
    description: "Striving for excellence and deep understanding.",
    color: "#4F80C7",
    Icon: Trophy,
  },
];

export default function CoreValuesSection() {
  // The value hovered in the list; its circle on the wheel grows and the wheel pauses
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative w-full overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-8 bg-[linear-gradient(180deg,#ffffff_0%,#fff7f8_100%)]">
      <div className="site-container">
        <div className="grid gap-6 sm:gap-8 xl:grid-cols-2 items-center">
          {/* Left Grid */}
          <div className="flex flex-col justify-center h-full">
            {/* Left aligned heading section */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-brand-red" />
              <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">WOW Schooling</span>
              <span className="h-[2px] w-10 rounded-full bg-brand-red" />
            </div>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1.5 font-heading font-black uppercase min-[400px]:text-[1.75rem] leading-tight tracking-tight text-[#14183a]">
              <span className="text-brand-red">ACHARIYA</span> Core Values
            </h2>
            <div className="mt-1.5 flex items-center gap-1" aria-hidden="true">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-[#14183a]" />
              <span className="h-[2px] w-32 sm:w-48 bg-gradient-to-r from-brand-red to-transparent" />
            </div>
            <p className="mt-2 mb-2 max-w-xl text-[13px] sm:text-sm text-slate-700 leading-snug">
              Twelve core values guide every learner, educator and stakeholder at ACHARIYA &ndash; shaping a brighter, more compassionate tomorrow.
            </p>
            {/* List of 12 values matching the wheel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {valuesList.map((item) => {
                const IconComp = item.Icon;

                return (
                  <div
                    key={item.title}
                    onMouseEnter={() => setActive(item.title)}
                    onMouseLeave={() => setActive(null)}
                    className="group flex gap-2.5 sm:gap-3 items-center py-1.5 sm:py-2 border-b border-slate-100"
                  >
                    <div
                      className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `color-mix(in srgb, ${item.color} 13%, transparent)` }}
                    >
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: TEXT_TONE[item.title] ?? item.color }} strokeWidth={2.2} />
                    </div>
                    <div>
                      <h4 className="font-heading font-black uppercase text-[12px] sm:text-[13px] tracking-wide" style={{ color: TEXT_TONE[item.title] ?? item.color }}>
                        {item.title}
                      </h4>
                      <p className="text-[11.5px] sm:text-xs text-slate-600 mt-0.5 leading-snug">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Grid */}
          <div className="flex justify-center">
            <CoreValuesWheel active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
