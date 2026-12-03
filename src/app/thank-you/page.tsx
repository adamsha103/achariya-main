import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, GraduationCap, School } from "lucide-react";
import Image from "@/components/ui/SmartImage";
import { pageSerif } from "@/components/about/PageHero";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import Reveal from "@/components/ui/Reveal";
import ThankYouCard from "@/components/thank-you/ThankYouCard";
import { assetImg } from "@/data/assetImages";

export const metadata: Metadata = {
  title: "Thank You | ACHARIYA World Class Education",
  description:
    "Thank you for contacting ACHARIYA World Class Education. Our team has received your submission and will get in touch with you shortly.",
  robots: { index: false, follow: false },
};

const campusBg = assetImg("campus/campus-golden-hour.webp");

const QUICK_LINKS = [
  { href: "/schools", label: "Our Schools", icon: School },
  { href: "/colleges", label: "Colleges", icon: Building2 },
  { href: "/academics", label: "Academics", icon: GraduationCap },
  { href: "/campus-life", label: "Campus Life", icon: BookOpen },
];

const SIDE_STARS = [
  { x: 44, y: 62, delay: "0s" },
  { x: 198, y: 50, delay: "0.7s" },
  { x: 212, y: 160, delay: "1.4s" },
  { x: 26, y: 168, delay: "2.1s" },
];

function SideRing() {
  return (
    <>
      <circle
        cx="120"
        cy="120"
        r="104"
        stroke="#e3b64a"
        strokeWidth="1.5"
        strokeDasharray="3 8"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g className="why-orbit">
        <circle cx="16" cy="120" r="6" fill="var(--color-brand-red)" />
        <circle cx="224" cy="120" r="5" fill="#14183a" />
      </g>
      {SIDE_STARS.map((s) => (
        <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
          <path
            className="why-star"
            style={{ animationDelay: s.delay }}
            d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z"
            fill="#fad000"
          />
        </g>
      ))}
    </>
  );
}

// Left-side animated artwork: enquiry clipboard with writing pencil and green tick
function LeftConfirmationArt({ className }: { className: string }) {
  return (
    <svg className={`${className} h-auto overflow-visible`} viewBox="0 0 240 250" fill="none">
      <SideRing />
      <ellipse cx="120" cy="222" rx="66" ry="7" fill="#e3b64a" opacity="0.3" />
      <rect x="62" y="44" width="116" height="170" rx="12" fill="#fffdf8" stroke="#c9971c" strokeWidth="2.5" />
      <path d="M63 56A11 11 0 0 1 74 45H166A11 11 0 0 1 177 56V70H63Z" fill="#14183a" />
      <rect x="94" y="32" width="52" height="22" rx="7" fill="#e3a91f" stroke="#c9971c" strokeWidth="1.5" />
      {[84, 108, 132].map((y, i) => (
        <g key={y}>
          <rect x="78" y={y} width="84" height="8" rx="4" fill="#f1e9d8" />
          <rect
            className={`conn-line-${i + 1}`}
            x="78"
            y={y}
            width="84"
            height="8"
            rx="4"
            fill="var(--color-brand-red)"
          />
        </g>
      ))}
      <g className="conn-tick">
        <circle cx="120" cy="178" r="17" fill="#2f9e2f" />
        <path
          d="M112 178L118 184 129 172"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="conn-pencil">
        <g transform="rotate(40)">
          <rect x="-4.5" y="-46" width="9" height="8" rx="2" fill="var(--color-brand-red)" />
          <rect x="-4.5" y="-38" width="9" height="26" fill="#fad000" stroke="#c9971c" strokeWidth="1" />
          <path d="M-4.5 -12H4.5L0 0Z" fill="#14183a" />
        </g>
      </g>
    </svg>
  );
}

