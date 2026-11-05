"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import AdmissionForm from "@/components/home/AdmissionForm";
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";

const AchariyaMap = dynamic(() => import("@/components/contact/AchariyaMap"), { ssr: false });

// Home-page enquiry section: form and map share one card, short enough to fit a desktop screen.
export default function ConnectSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-5 lg:pt-6 pb-20 lg:pb-28 bg-white scroll-mt-[136px]"
    >
      <div className="relative site-container">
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
      </div>

      {/* Lotus divider: gold and maroon band tapering into a gold lotus at the centre */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24" aria-hidden="true">
        <svg data-wave className="absolute inset-0 w-full h-full" viewBox="0 0 1440 96" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lotus-band-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c9962a" />
              <stop offset="35%" stopColor="#f2cf63" />
              <stop offset="100%" stopColor="#e0b13c" />
            </linearGradient>
          </defs>
          {[false, true].map((mirror) => (
            <g key={String(mirror)} transform={mirror ? "matrix(-1 0 0 1 1440 0)" : undefined}>
              <path d="M0 26C110 30 220 50 340 70C440 84 570 84 720 82V84C560 90 420 90 300 78C180 66 80 54 0 52Z" fill="url(#lotus-band-gold)" />
              <path d="M0 52C80 54 180 66 300 78C360 84 410 87 470 88C340 96 170 94 0 92Z" fill="#7a0f14" />
            </g>
          ))}
        </svg>
        {/* Lotus keeps its shape at every width, so it sits in its own SVG */}
        <svg className="absolute left-1/2 bottom-1 -translate-x-1/2 w-[150px] sm:w-[210px] h-auto" viewBox="0 0 210 84" fill="none">
          <defs>
            <linearGradient id="lotus-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6d976" />
              <stop offset="100%" stopColor="#c9962a" />
            </linearGradient>
          </defs>
          <g stroke="url(#lotus-gold)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
            <path d="M105 6C94 20 94 40 105 58C116 40 116 20 105 6Z" fill="#fff8e6" />
            <path d="M84 16C78 32 84 48 105 58C100 42 96 28 84 16Z" fill="#fff8e6" />
            <path d="M126 16C132 32 126 48 105 58C110 42 114 28 126 16Z" fill="#fff8e6" />
            <path d="M64 30C64 44 80 56 105 58C92 48 80 38 64 30Z" fill="#fff8e6" />
            <path d="M146 30C146 44 130 56 105 58C118 48 130 38 146 30Z" fill="#fff8e6" />
            <path d="M48 46C60 56 82 62 105 58C84 52 66 48 48 46Z" fill="#fff8e6" />
            <path d="M162 46C150 56 128 62 105 58C126 52 144 48 162 46Z" fill="#fff8e6" />
          </g>
          <circle cx="105" cy="68" r="4" fill="#e0b13c" />
          <path d="M34 54l4-4 4 4-4 4zM168 54l4-4 4 4-4 4z" fill="#c9962a" />
        </svg>
      </div>
    </section>
  );
}
