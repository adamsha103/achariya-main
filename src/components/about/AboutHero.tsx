import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Home, type LucideIcon } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import BannerImageSchema from "@/components/seo/BannerImageSchema";
import { assetImg } from "@/data/assetImages";

const campusPhoto = assetImg("campus/campus-golden-hour.webp");

// Leaves of the laurel: pairs placed along the curved stem (M46 146 Q4 96 34 6), tilted out from it, smaller toward the tip
const LAUREL = Array.from({ length: 7 }, (_, k) => {
  const u = 0.12 + k * 0.125;
  const x = (1 - u) ** 2 * 46 + 2 * (1 - u) * u * 4 + u * u * 34;
  const y = (1 - u) ** 2 * 146 + 2 * (1 - u) * u * 96 + u * u * 6;
  const dx = 2 * (1 - u) * (4 - 46) + 2 * u * (34 - 4);
  const dy = 2 * (1 - u) * (96 - 146) + 2 * u * (6 - 96);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const s = 1.55 - k * 0.09;
  const r = (n: number) => Math.round(n * 100) / 100; // identical on server and browser
  return [{ x: r(x), y: r(y), r: r(ang - 38), s: r(s) }, { x: r(x), y: r(y), r: r(ang + 38), s: r(s * 0.92) }];
}).flat().concat({ x: 34, y: 6, r: -80, s: 0.75 });

