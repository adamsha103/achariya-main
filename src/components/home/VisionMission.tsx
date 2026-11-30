"use client";

import React from "react";
import Image from "@/components/ui/SmartImage";
import { Eye, Target } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const mdImage = assetImg("md/mission-vision-md.webp");
const mdImageBg = assetImg("md/mission-vision-md-bg.webp");

const BLOCKS = [
  {
    tag: "Our Outlook",
    title: "Vision",
    icon: Eye,
    text: "To be the World Class Educational Institutions developing the physical, mental, intellectual, emotional and spiritual personality of every individual through empowering minds, enriching lives and enlivening them to celebrate life and be the cause for celebration.",
  },
  {
    tag: "Our Purpose",
    title: "Mission",
    icon: Target,
    text: "To Empower Minds and Enrich lives, by providing the best of the World Class infrastructure with opportunities for Educational, Vocational, Social, Cultural & Leadership development that promote learning skills for the life-long personal and collaborative achievement and accomplishments through manifesting human potential to meet the diverse and changing needs of humanity.",
  },
];

export default function VisionMission() {
  return (
    <section
      id="vision-mission"
      className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f8_0%,#ffffff_50%,#fff4ef_100%)] scroll-mt-20"
    >
      <div className="relative site-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Vision & Mission */}
        <div className="lg:col-span-7 space-y-10">
          {BLOCKS.map((b) => (
            <div key={b.title}>
              <div className="flex items-center gap-3">
                <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">{b.tag}</span>
                <span className="h-[2px] w-10 rounded-full bg-brand-red" />
              </div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-heading font-black uppercase tracking-tight text-[#14183a]">
                Our <span className="text-brand-red">{b.title}</span>
              </h2>
              <div className="mt-5 flex gap-5 items-start rounded-2xl bg-white border border-slate-100 p-5 sm:p-6 shadow-[0_14px_36px_-20px_rgba(120,0,8,0.35)]">
                <span className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-rose-50 text-brand-red flex items-center justify-center">
                  <b.icon className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2} />
                </span>
                <p className="border-l-4 border-brand-red pl-4 sm:pl-5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">{b.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Founder portrait in a tilted frame with gold and red blocks behind */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[460px] aspect-[4/4.3]">
            <span className="absolute inset-0 rounded-[40px] bg-brand-gold rotate-[-8deg] translate-x-[-4%]" aria-hidden="true" />
            <span className="absolute inset-0 rounded-[40px] bg-brand-red rotate-[6deg] translate-x-[5%] translate-y-[3%]" aria-hidden="true" />
            <div
              className="absolute inset-0 rounded-[40px] overflow-hidden ring-[6px] ring-white shadow-[0_30px_60px_-24px_rgba(80,0,6,0.6)] -rotate-2 bg-cover bg-center"
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${mdImageBg.src})` }}
            >
              <Image
                src={mdImage}
                alt="Dr. J. Arawindhan, Founder & Chief Mentor"
                fill
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-contain object-bottom rotate-2 scale-105 transition-transform duration-500 hover:scale-110"
              />
            </div>
            {/* Sun-ray accent */}
            <svg className="absolute -top-8 left-[18%] w-14 text-brand-gold" viewBox="0 0 60 50" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
              <path d="M8 40l10-8M24 30l4-14M42 30l6-20" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
