"use client";

import React, { useEffect, useId, useState, useRef } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  X,
  GraduationCap,
  School,
  BookOpen,
  Palette,
  Heart,
  ChevronRight,
  ChevronLeft,
  Award,
  Rocket,
  Lightbulb,
  Microscope,
  Atom,
  PencilRuler,
  Compass,
  Trophy,
  Globe,
  type LucideIcon,
} from "lucide-react";
import HeroBulbGlow from "./HeroBulbGlow";
import "./hero.css";


interface HeroProps {
  title?: string;
  subtitle?: string;
  btnText?: string;
  btnLink?: string;
  videoSrc?: string;
}

// The video behind the "Watch the ACHARIYA Story" button
const STORY_YOUTUBE = "Oblkm24FDFE";

// youtube / video: a slide with its own video plays that when the play button is pressed; the others play the ACHARIYA story
// videoZoom: optional scale factor to crop out baked-in letterbox bars so the video fills the container edge-to-edge
const SLIDES: { image: string; title: string; glow?: { x: number; y: number }; pin: { x: number; y: number }; position: string; photoPosition: string; caption: { icon: LucideIcon; label: string; text: string }; youtube?: string; video?: string; videoZoom?: number }[] = [
  { image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021495/achariya-hero-world-class-a_opunbx.webp", title: "Young ACHARIYA students on their way to school", glow: { x: 0.2, y: 0.05 }, pin: { x: 0.4, y: 0.3 }, position: "object-[30%_30%]", photoPosition: "object-[18%_30%]", caption: { icon: School, label: "ACHARIYA Schools", text: "Montessori to Grade 12" }, youtube: "HMgth7KsNss" },
  { image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021496/achariya-hero-world-class-b_ultpj8.webp", title: "Students at the ACHARIYA Arts and Science College", pin: { x: 0.62, y: 0.3 }, position: "object-[45%_35%]", photoPosition: "object-[33%_35%]", caption: { icon: BookOpen, label: "Arts & Science", text: "ACHARIYA Arts and Science College" }, youtube: "HkNQ-Krhec8", videoZoom: 1.38 },
  { image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021497/achariya-hero-world-class-e_jw3jix.webp", title: "An ACHARIYA engineering student at work on a laptop on campus", pin: { x: 0.6, y: 0.3 }, position: "object-[30%_30%]", photoPosition: "object-[30%_30%]", caption: { icon: PencilRuler, label: "Engineering", text: "ACHARIYA College of Engineering Technology" }, youtube: "i4ms71SbKIc" },
  { image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021496/achariya-hero-world-class-c_a071hz.webp", title: "Hotel management students at ACHARIYA", pin: { x: 0.6, y: 0.3 }, position: "object-[50%_30%]", photoPosition: "object-[38%_30%]", caption: { icon: GraduationCap, label: "Hotel Management", text: "ACHARIYA College of Hotel Management" }, video: "https://res.cloudinary.com/y2q2jsq0/video/upload/v1796624837/Catering_College_1_fusk0o.mp4" },
];

const STATS = [
  { icon: Award, value: "25+", label: "Years in Education", tone: "bg-rose-100 text-brand-red" },
  { icon: School, value: "43", label: "Schools", tone: "bg-blue-100 text-blue-600" },
  { icon: GraduationCap, value: "3", label: "College Streams", tone: "bg-amber-100 text-amber-600" },
];

const TRUST_BADGES = [
  { icon: Award, title: ["Award-", "Winning"], subtitle: "Schools" },
  { icon: GraduationCap, title: ["Academic"], subtitle: "Excellence" },
  { icon: Heart, title: ["Holistic"], subtitle: "Development" },
  { icon: Rocket, title: ["Future", "Ready"], subtitle: "Learning" },
];

// Laurel leaves along an arc: bottom-left curving up to the top-left, mirrored on the right.
const LAUREL_LEAVES = Array.from({ length: 9 }, (_, k) => {
  const a = ((112 + k * 17) * Math.PI) / 180;
  // Rounded so server and client render the same markup
  const x = Math.round((80 + 54 * Math.cos(a)) * 100) / 100;
  const y = Math.round((64 + 54 * Math.sin(a)) * 100) / 100;
  return { x, y, rot: 112 + k * 17 + 60, rx: 11 - k * 0.45 };
});

function Laurel({
  icon: Icon,
  title,
  subtitle,
  index,
}: {
  icon: React.ElementType;
  title: string[];
  subtitle: string;
  index: number;
}) {
  const gid = `laurel-gold-${useId().replace(/:/g, "")}`;
  return (
    <div
      className="laurel group relative w-[116px] h-[98px] scale-[0.82] -my-2 lg:scale-[0.96] lg:-my-0.5 flex items-center justify-center"
      style={{ animationDelay: `${index * 0.6}s` }}
    >
      <svg viewBox="0 0 160 134" className="laurel-svg absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="45%" stopColor="#fad000" />
            <stop offset="100%" stopColor="#d48f00" />
          </linearGradient>
        </defs>
        {/* Stems */}
        <path d="M72 122 C38 112 22 80 30 40" stroke={`url(#${gid})`} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M88 122 C122 112 138 80 130 40" stroke={`url(#${gid})`} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Leaves grow in one by one */}
        <g fill={`url(#${gid})`}>
          {LAUREL_LEAVES.map((l, i) => (
            <g key={i}>
              <g transform={`rotate(${l.rot} ${l.x} ${l.y})`}>
                <ellipse
                  className="laurel-leaf"
                  style={{ animationDelay: `${0.2 + index * 0.15 + i * 0.07}s` }}
                  cx={l.x}
                  cy={l.y}
                  rx={l.rx}
                  ry="4.2"
                />
              </g>
              <g transform={`rotate(${-l.rot} ${160 - l.x} ${l.y})`}>
                <ellipse
                  className="laurel-leaf"
                  style={{ animationDelay: `${0.2 + index * 0.15 + i * 0.07}s` }}
                  cx={160 - l.x}
                  cy={l.y}
                  rx={l.rx}
                  ry="4.2"
                />
              </g>
            </g>
          ))}
        </g>
        {/* Ribbon tie */}
        <path d="M70 118 L80 126 L90 118 M80 126 L74 133 M80 126 L86 133" stroke={`url(#${gid})`} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="relative flex flex-col items-center text-center -mt-2 transition-transform duration-500 group-hover:scale-105">
        <Icon className="w-[18px] h-[18px] text-brand-gold mb-0.5" strokeWidth={2} />
        <span className="font-heading font-black uppercase text-white text-[11px] leading-[1.1]">
          {title.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </span>
        <span className="mt-0.5 text-brand-gold text-[8.5px] font-bold uppercase tracking-[0.1em]">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

// ─── Animated backdrop ──────────────────────────────────────────────────────

// Fixed layout (no Math.random) so server and client render the same markup.
// Each side of the badges has its own zone. The icons of a zone travel the same endless loop,
// evenly spaced around it, so they never meet each other or the badges.
const LOOP_SECONDS = 30;
const LOOP_ZONES = [
  { side: "left-0", icons: [BookOpen, Lightbulb, Atom, PencilRuler, Compass] },
  { side: "right-0", icons: [Microscope, Palette, GraduationCap, Trophy, Globe] },
];

const SPARKS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 29 + 7) % 99,
  duration: 9 + ((i * 3) % 7),
  delay: -((i * 1.7) % 14),
}));

function AnimatedBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Slow-moving light orbs */}
      <span className="hero-orb hero-orb-gold" />
      <span className="hero-orb hero-orb-light" />

      {/* Diagonal light sweep */}
      <span className="hero-sweep" />

      {/* Gold sparkles */}
      {SPARKS.map((s, i) => (
        <span
          key={`s${i}`}
          className="hero-spark"
          style={{ left: `${s.left}%`, animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s` }}
        />
      ))}

      {/* Line icons looping in the red area either side of the badges (desktop) */}
      {LOOP_ZONES.map(({ side, icons }) => (
        <div key={side} className={`hero-loop-zone hidden xl:block absolute bottom-3 h-[76px] w-[calc(50%-470px)] ${side}`}>
          {icons.map((Icon, i) => {
            const delay = (-i * LOOP_SECONDS) / icons.length;
            const size = `clamp(18px, 2.2vw, ${24 + (i % 3) * 2}px)`;
            return (
              <span key={i} className="hero-loop-x" style={{ width: size, height: size, animationDelay: `${delay}s` }}>
                {/* A quarter-loop behind the horizontal motion, which turns the two into a loop */}
                <span className="hero-loop-y" style={{ animationDelay: `${delay - LOOP_SECONDS / 4}s` }}>
                  <span className="hero-loop-icon" style={{ animationDelay: `${-i * 1.4}s` }}>
                    <Icon className="w-full h-full" strokeWidth={1.5} />
                  </span>
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ─── Headline decorations (drawn in code so they stay sharp) ────────────────

function Sparkle({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <path
      className="hero-sparkle"
      d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`}
      fill="#fad000"
    />
  );
}

function GradCap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 130 96" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="deco-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4b8" />
          <stop offset="35%" stopColor="#ffd84a" />
          <stop offset="70%" stopColor="#f2b400" />
          <stop offset="100%" stopColor="#b97800" />
        </linearGradient>
      </defs>
      {/* Swoosh under the cap */}
      <path d="M8 72C34 92 98 90 120 60" stroke="#f7c21a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 82C50 94 92 90 112 74" stroke="#ffe98a" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      <g className="hero-deco-bob">
        <path d="M40 40v13c0 9 46 9 46 0V40L63 48z" fill="url(#deco-gold)" stroke="#a96d00" strokeWidth="1.4" />
        <path d="M44 44v8c4 4 14 5 19 5" stroke="#fff4b8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M63 14l46 17-46 17-46-17z" fill="url(#deco-gold)" stroke="#a96d00" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M45 27l18-7 22 8" stroke="#fffbe0" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
        <path d="M63 31l34 4v18" stroke="#c98500" strokeWidth="2" strokeLinecap="round" />
        <circle cx="97" cy="56" r="3.5" fill="#f7c21a" stroke="#c98500" strokeWidth="1.2" />
      </g>
      <Sparkle x={118} y={14} r={8} />
    </svg>
  );
}

function MedalBook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 110" fill="none" aria-hidden="true">
      {/* Rays */}
      <path className="hero-sparkle" d="M70 6l-4 10M82 16l-9 6M86 32l-10 1" stroke="#f7c21a" strokeWidth="3" strokeLinecap="round" />
      <g className="hero-deco-bob">
        {/* Ribbons */}
        <path d="M30 64L20 102l11-6 7 11 8-40z" fill="#98141a" />
        <path d="M54 64l10 38-11-6-7 11-8-40z" fill="#f39321" />
        {/* Medal */}
        <circle cx="42" cy="46" r="28" fill="url(#deco-gold-2)" stroke="#c98500" strokeWidth="2" />
        <circle cx="42" cy="46" r="19" fill="#ffffff" stroke="#f7c21a" strokeWidth="2" />
        {/* Book on the medal */}
        <path d="M42 41c-4-3-9-3-12-1v13c3-2 8-2 12 1 4-3 9-3 12-1V40c-3-2-8-2-12 1zm0 0v13" stroke="#98141a" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      <defs>
        <linearGradient id="deco-gold-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe98a" />
          <stop offset="100%" stopColor="#e0a000" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function OrbitBook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 150 110" fill="none" aria-hidden="true">
      {/* Back half of the orbit ring */}
      <path d="M12 70C4 52 50 30 92 26c40-4 58 8 48 24" stroke="#f7c21a" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
      <g className="hero-deco-bob">
        {/* Covers */}
        <path d="M22 46v38c16-6 36-6 53 3 17-9 37-9 53-3V46" stroke="#98141a" strokeWidth="5" strokeLinejoin="round" />
        {/* Pages */}
        <path d="M75 46c-13-9-34-10-48-4v37c14-6 35-5 48 4z" fill="#ffffff" stroke="#98141a" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M75 46c13-9 34-10 48-4v37c-14-6-35-5-48 4z" fill="#fff8ef" stroke="#98141a" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M36 54c10-3 21-2 30 2M36 62c10-3 21-2 30 2M36 70c10-3 21-2 30 2M84 56c9-4 20-5 30-2M84 64c9-4 20-5 30-2M84 72c9-4 20-5 30-2" stroke="#f3b2b4" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Front half of the orbit ring */}
      <path d="M140 50c-10 18-50 38-90 42-30 3-44-8-38-22" stroke="#f7c21a" strokeWidth="3.2" strokeLinecap="round" />
      <Sparkle x={128} y={20} r={9} />
    </svg>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

export default function Hero({
  btnLink = "#find-campuses",
  videoSrc = "https://res.cloudinary.com/dn743e2bt/video/upload/w_1280,q_auto/WEBSITE_FINAL_29-1-2025_kjaax0.mp4",
}: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [youtubeId, setYoutubeId] = useState<string | undefined>();
  const [activeVideoSrc, setActiveVideoSrc] = useState<string | undefined>();
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVideoPlaying) return;
    const timer = setInterval(() => setActiveSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, [activeSlide, isVideoPlaying]);

  // Plays with sound after the visitor's click; browsers that refuse get it muted instead
  const startWithSound = (video: HTMLVideoElement | null) => {
    video?.play().catch(() => {
      video.muted = true;
      video.play().catch(() => { });
    });
  };

  // On phones the photo can be off screen when "Watch Our Story" is tapped
  const playVideo = (id?: string, mp4?: string) => {
    setYoutubeId(id);
    setActiveVideoSrc(mp4);
    setIsVideoPlaying(true);
    photoRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden -mt-[58px] sm:-mt-[94px] bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] pb-3 lg:pb-2 xl:flex xl:flex-col xl:min-h-[min(calc(100vh-42px),1200px)]">
      <AnimatedBackdrop />

      {/* ── White hero panel (full width, curved bottom edge) ─────────── */}
      <div className="relative bg-white hero-panel-curve xl:flex-1 xl:flex xl:flex-col xl:justify-evenly">
        {/* Soft dotted backdrop behind the copy */}
        <div className="hero-backdrop absolute inset-0 pointer-events-none" aria-hidden="true" />

        {/* Left: copy, headline part */}
        <div className="relative z-10 site-container xl:pointer-events-none">
          <div className="relative xl:pointer-events-auto max-xl:text-center max-xl:max-w-2xl max-xl:mx-auto xl:w-[44%] pt-[84px] sm:pt-[122px] space-y-4">
            <div className="flex items-center max-xl:justify-center gap-3">
              <span className="text-brand-red font-extrabold text-base sm:text-lg xl:text-xl uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                Welcome to ACHARIYA
              </span>
            </div>

            <div className="relative">
              <h1 className="font-heading font-black tracking-tight leading-[0.98] text-[2.6rem] sm:text-6xl xl:text-[4rem]">
                <span className="block text-[#14183a]">World Class</span>
                <span className="block text-brand-red">
                  <span className="relative inline-block">
                    Education
                    {/* Gold cap hangs just past the word, so it never shifts the centred text */}
                    <GradCap className="absolute left-full top-1/2 -translate-y-1/2 w-[1.05em] ml-[0.08em] pointer-events-none" />
                  </span>
                </span>
              </h1>

              {/* Paper plane with a looping dashed trail, beside "World Class" */}
              <svg
                className="absolute right-0 -top-9 sm:-top-5 w-[70px] sm:w-[160px] xl:w-[170px] pointer-events-none"
                viewBox="0 -10 200 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="hero-plane-trail"
                  d="M4 98C40 102 72 94 92 80C110 67 106 50 93 54C80 58 86 77 106 75C126 73 140 60 152 48"
                  stroke="#f5b800"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeDasharray="5 7"
                />
                <g className="hero-plane">
                  <path d="M196 8L134 36L158 44Z" fill="#ffffff" stroke="#c3c8d2" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M196 8L158 44L164 64Z" fill="#fad000" stroke="#e0a800" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M158 44L164 64L168 50Z" fill="#e08a00" />
                  <path d="M176 -4l4-5M186 -1l7-3M168 -6l-1-6" stroke="#f5b800" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            <p className="font-bold text-base sm:text-xl text-[#14183a]">
              Empowering Minds. Enriching Lives.
            </p>

            {/* Admissions notice: a maroon badge in the same style as the photo captions, leading to the enquiry page */}
            <Link
              href="/contact"
              className="hero-adm-zoom group relative inline-flex items-stretch overflow-hidden rounded-l-xl rounded-r-[28px] bg-[linear-gradient(120deg,#7a0f14_0%,#98141a_100%)] border border-[#e8b531]/50 text-left shadow-[0_14px_26px_-14px_rgba(122,15,20,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(250,208,0,0.45)]"
            >
              {/* Band of light passing across, as on the Admissions button in the menu */}
              <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" aria-hidden="true" />
              {/* Gold accent bar */}
              <span className="w-1.5 bg-[linear-gradient(180deg,#fff1a8_0%,#fad000_50%,#c98500_100%)]" aria-hidden="true" />
              <span className="flex items-center gap-3 pl-3 pr-5 py-2.5">
                <span className="flex items-center justify-center w-10 h-10 rotate-45 rounded-lg bg-[linear-gradient(145deg,#fff1a8_0%,#fad000_50%,#d48f00_100%)] shadow-[0_0_14px_rgba(250,208,0,0.45)]" aria-hidden="true">
                  <GraduationCap size={18} strokeWidth={2.2} className="-rotate-45 text-[#7a0f14]" />
                </span>
                <span className="leading-tight">
                  <span className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#fad000]">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fad000] opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fad000]" />
                    </span>
                    Admissions Open
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white">Academic Year 2027&ndash;28</span>
                  {/* Gold line that grows in under the text, as on the photo captions */}
                  <span className="hero-adm-line block mt-1 h-[2px] rounded-full bg-[linear-gradient(90deg,#fad000,transparent)]" aria-hidden="true" />
                </span>
                <ArrowRight size={16} className="ml-1 stroke-[2.5] text-[#fad000] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* Photo slider: between the two copy blocks below 1280px, full-bleed right on desktop */}
        <div className="relative site-container pt-6 xl:p-0 hero-photo-xl">
          <div ref={photoRef} data-hero-photo className={`relative scroll-mt-32 ${isVideoPlaying ? "aspect-video" : "aspect-[912/470]"} rounded-3xl overflow-hidden shadow-xl xl:shadow-none xl:absolute xl:inset-0 xl:aspect-auto xl:rounded-none`}>
            <button
              type="button"
              onClick={() => playVideo(SLIDES[activeSlide].youtube, SLIDES[activeSlide].video)}
              aria-label="Play our story video"
              className="absolute inset-0 cursor-pointer"
            >
              {SLIDES.map((slide, i) => (
                <Image
                  key={slide.title}
                  src={slide.image}
                  alt={slide.title}
                  fill
                  loading="eager"
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  className={`object-cover ${slide.photoPosition} transition-opacity duration-700 ${i === activeSlide ? "opacity-100" : "opacity-0"
                    }`}
                />
              ))}
            </button>

            {/* Our Story video fills the photo area like the slides, looping with no player controls. Shifted right on desktop to centre it beside the curve */}
            {isVideoPlaying && youtubeId && (() => {
              const videoZoom = SLIDES.find((s) => s.youtube === youtubeId)?.videoZoom;
              return (
              // A slide's own video covers the whole photo area, cropping the overflow, so no black bars show.
              // The ACHARIYA Story video has words on screen, so it is shown whole (never cropped) and as large as fits. Its navy
              // backdrop fills the whole photo area up to the curve (so no slide photo peeks through). On desktop the video is
              // fitted inside this box of the photo area:
              //   left 60px: where the curve bulges furthest left, so the video's middle meets the curve and only its left
              //   corners tuck behind it (as the slide photos do);  top 0: full height, the close button sits over its corner;
              //   bottom 12% + 11px: the white panel's slanted bottom edge (hero-panel-curve) hides that much at the right edge
              //   (12% of the panel's height, and the panel is 94px taller than this photo area)
              // Below desktop the photo area is already a 16:9 card, so the video simply fills it.
              <div className={`absolute inset-0 ${youtubeId === STORY_YOUTUBE ? "bg-[#0e1130]" : "bg-black"}`}>
                <div className={`absolute overflow-hidden [container-type:size] ${youtubeId === STORY_YOUTUBE ? "inset-0 xl:left-[60px] xl:bottom-[calc(12%+11px)]" : "inset-0"}`}>
                  <div
                    className="absolute inset-0 origin-center"
                    style={videoZoom ? { transform: `scale(${videoZoom})` } : undefined}
                  >
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={SLIDES[activeSlide].caption.text}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none ${youtubeId === STORY_YOUTUBE ? "w-[min(100cqw,177.78cqh)] h-[min(100cqh,56.25cqw)]" : "w-[max(100cqw,177.78cqh)] h-[max(100cqh,56.25cqw)]"}`}
                    />
                  </div>
                </div>
              </div>
              );
            })()}
            {isVideoPlaying && !youtubeId && (
              <video
                ref={startWithSound}
                src={activeVideoSrc ?? videoSrc}
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}

            {/* Curved white edge with yellow + red stripes (desktop) */}
            <svg
              className="hidden xl:block absolute inset-y-0 -left-px h-full w-[200px] pointer-events-none"
              viewBox="0 0 220 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hero-curve-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="600">
                  <stop offset="0%" stopColor="#fff1a8" />
                  <stop offset="40%" stopColor="#fad000" />
                  <stop offset="75%" stopColor="#f2a900" />
                  <stop offset="100%" stopColor="#fff1a8" />
                </linearGradient>
              </defs>
              <path d="M0 0H130C30 170 20 420 175 600H0Z" fill="#ffffff" />
              <path d="M150 -34L130 0C30 170 20 420 175 600L206 636" stroke="url(#hero-curve-gold)" strokeWidth="24" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M180 -34L160 0C62 170 56 420 210 600L241 636" stroke="#98141a" strokeWidth="8" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M115 -34L96 0C0 170 -4 330 52 470" stroke="#98141a" strokeWidth="5" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Glowing gold orbit that sweeps around the students (desktop) */}
            {!isVideoPlaying && (
              <div className="hidden xl:block absolute left-[8%] right-0 bottom-[6%] h-[46%] pointer-events-none" aria-hidden="true">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 1000 300"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="hero-orbit-gold" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#fad000" stopOpacity="0" />
                      <stop offset="25%" stopColor="#ffd84a" stopOpacity="0.9" />
                      <stop offset="65%" stopColor="#fff4c2" />
                      <stop offset="100%" stopColor="#fad000" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="hero-orbit-glow" x="-10%" y="-50%" width="120%" height="200%">
                      <feGaussianBlur stdDeviation="6" />
                    </filter>
                  </defs>
                  <path className="hero-orbit" d="M40 250C220 300 640 270 860 150C960 95 930 30 820 20" stroke="url(#hero-orbit-gold)" strokeWidth="14" strokeLinecap="round" filter="url(#hero-orbit-glow)" pathLength={100} />
                  <path className="hero-orbit" d="M40 250C220 300 640 270 860 150C960 95 930 30 820 20" stroke="url(#hero-orbit-gold)" strokeWidth="3.5" strokeLinecap="round" pathLength={100} />
                  {/* Spark that runs from start to finish along the orbit, fading in and out */}
                  <path className="hero-orbit-spark" d="M40 250C220 300 640 270 860 150C960 95 930 30 820 20" stroke="#fff8d6" strokeWidth="5" strokeLinecap="round" pathLength={100} />
                </svg>
                {/* Gold dot at the orbit's end that bursts into a twinkling star when the spark arrives */}
                <span className="absolute left-[82%] top-[6.67%] -translate-x-1/2 -translate-y-1/2 w-12 h-12">
                  <svg className="hero-orbit-star absolute inset-0 w-full h-full" viewBox="0 0 48 48">
                    <path d="M24 2Q24 24 46 24Q24 24 24 46Q24 24 2 24Q24 24 24 2Z" fill="#fff4c2" />
                    <path d="M24 12Q24 24 36 24Q24 24 24 36Q24 24 12 24Q24 24 24 12Z" fill="#fad000" transform="rotate(45 24 24)" />
                  </svg>
                </span>
              </div>
            )}

            {/* Deep red band across the bottom-right corner, behind the thumbnails (desktop) */}
            {!isVideoPlaying && (
              <svg className="hidden xl:block absolute right-0 bottom-0 w-[75%] h-[22%] pointer-events-none" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hero-band-red" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#b3262c" />
                    <stop offset="100%" stopColor="#7a0f14" />
                  </linearGradient>
                </defs>
                <path d="M0 200L600 30V200Z" fill="url(#hero-band-red)" opacity="0.92" />
              </svg>
            )}

            {/* Glowing bulb at the top of the building on each slide; x and y are fractions of the photo */}
            {!isVideoPlaying && (
              <div className="absolute inset-0 pointer-events-none">
                {SLIDES.map((slide, i) => (
                  slide.glow && <HeroBulbGlow key={slide.title} alt={slide.title} x={slide.glow.x} y={slide.glow.y} visible={i === activeSlide} />
                ))}
              </div>
            )}


            {/* A caption for each slide that slides in with its photo */}
            {!isVideoPlaying && (
              <div className="absolute left-4 top-4 sm:left-auto sm:right-6 sm:top-6 xl:left-auto xl:right-8 xl:top-10 z-10 pointer-events-none">
                {SLIDES.map((slide, i) => {
                  const Icon = slide.caption?.icon ?? GraduationCap;
                  if (!slide.caption) return null;
                  return (
                    <span
                      key={slide.title}
                      className={`absolute right-0 top-0 flex items-stretch whitespace-nowrap overflow-hidden rounded-l-xl rounded-r-[28px] bg-[linear-gradient(120deg,rgba(122,15,20,0.94)_0%,rgba(152,20,26,0.9)_100%)] backdrop-blur-md border border-white/15 shadow-[0_12px_24px_-14px_rgba(122,15,20,0.6)] transition-all duration-700 ${i === activeSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}
                      aria-hidden={i !== activeSlide}
                    >
                      {/* Gold accent bar */}
                      <span className="w-1.5 bg-[linear-gradient(180deg,#fff1a8_0%,#fad000_50%,#c98500_100%)]" />
                      <span className="flex items-center gap-3 pl-3 pr-5 py-2.5">
                        <span className="flex items-center justify-center w-10 h-10 rotate-45 rounded-lg bg-[linear-gradient(145deg,#fff1a8_0%,#fad000_50%,#d48f00_100%)] shadow-[0_0_14px_rgba(250,208,0,0.45)]">
                          <Icon size={18} strokeWidth={2.2} className="-rotate-45 text-[#7a0f14]" />
                        </span>
                        <span className="leading-tight">
                          <span className="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#fad000]">{slide.caption.label}</span>
                          <span className="block text-xs sm:text-sm font-bold text-white">{slide.caption.text}</span>
                          {/* Gold line that grows in under the name */}
                          <span className={`block mt-1 h-[2px] rounded-full bg-[linear-gradient(90deg,#fad000,transparent)] transition-all duration-1000 delay-300 ${i === activeSlide ? "w-full" : "w-0"}`} />
                        </span>
                      </span>
                    </span>
                  );
                })}
              </div>
            )}

            {/* Overlay on every slide: warm tint + play button */}
            {isVideoPlaying ? (
              <button
                type="button"
                onClick={() => setIsVideoPlaying(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 xl:top-4 xl:right-6 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-brand-red text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            ) : (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(160deg,transparent_45%,rgba(152,20,26,0.4)_100%)]" />
                <span className="absolute left-[54%] top-[50%] xl:left-[72%] xl:top-[52%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-20 sm:h-20">
                  {/* Gold ripples spreading out from the button */}
                  <span className="hero-play-ripple" />
                  <span className="hero-play-ripple" style={{ animationDelay: "1.2s" }} />
                  <span className="hero-play-ring absolute -inset-[5px] sm:-inset-[7px] rounded-full" />
                  <span className="relative w-full h-full rounded-full bg-white shadow-2xl flex items-center justify-center">
                    <Play size={26} className="fill-brand-red text-brand-red translate-x-0.5" />
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail selector, out of the way while the video plays */}
          <div className={`relative mt-3 mx-auto w-fit xl:absolute xl:mt-0 xl:bottom-[17%] xl:right-6 z-10 bg-white rounded-xl shadow-xl p-1 items-center gap-1 ring-2 ring-[#f0cf7a]/80 ${isVideoPlaying ? "hidden" : "flex"}`}>
            <button
              type="button"
              onClick={() => setActiveSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous slide"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 hover:bg-brand-red hover:text-white text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            {SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(i)}
                aria-label={`Show ${slide.title}`}
                className={`relative w-12 h-9 sm:w-16 sm:h-11 rounded-lg overflow-hidden cursor-pointer transition-all ${i === activeSlide ? "ring-2 ring-brand-red ring-offset-1" : "opacity-80 hover:opacity-100"
                  }`}
              >
                <Image src={slide.image} alt="" fill sizes="100px" className={`object-cover ${slide.position}`} />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveSlide((s) => (s + 1) % SLIDES.length)}
              aria-label="Next slide"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 hover:bg-brand-red hover:text-white text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Left: copy, details part */}
        <div className="relative z-10 site-container xl:pointer-events-none">
          <div className="relative xl:pointer-events-auto max-xl:text-center max-xl:max-w-2xl max-xl:mx-auto xl:w-[44%] pt-6 xl:pt-4 pb-16 xl:pb-[48px] space-y-4">
            {/* Open book with orbit ring, in the wide left margin (very wide screens only) */}
            <OrbitBook className="hidden min-[1700px]:block absolute -left-[190px] bottom-[150px] w-[150px] pointer-events-none" />

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md max-xl:mx-auto">
              From Montessori to graduation, ACHARIYA takes every child from I CAN to ICON &ndash; through{" "}
              <strong className="font-bold text-brand-red">ICSE, CBSE and State Board schools</strong> and{" "}
              <strong className="font-bold text-[#14183a]">Arts &amp; Science, Engineering and Hotel Management colleges</strong>{" "}
              across Puducherry and Tamil Nadu. Here, every day moves a child from a little more to lot more.
            </p>

            <div className="relative flex flex-wrap items-center max-xl:justify-center gap-3 sm:gap-4 pt-1">
              {/* Award medal with book, right of the buttons (hidden on phones where the buttons fill the row) */}
              <MedalBook className="hidden sm:block xl:max-[1439px]:hidden absolute right-[30px] top-1/2 -translate-y-[72%] -mt-[60px] w-[64px] xl:w-[72px] pointer-events-none" />
              <Link
                href={btnLink}
                className="inline-flex items-center gap-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5"
              >
                Explore Our Schools
                <ArrowRight size={16} className="stroke-[2.5]" />
              </Link>
              <button
                type="button"
                onClick={() => playVideo(STORY_YOUTUBE)}
                className="inline-flex items-center gap-2.5 bg-white border-2 border-brand-red/70 text-brand-red hover:bg-rose-50 font-bold text-sm pl-2 pr-6 py-2 rounded-full transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center">
                  <Play size={13} className="fill-white text-white translate-x-px" />
                </span>
                Watch the ACHARIYA Story
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 pt-4">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col sm:flex-row items-center max-xl:justify-center sm:max-xl:text-left gap-2 sm:gap-3 ${i > 0 ? "pl-3 sm:pl-4 border-l border-slate-200" : "pr-3"
                    }`}
                >
                  <span className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 ${stat.tone}`}>
                    <stat.icon size={22} className="stroke-[2.3]" />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-heading font-black text-base sm:text-lg text-[#14183a]">
                      {stat.value}
                    </span>
                    <span className="block text-[11px] sm:text-[13px] text-slate-600 xl:whitespace-nowrap">{stat.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative site-container">
        {/* ── Trust badges ─────────────────────────────────────────────── */}
        <div className="mt-2 text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-brand-gold" />
            <span className="text-[13px] sm:text-[15px] xl:text-base text-white font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em]">
              Trusted by Families Across Puducherry &amp; Tamil Nadu
            </span>
            <span className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
          <div className="mt-1 sm:mt-0 grid grid-cols-2 sm:grid-cols-4 justify-items-center max-w-4xl mx-auto gap-y-1">
            {TRUST_BADGES.map((badge, i) => (
              <Laurel key={badge.subtitle} {...badge} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