// Banner for the About section pages: navy on the left half with the title, the ACHARIYA campus at golden hour on the right half,
// and a maroon and gold wave along the bottom, as in the approved design.
export default function AboutHero({
  label = "About Us",
  title = "About ACHARIYA",
  subtitle = "Every child carries a unique kingdom of intelligences.",
  trail = [],
  current = "About Us",
  photo = campusPhoto,
  photoPosition = "object-[50%_35%]",
  features = [],
  decor,
  photoClassName = "",
  longTitle = false,
}: {
  decor?: ReactNode;
  photoClassName?: string;
  // A long headline (such as a blog post title): smaller, in normal case, so it fits in two or three lines
  longTitle?: boolean;
  label?: string;
  title?: string;
  subtitle?: string;
  trail?: { label: string; href: string }[];
  current?: string;
  photo?: StaticImageData | string;
  photoPosition?: string;
  features?: { icon: LucideIcon; label: string }[];
}) {
  return (
    <>
      {/* Image schema for the banner photo */}
      <BannerImageSchema src={typeof photo === "string" ? photo : photo.src} width={typeof photo === "string" ? undefined : photo.width} height={typeof photo === "string" ? undefined : photo.height} title={title} subtitle={subtitle} />
      <section className={`${pageSerif.variable} relative overflow-hidden text-white bg-[radial-gradient(ellipse_at_top_left,#2a3270_0%,#14183a_55%,#0e1130_100%)]`}>
        {/* Campus photo fading into the navy from the left */}
        <div className="absolute top-0 bottom-[26px] sm:bottom-[38px] right-0 w-full md:w-[55%] lg:w-[60%] overflow-hidden md:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.08)_10%,rgba(0,0,0,0.3)_20%,rgba(0,0,0,0.65)_30%,rgba(0,0,0,0.9)_38%,#000_45%),linear-gradient(180deg,#000_80%,transparent_100%)] md:[mask-composite:intersect]" aria-hidden="true">
          <Image src={photo} alt="" fill preload sizes="(min-width: 1024px) 60vw, (min-width: 768px) 55vw, 100vw" className={`object-cover ${photoPosition} ${photoClassName}`} />
          <span className="absolute inset-0 lg:bg-[linear-gradient(90deg,#14183a_0%,rgba(20,24,58,0.55)_18%,rgba(20,24,58,0)_40%)] md:max-lg:bg-[linear-gradient(90deg,#14183a_0%,rgba(20,24,58,0.85)_30%,rgba(20,24,58,0.68)_100%)] max-md:bg-[linear-gradient(90deg,rgba(14,17,48,0.92)_0%,rgba(20,24,58,0.7)_100%)]" />
        </div>
        {/* Optional page-specific animated layer */}
        {decor}

        {/* Gold ribbon sweeping in from the top left corner */}
        <svg viewBox="0 0 600 200" preserveAspectRatio="none" className="pointer-events-none absolute top-0 left-0 w-[60%] md:w-[36%] h-[16%] md:h-[26%]" aria-hidden="true">
          <defs>
            <linearGradient id="about-ribbon" x1="0" x2="1" y1="1" y2="0">
              <stop offset="0" stopColor="#8f6c22" />
              <stop offset="0.45" stopColor="#fbe36a" />
              <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 170C130 80 300 18 600 0H560C320 26 150 92 0 150Z" fill="url(#about-ribbon)" />
        </svg>
        {/* Gold dot grid in the top left corner */}
        <span className="pointer-events-none absolute top-3 left-5 sm:left-8 hidden sm:block w-24 h-9 bg-[radial-gradient(circle,#f2cf63_1.4px,transparent_1.8px)] bg-[length:12px_12px] opacity-70" aria-hidden="true" />

        <div className={`relative site-container ${features.length ? "min-h-[260px] sm:min-h-[340px] lg:min-h-[440px]" : "min-h-[200px] sm:min-h-[280px] lg:min-h-[380px]"} flex items-center pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-16 lg:pb-20`}>
          <div className="max-w-3xl min-w-0">
            <span className="rr-rise flex items-center gap-3 sm:pl-12 lg:pl-16 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#f2cf63]">
              {label}
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-[#f2cf63] to-transparent" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Gold laurel branch beside the title */}
              <svg viewBox="0 0 60 150" className="rr-rise hidden sm:block shrink-0 w-10 h-24 lg:w-12 lg:h-[120px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" aria-hidden="true">
                <defs>
                  <linearGradient id="about-laurel" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#fff1a0" />
                    <stop offset="0.5" stopColor="#e8b531" />
                    <stop offset="1" stopColor="#a8761c" />
                  </linearGradient>
                </defs>
                <path d="M46 146Q4 96 34 6" fill="none" stroke="url(#about-laurel)" strokeWidth="2.2" strokeLinecap="round" />
                {LAUREL.map((l, i) => (
                  <path key={i} d="M0 0C5-5.5 13-6.5 19-2.5C13 1.5 5 2 0 0Z" fill="url(#about-laurel)" transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`} />
                ))}
              </svg>
              <div className="min-w-0">
            <h1 className={`${pageSerif.className} rr-title mt-2 font-bold ${longTitle ? "text-2xl sm:text-3xl lg:text-[2.6rem] leading-snug" : "uppercase text-[1.7rem] sm:text-[2.5rem] lg:text-6xl leading-tight tracking-wide"} bg-[linear-gradient(100deg,#ffffff_0%,#ffffff_38%,#fff3c4_46%,#f0bf3c_50%,#fff3c4_54%,#ffffff_62%,#ffffff_100%)] bg-[length:250%_100%] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]`} style={{ animationDelay: "0.1s" }}>
              {title}
            </h1>
            <span className="rr-rise rr-line mt-4 block h-[2px] w-16 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c]" style={{ animationDelay: "0.25s" }} aria-hidden="true" />
            {subtitle && <p className="rr-rise mt-4 text-sm sm:text-lg text-white/90" style={{ animationDelay: "0.35s" }}>{subtitle}</p>}
            {subtitle && <span className="rr-rise mt-5 block h-[4px] w-20 sm:w-24 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c]" style={{ animationDelay: "0.4s" }} aria-hidden="true" />}
              </div>
            </div>

            {features.length > 0 && (
              <ul className="rr-rise mt-7 sm:mt-9 grid grid-cols-3 sm:flex sm:items-center sm:pl-12 lg:pl-16" style={{ animationDelay: "0.5s" }}>
                {features.map((f, i) => (
                  <li key={f.label} className={`flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-1.5 sm:pl-0 sm:pr-5 lg:pr-6 text-center sm:text-left ${i ? "border-l border-[#f2cf63]/40 sm:pl-5 lg:pl-6" : ""}`}>
                    <span className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 border-[#e8b531] bg-[#14183a]/60 text-[#f2cf63] shadow-[0_0_14px_rgba(232,181,49,0.3)]">
                      <f.icon size={22} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="sm:max-w-[7.5rem] text-[11px] sm:text-[15px] font-semibold leading-snug text-white/95">{f.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Maroon and gold wave into the page */}
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px w-full h-[46px] sm:h-[70px]" aria-hidden="true">
          <defs>
            <linearGradient id="about-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c9971c" />
              <stop offset="0.35" stopColor="#fbe36a" />
              <stop offset="0.7" stopColor="#d9a520" />
              <stop offset="1" stopColor="#fff1a0" />
            </linearGradient>
          </defs>
          <path d="M0 40C240 92 520 96 760 74C1000 52 1220 30 1440 44V100H0Z" fill="#98141a" />
          <path d="M0 54C240 104 520 106 760 84C1000 62 1220 44 1440 58V100H0Z" fill="url(#about-gold)" />
          <path d="M0 66C240 114 520 116 760 94C1000 74 1220 58 1440 70V100H0Z" fill="#fdf8ef" />
        </svg>
      </section>

      <nav aria-label="Breadcrumb" className="bg-[#fdf8ef] border-b border-[#ecdfc6]">
        <ol className="site-container flex flex-wrap items-center gap-1.5 py-3 text-xs sm:text-sm font-semibold text-[#14183a]/70">
          <li><Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#98141a]"><Home size={14} aria-hidden="true" /> Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={14} className="text-[#c9962c]" /></li>
          {trail.map((t) => (
            <li key={t.href} className="inline-flex items-center gap-1.5">
              <Link href={t.href} className="hover:text-[#98141a]">{t.label}</Link>
              <ChevronRight size={14} className="text-[#c9962c]" aria-hidden="true" />
            </li>
          ))}
          <li aria-current="page" className="text-[#98141a]">{current}</li>
        </ol>
      </nav>
    </>
  );
}
