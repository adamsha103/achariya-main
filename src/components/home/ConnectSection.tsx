"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import AdmissionForm from "@/components/home/AdmissionForm";
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

const AchariyaMap = dynamic(() => import("@/components/contact/AchariyaMap"), { ssr: false });

const SIDE_STARS = [
  { x: 44, y: 62, delay: "0s" },
  { x: 198, y: 50, delay: "0.7s" },
  { x: 212, y: 160, delay: "1.4s" },
  { x: 26, y: 168, delay: "2.1s" },
];

// Dashed ring, orbiting dots and twinkling stars shared by both side animations
function SideRing() {
  return (
    <>
      <circle cx="120" cy="120" r="104" stroke="#e3b64a" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" opacity="0.7" />
      <g className="why-orbit">
        <circle cx="16" cy="120" r="6" fill="var(--color-brand-red)" />
        <circle cx="224" cy="120" r="5" fill="#14183a" />
      </g>
      {SIDE_STARS.map((s) => (
        <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
          <path className="why-star" style={{ animationDelay: s.delay }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#fad000" />
        </g>
      ))}
    </>
  );
}

// Enquiry form filling itself in: a pencil writes each line, then a tick appears
function FormArt({ className }: { className: string }) {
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
          <rect className={`conn-line-${i + 1}`} x="78" y={y} width="84" height="8" rx="4" fill="var(--color-brand-red)" />
        </g>
      ))}
      <g className="conn-tick">
        <circle cx="120" cy="178" r="17" fill="#2f9e2f" />
        <path d="M112 178L118 184 129 172" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="conn-pencil">
        <g transform="rotate(40)">
          <rect x="-4.500" y="-46" width="9" height="8" rx="2" fill="var(--color-brand-red)" />
          <rect x="-4.500" y="-38" width="9" height="26" fill="#fad000" stroke="#c9971c" strokeWidth="1" />
          <path d="M-4.500 -12H4.500L0 0Z" fill="#14183a" />
        </g>
      </g>
    </svg>
  );
}

// Location pin bouncing over a small map, with rings spreading from the spot
function PinArt({ className }: { className: string }) {
  return (
    <svg className={`${className} h-auto overflow-visible`} viewBox="0 0 240 250" fill="none">
      <SideRing />
      <path d="M120 156L200 192 120 228 40 192Z" fill="#fff8ef" stroke="#c9971c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M72 178L152 214M152 170L88 206M104 164L168 192" stroke="#e8dcc6" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse className="conn-ring" cx="120" cy="192" rx="30" ry="13" stroke="var(--color-brand-red)" strokeWidth="2" />
      <ellipse className="conn-ring" style={{ animationDelay: "1.2s" }} cx="120" cy="192" rx="30" ry="13" stroke="var(--color-brand-red)" strokeWidth="2" />
      <ellipse className="conn-pin-shadow" cx="120" cy="192" rx="13" ry="5" fill="#14183a" opacity="0.35" />
      <g className="conn-pin">
        <path d="M120 190C120 190 82 142 82 112A38 38 0 1 1 158 112C158 142 120 190 120 190Z" fill="var(--color-brand-red)" stroke="#7a0f14" strokeWidth="1.5" />
        <circle cx="120" cy="112" r="23" fill="#fff" stroke="#fad000" strokeWidth="3" />
        <path d="M110 112V120C110 124 130 124 130 120V112Z" fill="#232a5c" />
        <path d="M120 100L137 109 120 118 103 109Z" fill="#14183a" />
      </g>
    </svg>
  );
}

