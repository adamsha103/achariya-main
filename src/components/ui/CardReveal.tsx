"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

// A card that swings up into place (or in from a side, with `from`) when it scrolls into view, then keeps bobbing
// gently. It plays again if the visitor scrolls back above it. The movement is CSS keyframes (card-in in globals.css),
// so it works on cards that have their own hover transitions. Stagger siblings with `delay`, in seconds.
export default function CardReveal({ children, as = "div", from = "up", delay = 0, float = true, className = "", style, ...rest }: { children: ReactNode; as?: "div" | "li" | "section" | "article"; from?: "up" | "left" | "right"; delay?: number; float?: boolean; className?: string; style?: CSSProperties; onMouseEnter?: () => void; onMouseLeave?: () => void }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- one ref for whichever tag is rendered
  const ref = useRef<any>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el: HTMLElement | null = ref.current;
    if (!el) return;
    // Wait until the card is well inside the screen, so the entrance is seen rather than spent at the bottom edge
    const enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) setShown(true); }, { rootMargin: "0px 0px -20% 0px" });
    // A fast scroll can skip past a card: one that ends up above the screen still counts as shown.
    // Reset only when the card is well below the screen, so neither the movement nor a parent that
    // clips its contents can switch it off
    const leave = new IntersectionObserver(([e]) => {
      const top = e.boundingClientRect.top;
      if (e.isIntersecting) return;
      if (top <= 0) setShown(true);
      else if (top > window.innerHeight) setShown(false);
    }, { rootMargin: "0px 0px 250px 0px" });
    enter.observe(el);
    leave.observe(el);
    return () => { enter.disconnect(); leave.disconnect(); };
  }, []);

  const props = {
    ...rest,
    className: `card-in card-in-${from} ${float ? "card-in-float" : ""} ${className}`,
    "data-shown": shown,
    style: { ...style, "--card-delay": `${delay}s` } as CSSProperties,
  };
  const Tag: ElementType = as;
  return <Tag ref={ref} {...props}>{children}</Tag>;
}
