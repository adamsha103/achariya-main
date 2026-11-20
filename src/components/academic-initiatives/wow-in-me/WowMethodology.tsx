"use client";

import React from "react";
import { motion } from "framer-motion";

import { Award, ShieldCheck, HeartHandshake, Compass } from "lucide-react";

const WowMethodology = () => {
  const steps = [
    {
      title: "Personalized Assessments",
      desc: "Utilizing brain mapping (BMIT) and personality profiling (MBTI) to customize developmental pathways.",
      icon: Compass,
      color: "bg-blue-600 dark:bg-blue-500",
    },
    {
      title: "Trained WOW Educators",
      desc: "Delivered exclusively by certified life-skill teachers who specialize in student counseling and values.",
      icon: ShieldCheck,
      color: "bg-pink-600 dark:bg-pink-500",
    },
    {
      title: "Timetable Integration",
      desc: "Structured as 20 hours of instruction per grade per year, built as a core life curriculum class.",
      icon: Award,
      color: "bg-teal-600 dark:bg-teal-500",
    },
  ];

  const SERIF = { fontFamily: "var(--font-founder), serif" };
  return (
    <section className="pt-5 pb-12 md:pt-6 md:pb-16 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-[80rem] mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-5">
          <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#98141a]">
            <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" /> Academic Pedagogy
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>Scientific <em className="text-[#98141a]" style={SERIF}>Methodology</em></h2>
          <span className="mt-3 flex items-center gap-2" aria-hidden="true"><span className="h-[2px] w-20 bg-gradient-to-r from-[#c9962c] to-transparent" /><span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" /></span>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-700">
            The WOW in Me programme is grounded in <strong className="font-bold text-[#98141a]">scientific research</strong>. By utilizing psychological profiling tools and dedicated mentors, we ensure that character development is <strong className="font-bold text-[#98141a]">personalized, measurable, and continuous</strong>.
          </p>
          {/* MI Theory Alignment as a red highlight card */}
          <div className="mt-7 rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.35)]">
            <div className="relative flex items-center gap-4 overflow-hidden rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_55%,#7a0f14_100%)] p-5 text-white">
              <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />
              <span className="aw-float relative flex w-14 h-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] text-[#7a0f14] shadow-[0_0_16px_rgba(246,201,69,0.6)]">
                <HeartHandshake size={24} />
              </span>
              <span className="relative">
                <span className="block font-bold text-lg" style={SERIF}>MI Theory <span className="text-[#f6c945]">Alignment</span></span>
                <span className="block text-sm text-white/85">Every learning module maps directly to Gardner&rsquo;s Multiple Intelligences profiles.</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* The three parts of the method, joined by a gold line */}
        <div className="relative lg:col-span-7">
          <span className="absolute left-[2.15rem] top-10 bottom-10 w-[2px] bg-[repeating-linear-gradient(180deg,#e8b531_0_8px,transparent_8px_16px)]" aria-hidden="true" />
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.45)]">
                <div className="relative flex items-start gap-5 overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] p-5 sm:p-6">
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] transition-all duration-700 ease-out group-hover:w-full" aria-hidden="true" />
                  <span className="pointer-events-none absolute -right-1 -top-3 text-[70px] font-bold leading-none lining-nums text-[#c9962c]/[0.13] transition-colors duration-500 group-hover:text-white/[0.08]" style={SERIF} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`relative w-14 h-14 rounded-full ${step.color} text-white flex items-center justify-center flex-shrink-0 ring-[3px] ring-[#f0cf7a] shadow-[0_0_0_4px_#fffdf8,0_8px_14px_-6px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:rotate-[360deg]`}>
                    <step.icon size={24} />
                  </span>
                  <div className="relative flex-1">
                    <h3 className="font-bold text-xl text-[#14183a] transition-colors duration-500 group-hover:text-white" style={SERIF}>{step.title}</h3>
                    <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-white/90">{step.desc}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default WowMethodology;
