"use client";

import { useEffect, useRef } from "react";

// Soft golden "bulb" glow that trails the mouse pointer. It only runs on devices with a
// real mouse, never blocks clicks, and stays off when reduced motion is requested.
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let started = false;
    let frame = 0;

    const tick = () => {
      // Ease towards the pointer so the light trails it slightly
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!started) {
        started = true;
        x = targetX;
        y = targetY;
        frame = requestAnimationFrame(tick);
      }
      glow.style.opacity = "1";
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] opacity-0 transition-opacity duration-300"
    >
      <div className="cursor-glow-pulse absolute -left-[24px] -top-[24px] w-[48px] h-[48px] rounded-full bg-[radial-gradient(circle,rgba(255,214,70,0.55)_0%,rgba(255,190,40,0.28)_30%,rgba(255,170,20,0.08)_55%,rgba(255,170,20,0)_70%)]" />
      <div className="absolute -left-[3px] -top-[3px] w-[6px] h-[6px] rounded-full bg-[radial-gradient(circle,rgba(255,250,210,0.95)_0%,rgba(255,220,90,0.6)_55%,rgba(255,220,90,0)_100%)]" />
    </div>
  );
}
