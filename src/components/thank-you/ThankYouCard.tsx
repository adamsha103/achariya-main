"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "@/components/ui/SmartImage";
import { CheckCircle2, Home, Phone, RotateCcw } from "lucide-react";

export const THANK_YOU_STORAGE_KEY = "achariya_thank_you";

export interface ThankYouData {
  ref?: string;
  type?: "school" | "college" | "contact" | "alumni";
  source?: string;
  fallback?: "email";
}

const RETURN_HREF_BY_SOURCE: Record<string, { href: string; label: string }> = {
  home: { href: "/#connect", label: "Submit Another Enquiry" },
  "campus-finder": { href: "/#find-campuses", label: "Explore More Campuses" },
  contact: { href: "/contact", label: "Back to Contact Page" },
  admissions: { href: "/admissions", label: "Submit Another Enquiry" },
  colleges: { href: "/colleges", label: "Back to Colleges" },
  alumni: { href: "/alumni", label: "Back to Alumni Page" },
};

const LAUREL_LEFT =
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014856/laurel-left_nngvz4.webp";
const LAUREL_RIGHT =
  "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014858/laurel-right_qqvevj.webp";

const subscribe = () => () => {};
const getServerSnapshot = () => null;
const getClientSnapshot = () => {
  try {
    return window.sessionStorage.getItem(THANK_YOU_STORAGE_KEY);
  } catch {
    return null;
  }
};

function parseData(raw: string | null): ThankYouData {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as ThankYouData;
  } catch {
    return {};
  }
}

