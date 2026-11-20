"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Globe2 } from 'lucide-react';
import Image from "next/image";

// Import custom image for the left side
import whyChooseImage from "@/assets/images/students/Why-achariya.webp";

interface ParentChooseProps {
  content?: Record<string, string>;
}

const ParentChoose = ({ content = {} }: ParentChooseProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const reasons = [
    { 
      title: getContent("reason1_title", "Neuroscience-Backed"), 
      icon: Brain, 
      desc: getContent("reason1_desc", "Revisiting concepts with progressive complexity for deep cognitive retention."),
      bgColor: "bg-blue-600 dark:bg-blue-500",
      accentColor: "bg-blue-600 dark:bg-blue-400",
    },
    { 
      title: getContent("reason2_title", "Crafted with Love"), 
      icon: Heart, 
      desc: getContent("reason2_desc", "Built by educators who believe every child deserves to experience the joy of truly understanding something."),
      bgColor: "bg-pink-600 dark:bg-pink-500",
      accentColor: "bg-pink-600 dark:bg-pink-400",
    },
    { 
      title: getContent("reason3_title", "Globally Relevant"), 
      icon: Globe2, 
      desc: getContent("reason3_desc", "Designed for the international education market — timeless enough for today, visionary enough for tomorrow."),
      bgColor: "bg-teal-600 dark:bg-teal-500",
      accentColor: "bg-teal-600 dark:bg-teal-400",
    },
  ];

  const SERIF = { fontFamily: "var(--font-founder), serif" };
  return (
    <section className="pt-5 pb-12 md:pt-6 md:pb-16 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-stretch max-w-[80rem] mx-auto">
        {/* The photo in a gold frame, with a red and gold corner sweep and a floating badge */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="group relative lg:col-span-6 min-h-[320px] lg:min-h-full">
          <span className="absolute -inset-3 rounded-[2rem] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] opacity-80 -rotate-2" aria-hidden="true" />
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-[1.6rem] ring-4 ring-white shadow-[0_30px_60px_-30px_rgba(20,24,58,0.8)]">
            <Image src={whyChooseImage} alt="Why Choose MIWAY" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center transition-transform duration-[1500ms] group-hover:scale-105" />
            <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 w-3/5 h-16" aria-hidden="true">
              <path d="M200 0C150 30 90 50 0 60H200Z" fill="#98141a" />
              <path d="M200 8C150 36 90 54 10 60" fill="none" stroke="#e8b531" strokeWidth="5" />
              <path d="M200 20C160 42 110 56 50 60" fill="none" stroke="#fff0a8" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="aw-float absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-2 ring-[#e8b531] shadow-[0_18px_30px_-14px_rgba(110,11,16,0.6)]">
            <span className="flex w-11 h-11 items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0]"><Heart size={18} /></span>
            <span>
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#98141a]">The MIWAY Difference</span>
              <span className="block font-bold text-[#14183a]" style={SERIF}>Every child, understood</span>
            </span>
          </span>
        </motion.div>

        {/* The reasons */}
        <div className="lg:col-span-6 flex flex-col gap-5 justify-center">
          <div>
            <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#98141a]">
              <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              {getContent("choose_tag", "The MIWAY Difference")}
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Why Parents &amp; Educators <em className="text-[#98141a]" style={SERIF}>Choose MIWAY</em>
            </h2>
            <span className="mt-3 flex items-center gap-2" aria-hidden="true"><span className="h-[2px] w-20 bg-gradient-to-r from-[#c9962c] to-transparent" /><span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" /></span>
          </div>

          {reasons.map((reason, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.45)]">
              <div className="relative flex items-start gap-5 overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] p-5 sm:p-6">
                <span className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] transition-all duration-700 ease-out group-hover:w-full" aria-hidden="true" />
                <span className="pointer-events-none absolute -right-1 -top-3 text-[70px] font-bold leading-none lining-nums text-[#c9962c]/[0.13] transition-colors duration-500 group-hover:text-white/[0.08]" style={SERIF} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={`relative w-14 h-14 rounded-full ${reason.bgColor} text-white flex items-center justify-center flex-shrink-0 ring-[3px] ring-[#f0cf7a] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:rotate-[360deg]`}>
                  <reason.icon size={24} />
                </span>
                <div className="relative flex-1">
                  <h3 className="font-bold text-xl text-[#14183a] transition-colors duration-500 group-hover:text-white" style={SERIF}>{reason.title}</h3>
                  <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-white/90">{reason.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParentChoose;
