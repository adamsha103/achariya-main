"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

// Fades and lifts its content in once it scrolls into view; stagger siblings with `delay`.
// Usable from server components, so pages can wrap blocks without becoming client components themselves.
export default function Reveal({ children, delay = 0, className = "", as = "div", style }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article"; style?: CSSProperties }) {
  const Tag = motion[as];
  return (
    <Tag className={className} style={style} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease: EASE }}>
      {children}
    </Tag>
  );
}
