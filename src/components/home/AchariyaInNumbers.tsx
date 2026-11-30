"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Scale, School, Presentation, GraduationCap, Users, Landmark } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { assetImg } from "@/data/assetImages";

const campusPhoto = assetImg("campus/achariya-in-numbers.webp");

// Campus photos that slide across behind the stat cards
const SLIDES = [
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033423/banner-colleges_twwm9u.webp", position: "object-top lg:object-[50%_-60px]" },
  { src: campusPhoto, position: "object-[50%_30%] lg:object-[50%_78%]" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021572/numbers-campus-b_dp6kvh.webp", position: "object-top" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021571/numbers-campus-a_g3imxs.webp", position: "object-top lg:object-[50%_-50px]" },
];

// Edit the figures here. `end` is the number that counts up; prefix/suffix wrap it.
// TODO: confirm the student–teacher ratio and alumni count with ACHARIYA before launch.
const NUMBERS = [
  { icon: Scale, prefix: "", end: 20, suffix: ":1", label: "20 Students to 1 Teacher", note: "Intention and attention for every child" },
  { icon: School, prefix: "", end: 43, suffix: "", label: "Schools", note: "Across South India" },
  { icon: Landmark, prefix: "", end: 3, suffix: "", label: "Colleges", note: "Arts & Science, Engineering and Hotel Management" },
  { icon: Presentation, prefix: "", end: 1000, suffix: "+", label: "Faculty", note: "Mentors who empower, enliven and enrich" },
  { icon: Users, prefix: "", end: 12000, suffix: "+", label: "Students", note: "From Montessori to college" },
  { icon: GraduationCap, prefix: "", end: 50000, suffix: "+", label: "Alumni", note: "ICONs excelling across the world" },
];

const DURATION = 1800;

// The photo fades softly into the white page at its top edge
const EDGE_MASK_IMAGE = "linear-gradient(180deg, transparent 0%, #000 7%)";
const EDGE_MASK = { maskImage: EDGE_MASK_IMAGE, WebkitMaskImage: EDGE_MASK_IMAGE };

export function CountUp({ end, start }: { end: number; start: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      setValue(Math.round(end * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, start]);

  return <>{value.toLocaleString("en-IN")}</>;
}

// Small gold laurel branch; flip it for the other side
function LaurelBranch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 40" className={className} fill="currentColor" aria-hidden="true">
      <path d="M22 39C12 34 8 22 12 4" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" />
      <ellipse cx="13" cy="4" rx="2.600" ry="5" transform="rotate(12 13 4)" />
      <ellipse cx="6" cy="10" rx="2.600" ry="5.500" transform="rotate(-24 6 10)" />
      <ellipse cx="17" cy="13" rx="2.400" ry="5" transform="rotate(32 17 13)" />
      <ellipse cx="5" cy="20" rx="2.600" ry="5.500" transform="rotate(-38 5 20)" />
      <ellipse cx="18" cy="23" rx="2.400" ry="5" transform="rotate(48 18 23)" />
      <ellipse cx="9" cy="30" rx="2.600" ry="5.500" transform="rotate(-56 9 30)" />
    </svg>
  );
}