// Right-side animated artwork: bouncing ACHARIYA campus pin with expanding rings
function RightCampusPinArt({ className }: { className: string }) {
  return (
    <svg className={`${className} h-auto overflow-visible`} viewBox="0 0 240 250" fill="none">
      <SideRing />
      <path
        d="M120 156L200 192 120 228 40 192Z"
        fill="#fff8ef"
        stroke="#c9971c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M72 178L152 214M152 170L88 206M104 164L168 192"
        stroke="#e8dcc6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse className="conn-ring" cx="120" cy="192" rx="30" ry="13" stroke="var(--color-brand-red)" strokeWidth="2" />
      <ellipse
        className="conn-ring"
        style={{ animationDelay: "1.2s" }}
        cx="120"
        cy="192"
        rx="30"
        ry="13"
        stroke="var(--color-brand-red)"
        strokeWidth="2"
      />
      <ellipse className="conn-pin-shadow" cx="120" cy="192" rx="13" ry="5" fill="#14183a" opacity="0.35" />
      <g className="conn-pin">
        <path
          d="M120 190C120 190 82 142 82 112A38 38 0 1 1 158 112C158 142 120 190 120 190Z"
          fill="var(--color-brand-red)"
          stroke="#7a0f14"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="112" r="23" fill="#fff" stroke="#fad000" strokeWidth="3" />
        <path d="M110 112V120C110 124 130 124 130 120V112Z" fill="#232a5c" />
        <path d="M120 100L137 109 120 118 103 109Z" fill="#14183a" />
      </g>
    </svg>
  );
}

export default function ThankYouPage() {
  return (
    <main
      className={`relative isolate flex-1 overflow-hidden ${pageSerif.variable} bg-[#fdf8ef]`}
    >
      {/* Full-bleed golden-hour ACHARIYA campus background image */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <Image
          src={campusBg}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-25 sm:opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,253,248,0.78)_0%,rgba(253,248,239,0.86)_52%,rgba(247,234,210,0.92)_100%)]" />
      </div>

      {/* Royal crimson & gold corners, subtle wave lines, sparkles, and drifting gold glow */}
      <CreamDecor id="thankyou" className="-z-10" />
      <FlowArt id="thankyou-flow" lines={false} className="-z-10" />

      {/* Left & right animated floating medals */}
      <StageArt tone="medal" kind="cap" className="aw-float left-[2.5%] top-[14%] w-14 h-14" delay="0s" />
      <StageArt tone="medal" kind="star" className="sg-bob left-[4%] bottom-[16%] w-14 h-14" delay="-1.6s" />
      <StageArt tone="medal" kind="trophy" className="aw-float right-[2.5%] top-[14%] w-14 h-14" delay="-0.8s" />
      <StageArt tone="medal" kind="badge" className="sg-bob right-[4%] bottom-[16%] w-14 h-14" delay="-2.2s" />

      {/* Left & right hero side animations (scales smoothly across lg, xl, and 2xl screens) */}
      <div
        className="pointer-events-none hidden lg:flex absolute left-2 xl:left-8 2xl:left-16 top-[22%] xl:top-[20%] w-[150px] xl:w-[195px] 2xl:w-[230px] justify-center"
        aria-hidden="true"
      >
        <LeftConfirmationArt className="aw-float w-full drop-shadow-[0_14px_24px_rgba(120,80,0,0.18)]" />
      </div>
      <div
        className="pointer-events-none hidden lg:flex absolute right-2 xl:right-8 2xl:right-16 top-[22%] xl:top-[20%] w-[150px] xl:w-[195px] 2xl:w-[230px] justify-center"
        aria-hidden="true"
      >
        <RightCampusPinArt className="sg-bob w-full drop-shadow-[0_14px_24px_rgba(120,80,0,0.18)]" />
      </div>

      {/* Main responsive container */}
      <section className="relative z-10 site-container px-3.5 min-[400px]:px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-20">
        <Reveal>
          <ThankYouCard />
        </Reveal>

        {/* Responsive quick-link grid */}
        <ul className="mt-7 sm:mt-10 mx-auto grid w-full max-w-[40rem] lg:max-w-[48rem] grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
          {QUICK_LINKS.map((l, i) => (
            <Reveal
              as="li"
              key={l.href}
              from={i === 0 ? "left" : i === QUICK_LINKS.length - 1 ? "right" : undefined}
              delay={0.08 * (i + 1)}
            >
              <Link
                href={l.href}
                className="group flex h-full flex-col items-center justify-center gap-2 rounded-2xl bg-white/95 backdrop-blur-sm px-2.5 sm:px-3 py-4 sm:py-5 ring-1 ring-[#ecdfc6] shadow-[0_18px_30px_-24px_rgba(120,80,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:ring-[#e8b531] hover:shadow-[0_0_24px_rgba(240,191,60,0.35)]"
              >
                <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <l.icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#14183a] text-center">
                  {l.label}{" "}
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-[#98141a] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}
