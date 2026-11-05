"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Scale, School, Presentation, GraduationCap, Users } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import campusPhoto from "@/assets/images/campus/ASM-VL1.webp";

// Edit the figures here. `end` is the number that counts up; prefix/suffix wrap it.
// TODO: confirm the student–teacher ratio and alumni count with Achariya before launch.
const NUMBERS = [
  { icon: Scale, prefix: "", end: 20, suffix: ":1", label: "20 Students to 1 Teacher", note: "Personal attention in every class" },
  { icon: School, prefix: "", end: 43, suffix: "", label: "Schools", note: "Plus 3 college streams" },
  { icon: Presentation, prefix: "", end: 1000, suffix: "+", label: "Faculty", note: "Trained, dedicated educators" },
  { icon: Users, prefix: "", end: 12000, suffix: "+", label: "Students", note: "Pre-Mont to college" },
  { icon: GraduationCap, prefix: "", end: 50000, suffix: "+", label: "Alumni", note: "Excelling across the world" },
];

const DURATION = 1800;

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
    <section className="relative overflow-hidden pt-5 sm:pt-6 pb-20 sm:pb-28 bg-white">
      {/* Campus photo behind the heading and the top of the cards, fading to white at both ends */}
      <div className="absolute inset-x-0 top-0 h-[340px] sm:h-[420px] lg:h-[72%]" aria-hidden="true">
        <Image src={campusPhoto} alt="" fill sizes="100vw" className="object-cover object-[50%_42%]" />
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_100%_62%_at_50%_26%,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.86)_60%,rgba(255,255,255,0)_100%),linear-gradient(180deg,rgba(255,255,255,0)_72%,#ffffff_100%)] lg:bg-[radial-gradient(ellipse_62%_46%_at_50%_16%,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.72)_55%,rgba(255,255,255,0)_100%),linear-gradient(180deg,rgba(255,255,255,0)_72%,#ffffff_100%)]" />
      </div>

      {/* Gold ribbons sweeping behind the cards */}
      <svg className="hidden xl:block pointer-events-none absolute inset-x-0 bottom-[10%] w-full h-[42%]" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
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
            <span className="text-[11px] sm:text-sm font-bold uppercase tracking-[0.18em] text-[#14183a]">25+ Years in Education</span>
            <LaurelBranch className="w-5 h-7 sm:w-6 sm:h-8 -scale-x-100" />
          </div>
          <h2 className={`${pageSerif.className} mt-2 font-bold uppercase text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tight text-[#14183a]`}>
            Achariya <span className={`${pageSerif.className} text-brand-red`}>in Numbers</span>
          </h2>
          <div className="mt-2 flex items-center justify-center gap-2 text-[#c9971c]" aria-hidden="true">
            <span className="h-[2px] w-14 sm:w-28 bg-gradient-to-r from-transparent to-[#c9971c]" />
            <GraduationCap size={24} strokeWidth={2} />
            <span className="h-[2px] w-14 sm:w-28 bg-gradient-to-l from-transparent to-[#c9971c]" />
          </div>
          <p className="mt-2 text-sm sm:text-base font-semibold text-[#14183a] max-w-2xl mx-auto">
            One group, 43 schools and 3 college streams across Puducherry, Chennai and Tamil Nadu.
          </p>
        </div>

        {/* Stat cards: the icon tile sits on the top edge of each card */}
        <div ref={ref} data-no-reveal className="mt-14 lg:mt-72 grid grid-cols-2 md:grid-cols-6 xl:grid-cols-5 gap-x-3 sm:gap-x-5 gap-y-12">
          {NUMBERS.map((n, i) => (
            <div
              key={n.label}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${
                i < 3 ? "md:col-span-2" : "md:col-span-3"
              } xl:col-span-1 ${i === NUMBERS.length - 1 ? "max-md:col-span-2" : ""}`}
            >
            <div className="group relative h-full flex flex-col items-center text-center rounded-3xl bg-white ring-2 ring-[#ecc873] px-3 sm:px-5 pt-11 pb-4 shadow-[0_22px_44px_-22px_rgba(122,15,20,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-gold hover:shadow-[0_30px_54px_-22px_rgba(122,15,20,0.65)]">
              {/* Band of light once the number has finished counting */}
              {inView && (
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
                  <span className="num-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#ffe28a]/80 to-transparent" style={{ animationDelay: `${DURATION + i * 220}ms` }} />
                </span>
              )}
              {/* Icon tile */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-[linear-gradient(140deg,#b3262c_0%,#98141a_55%,#6d0d12_100%)] ring-[3px] ring-[#ecc873] text-white flex items-center justify-center shadow-lg shadow-red-900/40 transition-transform duration-500 group-hover:scale-110">
                <n.icon size={30} strokeWidth={1.8} />
              </span>

              {/* Number */}
              <div className={`${pageSerif.className} lining-nums mt-1 font-bold text-[2rem] sm:text-[2.7rem] leading-none tabular-nums text-brand-red`}>
                {n.prefix}
                <CountUp end={n.end} start={inView} />
                {n.suffix}
              </div>
              <span className="mt-2.5 h-[3px] w-8 rounded-full bg-brand-gold transition-all duration-500 group-hover:w-14" />

              <div className="mt-3 font-heading font-black text-[#14183a] text-sm sm:text-base leading-snug">{n.label}</div>
              <div className="mt-1 text-[11px] sm:text-xs text-slate-600 leading-snug">{n.note}</div>

              <span className="mt-2.5 flex items-center gap-1 text-[#d9ae4a]" aria-hidden="true">
                <LaurelBranch className="w-3.5 h-5 rotate-[55deg]" />
                <LaurelBranch className="w-3.5 h-5 -scale-x-100 -rotate-[55deg]" />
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
