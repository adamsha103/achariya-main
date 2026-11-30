import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Award, Headset, Mail, Phone, Trophy } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

// Two navy cards side by side, used inside the Awards FAQ block: "Need More Information?" slides in
// from the left, "Rankings & Records" from the right.
const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
const MEDAL = "bg-[radial-gradient(circle_at_50%_30%,#fff3a6_0%,#ffd84a_35%,#f2b51c_70%,#d18f0a_100%)]";
const GOLD_BUTTON =
  "inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fde68a] via-[#f6c945] to-[#d9a21b] px-6 py-2.5 font-bold text-[#14183a] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform hover:-translate-y-0.5";

function Card({ children, art }: { children: ReactNode; art: ReactNode }) {
  return (
    <div className="group relative h-full rounded-3xl p-[1.5px] bg-[linear-gradient(120deg,#f0cf7a_0%,#8f6c22_30%,#e3b64a_60%,#8f6c22_85%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(13,18,64,0.9)] transition-transform duration-500 hover:-translate-y-1">
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_15%_0%,#2f3a86_0%,#161d5a_50%,#0d1240_100%)] px-6 sm:px-8 py-6 text-white flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
        {art}
        <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" aria-hidden="true" />
        {/* Gold waves along the bottom */}
        <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-10" aria-hidden="true">
          <defs>
            <linearGradient id="hc-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f2c14e" stopOpacity="0" />
              <stop offset="0.5" stopColor="#f6d77a" />
              <stop offset="1" stopColor="#f2c14e" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M0 58C150 30 330 62 600 20" fill="none" stroke="url(#hc-gold)" strokeWidth="3" />
          <path d="M120 60C260 42 420 60 600 36" fill="none" stroke="url(#hc-gold)" strokeWidth="1.5" opacity="0.7" />
        </svg>
        {children}
      </div>
    </div>
  );
}

export default function HelpCards() {
  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-7 overflow-x-clip lg:overflow-visible">
      {/* Need More Information? */}
      <Reveal from="left" className="h-full">
        <Card
          art={
            // A campus building fading in on the right
            <Image
              src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021454/cta-building_qtgxqb.webp"
              alt=""
              width={1600}
              height={925}
              sizes="400px"
              className="pointer-events-none absolute right-0 bottom-0 h-full w-[55%] object-cover object-left opacity-20 grayscale mix-blend-luminosity [mask-image:linear-gradient(90deg,transparent_0%,#000_60%)]"
              aria-hidden="true"
            />
          }
        >
          <span className="relative shrink-0 flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem]" aria-hidden="true">
            <span className="absolute inset-0 rounded-full ring-2 ring-[#f0cf7a]/60 animate-ping [animation-duration:2.6s]" />
            <span className={`relative flex items-center justify-center w-full h-full rounded-full ${MEDAL} text-[#14183a] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.7)]`}>
              <Headset size={30} strokeWidth={2} />
            </span>
          </span>
          <div className="relative flex-1 flex flex-col items-center sm:items-start text-center sm:text-left h-full">
            <span className="block text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#f0cf7a]">We&apos;re Here to Help</span>
            <p className="mt-1 font-bold text-2xl sm:text-[1.7rem] leading-tight" style={SERIF}>
              Need More <span className={GOLD_TEXT} style={SERIF}>Information?</span>
            </p>
            <p className="mt-1.5 text-sm sm:text-base text-white/85">Get in touch with our team.</p>
            <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-1.5 text-sm sm:text-[15px] font-semibold">
              <a href="tel:18008901969" className="inline-flex items-center gap-2 text-white/90 hover:text-[#f6c945]">
                <Phone size={16} className="text-[#f6c945]" aria-hidden="true" /> 1800 890 1969 <span className="text-xs font-medium text-white/60">(Toll Free)</span>
              </a>
              <a href="mailto:hello@achariya.org" className="inline-flex items-center gap-2 text-white/90 hover:text-[#f6c945]">
                <Mail size={16} className="text-[#f6c945]" aria-hidden="true" /> hello@achariya.org
              </a>
            </div>
            <span className="flex-1 min-h-4" aria-hidden="true" />
            <Link href="/contact" className={`group/btn sm:self-start ${GOLD_BUTTON}`}>
              Contact Us <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </Reveal>

      {/* Rankings & Records */}
      <Reveal from="right" delay={0.1} className="h-full">
        <Card
          art={
            // A large laurel trophy on the right
            <span className="hidden sm:flex pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 items-center justify-center w-40 h-36 opacity-60" aria-hidden="true">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute left-0 bottom-0 h-full w-auto" />
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute right-0 bottom-0 h-full w-auto -scale-x-100" />
              <Trophy size={64} strokeWidth={1.4} className="relative text-[#c9d2ff]/70 fill-white/10" />
            </span>
          }
        >
          <span className={`relative shrink-0 flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-full ${MEDAL} text-[#14183a] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`} aria-hidden="true">
            <Trophy size={30} strokeWidth={2} />
          </span>
          <div className="relative flex-1 flex flex-col items-center sm:items-start text-center sm:text-left h-full sm:pr-36">
            <span className="block text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#f0cf7a]">Explore More</span>
            <p className="mt-1 font-bold text-2xl sm:text-[1.7rem] leading-tight" style={SERIF}>
              Rankings &amp; <span className={GOLD_TEXT} style={SERIF}>Records</span>
            </p>
            <ul className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
              {["School rankings", "The British Council award", "The Swachh Vidyalaya Puraskar"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] ring-1 ring-white/15 px-3 py-1 text-xs sm:text-sm text-white/90">
                  <Award size={14} className="text-[#f6c945]" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <span className="flex-1 min-h-4" aria-hidden="true" />
            <Link href="/awards/rankings-and-records" className={`group/btn sm:self-start ${GOLD_BUTTON}`}>
              Open Page <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
