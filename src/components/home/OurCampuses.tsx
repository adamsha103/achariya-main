import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Landmark, BookOpen, FlaskConical, Settings } from "lucide-react";
import aascImg from "@/assets/images/campus/AASC-Build.webp";
import acetImg from "@/assets/images/campus/ACET-build-2.webp";
import ssvImg from "@/assets/images/campus/ssv-build.webp";
import asmImg from "@/assets/images/campus/ASM-VL1.webp";

// A few campus photos; the full list is in the campus finder.
const CAMPUSES = [
  { img: asmImg, icon: Landmark, name: "Achariya Siksha Mandir (ASM)", city: "Villianur, Puducherry" },
  { img: ssvImg, icon: BookOpen, name: "SSV School", city: "Villianur, Puducherry" },
  { img: aascImg, icon: FlaskConical, name: "Achariya Arts and Science College", city: "Villianur, Puducherry" },
  { img: acetImg, icon: Settings, name: "Achariya College of Engineering & Technology", city: "Villianur, Puducherry" },
];

export default function OurCampuses() {
  return (
    <section className="relative overflow-hidden pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#14183a]">Green, Safe &amp; World-Class</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className="mt-3 font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#14183a]">
            <span>
              Our <span className="text-brand-red">Campuses</span>
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700">
            A glimpse of Achariya campuses across Puducherry, Chennai and Tamil Nadu.
          </p>
        </div>

        {/* Campus cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {CAMPUSES.map((c) => (
            <div
              key={c.name}
              className="group flex flex-col rounded-3xl bg-white overflow-hidden border border-slate-100 shadow-[0_18px_40px_-22px_rgba(120,0,8,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-22px_rgba(120,0,8,0.5)]"
            >
              {/* Photo with a gold curved bottom edge */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.img}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <svg className="oc-curve absolute inset-x-0 bottom-0 w-full h-8" viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 10C80 30 220 30 300 10V32H0Z" fill="#fad000" />
                  <path d="M0 18C80 36 220 36 300 18V32H0Z" fill="#ffffff" />
                </svg>
              </div>

              {/* Body */}
              <div className="relative -mt-0.5 bg-white flex-1 flex flex-col items-center text-center px-5 pb-6 pt-10">
                <span className="oc-medal absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-brand-red text-white flex items-center justify-center ring-4 ring-white shadow-lg shadow-red-900/30 transition-transform duration-300 group-hover:scale-110">
                  <c.icon size={24} />
                </span>
                <h3 className="font-heading font-black text-[#14183a] text-lg leading-snug">{c.name}</h3>
                <p className="mt-2 mb-5 flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin size={15} className="text-brand-red shrink-0" /> {c.city}
                </p>
                <Link
                  href="/#find-campuses"
                  className="mt-auto inline-flex items-center gap-2 rounded-full bg-rose-50 hover:bg-brand-red text-brand-red hover:text-white font-bold text-sm px-5 py-2.5 transition-colors"
                >
                  Explore Campus <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/#find-campuses"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm sm:text-base px-8 py-3.5 shadow-lg shadow-red-900/30 transition-colors"
          >
            View All Campuses <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
