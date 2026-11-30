"use client";

import React, { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { allSchoolsData } from "@/data/allSchoolsData";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import CardReveal from "@/components/ui/CardReveal";
import AdmissionForm from "@/components/home/AdmissionForm";
// Import SVGs as static assets from the src/assets/images folder
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const facebookIcon = assetImg("sm/3dicons-facebook-front-color.webp");
const instagramIcon = assetImg("sm/3dicons-instagram-front-color.webp");
const linkedinIcon = assetImg("sm/3dicons-linkedin-front-color.webp");
const xIcon = assetImg("sm/3dicons-x-front-color.webp");
const youtubeIcon = assetImg("sm/3dicons-youtube-front-color.webp");


// ─── Leaflet map loaded only on client (SSR-safe) ─────────────────────────────
const AchariyaMap = dynamic(() => import("./AchariyaMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] bg-brand-dark/10 rounded-[16px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-brand-dark/40">
        <svg className="w-8 h-8 animate-spin text-brand-red" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        <span className="text-sm font-sans font-medium">Loading map…</span>
      </div>
    </div>
  ),
});

// ─── Types ─────────────────────────────────────────────────────────────────────
interface FormState {
  studentName: string;
  parentName: string;
  dob: string;
  location: string;
  countryCode: string;
  mobile: string;
  academicYear: string;
  region: string;
  campus: string;
  grade: string;
}

const COUNTRY_CODES = [
  { code: "+91",  label: "+91 (India)" },
  { code: "+1",   label: "+1 (USA / Canada)" },
  { code: "+44",  label: "+44 (UK)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+65",  label: "+65 (Singapore)" },
  { code: "+61",  label: "+61 (Australia)" },
  { code: "+49",  label: "+49 (Germany)" },
  { code: "+33",  label: "+33 (France)" },
  { code: "+81",  label: "+81 (Japan)" },
  { code: "+86",  label: "+86 (China)" },
];

// ─── Shared chevron icon ──────────────────────────────────────────────────────
const ChevronDown = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

