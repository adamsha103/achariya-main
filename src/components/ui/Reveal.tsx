"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { hasStrongMotion } from "@/lib/strongMotion";
import CardReveal from "@/components/ui/CardReveal";
import type { CSSProperties, ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

// Fades and lifts its content in once it scrolls into view; stagger siblings with `delay`.
// `from` slides it in from the left or right instead of from below.
// Usable from server components, so pages can wrap blocks without becoming client components themselves.
export default function Reveal({ children, delay = 0, className = "", as = "div", style, from }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article"; style?: CSSProperties; from?: "left" | "right" }) {
  // Campus Life, Media and Connect pages use the stronger entrance, which swings in and plays again on scrolling back (see CardReveal)
  const strong = hasStrongMotion(usePathname());
  if (strong) return <CardReveal as={as} from={from ?? "up"} delay={delay} float={false} className={className} style={style}>{children}</CardReveal>;
  const Tag = motion[as];
  const start = from === "left" ? { opacity: 0, x: -40 } : from === "right" ? { opacity: 0, x: 40 } : { opacity: 0, y: 28 };
  return (
    <Tag className={className} style={style} initial={start} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: "some", margin: "0px 0px -8% 0px" }} transition={{ duration: from ? 0.8 : 0.6, delay, ease: EASE }}>
      {children}
    </Tag>
  );
}
