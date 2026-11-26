import Link from "next/link";
import { ArrowDown, ArrowRight, Award, BookOpenText, Brain, Compass, Crown, Heart, Lightbulb, ShieldCheck, Target } from "lucide-react";

// Every idea here comes from the Chief Mentor's message above.
const NURTURES = [
  { icon: Brain, label: "Intellectual Capacity" },
  { icon: Heart, label: "Human Values" },
  { icon: ShieldCheck, label: "Character" },
  { icon: Crown, label: "Leadership" },
  { icon: Lightbulb, label: "Critical Thinking" },
  { icon: Target, label: "Confidence" },
];

const LINKS = [
  { icon: Compass, label: "Vision and Mission", href: "/visionmission" },
  { icon: BookOpenText, label: "Why ACHARIYA", href: "/testimonials" },
  { icon: Award, label: "Awards & Recognition", href: "/awards" },
];

const CARD = "rounded-2xl border p-5 sm:p-6 shadow-[0_18px_40px_-26px_rgba(120,80,0,0.55)] transition-all duration-300 hover:-translate-y-1";
const LIGHT_CARD = `${CARD} bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] border-[#e6cf9a] hover:border-[#d4a437]`;

function CardTitle({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <>
      <h3 className={`font-bold text-lg sm:text-xl ${dark ? "text-white" : "text-[#14183a]"}`}>{children}</h3>
      <span className="mt-1.5 block h-[2px] w-10 rounded-full bg-[#d4a437]" aria-hidden="true" />
    </>
  );
}

export default function MentorMessageExtras() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* The move from information to intelligence */}
      <div className={LIGHT_CARD}>
        <CardTitle>The Shift We Lead</CardTitle>
        <div className="mt-4 rounded-xl bg-slate-100 px-4 py-3">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">From</span>
          <span className="mt-0.5 block text-sm font-medium text-slate-600">Traditional, information-based schooling</span>
        </div>
        <span className="relative z-10 -my-2 mx-auto w-8 h-8 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-2 ring-white text-[#14183a] flex items-center justify-center" aria-hidden="true">
          <ArrowDown size={16} strokeWidth={2.5} />
        </span>
        <div className="rounded-xl bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] px-4 py-3">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#f0cf7a]">To</span>
          <span className="mt-0.5 block text-sm font-semibold text-white">21st-century intelligence-based learning</span>
        </div>
      </div>

      {/* What the message says every child gains */}
      <div className={LIGHT_CARD}>
        <CardTitle>What We Nurture</CardTitle>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3.5">
          {NURTURES.map((n) => (
            <li key={n.label} className="flex items-center gap-2.5 text-sm font-medium text-[#14183a]">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] text-[#f0cf7a] flex items-center justify-center">
                <n.icon size={17} strokeWidth={1.8} />
              </span>
              <span className="leading-tight">{n.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Where to read more */}
      <div className={`${CARD} border-[#e3b64a]/50 bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_70%,#0e1130_100%)]`}>
        <CardTitle dark>Explore More</CardTitle>
        <ul className="mt-4 space-y-2.5">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#e3b64a] hover:bg-white/10"
              >
                <l.icon size={18} strokeWidth={1.8} className="shrink-0 text-[#f0cf7a]" />
                <span className="flex-1">{l.label}</span>
                <ArrowRight size={16} className="shrink-0 text-[#f0cf7a] transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
