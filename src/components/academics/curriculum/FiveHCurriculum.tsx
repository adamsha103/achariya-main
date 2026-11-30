"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SmartImage";
import { FIVE_H } from "@/data/curriculum";
import SectionHeading from "./SectionHeading";
import { Band } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { assetImg } from "@/data/assetImages";

const meditationPhoto = assetImg("art-elements/medi.webp");

// Five points evenly spaced around the circle, starting at the top
const nodePosition = (i: number) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return { left: `${(50 + 41 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 41 * Math.sin(angle)).toFixed(2)}%` };
};

// The five domains around a figure. The highlight moves by itself until a visitor chooses one.
export default function FiveHCurriculum() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (chosen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((a) => (a + 1) % FIVE_H.length), 3200);
    return () => window.clearInterval(timer);
  }, [chosen]);

  const choose = (i: number) => {
    setActive(i);
    setChosen(true);
  };

  return (
    <Band id="five-h">
      <StageArt tone="medal" kind="brain" className="aw-float left-[3%] top-[14%] w-20 h-20" delay="0s" />
      <StageArt tone="medal" kind="lotus" className="sg-bob left-[4%] top-[46%] w-16 h-16" delay="-1.2s" />
      <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[78%] w-14 h-14" delay="-2s" />
      <StageArt tone="medal" kind="bulb" className="au-glow right-[3%] top-[22%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="diya" className="au-glow right-[4%] top-[58%] w-16 h-16" delay="-1.4s" />
      <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[86%] w-12 h-12" delay="-0.7s" />
      <div className="relative site-container">
        <SectionHeading label="ACHARIYA's" dark intro="Dreamed, designed and delivered by Dr. J. Arawindhan, Chief Mentor, ACHARIYA World Class Education.">
          The 5 H <span className="text-[#f0cf7a]">Curriculum</span>
        </SectionHeading>

        <div className="mt-10 sm:mt-14 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div className="relative mx-auto w-full max-w-[500px] aspect-square">
            <span className="absolute inset-[9%] rounded-full border border-[#e3b64a]/35" aria-hidden="true" />
            <span className="absolute inset-[23%] rounded-full border border-[#e3b64a]/20" aria-hidden="true" />
            {/* A point of light travelling around the ring */}
            <span className="cur-orbit absolute inset-[9%] rounded-full" aria-hidden="true">
              <span className="absolute -top-[5px] left-1/2 -ml-[5px] w-[10px] h-[10px] rounded-full bg-[#ffe98a] shadow-[0_0_14px_4px_rgba(255,220,120,0.7)]" />
            </span>
            <div className="absolute inset-[27%] overflow-hidden rounded-full ring-[3px] ring-[#e8b531] shadow-[0_0_60px_rgba(232,181,49,0.45)]">
              <Image src={meditationPhoto} alt="A figure seated in meditation, glowing with golden light" fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" />
            </div>
            {FIVE_H.map((h, i) => (
              <button
                key={h.title}
                type="button"
                onClick={() => choose(i)}
                aria-pressed={active === i}
                style={nodePosition(i)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[23%] aspect-square rounded-full flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all duration-500 ${active === i ? "scale-110 text-[#14183a] bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] shadow-[0_0_28px_rgba(232,181,49,0.75)]" : "text-[#f0cf7a] bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531]"}`}
              >
                <h.icon className="w-[32%] h-[32%]" strokeWidth={1.8} aria-hidden="true" />
                <span className="text-[9px] sm:text-[12px] font-bold leading-none">{h.title}</span>
              </button>
            ))}
          </div>

          <ul className="space-y-3">
            {FIVE_H.map((h, i) => (
              <li key={h.title}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  onMouseEnter={() => choose(i)}
                  className={`w-full text-left flex gap-4 items-center rounded-2xl p-4 sm:px-5 cursor-pointer ring-1 transition-all duration-500 ${active === i ? "bg-white/[0.12] ring-[#e8b531] lg:translate-x-2" : "bg-white/[0.04] ring-white/15"}`}
                >
                  <span className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center transition-colors duration-500 ${active === i ? "bg-[#e8b531] text-[#14183a]" : "bg-white/10 text-[#f0cf7a]"}`}>
                    <h.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-bold text-lg sm:text-xl text-white" style={{ fontFamily: "var(--font-founder), serif" }}>{h.title}</span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f0cf7a]">{h.domain}</span>
                    </span>
                    <span className="block mt-1 text-sm leading-relaxed text-white/85">{h.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}