// ─── Reusable input ───────────────────────────────────────────────────────────
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
        {label}
        {required && <span className="text-brand-red ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50 placeholder:text-brand-dark/40 placeholder:font-normal";

const selectCls =
  inputCls + " appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Contact({ source = "contact" }: { source?: "contact" | "admissions" } = {}) {
  const dynamicSchools: any[] = allSchoolsData;

  const [form, setForm] = useState<FormState>({
    studentName: "",
    parentName: "",
    dob: "",
    location: "",
    countryCode: "+91",
    mobile: "",
    academicYear: "2027–2028",
    region: "",
    campus: "",
    grade: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ── Derived lists ────────────────────────────────────────────────────────
  const REGIONS = ["Chennai", "Puducherry", "Tamil Nadu"];

  const campusesForRegion = useMemo(() => {
    if (!form.region) return [];
    const seen = new Set<string>();
    return dynamicSchools
      .filter((s) => {
        if (form.region === "Chennai") return s.district === "Chennai";
        if (form.region === "Puducherry") return s.state === "Puducherry";
        // Tamil Nadu — everything except Chennai-district-only entries that overlap
        return s.state === "Tamil Nadu" && s.district !== "Chennai";
      })
      .filter((s) => {
        if (seen.has(s.schoolCode)) return false;
        seen.add(s.schoolCode);
        return true;
      });
  }, [dynamicSchools, form.region]);

  const gradesForCampus = useMemo(() => {
    if (!form.campus) return [];
    const school = dynamicSchools.find((s) => s.schoolCode === form.campus);
    return school?.classesOffered ?? [];
  }, [dynamicSchools, form.campus]);

  // ── Field change helper ──────────────────────────────────────────────────
  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => {
        const next = { ...prev, [field]: e.target.value };
        if (field === "region") { next.campus = ""; next.grade = ""; }
        if (field === "campus") { next.grade = ""; }
        return next;
      });
    };

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({
      studentName: "", parentName: "", dob: "", location: "",
      countryCode: "+91", mobile: "", academicYear: "2027–2028",
      region: "", campus: "", grade: "",
    });
  };

  const SOCIALS = [
    { name: "Facebook", icon: facebookIcon, href: "https://www.facebook.com/AchariyaWorldClassEducation/" },
    { name: "Instagram", icon: instagramIcon, href: "https://www.instagram.com/achariya_world_class_education" },
    { name: "YouTube", icon: youtubeIcon, href: "https://www.youtube.com/c/AchariyaWorldClassEducation" },
    { name: "LinkedIn", icon: linkedinIcon, href: "https://www.linkedin.com/company/achariya-world-class-institutions" },
    { name: "X (Twitter)", icon: xIcon, href: "https://x.com/achariyaschools" },
  ];
  const MEDAL = "shrink-0 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
  const CARD = "rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.25),0_26px_50px_-26px_rgba(120,60,0,0.6)]";
  const INNER = "h-full rounded-[calc(1.5rem-2px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)]";

  return (
    <CreamSection id="contact">
      {/* Moving light and gold dust behind the content, and animated gold medals down both sides (as on A Day in ACHARIYA Life) */}
      <FlowArt id="contact-flow" lines={false} />
      <StageArt tone="medal" kind="pin" className="cp-drop left-[2%] top-[14%] w-14 h-14" delay="0s" />
      <StageArt tone="medal" kind="school" className="sg-bob left-[2%] top-[48%] w-16 h-16" delay="-1.2s" />
      <StageArt tone="medal" kind="compass" className="ce-spin left-[3%] top-[80%] w-14 h-14" delay="0s" />
      <StageArt tone="medal" kind="cap" className="aw-float right-[2%] top-[14%] w-16 h-16" delay="-0.6s" />
      <StageArt tone="medal" kind="pin" className="cp-drop right-[3%] top-[48%] w-14 h-14" delay="-1.6s" />
      <StageArt tone="medal" kind="star" className="aw-float right-[2%] top-[80%] w-14 h-14" delay="-2.2s" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <KitHeading eyebrow="Admissions 2027–28">
          Connect With <em className="text-[#98141a]" style={SERIF}>ACHARIYA</em>
        </KitHeading>
        <p className="-mt-1 text-center text-base sm:text-lg italic text-[#98141a]" style={SERIF}>Find your nearest campus and register your enquiry — our admissions team will reach out to you.</p>

        {/* The enquiry form beside the contact details */}
        <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
          <CardReveal from="left" float={false} className={`lg:col-span-8 ${CARD}`}>
            <div className={`${INNER} p-4 sm:p-8`}>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className={`${MEDAL} w-11 h-11 sm:w-14 sm:h-14`} aria-hidden="true"><GraduationCap strokeWidth={1.8} className="w-5 h-5 sm:w-[26px] sm:h-[26px]" /></span>
                <div>
                  <h2 className="text-[1.375rem] min-[400px]:text-[1.75rem] sm:text-4xl lg:text-[2.75rem] leading-tight font-bold text-[#14183a]" style={SERIF}>Admission <em className="text-[#98141a]" style={SERIF}>Enquiry</em></h2>
                  <p className="text-xs sm:text-sm text-slate-600">Share your details below – your child&apos;s ACHARIYA journey begins here.</p>
                </div>
              </div>
              <span className="mt-3 mb-3 sm:mt-4 sm:mb-5 flex items-center gap-2" aria-hidden="true"><span className="h-[2px] w-20 bg-gradient-to-r from-[#c9962c] to-transparent" /><span className="w-2 h-2 rotate-45 bg-[#c9962c]" /></span>
              <AdmissionForm sourcePage={source} compact hideHeading wide />
            </div>
          </CardReveal>

          <CardReveal from="right" float={false} delay={0.15} className={`lg:col-span-4 ${CARD}`}>
            <div className={`${INNER} p-6 sm:p-7 flex flex-col justify-between gap-6`}>
              <div className="flex items-center gap-3">
                <span className={`${MEDAL} w-12 h-12`} aria-hidden="true"><Phone size={20} strokeWidth={1.9} /></span>
                <div>
                  <h3 className="font-bold text-2xl text-[#14183a]" style={SERIF}>Get in <em className="text-[#98141a]" style={SERIF}>Touch</em></h3>
                  <p className="text-xs text-slate-600">Reach out to our corporate headquarters or admissions team directly.</p>
                </div>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-3">
                  <span className={`${MEDAL} w-10 h-10`} aria-hidden="true"><Phone size={16} /></span>
                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#98141a]">Admission Helpline</span>
                    <a href="tel:18008901969" className="block font-bold text-[#14183a] hover:text-[#98141a]">1800 890 1969 <span className="text-[10px] font-normal text-slate-500">(Toll-Free)</span></a>
                    <a href="tel:+916232396232" className="block font-bold text-[#14183a] hover:text-[#98141a]">+91 62323 96232</a>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className={`${MEDAL} w-10 h-10`} aria-hidden="true"><Mail size={16} /></span>
                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#98141a]">Email Support</span>
                    <a href="mailto:hello@achariya.org" className="block font-bold text-[#14183a] hover:text-[#98141a]">hello@achariya.org</a>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className={`${MEDAL} w-10 h-10`} aria-hidden="true"><MapPin size={16} /></span>
                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#98141a]">Corporate Headquarters</span>
                    <span className="block font-bold text-[#14183a] leading-snug">ACHARIYAPURAM, Villianur, Puducherry – 605 110, India</span>
                  </span>
                </li>
              </ul>
              <div>
                <span className="block border-t border-dashed border-[#e6cf9a] pt-5 font-bold text-lg text-[#14183a]" style={SERIF}>Follow <em className="text-[#98141a]" style={SERIF}>Our Journey</em></span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SOCIALS.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" title={s.name} className="flex items-center justify-center w-11 h-11 rounded-xl bg-white ring-1 ring-[#ecd9ae] shadow-sm transition-all hover:-translate-y-0.5 hover:ring-[#c9962c]">
                      <Image src={s.icon} alt={s.name} width={28} height={28} className="object-contain" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </CardReveal>
        </div>

        {/* Find our campuses */}
        <CardReveal float={false} className={`mt-8 ${CARD}`}>
          <div className={`${INNER} grid lg:grid-cols-12 gap-6 items-center p-5 sm:p-7`}>
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className={`${MEDAL} w-14 h-14`} aria-hidden="true"><MapPin size={24} strokeWidth={1.8} /></span>
                <h3 className="font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>Find Our <em className="text-[#98141a]" style={SERIF}>Campuses</em></h3>
              </div>
              <p className="mt-4 text-sm sm:text-base text-slate-700">Explore our ACHARIYA campuses across Tamil Nadu and Puducherry. Choose a region on the map to see its campuses.</p>
              <Link href="/#find-campuses" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_10px_20px_-10px_rgba(110,11,16,0.8)] transition-all hover:-translate-y-0.5">
                View All Campuses <ArrowRight size={16} className="text-[#f6c945]" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8 h-[460px] sm:h-[500px] overflow-hidden rounded-2xl ring-2 ring-[#e8b531]">
              <AchariyaMap />
            </div>
          </div>
        </CardReveal>
      </div>
    </CreamSection>
  );
}
