import Image from "next/image";
import Link from "next/link";
import { Heart, Sprout, PersonStanding, Leaf, ArrowRight, ChevronRight, Footprints, Palette, Users, CalendarDays } from "lucide-react";

const HOLISTIC = [
  {
    icon: Heart,
    motion: "hol-heart",
    tone: "bg-rose-100 text-brand-red",
    title: "Values",
    desc: "Gratitude, respect and compassion, taught through daily practice and stories.",
  },
  {
    icon: Sprout,
    motion: "hol-grow",
    tone: "bg-lime-100 text-green-600",
    title: "Life Skills",
    desc: "Leadership, teamwork and practical skills, from community service to public speaking.",
  },
  {
    icon: PersonStanding,
    motion: "hol-stretch",
    tone: "bg-indigo-100 text-indigo-600",
    title: "Wellbeing",
    desc: "Meditation, yoga and mindfulness for a calm, focused and resilient mind.",
  },
];

const BEYOND = [
  { img: "/images/beyond/sports.webp", icon: Footprints, label: "Sports", href: "/beyond-academics/sports", band: "from-[#98141a]/95 to-[#7a0f14]/95" },
  { img: "/images/beyond/arts.webp", icon: Palette, label: "Arts", href: "/beyond-academics/five-arts", band: "from-[#e08a00]/95 to-[#c26a00]/95" },
  { img: "/images/beyond/clubs.webp", icon: Users, label: "Clubs", href: "/trending-achariya/activities", band: "from-[#7c3aed]/95 to-[#5b21b6]/95" },
  { img: "/images/beyond/events.webp", icon: CalendarDays, label: "Events", href: "/beyond-academics/celebration", band: "from-[#3b4fd8]/95 to-[#2a3aa8]/95" },
];

function SectionHeading({ tag, plain, accent, sub }: { tag: string; plain: string; accent: string; sub: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="h-[3px] w-10 rounded-full bg-brand-red" />
        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#14183a]">{tag}</span>
      </div>
      <h2 className="mt-3 font-heading font-black text-4xl sm:text-5xl tracking-tight text-[#14183a]">
        {plain}{" "}
        <span className="relative inline-block text-brand-red">
          {accent}
          {/* Gold swoosh under the word and spark lines above it */}
          <svg className="absolute left-[8%] -bottom-[0.2em] w-[80%] h-[0.2em]" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 9C60 2 140 2 197 7" stroke="#fad000" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
          <svg className="absolute -top-[0.35em] -right-[0.45em] w-[0.5em] h-[0.5em]" viewBox="0 0 24 24" fill="none" stroke="#f5b800" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M4 14l5-10M11 18l9-8M14 22l8-3" />
          </svg>
        </span>
      </h2>
      <p className="mt-5 text-base text-[#14183a]">{sub}</p>
    </div>
  );
}

// Holistic Education and Beyond Academics sit side by side, as the site brief suggests.
export default function HolisticAndBeyond() {
  return (
    <section className="relative overflow-hidden pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
      <div className="relative site-container grid gap-12 xl:gap-0 xl:grid-cols-2">
        {/* Holistic Education */}
        <div className="xl:pr-12">
          <SectionHeading tag="Mind, body & character" plain="Holistic" accent="Education" sub="We grow the whole child, not just the marks." />
          <div className="mt-7 space-y-4">
            {HOLISTIC.map((h) => (
              <Link
                key={h.title}
                href="/why-achariya"
                className="group flex items-center gap-4 rounded-2xl bg-white border border-slate-100 p-4 sm:p-5 shadow-[0_12px_32px_-18px_rgba(120,0,8,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-red/25"
              >
                <span className={`w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl flex items-center justify-center ${h.tone}`}>
                  <h.icon size={28} className={h.motion} />
                </span>
                <span className="flex-1">
                  <span className="block font-heading font-black text-[#14183a] text-xl">{h.title}</span>
                  <span className="mt-1 block text-sm text-slate-600 leading-relaxed">{h.desc}</span>
                </span>
                <span className="w-8 h-8 shrink-0 rounded-full bg-rose-50 text-brand-red flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ChevronRight size={18} />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 mx-auto w-fit flex items-center gap-2 rounded-full bg-emerald-50 px-5 py-2 text-sm text-[#14183a]">
            <Leaf size={18} className="text-emerald-600" />
            Practised daily, from pre-primary to Grade 12.
          </p>
        </div>

        {/* Beyond Academics */}
        <div className="xl:pl-12 xl:border-l border-slate-200">
          <SectionHeading tag="Sports, arts, clubs & events" plain="Beyond" accent="Academics" sub="Every child finds something they love outside the classroom." />
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
            {BEYOND.map((b) => (
              <Link
                key={b.label}
                href={b.href}
                className="group relative block rounded-2xl overflow-hidden shadow-[0_12px_30px_-16px_rgba(120,0,8,0.4)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative block aspect-[4/3] sm:aspect-[266/150] overflow-hidden">
                  <Image
                    src={b.img}
                    alt={b.label}
                    fill
                    sizes="(min-width: 1280px) 22vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                {/* Coloured label band over the bottom of the photo */}
                <span className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-r ${b.band} px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-white`}>
                  <span className="flex items-center gap-1.5 sm:gap-2 font-heading font-black text-sm sm:text-lg">
                    <b.icon size={20} /> {b.label}
                  </span>
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#14183a] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ChevronRight size={16} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/beyond-academics/sports"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm px-7 py-3.5 shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5"
            >
              Explore Sports <ArrowRight size={16} />
            </Link>
            <Link
              href="/beyond-academics/celebration"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-red/60 text-brand-red hover:bg-rose-50 font-bold text-sm px-6 py-3 transition-colors"
            >
              Explore Celebrations <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
