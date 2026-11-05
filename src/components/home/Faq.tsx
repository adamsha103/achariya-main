"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, BookOpen, Sprout, Bus, Users, Building2, Trophy, Plus, Minus } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import faqImage from "@/assets/images/campus/ASM-VL1.webp";

const ICONS = [GraduationCap, BookOpen, Sprout, Bus, Users];

const STATS = [
  { icon: Building2, value: "43+", label: "Institutions" },
  { icon: Users, value: "25,000+", label: "Learners" },
  { icon: Trophy, value: "25+", label: "Years of Excellence" },
];

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  faqData?: FaqItem[];
}

const defaultFaqData = [
  {
    question: "What is the admission procedure at ACHARIYA?",
    answer: "Admissions can be initiated by filling out the online enquiry form on our website or by visiting the respective campus office directly. Once the enquiry is received, our admissions team will guide you through the stage-specific interaction and documentation process.",
  },
  {
    question: "What curriculum does ACHARIYA offer?",
    answer: "ACHARIYA offers world-class academic paths, including CBSE (Central Board of Secondary Education) and state board curriculums, designed to provide both local relevance and global standard competencies.",
  },
  {
    question: "What makes ACHARIYA's Montessori model unique?",
    answer: "Our pre-primary education is built on the scientific Montessori model. It emphasizes self-directed activity, hands-on learning, and collaborative play, enabling toddlers to build self-help skills and organic confidence.",
  },
  {
    question: "Does the campus provide secure transport facilities?",
    answer: "Yes, we operate a fleet of GPS-tracked school buses covering key residential areas. Every bus is operated by verified drivers and accompanied by a chaperone to ensure child safety during pick-ups and drops.",
  },
  {
    question: "How does ACHARIYA integrate co-curricular activities?",
    answer: "We feature various clubs and sports academies including classical/western music, dance, coding, robotics, martial arts, track athletics, and weekly yoga sessions to foster well-rounded student development.",
  },
];

const Faq: React.FC<FaqProps> = ({ faqData }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const displayFaqs = faqData && faqData.length > 0 ? faqData : defaultFaqData;

  return (
    <section id="faqs" className="relative overflow-hidden pt-8 sm:pt-10 pb-14 sm:pb-20 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)] scroll-mt-20">
      {/* Stars and sparks in the space on both sides */}
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <SideSparks rise={620} pace={1.5} />
        </div>
      ))}
      <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: gold-framed campus photo with a navy stats band */}
        <div className="lg:col-span-5 relative p-3 sm:p-4">
          <span className="absolute left-0 top-0 w-2/5 h-2/5 rounded-[28px] bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" aria-hidden="true" />
          <span className="absolute right-0 bottom-0 w-2/5 h-2/5 rounded-[28px] bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" aria-hidden="true" />
          <div className="relative rounded-3xl bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] p-1 shadow-[0_34px_60px_-26px_rgba(120,80,0,0.75)]">
            <div className="overflow-hidden rounded-[1.3rem] ring-4 ring-white bg-[#14183a]">
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image src={faqImage} alt="Achariya campus building" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="grid grid-cols-3 border-t-2 border-[#e8b531] bg-[radial-gradient(ellipse_at_50%_0%,#2a3270_0%,#14183a_65%,#0e1130_100%)] px-2 py-4">
                {STATS.map((st, i) => (
                  <div key={st.label} className={`flex flex-col items-center text-center px-1 ${i > 0 ? "border-l border-[#e3b64a]/35" : ""}`}>
                    <span className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] flex items-center justify-center"><st.icon size={19} strokeWidth={1.8} /></span>
                    <span className={`${pageSerif.className} mt-2 font-bold text-lg sm:text-2xl leading-none lining-nums text-[#f0cf7a]`}>{st.value}</span>
                    <span className="mt-1 text-[10px] sm:text-xs text-white/85 leading-tight">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: heading + accordion */}
        <div className="lg:col-span-7">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Got Questions?</span>
              <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </div>
            <h2 className={`${pageSerif.className} mt-3 font-bold uppercase text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight tracking-wide text-[#14183a]`}>
              Frequently Asked <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#6d0d12_100%)] bg-clip-text text-transparent`}>Questions</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700">
              Find quick answers to common questions about admissions, curriculum, campus life and more.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {displayFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const Icon = ICONS[idx % ICONS.length];
              return (
                // Gold frame; the open question turns navy
                <div
                  key={idx}
                  className={`rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)] transition-shadow duration-300 ${isOpen ? "shadow-[0_24px_40px_-22px_rgba(20,24,58,0.8)]" : "shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] hover:shadow-[0_20px_32px_-18px_rgba(120,80,0,0.8)]"}`}
                >
                  <div className={`rounded-[calc(1rem-1.5px)] transition-colors duration-300 ${isOpen ? "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_65%,#0e1130_100%)]" : "bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)]"}`}>
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="group w-full flex items-center gap-4 px-4 sm:px-5 py-3.5 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${isOpen ? "bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]" : "bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531] text-[#f0cf7a]"}`}><Icon size={20} strokeWidth={1.8} /></span>
                      <span className={`${pageSerif.className} flex-1 font-bold text-base sm:text-lg leading-snug transition-colors duration-300 ${isOpen ? "text-[#f0cf7a]" : "text-[#14183a]"}`}>{item.question}</span>
                      <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? "bg-[#f0cf7a] text-[#14183a]" : "bg-[#fbeed3] text-[#98141a]"}`}>{isOpen ? <Minus size={17} strokeWidth={2.5} /> : <Plus size={17} strokeWidth={2.5} />}</span>
                    </button>
                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="pl-4 sm:pl-[4.75rem] pr-5 pb-4 text-sm text-white/90 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