export default function AchariyaInNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [slide, setSlide] = useState(0);
  const [animate, setAnimate] = useState(true);

  // Move to the next campus photo every few seconds, always in the same direction
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setSlide((s) => {
        // If the browser skipped the jump back (for example in a background tab), restart from the first photo
        if (s >= SLIDES.length) {
          setAnimate(false);
          return 0;
        }
        setAnimate(true);
        return s + 1;
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // Start counting the first time the grid scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden pt-6 lg:pt-8 pb-8 lg:pb-12 bg-white">
      {/* Campus photos below the heading, sliding across on their own and fading softly into the white page at the top and bottom */}
      <div className="absolute inset-x-0 top-[245px] sm:top-[220px] lg:top-[226px] h-[280px] sm:h-[400px] lg:h-[540px] overflow-hidden" style={EDGE_MASK} aria-hidden="true">
        <div
          className={`flex h-full ${animate ? "transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)]" : ""}`}
          style={{ transform: `translateX(-${slide * 100}%)` }}
          onTransitionEnd={() => {
            // Reached the copy of the first photo: jump back to the real first photo without animating
            if (slide === SLIDES.length) {
              setAnimate(false);
              setSlide(0);
            }
          }}
        >
          {[...SLIDES, SLIDES[0]].map((s, i) => (
            <div key={i} className="relative h-full w-full shrink-0">
              <Image src={s.src} alt="" fill sizes="100vw" className={`object-cover ${s.position}`} />
            </div>
          ))}
        </div>
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_80%,#ffffff_100%)]" />
      </div>

      {/* Gold ribbons sweeping behind the cards */}
      <svg className="hidden xl:block pointer-events-none absolute inset-x-0 bottom-[8%] w-full h-[38%]" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="numbers-ribbon" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f4c430" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#fff3b0" stopOpacity="0.2" />
            <stop offset="1" stopColor="#f4c430" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d="M0 40C240 70 420 180 720 210S1200 110 1440 30V70C1200 150 980 262 720 250S240 110 0 84Z" fill="url(#numbers-ribbon)" />
      </svg>

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2.5 text-[#c9971c]">
            <LaurelBranch className="w-5 h-7 sm:w-6 sm:h-8" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">25+ Years of World Class Education</span>
            <LaurelBranch className="w-5 h-7 sm:w-6 sm:h-8 -scale-x-100" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2 font-bold tracking-tight text-[#14183a]`}>
            ACHARIYA <span className={`${pageSerif.className} text-brand-red`}>in Numbers</span>
          </h2>
          <div className="mt-2 flex items-center justify-center gap-2 text-[#c9971c]" aria-hidden="true">
            <span className="h-[2px] w-14 sm:w-28 bg-gradient-to-r from-transparent to-[#c9971c]" />
            <GraduationCap size={24} strokeWidth={2} />
            <span className="h-[2px] w-14 sm:w-28 bg-gradient-to-l from-transparent to-[#c9971c]" />
          </div>
          <p className="mt-2 text-sm sm:text-base font-semibold text-[#14183a] max-w-2xl mx-auto">
            One vision. 43 schools. 3 college streams. One ACHARIYA family across Puducherry and Tamil Nadu.
          </p>
        </div>

        {/* Stat cards: the icon tile sits on the top edge of each card */}
        <div ref={ref} data-no-reveal className="mt-[285px] sm:mt-[340px] lg:mt-[410px] flex flex-wrap justify-center gap-x-3 sm:gap-x-5 gap-y-9 sm:gap-y-12">
          {NUMBERS.map((n, i) => (
            <div
              key={n.label}
              style={{ transitionDelay: `${i * 110}ms` }}
              className={`transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-90"} w-[calc(50%-6px)] sm:w-[calc((100%-40px)/3)] xl:w-[calc((100%-100px)/6)]`}
            >
            <div className="group relative h-full flex flex-col items-center text-center rounded-2xl sm:rounded-3xl bg-white ring-2 ring-[#ecc873] px-2.5 sm:px-3 md:px-5 xl:px-3 2xl:px-5 pt-8 sm:pt-10 pb-3 sm:pb-4 shadow-[0_22px_44px_-22px_rgba(122,15,20,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-gold hover:shadow-[0_30px_54px_-22px_rgba(122,15,20,0.65)]">
              {/* Band of light once the number has finished counting */}
              {inView && (
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl sm:rounded-3xl" aria-hidden="true">
                  <span className="num-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#ffe28a]/80 to-transparent" style={{ animationDelay: `${DURATION + i * 220}ms` }} />
                </span>
              )}
              {/* Icon tile */}
              <span className="absolute -top-6 sm:-top-7 left-1/2 -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[linear-gradient(140deg,#b3262c_0%,#98141a_55%,#6d0d12_100%)] ring-[3px] ring-[#ecc873] text-white flex items-center justify-center shadow-lg shadow-red-900/40 transition-transform duration-500 group-hover:scale-110 num-bob" style={{ animationDelay: `${i * -0.6}s` }}>
                <span className="num-ring absolute inset-0 rounded-xl sm:rounded-2xl" style={{ animationDelay: `${i * 0.5}s` }} aria-hidden="true" />
                <n.icon className="relative w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-700 group-hover:rotate-[360deg]" strokeWidth={1.8} />
              </span>

              {/* Number */}
              <div className={`${pageSerif.className} lining-nums mt-1 font-bold text-[1.6rem] sm:text-[1.9rem] md:text-[2.4rem] xl:text-[1.9rem] 2xl:text-[2.4rem] leading-none tabular-nums text-brand-red`}>
                {n.prefix}
                <CountUp end={n.end} start={inView} />
                {n.suffix}
              </div>
              <span className="mt-2 h-[3px] w-7 sm:w-8 rounded-full bg-brand-gold transition-all duration-500 group-hover:w-14" />

              <div className="mt-2 sm:mt-3 font-heading font-black text-[#14183a] text-[13px] sm:text-base leading-snug">{n.label}</div>
              <div className="mt-0.5 sm:mt-1 text-[13px] sm:text-sm text-slate-600 leading-snug">{n.note}</div>
              {/* The alumni card opens the Alumni page */}
              {n.label === "Alumni" && (
                <Link href="/alumni" className="absolute inset-0 rounded-2xl sm:rounded-3xl" aria-label="Meet our alumni" />
              )}

              <span className="mt-2 sm:mt-2.5 flex items-center gap-1 text-[#d9ae4a]" aria-hidden="true">
                <LaurelBranch className="w-3 h-4 sm:w-3.5 sm:h-5 rotate-[55deg]" />
                <LaurelBranch className="w-3 h-4 sm:w-3.5 sm:h-5 -scale-x-100 -rotate-[55deg]" />
              </span>
            </div>
            </div>
          ))}
        </div>
      </div>

      {/* Red and gold waves rising at both ends of the bottom edge */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 38C240 74 470 112 760 120H0Z" fill="#fad000" />
        <path d="M1440 18C1220 78 1000 112 680 120H1440Z" fill="#fad000" />
        <path d="M0 58C240 92 470 116 760 120H0Z" fill="#98141a" />
        <path d="M1440 38C1220 92 1000 116 680 120H1440Z" fill="#98141a" />
      </svg>
    </section>
  );
}
