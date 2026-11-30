"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const thumbnail = assetImg("bg/thumbnail.webp");

const OurInfrastructrue = () => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  return (
    <div>
      {/* OUR INFRASTRUCTURE (MAX SCREEN VIDEO BANNER)*/}
      <section id="infrastructure" className="pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f8_0%,#ffffff_100%)] scroll-mt-20">
      <div className="site-container">
        <div className="text-center">
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-heading font-black uppercase tracking-tight text-[#14183a]">
            Empowering Minds. <span className="text-brand-red">Enriching Lives.</span>
          </h2>
          <p className="mt-4 max-w-4xl mx-auto text-sm sm:text-base text-slate-700 leading-relaxed">
            Founded in 2000, ACHARIYA is a leading group of schools and colleges dedicated to nurturing every child’s unique potential.
            With 43 schools, 3 college streams and 12,000+ students across Puducherry and Tamil Nadu, we combine Multiple
            Intelligence–based learning, personalized development, and holistic education to empower learners with the skills,
            confidence, and character needed to thrive in the 21st century.
          </p>
        </div>
        {/* Full Screen Video Container / Thumbnail */}
        <div className="mt-8 w-full flex justify-center">
          <div
            className="w-full aspect-video lg:aspect-auto lg:h-[75vh] lg:min-h-[500px] relative bg-black overflow-hidden rounded-3xl ring-4 ring-white shadow-[0_30px_60px_-28px_rgba(120,0,8,0.5)]"
          >
            {isPlayerOpen ? (
              <iframe
                src="https://player.cloudinary.com/embed/?cloud_name=dn743e2bt&public_id=WEBSITE_FINAL_29-1-2025_kjaax0"
                title="ACHARIYA Digital Exam Infrastructure Walkthrough"
                className="w-full h-full border-0 absolute inset-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                {/* Cover image as background */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url('${thumbnail.src}')`,
                  }}
                />
                {/* "Watch Our Story" pill, top right */}
                <button
                  type="button"
                  onClick={() => setIsPlayerOpen(true)}
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-[#14183a] shadow-lg hover:bg-white cursor-pointer"
                >
                  <Play size={14} className="fill-brand-red text-brand-red" /> Watch Our Story
                </button>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 z-10" />

                {/* Pulsing Play Button (center of thumbnail) */}
                <button
                  onClick={() => setIsPlayerOpen(true)}
                  className="z-20 w-20 h-20 bg-[color:var(--home-red,#98141a)] hover:bg-[color:var(--home-red-dark,#7a0f14)] text-white flex items-center justify-center border-none shadow-2xl relative group cursor-pointer transition-all duration-300 hover:scale-110"
                  style={{ borderRadius: "9999px" }}
                  aria-label="Play video walkthrough inline"
                >
                  {/* Custom CSS pulse effect */}
                  <span
                    className="absolute inset-0 border border-[color:var(--home-red,#98141a)]/50 animate-ping"
                    style={{ borderRadius: "9999px" }}
                  />
                  <Play size={30} className="fill-current ml-1.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      </section>
    </div>
  );
};

export default OurInfrastructrue;
