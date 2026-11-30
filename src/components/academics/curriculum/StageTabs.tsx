"use client";

import { useState } from "react";
import Image from "@/components/ui/SmartImage";
import { CalendarDays } from "lucide-react";
import { STAGES } from "@/data/curriculum";
import SectionHeading from "./SectionHeading";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";

// One tab per stage of schooling. Every stage stays in the page so search engines can read them all.
export default function StageTabs() {
  const [active, setActive] = useState(STAGES[0].id);
  const [changed, setChanged] = useState(false);

  return (
    <CreamSection flow id="stages">
      <StageArt tone="medal" kind="blocks" className="aw-float left-[3%] top-[24%] w-14 h-14" delay="0s" />
      <StageArt tone="medal" kind="abacus" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.2s" />
      <StageArt tone="medal" kind="cap" className="aw-float right-[3%] top-[24%] w-16 h-16" delay="-0.6s" />
      <StageArt tone="medal" kind="book" className="sg-bob right-[4%] top-[66%] w-14 h-14" delay="-1.8s" />
      <div className="site-container">
        <SectionHeading label="Empowering Curriculum" intro="A carefully designed academic pathway from the formative years to career readiness. Choose a stage to see what your child learns.">
          Learning at <span className="text-[#98141a]">Every Stage</span>
        </SectionHeading>

        <div role="tablist" aria-label="Stages of schooling" className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              id={`tab-${stage.id}`}
              aria-selected={active === stage.id}
              aria-controls={`panel-${stage.id}`}
              onClick={() => {
                setActive(stage.id);
                setChanged(true);
              }}
              className={`rounded-2xl px-3 py-3 text-center cursor-pointer ring-1 transition-all duration-300 last:col-span-2 sm:last:col-span-1 ${active === stage.id ? "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_70%)] ring-[#e8b531] -translate-y-0.5 shadow-[0_16px_26px_-16px_rgba(20,24,58,0.9)]" : "bg-white ring-[#e6cf9a] hover:ring-[#c9962c] hover:-translate-y-0.5"}`}
            >
              <span className={`block font-bold text-sm leading-snug ${active === stage.id ? "text-white" : "text-[#14183a]"}`}>{stage.tab}</span>
              <span className={`block mt-0.5 text-[11px] font-semibold ${active === stage.id ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>{stage.classes}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          {STAGES.map((stage) => (
            <div
              key={stage.id}
              id={`panel-${stage.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${stage.id}`}
              className={active === stage.id ? (changed ? "cur-panel" : "") : "hidden"}
            >
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                <div className="lg:col-span-5 group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(1.5rem-5px)] bg-[#14183a]">
                    <Image src={stage.photo} alt={stage.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className={`object-cover ${stage.position} transition-transform duration-700 group-hover:scale-105`} />
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full bg-[#98141a] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">{stage.classes}</span>
                  <h3 className="mt-3 font-bold text-2xl sm:text-3xl leading-tight text-[#14183a]">{stage.title}</h3>
                  <p className="mt-1 font-semibold italic text-[#8f6c22]">{stage.tagline}</p>
                  {stage.paragraphs.map((text) => (
                    <p key={text} className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">{text}</p>
                  ))}
                  {stage.semesters && (
                    <div className="mt-4 rounded-2xl bg-[#14183a] px-4 py-3 text-white flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      <span className="inline-flex items-center gap-2 font-bold text-sm text-[#f0cf7a]">
                        <CalendarDays size={16} aria-hidden="true" /> Academic Year
                      </span>
                      {stage.semesters.map((s) => (
                        <span key={s} className="text-xs sm:text-sm">{s}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {stage.subjects && (
                <div className="mt-8 rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]">
                  <h4 className="font-bold text-sm uppercase tracking-[0.16em] text-[#98141a]">The Curriculum Includes</h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {stage.subjects.map((subject, i) => (
                      <span key={subject} style={{ "--i": i } as React.CSSProperties} className="cur-chip rounded-full bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#14183a] transition-colors duration-300 hover:bg-[#14183a] hover:text-[#f0cf7a]">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <h4 className="font-bold text-sm uppercase tracking-[0.16em] text-[#14183a] text-center">{stage.domainsTitle}</h4>
                <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stage.domains.map((domain) => (
                    <div key={domain.title} className="group flex gap-3.5 items-start rounded-2xl bg-white ring-1 ring-[#ecdfc6] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:ring-[#c9962c] hover:shadow-[0_18px_30px_-20px_rgba(120,80,0,0.8)]">
                      <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531] text-[#f0cf7a] transition-transform duration-300 group-hover:scale-110">
                        <domain.icon size={19} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-bold text-sm sm:text-base leading-snug text-[#14183a]">{domain.title}</span>
                        <span className="block mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">{domain.text}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CreamSection>
  );
}
