"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight, Expand } from "lucide-react";

import g0 from "@/assets/images/sports/sports-1.webp";
import g1 from "@/assets/images/sports/sports-2.webp";
import g2 from "@/assets/images/sports/sports-3.webp";
import g3 from "@/assets/images/sports/sports-4.webp";
import g4 from "@/assets/images/sports/sports-5.webp";
import g5 from "@/assets/images/sports/sports-6.webp";
import g6 from "@/assets/images/sports/sports-7.webp";
import g7 from "@/assets/images/sports/sports-8.webp";
import g8 from "@/assets/images/sports/sports-9.webp";
import g9 from "@/assets/images/sports/sports-10.webp";
import g10 from "@/assets/images/sports/sports-11.webp";
import g11 from "@/assets/images/sports/sports-12.webp";
import g12 from "@/assets/images/sports/sports-13.webp";
import g14 from "@/assets/images/sports/art-2.webp";
import g15 from "@/assets/images/sports/art-3.webp";
import g16 from "@/assets/images/sports/art-4.webp";
import g17 from "@/assets/images/sports/hp3.webp";
import g18 from "@/assets/images/sports/imp3.webp";

// Real photos from ACHARIYA campuses (same set as the Hall of Champions).
const PHOTOS: { img: StaticImageData; title: string; tag: string }[] = [
  { img: g0, title: "Annual Sports Meet – Track Events", tag: "Sports" },
  { img: g1, title: "Football Practice", tag: "Sports" },
  { img: g2, title: "Javelin Throw", tag: "Sports" },
  { img: g3, title: "High Jump", tag: "Sports" },
  { img: g4, title: "Kho-Kho Match", tag: "Sports" },
  { img: g5, title: "Karate Brick-Breaking Demo", tag: "Martial Arts" },
  { img: g6, title: "Roller Skating", tag: "Sports" },
  { img: g7, title: "Sports Day Fun Races", tag: "Sports" },
  { img: g8, title: "Hockey Training", tag: "Sports" },
  { img: g9, title: "Karate Sparring", tag: "Martial Arts" },
  { img: g10, title: "Boxing Practice", tag: "Martial Arts" },
  { img: g11, title: "Archery", tag: "Sports" },
  { img: g12, title: "Table Tennis", tag: "Sports" },
  { img: g14, title: "Mallakhamb", tag: "5 Arts" },
  { img: g15, title: "Yoga Session", tag: "5 Arts" },
  { img: g16, title: "Silambam", tag: "5 Arts" },
  { img: g17, title: "Inter-School Basketball", tag: "Sports" },
  { img: g18, title: "Blindfold Chess", tag: "5 Arts" },
];

// Three rows of 6 different photos; each photo is used in one row only.
const ROWS = [
  [0, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17],
];

export default function EventGallery() {
  const events = PHOTOS;
  const [open, setOpen] = useState<number | null>(null);


  // Lightbox keyboard controls
  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % events.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + events.length) % events.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, events.length]);

  const current = open === null ? null : events[open];

  return (
    <section className="pt-5 pb-8 sm:pt-6 sm:pb-14 bg-[linear-gradient(180deg,#ffffff_0%,#fff6f4_100%)] overflow-hidden">
      <div className="site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-20 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Life on Campus</span>
            <span className="h-[2px] w-10 sm:w-20 rounded-full bg-brand-red" />
          </div>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 inline-flex items-start gap-2 font-heading font-black uppercase min-[400px]:text-4xl tracking-tight text-[#14183a]">
            <span>
              Event{" "}
              <span className="relative inline-block text-brand-red">
                Gallery
              </span>
            </span>
          </h2>
          <p className="mt-2.5 sm:mt-4 text-[13.5px] sm:text-base text-slate-700 max-w-2xl mx-auto">
            Real moments of energy, focus and celebration &ndash; sports, martial arts and the 5 Arts across ACHARIYA campuses.
          </p>
        </div>
      </div>

      {/* Three photo rows scrolling in alternate directions (pause on hover) */}
      <div className="mt-6 sm:mt-10 space-y-2.5 sm:space-y-4">
        {ROWS.map((row, r) => (
          <div key={r} className="eg-row group/row overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <div className={`eg-track flex w-max gap-2.5 sm:gap-4 ${r % 2 ? "eg-right" : "eg-left"}`}>
              {[...row, ...row].map((i, k) => {
                const ev = events[i];
                return (
                  <button
                    key={`${i}-${k}`}
                    type="button"
                    onClick={() => setOpen(i)}
                    tabIndex={k >= row.length ? -1 : 0}
                    aria-hidden={k >= row.length}
                    aria-label={`Open photo: ${ev.title}`}
                    className="group relative shrink-0 w-44 min-[400px]:w-52 sm:w-72 lg:w-80 aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl text-left cursor-pointer shadow-[0_10px_30px_-16px_rgba(120,0,8,0.4)]"
                  >
                    <Image src={ev.img} alt={ev.title} fill sizes="320px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-brand-red flex items-center justify-center opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                      <Expand size={15} />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 text-white">
                      <span className="block font-heading font-black leading-snug text-[13px] sm:text-base">{ev.title}</span>
                      <span className="mt-0.5 block text-xs text-white/80">{ev.tag}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="site-container">
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href="/trending-achariya/activities"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark text-white font-bold text-[13px] sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 transition-colors"
          >
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90">
          <div className="absolute inset-0" onClick={() => setOpen(null)} />
          <figure className="campus-popup relative w-full max-w-4xl">
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden bg-black">
              <Image src={current.img} alt={current.title} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-white text-center">
              <span className="block font-heading font-black text-lg">{current.title}</span>
              <span className="text-sm text-white/70">
                {current.tag} · {open! + 1} of {events.length}
              </span>
            </figcaption>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute -top-2 -right-2 sm:top-3 sm:right-3 w-10 h-10 rounded-full bg-white text-[#14183a] hover:bg-brand-red hover:text-white flex items-center justify-center cursor-pointer transition-colors">
              <X size={20} />
            </button>
            <button type="button" onClick={() => setOpen((open! - 1 + events.length) % events.length)} aria-label="Previous photo" className="absolute left-2 top-[40%] w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#14183a] flex items-center justify-center cursor-pointer">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => setOpen((open! + 1) % events.length)} aria-label="Next photo" className="absolute right-2 top-[40%] w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#14183a] flex items-center justify-center cursor-pointer">
              <ChevronRight size={22} />
            </button>
          </figure>
        </div>
      )}
    </section>
  );
}
