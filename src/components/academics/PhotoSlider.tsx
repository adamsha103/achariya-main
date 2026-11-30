"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SmartImage";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL_MS = 5000;

// Crossfading photos that advance on their own, and wait while hovered or focused
export default function PhotoSlider({ slides, tone = "navy" }: { slides: { src: string; alt: string }[]; tone?: "navy" | "red" }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((a) => (a + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (step: number) => setActive((a) => (a + step + slides.length) % slides.length);
  const arrow =
    tone === "red"
      ? "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_30%,#c7343a,#98141a_60%,#6e0b10)] ring-2 ring-white text-white shadow-[0_8px_18px_-6px_rgba(110,11,16,0.8)] flex items-center justify-center transition-transform duration-300 hover:scale-110 cursor-pointer"
      : "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#14183a]/80 ring-1 ring-[#f0cf7a] text-[#f0cf7a] flex items-center justify-center transition-colors duration-300 hover:bg-[#98141a] cursor-pointer";

  return (
    <div
      className="rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1rem-1.5px)] bg-[#14183a]">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={i === active ? s.alt : ""}
            fill
            preload={i === 0}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${arrow} left-3`}>
          <ChevronLeft size={20} />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${arrow} right-3`}>
          <ChevronRight size={20} />
        </button>
        <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
          <div className="flex items-center gap-1 rounded-full bg-[#14183a]/70 px-2 py-1">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${slides.length}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className="w-6 h-6 flex items-center justify-center cursor-pointer"
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? "w-5 bg-[#f0cf7a]" : "w-2 bg-white/70"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
