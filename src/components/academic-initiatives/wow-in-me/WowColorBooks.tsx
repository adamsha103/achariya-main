"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { BookOpen } from "lucide-react";

const WowColorBooks = () => {
  const books = [
    {
      title: "Green Book",
      theme: "Dream to Destiny",
      desc: "Covers goal-setting, habit formation, and effective time management.",
      colorClass: "border-emerald-500/30 hover:border-emerald-500 dark:border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-600 dark:bg-emerald-500",
    },
    {
      title: "White Book",
      theme: "Connecting with the World",
      desc: "Communication and public speaking strategies featuring the Six Thinking Hats method.",
      colorClass: "border-brand-dark/10 hover:border-brand-red dark:border-brand-light/10 bg-brand-light/30 dark:bg-brand-dark/60 text-brand-dark dark:text-brand-light",
      accentBg: "bg-brand-red dark:bg-brand-red",
    },
    {
      title: "Yellow Book",
      theme: "Value Education",
      desc: "Fostering respect, gratitude, and moral clarity.",
      colorClass: "border-yellow-500/30 hover:border-yellow-500 dark:border-yellow-500/20 bg-yellow-500/5 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
      accentBg: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      title: "Blue Book",
      theme: "Career Guidance",
      desc: "Detailed mapping of career streams and entrance exams tied to psychometric profiles.",
      colorClass: "border-blue-500/30 hover:border-blue-500 dark:border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
      accentBg: "bg-blue-600 dark:bg-blue-500",
    },
    {
      title: "Orange Book",
      theme: "Emotional Intelligence",
      desc: "Self-awareness development, empathy cultivation, and conflict resolution techniques.",
      colorClass: "border-orange-500/30 hover:border-orange-500 dark:border-orange-500/20 bg-orange-500/5 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400",
      accentBg: "bg-orange-500 dark:bg-orange-400",
    },
    {
      title: "Golden Book",
      theme: "Financial Intelligence",
      desc: "Savings habits, basic budgeting concepts, investments, and real-life money skills.",
      colorClass: "border-amber-500/30 hover:border-amber-500 dark:border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
      accentBg: "bg-amber-500 dark:bg-amber-400",
    },
  ];

  // The cover colours of the six books
  const COVERS: Record<string, string> = {
    "Green Book": "from-[#1f8a5b] to-[#0b4a30]",
    "White Book": "from-[#ffffff] to-[#e7e1d3]",
    "Yellow Book": "from-[#f6c945] to-[#c08a0e]",
    "Blue Book": "from-[#2f5fd0] to-[#14286e]",
    "Orange Book": "from-[#f08a24] to-[#a8460a]",
    "Golden Book": "from-[#fff0a8] via-[#e8b531] to-[#a86a05]",
  };
  const SERIF = { fontFamily: "var(--font-founder), serif" };

  return (
    <section className="pt-5 pb-8 lg:pt-6 lg:pb-16 w-full">
      <div className="container mx-auto px-6">
        <SectionHeading label="Thematic Books" intro="Our curriculum is delivered through six beautifully designed, color-coded books integrated into the schedule.">
          Six Color-Coded <span className="text-[#98141a]">Books</span>
        </SectionHeading>

        <div className="mt-8 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-[76rem] mx-auto">
          {books.map((book, i) => {
            const light = book.title === "White Book" || book.title === "Golden Book" || book.title === "Yellow Book";
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                className="group rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(240,191,60,0.5),0_28px_50px_-24px_rgba(120,80,0,0.75)]">
                <div className="relative flex h-full gap-5 overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] p-5 sm:p-6">
                  <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  {/* A small book in its own colour, which opens a little on hover */}
                  <span className="relative shrink-0 [perspective:600px]" aria-hidden="true">
                    <span className="absolute top-2 bottom-1 -right-1 w-2.5 rounded-r-sm bg-[repeating-linear-gradient(180deg,#fffaf0_0px,#fffaf0_2px,#e8dcc0_3px)]" />
                    <span className={`relative flex h-32 w-24 origin-left flex-col items-center justify-center rounded-r-md rounded-l-sm bg-gradient-to-br ${COVERS[book.title]} shadow-[6px_10px_20px_-8px_rgba(40,10,0,0.7)] ring-1 ring-black/10 transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(-22deg)]`}>
                      <span className="absolute inset-y-0 left-0 w-2.5 bg-black/20" />
                      <span className="absolute inset-2 left-4 rounded-sm border border-[#f0cf7a]/70" />
                      <BookOpen size={22} className={light ? "text-[#7a0f14]" : "text-[#f6c945]"} />
                      <span className={`mt-2 px-3 text-center text-[9px] font-extrabold uppercase leading-tight tracking-wider ${light ? "text-[#7a0f14]" : "text-white"}`}>{book.title}</span>
                    </span>
                  </span>
                  <div className="relative flex-1">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#98141a]">{book.title}</span>
                    <h3 className="mt-1 font-bold text-xl leading-tight text-[#14183a]" style={SERIF}>{book.theme}</h3>
                    <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{book.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WowColorBooks;