// Open book between gold lines, closing this section before the Chief Mentor's message
function BookOrnament() {
  return (
    <div className="mt-5 lg:mt-6 flex items-center gap-2 sm:gap-3" aria-hidden="true">
      <span className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-transparent to-[#e0b13c]" />
      <span className="size-2 rotate-45 bg-brand-red" />
      <svg className="w-[120px] sm:w-[150px] h-auto shrink-0 overflow-visible" viewBox="0 0 150 64" fill="none">
        {[
          { x: 18, delay: "0s" },
          { x: 132, delay: "1s" },
        ].map((s) => (
          <g key={s.x} transform={`translate(${s.x} 32)`}>
            <path className="why-star" style={{ animationDelay: s.delay }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#fad000" />
          </g>
        ))}
        <path d="M36 16V55C52 53 65 55 75 62C85 55 98 53 114 55V16Z" fill="var(--color-brand-red)" stroke="#7a0f14" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M75 20C65 11 53 9 41 11V50C53 48 65 50 75 58Z" fill="#fffdf8" stroke="#c9971c" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M75 20C85 11 97 9 109 11V50C97 48 85 50 75 58Z" fill="#fffdf8" stroke="#c9971c" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M48 20C56 19 63 21 69 26M48 29C56 28 63 30 69 35M48 38C56 37 63 39 69 44M102 20C94 19 87 21 81 26M102 29C94 28 87 30 81 35M102 38C94 37 87 39 81 44" stroke="#e3b64a" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="size-2 rotate-45 bg-brand-red" />
      <span className="h-[2px] flex-1 rounded-full bg-gradient-to-l from-transparent to-[#e0b13c]" />
    </div>
  );
}

// Home-page enquiry section: form and map share one card, short enough to fit a desktop screen.
export default function ConnectSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-5 lg:pt-6 pb-4 lg:pb-5 bg-white scroll-mt-[136px]"
    >
      {/* Side animations in the page margins (wide screens): form on the left, location pin on the right */}
      <div className="hidden min-[1700px]:flex pointer-events-none absolute left-16 top-[30%] w-[calc(50%-704px)] justify-center" aria-hidden="true">
        <FormArt className="w-[90%] max-w-[220px]" />
      </div>
      <div className="hidden min-[1700px]:flex pointer-events-none absolute right-16 top-[30%] w-[calc(50%-704px)] justify-center" aria-hidden="true">
        <PinArt className="w-[90%] max-w-[220px]" />
      </div>

      <div className="relative site-container">
        {/* The same animations beside the heading on laptops, where the margins are too narrow */}
        <div className="hidden xl:max-[1699px]:block pointer-events-none absolute left-0 top-0" aria-hidden="true">
          <FormArt className="w-[100px]" />
        </div>
        <div className="hidden xl:max-[1699px]:block pointer-events-none absolute right-0 top-0" aria-hidden="true">
          <PinArt className="w-[100px]" />
        </div>

        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#14183a]">Admissions 2027–28</span>
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
          </div>
          <div className="mt-1 flex items-center justify-center gap-3 sm:gap-5">
            <Image src="/images/awards/laurel-left.webp" alt="" width={52} height={82} className="w-6 sm:w-8 h-auto shrink-0" />
            <h2 className="font-heading font-black text-3xl sm:text-[2.6rem] leading-tight tracking-tight text-[#14183a]">
              Connect with <span className="text-brand-red">Achariya</span>
            </h2>
            <Image src="/images/awards/laurel-right.webp" alt="" width={52} height={82} className="w-6 sm:w-8 h-auto shrink-0" />
          </div>
          <p className="mt-1 text-sm sm:text-[15px] font-medium text-slate-700">
            Find your nearest campus and register your enquiry — our admissions team will reach out to you.
          </p>
        </div>

        {/* Form + map card */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5 lg:gap-6 rounded-3xl bg-white p-4 sm:p-5 ring-1 ring-amber-200 shadow-[0_24px_60px_-28px_rgba(120,0,8,0.4)]">
          <div className="lg:pr-6 lg:border-r lg:border-slate-200">
            <AdmissionForm sourcePage="home" compact />
          </div>

          {/* The map fills the form's height on desktop rather than setting it */}
          <div className="relative h-[340px] lg:h-auto rounded-2xl overflow-hidden ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(20,24,58,0.45)] [&_.leaflet-container]:!min-h-0">
            <div className="absolute inset-0">
              <AchariyaMap />
            </div>
            <div className="absolute top-3 right-3 z-20 flex items-center gap-3 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#14183a] shadow-lg">
              <span className="flex items-center gap-1.5">
                <Image src={schoolPin} alt="" width={18} height={18} /> Schools
              </span>
              <span className="h-4 w-px bg-slate-200" />
              <span className="flex items-center gap-1.5">
                <Image src={collegePin} alt="" width={18} height={18} /> Colleges
              </span>
            </div>
          </div>
        </div>

        <BookOrnament />
      </div>
    </section>
  );
}
