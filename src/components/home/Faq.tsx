"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, BookOpen, Sprout, Bus, Users, Building2, Trophy, Plus, Minus } from "lucide-react";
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
    <section id="faqs" className="relative overflow-hidden pt-5 sm:pt-6 pb-24 sm:pb-32 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)] scroll-mt-20">
      <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: framed campus photo with stats strip */}
        <div className="lg:col-span-5 relative px-3 py-3">
          <span className="absolute left-0 top-0 w-2/5 h-2/5 rounded-[28px] bg-brand-gold" aria-hidden="true" />
          <span className="absolute right-0 bottom-0 w-2/5 h-2/5 rounded-[28px] bg-brand-gold" aria-hidden="true" />
          <div className="relative rounded-3xl bg-white p-2.5 shadow-[0_24px_50px_-20px_rgba(120,0,8,0.4)]">
            <div className="relative aspect-[4/5] sm:aspect-[5/5] rounded-2xl overflow-hidden">
              <Image src={faqImage} alt="Achariya campus building" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 rounded-2xl bg-white/95 backdrop-blur px-2 py-3 shadow-lg">
                {STATS.map((st, i) => (
                  <div key={st.label} className={`flex items-center justify-center gap-2 px-1 ${i > 0 ? "border-l border-slate-200" : ""}`}>
                    <span className="w-9 h-9 shrink-0 rounded-xl bg-rose-50 text-brand-red flex items-center justify-center"><st.icon size={18} /></span>
                    <span className="leading-tight">
                      <span className="block font-heading font-black text-sm sm:text-base text-[#14183a]">{st.value}</span>
                      <span className="block text-[10px] sm:text-[11px] text-slate-500">{st.label}</span>
                    </span>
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
              <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#14183a]">Got Questions?</span>
              <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
            </div>
            <h2 className="mt-3 font-heading font-black uppercase text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-[#14183a]">
              Frequently Asked <span className="text-brand-red">Questions</span>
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
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 ${isOpen ? "border-rose-200 bg-rose-50/60 shadow-md" : "border-slate-100 bg-white shadow-sm hover:shadow-md"}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center gap-4 px-4 sm:px-5 py-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="w-11 h-11 shrink-0 rounded-xl bg-rose-50 text-brand-red flex items-center justify-center"><Icon size={20} /></span>
                    <span className="flex-1 font-heading font-bold text-sm sm:text-base text-[#14183a]">{item.question}</span>
                    <span className="shrink-0 text-brand-red">{isOpen ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}</span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="pl-[4.75rem] pr-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Red and gold curves along the bottom */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-20" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 46C300 84 520 90 760 74S1200 26 1440 40V90H0Z" fill="#fad000" />
        <path d="M0 66C320 94 540 96 790 84S1230 50 1440 62V90H0Z" fill="var(--home-red,#98141a)" />
      </svg>
    </section>
  );
};

export default Faq;
