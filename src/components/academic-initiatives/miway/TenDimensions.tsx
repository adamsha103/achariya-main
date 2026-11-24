"use client";

import CardReveal from "@/components/ui/CardReveal";
import React, { useEffect, useState } from "react";
import {
  BookText,
  Binary,
  Coins,
  Sparkles,
  Leaf,
  Image as ImageIcon,
  Music,
  Users2,
  UserCircle2,
  Activity,
} from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";

interface TenDimensionsProps {
  content?: Record<string, string>;
}

const TenDimensions = ({ content = {} }: TenDimensionsProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const dimensions = [
    {
      name: getContent("dim1_name", "Word Smart"),
      sub: getContent("dim1_sub", "Linguistic Intelligence"),
      icon: <BookText className="w-5 h-5" />,
      bgColor: "bg-blue-600 dark:bg-blue-500",
    },
    {
      name: getContent("dim2_name", "Logic Smart"),
      sub: getContent("dim2_sub", "Logical-Mathematical"),
      icon: <Binary className="w-5 h-5" />,
      bgColor: "bg-purple-600 dark:bg-purple-500",
    },
    {
      name: getContent("dim3_name", "Money Smart"),
      sub: getContent("dim3_sub", "Financial Intelligence"),
      icon: <Coins className="w-5 h-5" />,
      bgColor: "bg-amber-500 dark:bg-amber-400",
    },
    {
      name: getContent("dim4_name", "Life Smart"),
      sub: getContent("dim4_sub", "Spiritual Intelligence"),
      icon: <Sparkles className="w-5 h-5" />,
      bgColor: "bg-emerald-600 dark:bg-emerald-500",
    },
    {
      name: getContent("dim5_name", "Body Smart"),
      sub: getContent("dim5_sub", "Kinesthetic"),
      icon: <Activity className="w-5 h-5" />,
      bgColor: "bg-orange-500 dark:bg-orange-400",
    },
    {
      name: getContent("dim6_name", "Nature Smart"),
      sub: getContent("dim6_sub", "Naturalistic"),
      icon: <Leaf className="w-5 h-5" />,
      bgColor: "bg-teal-600 dark:bg-teal-500",
    },
    {
      name: getContent("dim7_name", "Picture Smart"),
      sub: getContent("dim7_sub", "Spatial Intelligence"),
      icon: <ImageIcon className="w-5 h-5" />,
      bgColor: "bg-rose-600 dark:bg-rose-500",
    },
    {
      name: getContent("dim8_name", "Music Smart"),
      sub: getContent("dim8_sub", "Musical Intelligence"),
      icon: <Music className="w-5 h-5" />,
      bgColor: "bg-pink-600 dark:bg-pink-500",
    },
    {
      name: getContent("dim9_name", "People Smart"),
      sub: getContent("dim9_sub", "Interpersonal"),
      icon: <Users2 className="w-5 h-5" />,
      bgColor: "bg-indigo-600 dark:bg-indigo-500",
    },
    {
      name: getContent("dim10_name", "Self Smart"),
      sub: getContent("dim10_sub", "Intrapersonal"),
      icon: <UserCircle2 className="w-5 h-5" />,
      bgColor: "bg-violet-600 dark:bg-violet-500",
    },
  ];

  const leftDimensions = dimensions.slice(0, 5);
  const rightDimensions = dimensions.slice(5, 10);
  const SERIF = { fontFamily: "var(--font-founder), serif" };

  // The highlighted dimension moves round the wheel by itself, until a visitor points at one
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % 10), 2200);
    return () => window.clearInterval(t);
  }, [held]);
  const point = (i: number) => { setActive(i); setHeld(true); };
  const release = () => setHeld(false);

  const card = (dim: (typeof dimensions)[number], i: number, right: boolean) => {
    const on = active === i;
    return (
      <CardReveal key={i} from={right ? "right" : "left"} delay={(i % 5) * 0.12}>
      <div onMouseEnter={() => point(i)} onMouseLeave={release}
        className={`group rounded-2xl p-[1.5px] transition-all duration-500 ${on ? "bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.5)] lg:-translate-y-0.5" : "bg-[linear-gradient(145deg,#f0dcae_0%,#e6cf9a_50%,#d9b45a_100%)] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.6)]"}`}>
        <div className={`relative overflow-hidden flex items-center gap-4 rounded-[calc(1rem-1.5px)] px-4 py-4 ${right ? "" : "lg:flex-row-reverse lg:text-right"} ${on ? "bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_55%,#7a0f14_100%)]" : "bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)]"}`}>
          {on && <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />}
          <span className={`relative w-12 h-12 rounded-full flex items-center justify-center ${dim.bgColor} text-white flex-shrink-0 ring-[3px] ring-[#f0cf7a] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.5)] transition-transform duration-700 ${on ? "rotate-[360deg] scale-110" : ""}`}>
            {dim.icon}
          </span>
          <span className="relative">
            <span className={`block font-bold text-base leading-tight ${on ? "text-white" : "text-[#14183a]"}`} style={SERIF}>{dim.name}</span>
            <span className={`block text-[10px] uppercase tracking-[0.16em] font-bold ${on ? "text-[#f6c945]" : "text-[#98141a]/70"}`}>{dim.sub}</span>
          </span>
        </div>
      </div>
      </CardReveal>
    );
  };

  return (
    <section className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-16" id="intelligence">
      <style>{`
        .td-spin { animation: tdSpin 60s linear infinite; transform-origin: 260px 260px; }
        .td-spin-rev { animation: tdSpin 40s linear infinite reverse; transform-origin: 260px 260px; }
        @keyframes tdSpin { to { transform: rotate(360deg); } }
        .td-glow { animation: tdGlow 3s ease-in-out infinite; transform-origin: 260px 260px; }
        @keyframes tdGlow { 0%, 100% { opacity: 0.55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } }
        @media (prefers-reduced-motion: reduce) { .td-spin, .td-spin-rev, .td-glow { animation: none; } }
      `}</style>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading label={getContent("dim_tag", "The Intelligence Wheel")} intro={getContent("dim_subtitle", "MIWAY cultivates holistic development across all 10 core dimensions of intelligence.")}>
          Ten Dimensions of <span className="text-[#98141a]">Human Genius</span>
        </SectionHeading>

        <div className="mt-8 lg:mt-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 space-y-4">{leftDimensions.map((d, i) => card(d, i, false))}</div>

          {/* The wheel */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-square mx-auto max-w-[560px]">
              <svg viewBox="0 0 520 520" className="w-full h-full drop-shadow-[0_24px_40px_rgba(20,24,58,0.35)]">
                <defs>
                  <radialGradient id="td-navy" cx="50%" cy="40%"><stop offset="0" stopColor="#2a3270" /><stop offset="0.7" stopColor="#14183a" /><stop offset="1" stopColor="#0e1130" /></radialGradient>
                  <linearGradient id="td-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.4" stopColor="#e8b531" /><stop offset="0.7" stopColor="#a86a05" /><stop offset="1" stopColor="#f6d77a" /></linearGradient>
                  <radialGradient id="td-red" cx="45%" cy="35%"><stop offset="0" stopColor="#d23a40" /><stop offset="0.6" stopColor="#a8161d" /><stop offset="1" stopColor="#6e0b10" /></radialGradient>
                  <radialGradient id="td-halo"><stop offset="0" stopColor="#f6c945" stopOpacity="0.55" /><stop offset="1" stopColor="#f6c945" stopOpacity="0" /></radialGradient>
                </defs>
                {/* Navy disc with a gold rim */}
                <circle cx="260" cy="260" r="252" fill="url(#td-gold)" />
                <circle cx="260" cy="260" r="246" fill="url(#td-navy)" />
                {/* Turning rings of gold dots and dashes */}
                <g className="td-spin">
                  <circle cx="260" cy="260" r="232" fill="none" stroke="#f0cf7a" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="2 10" />
                </g>
                <g className="td-spin-rev">
                  <circle cx="260" cy="260" r="150" fill="none" stroke="#f0cf7a" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="14 8" />
                </g>
                <circle cx="260" cy="260" r="120" fill="none" stroke="#f0cf7a" strokeOpacity="0.25" strokeWidth="1" />
                {/* Spokes, the active one in gold */}
                {dimensions.map((_, i) => {
                  const a = ((i * 36 - 90) * Math.PI) / 180;
                  const on = active === i;
                  return <line key={i} x1="260" y1="260" x2={260 + 210 * Math.cos(a)} y2={260 + 210 * Math.sin(a)} stroke={on ? "#f6c945" : "#f0cf7a"} strokeOpacity={on ? 1 : 0.18} strokeWidth={on ? 3 : 1.2} style={{ transition: "all 0.5s" }} />;
                })}
                {/* The ten nodes */}
                {dimensions.map((dim, i) => {
                  const a = ((i * 36 - 90) * Math.PI) / 180;
                  const x = 260 + 205 * Math.cos(a);
                  const y = 260 + 205 * Math.sin(a);
                  const on = active === i;
                  const [w1, w2] = dim.name.split(" ");
                  return (
                    <g key={i} className="cursor-pointer" onMouseEnter={() => point(i)} onMouseLeave={release}>
                      {on && <circle cx={x} cy={y} r="46" fill="url(#td-halo)" />}
                      <circle cx={x} cy={y} r={on ? 36 : 31} fill="url(#td-gold)" style={{ transition: "r 0.4s" }} />
                      <circle cx={x} cy={y} r={on ? 32 : 28} fill={on ? "url(#td-red)" : "#fffdf8"} style={{ transition: "r 0.4s" }} />
                      <text x={x} y={y - 2} textAnchor="middle" className="text-[8.5px] font-bold uppercase pointer-events-none" fill={on ? "#fff4c2" : "#14183a"} style={SERIF}>{w1}</text>
                      <text x={x} y={y + 9} textAnchor="middle" className="text-[8.5px] font-bold uppercase pointer-events-none" fill={on ? "#f6c945" : "#98141a"} style={SERIF}>{w2}</text>
                    </g>
                  );
                })}
                {/* Centre medallion */}
                <circle className="td-glow" cx="260" cy="260" r="100" fill="url(#td-halo)" />
                <circle cx="260" cy="260" r="80" fill="url(#td-gold)" />
                <circle cx="260" cy="260" r="74" fill="url(#td-red)" />
                <circle cx="260" cy="260" r="66" fill="none" stroke="#f0cf7a" strokeOpacity="0.7" strokeWidth="1" />
                <text x="260" y="250" textAnchor="middle" className="text-[15px] italic" fill="#fff4c2" style={SERIF}>Every Child</text>
                <text x="260" y="276" textAnchor="middle" className="text-[19px] font-bold tracking-[0.12em]" fill="#f6c945" style={SERIF}>IS GENIUS</text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">{rightDimensions.map((d, i) => card(d, i + 5, true))}</div>
        </div>
      </div>
    </section>
  );
};

export default TenDimensions;
