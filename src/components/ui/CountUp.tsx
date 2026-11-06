"use client";

import { useEffect, useRef, useState } from "react";

// Counts up to a number when it scrolls into view. The real value is in the page from the start.
export default function CountUp({ value }: { value: string | number }) {
  const text = String(value);
  const match = text.match(/^([\d,]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, "")) : NaN;
  const suffix = match ? match[2] : "";
  const hasComma = match ? match[1].includes(",") : false;
  // Values like "4 + 11" are shown as they are
  const counts = Number.isFinite(target) && !/\d/.test(suffix);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || !counts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const format = (n: number) => `${hasComma ? n.toLocaleString("en-IN") : n}${suffix}`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          setShown(format(Math.round(target * (1 - Math.pow(1 - t, 3)))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [counts, hasComma, suffix, target]);

  return <span ref={ref} className="tabular-nums">{shown}</span>;
}
