"use client";

import { useEffect, useRef, useState } from "react";
import { Landmark, UserRoundCheck, UsersRound } from "lucide-react";
import { CountUp } from "../home/AchariyaInNumbers";

const STATS = [
  { icon: Landmark, end: 51, suffix: "", label: "Schools & Colleges" },
  { icon: UsersRound, end: 14000, suffix: "+", label: "Students" },
  { icon: UserRoundCheck, end: 1000, suffix: "+", label: "Educators & Professionals" },
];

// Counters animate the first time they scroll into view.
export default function LeadershipStats() {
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
    <div ref={ref} className="mt-8 lg:-mt-2 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 max-w-3xl mx-auto lg:mr-8 xl:mr-16">
      {STATS.map((s, i) => (
        <div key={s.label} className={`text-center px-3 ${i > 0 ? "sm:border-l sm:border-[#e3b64a]/60" : ""}`}>
          <s.icon size={34} strokeWidth={1.5} className="mx-auto text-[#e3b64a]" />
          <div className="mt-2 font-bold text-3xl sm:text-[2.6rem] leading-tight tabular-nums lining-nums" style={{ fontFamily: "var(--font-founder), serif" }}>
            <CountUp end={s.end} start={inView} />
            {s.suffix}
          </div>
          <div className="mt-1 text-sm sm:text-base font-medium text-white/90">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
