"use client";

import { useEffect, useRef, useState } from "react";
import {
  Trophy,
  UserCheck,
  ClipboardCheck,
  HandFist,
  HandHeart,
  Lightbulb,
  Zap,
  Users,
  Handshake,
  Globe,
  Flower2,
  Brain,
} from "lucide-react";

const values = [
  {
    title: "Assertiveness",
    color: "var(--home-red,#98141a)",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: UserCheck,
    angle: -90,
  },
  {
    title: "Accountability",
    color: "#A7D9E8",
    textColor: "#1E3A8A",
    iconColor: "#1E3A8A",
    Icon: ClipboardCheck,
    angle: -60,
  },
  {
    title: "Boldness",
    color: "#F57C20",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: HandFist,
    angle: -30,
  },
  {
    title: "Commitment",
    color: "#8BC53F",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: HandHeart,
    angle: 0,
  },
  {
    title: "Creativity",
    color: "#7C3EA1",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Lightbulb,
    angle: 30,
  },
  {
    title: "Energy",
    color: "#F58220",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Zap,
    angle: 60,
  },
  {
    title: "Individuality",
    color: "#9CCB3B",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Users,
    angle: 90,
  },
  {
    title: "Integrity",
    color: "var(--home-red,#98141a)",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Handshake,
    angle: 120,
  },
  {
    title: "Responsibility",
    color: "#A8D8E8",
    textColor: "#1E3A8A",
    iconColor: "#1E3A8A",
    Icon: Globe,
    angle: 150,
  },
  {
    title: "Spirituality",
    color: "#EC267C",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Flower2,
    angle: 180,
  },
  {
    title: "Skilfulness",
    color: "#F6E600",
    textColor: "var(--home-red,#98141a)",
    iconColor: "var(--home-red,#98141a)",
    Icon: Brain,
    angle: 210,
  },
  {
    title: "Mastery",
    color: "#4F80C7",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Trophy,
    angle: 240,
  },
];

// active: the value hovered in the list beside the wheel; its circle grows and glows while the wheel pauses
export default function CoreValuesWheel({ active = null }: { active?: string | null }) {
  const REF = 600; // reference square size in px
  const R = 230;   // ring radius (center-to-center of circles)
  const D = 116;   // circle diameter

  const wheelRef = useRef<HTMLDivElement>(null);
  // Circles are only hidden when the wheel starts below the screen, and fly out once it is reached
  const [fly, setFly] = useState<"" | "cv-fly-wait" | "cv-fly-in">("");

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (wheel.getBoundingClientRect().top < window.innerHeight) return;
    setFly("cv-fly-wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) return;
        observer.disconnect();
        setFly(entry.isIntersecting ? "cv-fly-in" : "");
      },
      { threshold: 0.25 }
    );
    observer.observe(wheel);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wheelRef}
      className={`cv-wheel ${active ? "cv-wheel-paused" : ""} ${fly} relative w-[280px] h-[280px] min-[360px]:w-[300px] min-[360px]:h-[300px] sm:w-[420px] sm:h-[420px] md:w-[520px] md:h-[520px] xl:w-[600px] xl:h-[600px]`}
    >
      {/*
        Inner wrapper keeps everything in the 600×600 reference space,
        then scales uniformly to the outer container via CSS scale.
      */}
      <div
        className="absolute inset-0 origin-top-left"
        style={{
          width: REF,
          height: REF,
          transform: "scale(var(--wheel-scale, 0.5))",
        }}
      >
        {/* CSS custom property driven by media queries via a style tag */}
        <style>{`
          :root { --wheel-scale: 0.5; }
          @media (min-width: 640px)  { :root { --wheel-scale: 0.7; } }
          @media (min-width: 768px)  { :root { --wheel-scale: 0.867; } }
          @media (min-width: 1280px) { :root { --wheel-scale: 1.0; } }
        `}</style>

        {/* Soft halo + dotted ring */}
        <div className="absolute rounded-full bg-[radial-gradient(circle,rgba(255,240,245,0.9)_0%,rgba(255,240,245,0)_70%)]" style={{ left: 20, top: 20, width: REF - 40, height: REF - 40 }} />
        <div className="absolute rounded-full border-2 border-dashed border-slate-200 cv-spin" style={{ left: REF / 2 - R, top: REF / 2 - R, width: R * 2, height: R * 2 }} />

        {/* ── Centre: white disc inside a rainbow ring whose colours turn; the disc and its words stay still ── */}
        <div
          className="cv-ring-glow absolute z-20 rounded-full"
          style={{ left: REF / 2 - 130, top: REF / 2 - 130, width: 260, height: 260 }}
        >
          <div
            className="cv-ring absolute inset-0 rounded-full"
            style={{ background: "conic-gradient(var(--home-red,#98141a),#f57c20,#f6e600,#8bc53f,#4f80c7,#7c3ea1,#ec267c,var(--home-red,#98141a))" }}
          />
          <div className="absolute inset-[6px] rounded-full bg-white flex flex-col items-center justify-center text-center">
            <span className="font-heading font-black uppercase text-brand-red leading-none" style={{ fontSize: 34 }}>ACHARIYA</span>
            <span className="font-heading font-black uppercase text-[#14183a] leading-none mt-1" style={{ fontSize: 34 }}>Core Values</span>
          </div>
        </div>

        {/* ── Circles: the ring orbits the centre and pauses on hover; each circle turns the other way to stay upright ── */}
        <div className="cv-orbit absolute inset-0 z-10">
        {values.map((item, i) => {
          const isActive = active === item.title;
          const rad = (item.angle * Math.PI) / 180;
          const cx = REF / 2 + Math.cos(rad) * R;
          const cy = REF / 2 + Math.sin(rad) * R;

          return (
            <div
              key={item.title}
              className={`cv-fly-item absolute transition-[scale] duration-300 hover:scale-110 hover:z-30 cursor-pointer ${isActive ? "scale-125 z-30" : "z-10"}`}
              style={{
                left: `${Math.round(cx - D / 2)}px`,
                top: `${Math.round(cy - D / 2)}px`,
                width: `${D}px`,
                height: `${D}px`,
                // Where the flight out starts: the centre of the wheel
                ["--fly-x" as string]: `${Math.round(REF / 2 - cx)}px`,
                ["--fly-y" as string]: `${Math.round(REF / 2 - cy)}px`,
                ["--fly-delay" as string]: `${i * 70}ms`,
              }}
            >
              <div
                className="cv-orbit-item w-full h-full flex flex-col items-center justify-center text-center rounded-full ring-4 ring-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-shadow duration-300"
                style={{
                  backgroundColor: item.color,
                  backgroundImage: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45), rgba(255,255,255,0) 55%), linear-gradient(160deg, rgba(255,255,255,0.15), rgba(0,0,0,0.12))",
                  ...(isActive ? { boxShadow: `0 0 0 4px #fff, 0 0 36px 12px ${item.color}` } : {}),
                }}
              >
              <item.Icon
                color={item.iconColor}
                style={{ width: "34px", height: "34px", color: item.iconColor }}
                strokeWidth={1.8}
              />
              <span
                style={{
                  marginTop: "6px",
                  color: item.textColor,
                  fontWeight: 900,
                  fontSize: "10px",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  letterSpacing: "0.02em",
                  maxWidth: `${D * 0.9}px`,
                  whiteSpace: "nowrap",
                }}
              >
                {item.title}
              </span>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}