"use client";

import { useEffect, useRef, useState } from "react";
import { CountUp } from "../home/AchariyaInNumbers";

const ACHIEVEMENTS = [
  { end: 600, label: "World Records" },
  { end: 300, label: "National Championships" },
  { end: 1000, label: "State-level Titles" },
];

// Counters animate the first time they scroll into view.
export default function AchievementStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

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
    <div ref={ref} className="mt-4 grid grid-cols-3">
      {ACHIEVEMENTS.map((item, i) => (
        <div key={item.label} className={`px-2 sm:px-6 text-center ${i ? "border-l border-white/35" : ""}`}>
          <div className="font-heading font-black text-2xl sm:text-5xl tabular-nums drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]">
            <CountUp end={item.end} start={inView} />+
          </div>
          <div className="mt-1 text-xs sm:text-base font-medium text-white/90">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
