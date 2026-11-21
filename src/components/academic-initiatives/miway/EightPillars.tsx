"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Lightbulb, Layers, Zap, Globe, Infinity, Sparkles } from 'lucide-react';
import SectionHeading from "@/components/academics/curriculum/SectionHeading";

interface EightPillarsProps {
  content?: Record<string, string>;
}

const EightPillars = ({ content = {} }: EightPillarsProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const pillars = [
    { 
      title: getContent("pillar1_title", "Bloom's Taxonomy"), 
      icon: Layers, 
      desc: getContent("pillar1_desc", "A six-level cognitive journey, from remembering to creating, building mastery step by purposeful step."), 
      bgColor: "bg-violet-600 dark:bg-violet-500",
      accentColor: "bg-violet-600 dark:bg-violet-400",
    },
    { 
      title: getContent("pillar2_title", "Whole Brain Learning"), 
      icon: Brain, 
      desc: getContent("pillar2_desc", "Activating both hemispheres simultaneously, blending logic with creativity and analysis with intuition."), 
      bgColor: "bg-blue-600 dark:bg-blue-500",
      accentColor: "bg-blue-600 dark:bg-blue-400",
    },
    { 
      title: getContent("pillar3_title", "Spiral Learning"), 
      icon: Target, 
      desc: getContent("pillar3_desc", "Returning to core concepts with ever-increasing depth, transforming understanding into unshakeable mastery."), 
      bgColor: "bg-emerald-600 dark:bg-emerald-500",
      accentColor: "bg-emerald-600 dark:bg-emerald-400",
    },
    { 
      title: getContent("pillar4_title", "Integrated Learning"), 
      icon: Infinity, 
      desc: getContent("pillar4_desc", "Dissolving the walls between subjects, weaving science, art, mathematics, and language into one unified understanding."), 
      bgColor: "bg-pink-600 dark:bg-pink-500",
      accentColor: "bg-pink-600 dark:bg-pink-400",
    },
    { 
      title: getContent("pillar5_title", "Sensory Learning"), 
      icon: Sparkles, 
      desc: getContent("pillar5_desc", "Engaging all five senses to forge memories that last not days, but a lifetime of applied wisdom."), 
      bgColor: "bg-amber-500 dark:bg-amber-400",
      accentColor: "bg-amber-500 dark:bg-amber-400",
    },
    { 
      title: getContent("pillar6_title", "Power Learning"), 
      icon: Zap, 
      desc: getContent("pillar6_desc", "15+ proven memory and thinking techniques — from Mind Palace to SQ3R — making every student a confident learner."), 
      bgColor: "bg-brand-red dark:bg-brand-red",
      accentColor: "bg-brand-red dark:bg-brand-red",
    },
    { 
      title: getContent("pillar7_title", "Multiple Intelligences"), 
      icon: Lightbulb, 
      desc: getContent("pillar7_desc", "Honouring all 10 forms of human intelligence, so every child discovers where they shine."), 
      bgColor: "bg-orange-500 dark:bg-orange-400",
      accentColor: "bg-orange-500 dark:bg-orange-400",
    },
    { 
      title: getContent("pillar8_title", "21st Century Skills"), 
      icon: Globe, 
      desc: getContent("pillar8_desc", "Creativity, critical thinking, communication, collaboration, and digital literacy for a world yet to be imagined."), 
      bgColor: "bg-teal-600 dark:bg-teal-500",
      accentColor: "bg-teal-600 dark:bg-teal-400",
    },
  ];

  const SERIF = { fontFamily: "var(--font-founder), serif" };
  return (
    <section className="pt-5 pb-8 lg:pt-6 lg:pb-16 w-full">
      <div className="container mx-auto px-6">
        <SectionHeading label={getContent("pillars_tag", "Pedagogical Foundation")} intro={getContent("pillars_subtitle", "Our learning architecture is built on eight scientifically proven methodologies.")}>
          The Eight Pillars of <span className="text-[#98141a]">MIWAY</span>
        </SectionHeading>

        <div className="mt-10 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 max-w-[80rem] mx-auto">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.5),0_28px_50px_-24px_rgba(120,80,0,0.75)]"
            >
              <div className="relative h-full flex flex-col overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] px-6 pt-12 pb-12 text-center">
                {/* Red fill rising from the bottom on hover */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-[radial-gradient(ellipse_at_50%_100%,#b3262c_0%,#98141a_60%,#7a0f14_100%)] transition-all duration-700 ease-out group-hover:h-full" aria-hidden="true" />
                <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                {/* Large faint number */}
                <span className="pointer-events-none absolute -right-1 -top-3 text-[86px] font-bold leading-none lining-nums text-[#c9962c]/[0.12] transition-colors duration-500 group-hover:text-white/[0.08] select-none" style={SERIF} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <pillar.icon className="pointer-events-none absolute -left-5 -bottom-5 text-[#c9962c]/[0.07] transition-colors duration-500 group-hover:text-white/[0.06]" size={120} aria-hidden="true" />
                <h3 className="relative font-bold text-lg sm:text-xl leading-snug text-[#14183a] transition-colors duration-500 group-hover:text-white" style={SERIF}>{pillar.title}</h3>
                <span className="relative mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-white/90">{pillar.desc}</p>
                <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8 transition-opacity duration-500 group-hover:opacity-0" aria-hidden="true">
                  <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                  <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                </svg>
              </div>
              {/* Medal on top, the pillar's own colour in a gold ring */}
              <span className={`absolute z-20 -top-8 left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full ${pillar.bgColor} text-white ring-[3px] ring-[#f0cf7a] shadow-[0_0_0_4px_#fffdf8,0_10px_18px_-6px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:rotate-[360deg] group-hover:scale-110`}>
                <pillar.icon size={27} strokeWidth={1.8} />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EightPillars;
