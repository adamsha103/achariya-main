"use client";

import React from "react";
import Image from "@/components/ui/SmartImage";
import { Band, Diamond, GOLD_TEXT, LAUREL, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { Award } from "lucide-react";

// Real photos of ACHARIYA students in the community, in the same order as the list below
const sportsImages = [
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016154/road-safety-talk_elrkqx.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/img-5507_dvhdl0.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/img-5488_md6e0a.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016148/img-7653_dgwtrl.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016147/img-7033-1_ra27t2.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/img-6923_yqadxw.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016148/img-8113_fgb4iz.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/auditorium-audience_hhbe4k.webp",
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/photo-4_oxloai.webp",
];

interface GalleryItem {
  id: number;
  name: string;
  title: string;
  category: string;
}

const galleryData: GalleryItem[] = [
  { id: 1, name: "Road Safety Awareness", title: "Safe drive, stay alive", category: "Awareness" },
  { id: 2, name: "Adopt a Homeless Pet", title: "Save a life campaign art", category: "Animal Welfare" },
  { id: 3, name: "Equality and Diversity", title: "A message made by students", category: "Awareness" },
  { id: 4, name: "Educate Your Child", title: "Campaign mosaic by students", category: "Education" },
  { id: 5, name: "Our Green Earth", title: "Children with their Earth artwork", category: "Environment" },
  { id: 6, name: "Campus Awareness Rally", title: "Students gathered with banners", category: "Awareness" },
  { id: 7, name: "Nature Painting Banner", title: "A long hand-painted wildlife banner", category: "Environment" },
  { id: 8, name: "Awareness Seminars", title: "Students at a campus session", category: "Awareness" },
  { id: 9, name: "National Day Parade", title: "Cadets honoured at the parade", category: "Service" },
];

// Assign a height class to each card for varied masonry effect — cycles through 4 sizes
const heightClasses = [
  "h-48",   // short
  "h-64",   // medium-short
  "h-80",   // medium-tall
  "h-56",   // medium
];

function getHeightClass(index: number): string {
  const pattern = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 1, 0, 3, 1, 2, 0];
  return heightClasses[pattern[index % pattern.length]];
}

export default function CommunityGallery() {
  return (
    <Band id="community-gallery" ribbons={false}>
      <StageArt kind="star" className="aw-float left-[2%] top-[14%] w-14 h-14" delay="0s" />
      <StageArt kind="tree" className="sg-swing left-[2%] top-[60%] w-14 h-14" delay="-1s" />
      <StageArt kind="lotus" className="sg-bob right-[2%] top-[14%] w-14 h-14" delay="-0.6s" />
      <StageArt kind="badge" className="aw-float right-[2%] top-[60%] w-14 h-14" delay="-1.8s" />
      <div className="site-container">
      <div className="relative text-center max-w-[52rem] mx-auto sm:px-24">
        <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
        <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
        <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-[#f0cf7a]">Community Gallery</p>
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight" style={SERIF}>Our Social Service <span className={GOLD_TEXT}>Footprints</span></h2>
        <Diamond dark />
      </div>
      <div className="mt-8 lg:mt-10" />

      {/* True Masonry Grid — CSS columns with variable image heights */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-3 gap-4">
        {galleryData.map((item, index) => (
          <div
            key={item.id}
            className="break-inside-avoid mb-4 group relative rounded-2xl overflow-hidden ring-2 ring-[#e8b531]/80 shadow-[0_0_18px_rgba(240,191,60,0.25)] hover:shadow-[0_0_28px_rgba(240,191,60,0.55)] transition-shadow duration-300 cursor-pointer"
          >
            {/* Image block */}
            <div className={`relative w-full ${getHeightClass(index)} overflow-hidden`}>
              <Image
                src={sportsImages[index % sportsImages.length]}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-in-out">
                {/* Gradient backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />

                {/* Detail content */}
                <div className="relative px-4 pt-8 pb-4 space-y-2">
                  {/* Name */}
                  <h3 className="font-heading font-black text-sm text-white leading-tight uppercase">
                    {item.name}
                  </h3>
                  {/* Title */}
                  <div className="flex items-center gap-1.5 text-[16px] text-brand-light font-bold uppercase tracking-wider font-mono">
                    <Award className="w-6 h-6 flex-shrink-0" />
                    <span>{item.title}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </Band>
  );
}
