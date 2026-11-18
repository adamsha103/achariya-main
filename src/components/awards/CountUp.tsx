"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Counts a figure such as "600+" or "1,000+" up from zero the first time it scrolls into view.
export default function CountUp({ value, className, style }: { value: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const target = Number(value.replace(/[^\d]/g, "")) || 0;
  const suffix = value.replace(/[\d,]/g, "");
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, target, { duration: 1.8, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduced, target]);

  // Before the count starts (and for crawlers) the real figure is shown
  const text = n === null ? value : `${n.toLocaleString("en-IN")}${suffix}`;
  return (
    <span ref={ref} className={className} style={style}>
      {text}
    </span>
  );
}
