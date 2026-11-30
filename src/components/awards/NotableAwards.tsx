"use client";

import Image from "@/components/ui/SmartImage";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

// Highlights taken from the ACHARIYA core content, "3. Awards & Honours"
const THENGAITHITTU = "ACHARIYA Bala Siksha Mandir, Thengaithittu";
const ITEMS = [
  { title: "International School Award", by: "British Council, 2019–22" },
  { title: "RIDS 2026–29", by: `Recognition of International Dimension in Schools, British Council · ${THENGAITHITTU}` },
  { title: "NABET Accreditation", by: `National Accreditation Board for Education and Training · ${THENGAITHITTU}` },
  { title: "5-Star Rating", by: `Swachh Evam Harit Vidyalaya 2025–26 · ${THENGAITHITTU}` },
  { title: "JEE Main 2026, Phase 1", by: `99.34, 98.90 and 98.42 percentile · ${THENGAITHITTU}` },
  { title: "India's Best Schools", by: "Careers 360, 2024" },
  { title: "Best School of the Year", by: "Asian Education, 2022" },
  { title: "7 Star Rated School", by: "ACHARIYA Siksha Mandir" },
];

function LaurelStar() {
  return (
    <span className="relative mx-auto flex items-center justify-center w-16 h-12" aria-hidden="true">
      <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute left-0 bottom-0 h-full w-auto" />
      <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute right-0 bottom-0 h-full w-auto -scale-x-100" />
      <Star size={20} className="relative text-[#f6c945] fill-[#f6c945] drop-shadow-[0_0_6px_rgba(246,201,69,0.6)]" />
    </span>
  );
}

export default function NotableAwards() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const n = (i + ITEMS.length) % ITEMS.length;
    setActive(n);
    const t = track.current;
    const el = t?.children[n] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, []);

  // Autoplay, paused on hover or focus and for reduced motion
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => go(active + 1), 3200);
    return () => window.clearInterval(id);
  }, [active, paused, go]);

  return (
    <section className="relative overflow-hidden py-8 lg:py-12 text-white bg-[radial-gradient(ellipse_at_50%_0%,#26307a_0%,#161d5a_50%,#0d1240_100%)]">
      <span className="pointer-events-none absolute -right-24 -top-24 w-96 h-72 rounded-full bg-[radial-gradient(ellipse,rgba(255,170,60,0.22)_0%,transparent_65%)]" aria-hidden="true" />
      {/* Gold dots rising through the section, as in the numbers band above */}
      {[4, 11, 18, 26, 34, 42, 50, 58, 66, 74, 82, 89, 96].map((x, i) => (
        <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, animationDelay: `${-i * 0.9}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
      ))}
      {/* Satin folds and gold swooshes, matching the Eight Jewels band */}
      <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="na-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#f2c14e" />
            <stop offset="1" stopColor="#f2c14e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="na-gold-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#f2c14e" />
            <stop offset="1" stopColor="#f2c14e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="na-satin" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 668C200 645 380 672 560 700H0Z" fill="url(#na-gold)" opacity="0.85" />
        <path d="M0 645C230 615 450 660 680 700" fill="none" stroke="url(#na-gold)" strokeWidth="3" />
        <path d="M1440 40C1300 0 1200 10 1080 0H1440Z" fill="url(#na-gold-r)" opacity="0.85" />
        <path d="M1440 70C1290 20 1180 30 1040 0" fill="none" stroke="url(#na-gold-r)" strokeWidth="3" />
      </svg>
      <div className="relative site-container">
        <div className="text-center">
          <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#f0cf7a]">
            <span className="h-px w-8 sm:w-12 bg-[#f0cf7a]" aria-hidden="true" />
            Our Top Recognitions
            <span className="h-px w-8 sm:w-12 bg-[#f0cf7a]" aria-hidden="true" />
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight" style={{ fontFamily: "var(--font-founder), serif" }}>
            Notable Awards &amp; Milestones
          </h2>
        </div>

        <div
          className="relative mt-10 sm:mt-12 sm:px-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous award" className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full ring-2 ring-white/70 text-white transition-colors hover:bg-white hover:text-[#161d5a]">
            <ChevronLeft size={22} />
          </button>
          <ul ref={track} className="relative flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth px-1 py-5 -my-5 [mask-image:linear-gradient(90deg,transparent_0,#000_7%,#000_93%,transparent_100%)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {ITEMS.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.title} className="snap-center shrink-0 w-[78%] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={on}
                    className={`relative h-full w-full flex flex-col items-center justify-start overflow-hidden rounded-2xl px-5 pt-7 pb-6 text-center transition-all duration-500 ${
                      on
                        ? "bg-[linear-gradient(170deg,#c0272e_0%,#8f1218_100%)] ring-2 ring-[#f0c35a] shadow-[0_0_34px_rgba(240,150,60,0.45)]"
                        : "bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.03)_100%)] ring-1 ring-white/15 hover:ring-[#e8b531]/60"
                    }`}
                  >
                    <span className="pointer-events-none absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#f0cf7a] to-transparent" aria-hidden="true" />
                    <LaurelStar />
                    <span className="mt-4 block font-bold text-lg sm:text-xl leading-snug">{item.title}</span>
                    <span className="mt-2 block text-xs sm:text-sm leading-relaxed text-white/80">{item.by}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next award" className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full ring-2 ring-white/70 text-white transition-colors hover:bg-white hover:text-[#161d5a]">
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {ITEMS.map((item, i) => (
            <button key={item.title} type="button" onClick={() => go(i)} aria-label={`Show ${item.title}`} style={{ animationDelay: `${i * 0.18}s` }} className={`na-dot relative h-2 overflow-hidden rounded-full transition-all duration-500 ${i === active ? "na-dot-on w-9 bg-white/30" : "w-2 bg-white/35 hover:bg-white/70 hover:scale-125"}`}>{i === active && <span key={active} className={`na-dot-fill absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#f6c945,#fff1a8)] ${paused ? "na-paused" : ""}`} />}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
