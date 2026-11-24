"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { awardsList } from "@/data/awardsData";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// A lit gallery wall: the centre frame stands forward under a spotlight, the side frames
// turn inward in 3D, all stand on a polished gold shelf with a soft reflection. It autoplays
// (with a progress line), pauses on hover, and the centre frame opens full size.
const ITEMS = awardsList.map((a) => a.img);
const N = ITEMS.length;
const PER_PAGE = 5;
const PAGES = Math.ceil(N / PER_PAGE);
const DELAY = 3500;

const offsetOf = (i: number, active: number) => {
  let o = (i - active) % N;
  if (o > N / 2) o -= N;
  if (o < -N / 2) o += N;
  return o;
};
const pad = (n: number) => String(n).padStart(2, "0");

export default function CertificatesGallery() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion() ?? false;

  const go = useCallback((i: number) => setActive(((i % N) + N) % N), []);

  useEffect(() => {
    if (paused || open !== null || reduced) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % N), DELAY);
    return () => window.clearTimeout(id);
  }, [active, paused, open, reduced]);

  // Keyboard control for the full-size view
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % N));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + N) % N));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c7343a,#98141a_60%,#6e0b10)] text-white shadow-[0_10px_20px_-8px_rgba(122,15,20,0.9)] ring-2 ring-[#f0cf7a] transition-transform hover:scale-110";

  return (
    <section className="relative isolate overflow-hidden py-8 lg:py-12 bg-[linear-gradient(180deg,#fdf9f1_0%,#fbf3e4_55%,#f5e8cf_100%)]">
      <FlowArt id="gallery-flow" lines={false} className="-z-10" />
      {/* Animated gold medals down both sides, as on the Academics pages */}
      <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
      <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
      <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
      {/* Satin folds */}
      <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="cg-silk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 150C320 70 560 240 860 160S1280 60 1440 120" fill="none" stroke="url(#cg-silk)" strokeWidth="22" opacity="0.7" />
        <path d="M0 520C340 450 600 580 900 500S1290 420 1440 470" fill="none" stroke="url(#cg-silk)" strokeWidth="10" opacity="0.8" />
      </svg>
      {/* Faded laurels at the sides */}
      <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="hidden lg:block pointer-events-none absolute left-[3%] top-1/2 -translate-y-1/2 w-40 h-auto opacity-25" aria-hidden="true" />
      <Image src="/images/rankings/laurel-left-v2.webp" alt="" width={246} height={342} className="hidden lg:block pointer-events-none absolute right-[3%] top-1/2 -translate-y-1/2 w-40 h-auto opacity-25 -scale-x-100" aria-hidden="true" />

      <div className="relative site-container">
        <div className="text-center">
          <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#b8862a]">
            <span className="h-px w-8 sm:w-12 bg-[#c9962c]" aria-hidden="true" />
            Gallery of Honours
            <span className="h-px w-8 sm:w-12 bg-[#c9962c]" aria-hidden="true" />
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase tracking-wide text-[#98141a]" style={{ fontFamily: "var(--font-founder), serif" }}>
            Certificates &amp; Awards
          </h2>
          <p className="mt-3 text-sm sm:text-lg text-[#2a2f4f]">A glimpse of our prestigious recognitions and official certifications.</p>
        </div>

        <div
          className="relative mt-6 sm:mt-8 h-[330px] sm:h-[370px] lg:h-[410px] [perspective:1400px] [--step:150px] sm:[--step:180px] lg:[--step:215px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Spotlight from above onto the centre frame */}
          <span className="pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2 w-[340px] sm:w-[440px] h-[330px] sm:h-[380px] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)] [mask-image:linear-gradient(180deg,transparent_0%,#000_35%,#000_70%,transparent_100%)] bg-[linear-gradient(180deg,rgba(255,236,170,0.55)_0%,rgba(255,236,170,0.15)_60%,transparent_100%)] blur-[2px]" aria-hidden="true" />
          <span className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(242,207,99,0.38)_0%,transparent_65%)]" aria-hidden="true" />

          {/* Polished gold shelf the frames stand on */}
          <span className="pointer-events-none absolute left-[6%] right-[6%] top-[76%] h-[3px] rounded-full bg-[linear-gradient(90deg,transparent,#c9962c_15%,#fff0a8_50%,#c9962c_85%,transparent)] shadow-[0_6px_14px_rgba(150,95,0,0.35)]" aria-hidden="true" />
          <span className="pointer-events-none absolute left-1/2 top-[76%] -translate-x-1/2 w-[70%] h-16 bg-[radial-gradient(ellipse_at_top,rgba(150,95,0,0.18)_0%,transparent_70%)]" aria-hidden="true" />

          <button type="button" onClick={() => go(active - 1)} aria-label="Previous certificate" className={`${arrow} left-0 lg:left-6`}>
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>

          {ITEMS.map((img, i) => {
            const o = offsetOf(i, active);
            const d = Math.abs(o);
            const hidden = d > 2;
            const scale = o === 0 ? 1.22 : d === 1 ? 0.92 : 0.78;
            const rotate = o === 0 ? 0 : o < 0 ? 22 : -22;
            return (
              <button
                key={i}
                type="button"
                tabIndex={hidden ? -1 : 0}
                aria-hidden={hidden}
                onClick={() => (o === 0 ? setOpen(i) : go(i))}
                aria-label={o === 0 ? `Open certificate ${i + 1} full size` : `Show certificate ${i + 1}`}
                className={`group absolute left-1/2 top-[76%] w-32 sm:w-36 lg:w-40 aspect-[370/500] origin-bottom transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${hidden ? "pointer-events-none" : ""} ${d > 1 ? "max-sm:pointer-events-none max-sm:!opacity-0" : ""}`}
                style={{
                  transform: `translate(calc(-50% + ${o} * var(--step)), -100%) rotateY(${rotate}deg) scale(${scale})`,
                  opacity: hidden ? 0 : d === 2 ? 0.6 : d === 1 ? 0.92 : 1,
                  zIndex: 20 - d,
                  filter: d === 0 ? "none" : `saturate(${d === 1 ? 0.9 : 0.75})`,
                }}
              >
                {/* The source images are square with white margins; crop to the frame itself, reflected on the shelf */}
                <span
                  className={`absolute inset-0 overflow-hidden rounded-[3px] [-webkit-box-reflect:below_4px_linear-gradient(transparent_72%,rgba(255,255,255,0.28))] transition-shadow duration-700 ${
                    o === 0 ? "shadow-[0_30px_44px_-16px_rgba(80,40,0,0.7),0_0_0_3px_rgba(255,240,168,0.55)]" : "shadow-[0_16px_26px_-14px_rgba(80,40,0,0.55)]"
                  }`}
                >
                  <Image src={img} alt={`ACHARIYA award certificate ${i + 1}`} width={500} height={500} sizes="(max-width: 640px) 220px, 300px" className="absolute top-0 h-full w-auto max-w-none" style={{ left: "-17.3%" }} />
                  {/* Glass glint sweeping across the centre frame */}
                  {o === 0 && <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden="true" />}
                </span>
                {o === 0 && (
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#14183a]/80 text-[#f6c945] backdrop-blur-sm ring-1 ring-[#f6c945]/60">
                      <ZoomIn size={20} />
                    </span>
                  </span>
                )}
              </button>
            );
          })}

          <button type="button" onClick={() => go(active + 1)} aria-label="Next certificate" className={`${arrow} right-0 lg:right-6`}>
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>
        </div>

        {/* Counter, autoplay progress and page dots */}
        <div className="-mt-2 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="font-bold text-2xl sm:text-3xl text-[#98141a] lining-nums" style={{ fontFamily: "var(--font-founder), serif" }}>{pad(active + 1)}</span>
            <span className="relative block w-32 sm:w-48 h-[3px] rounded-full bg-[#e6d6b4] overflow-hidden">
              <span
                key={`${active}-${paused}-${open}`}
                className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#c9962c,#f2cf63,#98141a)]"
                style={{ width: paused || open !== null || reduced ? `${((active + 1) / N) * 100}%` : undefined, animation: paused || open !== null || reduced ? undefined : `cg-progress ${DELAY}ms linear forwards` }}
              />
            </span>
            <span className="font-semibold text-base sm:text-lg text-slate-500 lining-nums">{pad(N)}</span>
          </div>
          <div className="flex justify-center items-center gap-2.5">
            {Array.from({ length: PAGES }, (_, p) => {
              const on = Math.floor(active / PER_PAGE) === p;
              return (
                <button key={p} type="button" onClick={() => go(p * PER_PAGE)} aria-label={`Show certificates ${p * PER_PAGE + 1} to ${Math.min(N, (p + 1) * PER_PAGE)}`} className={`h-2.5 rounded-full transition-all ${on ? "w-8 bg-[#98141a]" : "w-2.5 bg-[#cfc6b3] hover:bg-[#a09886]"}`} />
              );
            })}
          </div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-[#e3c27a] px-4 py-1.5 text-xs sm:text-sm text-slate-600">
            <ZoomIn size={15} className="text-[#98141a]" aria-hidden="true" /> Click the centre certificate to view it full size
          </p>
        </div>
      </div>
      <style>{`@keyframes cg-progress { from { width: 0 } to { width: 100% } }`}</style>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`Certificate ${open + 1}`} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0e26]/85 backdrop-blur-sm p-4" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-xl aspect-square max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={ITEMS[open]} alt={`ACHARIYA award certificate ${open + 1}`} fill sizes="600px" className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
          </div>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">{pad(open + 1)} / {pad(N)}</span>
          <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-full bg-white text-[#14183a] shadow-lg">
            <X size={22} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + N) % N); }} aria-label="Previous certificate" className={`${arrow} left-4`}>
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % N); }} aria-label="Next certificate" className={`${arrow} right-4`}>
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </section>
  );
}
