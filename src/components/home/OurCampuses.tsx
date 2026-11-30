import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { MapPin, ArrowRight, Landmark, BookOpen, FlaskConical, Settings } from "lucide-react";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import { assetImg } from "@/data/assetImages";

const aascImg = assetImg("campus/aasc-campus.webp");
const acetImg = assetImg("campus/acet-campus.webp");
const ssvImg = assetImg("campus/ssv-campus.webp");
const asmImg = assetImg("campus/asm-campus.webp");

// A few campus photos; the full list is in the campus finder.
const CAMPUSES = [
  { img: asmImg, icon: Landmark, name: "ACHARIYA Siksha Mandir (ASM)", city: "Villianur, Puducherry" },
  { img: ssvImg, icon: BookOpen, name: "ACHARIYA Sri Sampourna Vidyalayam (SSV)", city: "Villianur, Puducherry" },
  { img: aascImg, icon: FlaskConical, name: "ACHARIYA Arts and Science College", city: "Villianur, Puducherry" },
  { img: acetImg, icon: Settings, name: "ACHARIYA College of Engineering and Technology", city: "Villianur, Puducherry" },
];

export default function OurCampuses() {
  return (
    <section className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Green, Serene &amp; World Class</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2.5 sm:mt-3 font-bold min-[400px]:text-4xl tracking-tight text-[#14183a]">
            <span>
              Our <span className="text-brand-red">Campuses</span>
            </span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-slate-700 max-w-2xl mx-auto">
            A glimpse of ACHARIYA campuses across Puducherry and Tamil Nadu &ndash; spaces designed for learning, living and leading.
          </p>
        </div>

        {/* Campus cards */}
        <div className="mt-6 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 max-sm:max-w-sm max-sm:mx-auto">
          {CAMPUSES.map((c, i) => (
            <div
              key={c.name}
              className={`ll-card group flex rounded-3xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
            >
              <div className="flex w-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)]">
                {/* Photo with a gold curved bottom edge */}
                <div className="ll-photo relative aspect-[6/5] sm:aspect-[4/3] overflow-hidden">
                  <Image
                    src={c.img}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top sm:object-center"
                  />
                  <span
                    className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                    style={{ animationDelay: `${i * 1.4}s` }}
                    aria-hidden="true"
                  />
                  <svg className="oc-curve absolute inset-x-0 bottom-0 w-full h-8" viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id={`oc-gold-${i}`} x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#b57f12" />
                        <stop offset="0.5" stopColor="#fff0a8" />
                        <stop offset="1" stopColor="#b57f12" />
                      </linearGradient>
                    </defs>
                    <path d="M0 10C80 30 220 30 300 10V32H0Z" fill={`url(#oc-gold-${i})`} />
                    <path d="M0 18C80 36 220 36 300 18V32H0Z" fill="#ffffff" />
                  </svg>
                </div>

                {/* Body */}
                <div className={`relative -mt-0.5 flex-1 flex flex-col items-center text-center px-4 sm:px-5 pb-4 sm:pb-6 pt-8 sm:pt-10 ${IVORY}`}>
                  <Medal icon={c.icon} className="oc-medal absolute -top-6 sm:-top-7 left-1/2 -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 ring-4 ring-white" iconSize={21} />
                  {/* Room for two lines, so the location and button line up on every card */}
                  <h3 className="font-heading font-black text-[#14183a] text-base sm:text-lg leading-snug sm:min-h-[2.75em] flex items-center">{c.name}</h3>
                  <span className="mt-2 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="mt-2 mb-4 sm:mt-2.5 sm:mb-5 flex items-center gap-1.5 text-[13px] sm:text-sm text-slate-600">
                    <MapPin size={15} className="text-brand-red shrink-0" /> {c.city}
                  </p>
                  <Link
                    href="/#find-campuses"
                    className="ll-cta mt-auto inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] text-white font-bold text-sm px-5 py-2.5 shadow-[0_10px_18px_-10px_rgba(120,0,8,0.8)]"
                  >
                    Explore Campus <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:mt-10 text-center">
          <Link
            href="/#find-campuses"
            className="ll-cta group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] text-white font-bold text-sm sm:text-base px-8 py-3.5 shadow-[0_12px_22px_-10px_rgba(120,0,8,0.8)]"
          >
            View All Campuses <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