export default function ThankYouCard() {
  const raw = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const data = parseData(raw);

  const ref = (data.ref ?? "").trim();
  const type = (data.type ?? "").toLowerCase();
  const source = (data.source ?? "").toLowerCase();
  const isAlumni = type === "alumni";
  const isCollege = type === "college";
  const isEmailFallback = data.fallback === "email";

  const heading = isAlumni ? "Thank You for Reconnecting!" : "Thank You!";
  const eyebrow = isAlumni
    ? "ACHARIYA Alumni Network"
    : isCollege
      ? "College Admission Enquiry"
      : "Admissions 2027–28";

  const returnAction = RETURN_HREF_BY_SOURCE[source] ?? {
    href: "/admissions",
    label: "Submit Another Enquiry",
  };

  return (
    <div className="mx-auto w-full max-w-[40rem] lg:max-w-[42rem] rounded-2xl sm:rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_34px_rgba(240,191,60,0.34),0_26px_54px_-24px_rgba(20,24,58,0.45)]">
      <div className="relative overflow-hidden rounded-[calc(1rem-2px)] sm:rounded-[calc(1.5rem-2px)] bg-white/95 backdrop-blur-md px-4 py-7 min-[380px]:px-6 sm:px-10 sm:py-10 lg:px-12 lg:py-12 text-center">
        {/* Soft top highlight */}
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(255,240,168,0.32),transparent_70%)]"
          aria-hidden="true"
        />

        {/* Animated emerald confirmation badge */}
        <div className="relative mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-emerald-50 ring-2 ring-emerald-200/90 text-emerald-600 shadow-[0_10px_24px_-10px_rgba(16,185,129,0.55)]">
          <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={2.2} aria-hidden="true" />
        </div>

        {/* Eyebrow */}
        <div className="relative mt-4 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3">
          <span className="h-[2px] w-7 sm:w-12 rounded-full bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          <p className="text-[10px] min-[380px]:text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] sm:tracking-[0.26em] text-[#98141a]">
            {eyebrow}
          </p>
          <span className="h-[2px] w-7 sm:w-12 rounded-full bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </div>

        {/* Heading with left/right swaying gold laurels */}
        <div className="relative mt-2 flex items-center justify-center gap-2.5 sm:gap-4">
          <Image
            src={LAUREL_LEFT}
            alt=""
            width={52}
            height={82}
            className="aw-sway w-5 min-[380px]:w-6 sm:w-8 h-auto shrink-0"
            aria-hidden="true"
          />
          <h1 className="serif-heading font-bold text-[1.75rem] min-[380px]:text-[2.15rem] sm:text-4xl lg:text-[3rem] leading-[1.15] tracking-tight text-[#14183a]">
            {heading}
          </h1>
          <Image
            src={LAUREL_RIGHT}
            alt=""
            width={52}
            height={82}
            style={{ animationDelay: "-2.5s" }}
            className="aw-sway w-5 min-[380px]:w-6 sm:w-8 h-auto shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* Gold diamond divider */}
        <span className="relative mt-3 sm:mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-[2px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#c9962c]" />
          <span className="h-2 w-2 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
          <span className="h-[2px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#c9962c]" />
        </span>

        {/* Reference ID badge */}
        {ref && (
          <div className="relative mt-4 sm:mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#fdf8ef] px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#14183a] ring-1 ring-[#e6cf9a]">
            <span className="text-slate-600">Reference ID:</span>
            <strong className="font-mono font-bold tracking-wide text-[#98141a] break-all">{ref}</strong>
          </div>
        )}

        {/* Message */}
        <p className="relative mt-4 sm:mt-5 mx-auto max-w-lg text-[13.5px] sm:text-base lg:text-[1.0625rem] leading-relaxed text-slate-600">
          {isAlumni ? (
            isEmailFallback ? (
              <>
                Your email app has opened with your alumni registration details filled in. Press{" "}
                <strong className="text-[#14183a]">Send</strong> and our alumni team will get in touch with you shortly.
              </>
            ) : (
              <>
                We have received your alumni registration. Our alumni team will connect with you shortly.
              </>
            )
          ) : isEmailFallback ? (
            <>
              Your email app has opened with your enquiry details filled in. Press{" "}
              <strong className="text-[#14183a]">Send</strong> to reach our admissions team, or call us directly below.
            </>
          ) : (
            <>
              We have received your enquiry. Our admissions team will call you shortly to guide you through the next steps.
            </>
          )}
        </p>

        {/* Helpline strip */}
        <div className="relative mt-5 sm:mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-x-6 sm:gap-y-2 rounded-2xl bg-[#fdf8ef] px-4 sm:px-5 py-3.5 sm:py-4 text-[13px] sm:text-sm ring-1 ring-[#ecdfc6]">
          <a
            href="tel:18008901969"
            className="inline-flex items-center gap-2 font-bold text-[#14183a] hover:text-[#98141a] transition-colors"
          >
            <Phone size={15} className="shrink-0 text-[#98141a]" aria-hidden="true" />
            <span>
              1800 890 1969 <span className="text-xs font-normal text-slate-500">(Toll-Free)</span>
            </span>
          </a>
          <span className="hidden sm:inline h-4 w-px bg-[#e6cf9a]" aria-hidden="true" />
          <a
            href="tel:+916232396232"
            className="inline-flex items-center gap-2 font-bold text-[#14183a] hover:text-[#98141a] transition-colors"
          >
            <Phone size={15} className="shrink-0 text-[#98141a]" aria-hidden="true" />
            <span>+91 62323 96232</span>
          </a>
        </div>

        {/* Action buttons: stacked full-width on narrow phones, side-by-side pills from sm+ */}
        <div className="relative mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Link
            href="/"
            className="relative overflow-hidden inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-bold text-white ring-2 ring-[#e8b531] shadow-[0_0_20px_rgba(240,191,60,0.4)] transition-transform hover:-translate-y-0.5"
          >
            <span
              className="why-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              aria-hidden="true"
            />
            <Home size={16} className="text-[#f6c945]" aria-hidden="true" /> Back to Home
          </Link>
          <Link
            href={returnAction.href}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-bold text-[#14183a] ring-1 ring-[#d8be84] hover:bg-[#fdf8ef] hover:ring-[#c9962c] transition-all"
          >
            <RotateCcw size={15} className="text-[#98141a]" aria-hidden="true" /> {returnAction.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
