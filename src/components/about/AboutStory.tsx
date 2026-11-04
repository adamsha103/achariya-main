"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Play, Presentation, Users, X } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import campusImg from "@/assets/images/campus/ASM-VL1.webp";

const VIDEO_SRC = "/videos/PhotoSlideshow.mp4";

const STATS = [
  { icon: GraduationCap, value: "25+ Years", label: "of Educational Excellence" },
  { icon: Users, value: "14,000+", label: "Students" },
  { icon: Presentation, value: "2,000+", label: "Educators & Professionals" },
];

// Our Story block: copy, campus photo that plays the story video, and three headline figures.
export default function AboutStory() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section id="who-we-are" className="pt-5 sm:pt-6 pb-10 sm:pb-12 bg-[#fffaf6] scroll-mt-28">
      <div className="site-container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-brand-red" />
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-brand-red">Our Story</span>
            </div>
            <h2 className={`${pageSerif.className} mt-3 font-bold uppercase text-3xl sm:text-5xl leading-[1.1] tracking-tight text-[#14183a]`}>
              One Group.
              <span className={`${pageSerif.className} block text-brand-red`}>Every Learner.</span>
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Achariya World Class Education began in 2000 with one conviction: every child carries a unique kingdom of
                intelligences, and school should help each child discover, express and master it. That belief started with
                a single step in Puducherry and has guided every decision we have made since.
              </p>
              <p>
                Today, this thinking has grown into a family of colleges, schools, companies and initiatives. More than
                14,000 students learn with us, supported by over 2,000 educators and professionals who share the same
                purpose.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm px-7 py-3.5 shadow-lg shadow-red-900/25 transition-all hover:-translate-y-0.5"
              >
                Our Journey <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="group inline-flex items-center gap-2.5 font-bold text-sm text-[#14183a] hover:text-brand-red transition-colors cursor-pointer"
              >
                <span className="w-10 h-10 rounded-full bg-white ring-2 ring-brand-red text-brand-red flex items-center justify-center transition-colors group-hover:bg-brand-red group-hover:text-white">
                  <Play size={15} className="fill-current translate-x-px" />
                </span>
                Watch Our Story
              </button>
            </div>
          </div>

          <div className="relative p-3 sm:p-4">
            <span className="absolute left-0 top-0 w-2/5 h-3/5 rounded-3xl bg-brand-gold" aria-hidden="true" />
            <span className="absolute right-0 bottom-0 w-2/5 h-3/5 rounded-3xl bg-brand-gold" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label="Play our story video"
              className="group relative block w-full aspect-[16/10] rounded-3xl overflow-hidden ring-4 ring-white shadow-xl cursor-pointer"
            >
              <Image
                src={campusImg}
                alt="Achariya campus building and gardens"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-2xl flex items-center justify-center">
                <Play size={24} className="fill-brand-red text-brand-red translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid sm:grid-cols-3 gap-y-6">
          {STATS.map((stat, i) => (
            <div
              key={stat.value}
              className={`flex items-center justify-center gap-4 px-4 ${i ? "sm:border-l sm:border-slate-200" : ""}`}
            >
              <stat.icon size={38} strokeWidth={1.6} className="shrink-0 text-brand-red" />
              <div className="leading-tight">
                <div className={`${pageSerif.className} lining-nums font-bold text-xl sm:text-2xl text-[#14183a]`}>{stat.value}</div>
                <div className="mt-0.5 text-xs sm:text-sm text-slate-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isVideoOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="absolute inset-0" onClick={() => setIsVideoOpen(false)} />
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/20">
            <button
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-brand-red text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="w-full aspect-video bg-black flex items-center justify-center">
              <video src={VIDEO_SRC} autoPlay controls playsInline className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
