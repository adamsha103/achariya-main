import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Heart, Sprout, PersonStanding, Leaf, ArrowRight, ChevronRight, Footprints, Palette, Users, CalendarDays } from "lucide-react";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const HOLISTIC = [
  {
    icon: Heart,
    motion: "hol-heart",
    title: "Values",
    desc: "Gratitude, respect and compassion – lived every day through practice and stories.",
  },
  {
    icon: Sprout,
    motion: "hol-grow",
    title: "Life Skills",
    desc: "Leadership, teamwork and practical skills – from community service to public speaking – built on self-discipline and self-esteem.",
  },
  {
    icon: PersonStanding,
    motion: "hol-stretch",
    title: "Wellbeing",
    desc: "Meditation, yoga and mindfulness – the inner engineering for a calm, focused and resilient mind.",
  },
];

const MAROON_BAND = "from-[#98141a]/95 to-[#6d0d12]/95";
const NAVY_BAND = "from-[#27306f]/95 to-[#14183a]/95";

const BEYOND = [
  { img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015015/sports-2_hy2h0y.webp", pos: "object-[50%_40%]", icon: Footprints, label: "Sports", href: "/campus-life/infrastructure/sports-infrastructure", band: MAROON_BAND },
  { img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015012/arts-2_sqexlv.webp", pos: "object-[62%_40%]", icon: Palette, label: "Arts", href: "/campus-life/five-arts", band: NAVY_BAND },
  { img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015013/clubs-2_rxmapl.webp", pos: "object-[48%_40%]", icon: Users, label: "Clubs", href: "/campus-life", band: NAVY_BAND },
  { img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015014/events-2_ruuid2.webp", pos: "object-[55%_40%]", icon: CalendarDays, label: "Events", href: "/campus-life/celebration", band: MAROON_BAND },
];

const GOLD_ARROW = "shrink-0 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] text-[#14183a] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:translate-x-1";

function SectionHeading({ tag, plain, accent, sub }: { tag: string; plain: string; accent: string; sub: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="h-[3px] w-10 rounded-full bg-brand-red" />
        <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">{tag}</span>
      </div>
      <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2.5 sm:mt-3 font-bold min-[400px]:text-3xl tracking-tight text-[#14183a]">
        {plain}{" "}
        <span className="relative inline-block text-brand-red">
          {accent}
          {/* Gold swoosh under the word and spark lines above it */}
          <svg className="absolute -top-[0.35em] -right-[0.45em] w-[0.5em] h-[0.5em]" viewBox="0 0 24 24" fill="none" stroke="#f5b800" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M4 14l5-10M11 18l9-8M14 22l8-3" />
          </svg>
        </span>
      </h2>
      <p className="mt-3 sm:mt-5 text-[14px] sm:text-base text-[#14183a]">{sub}</p>
    </div>
  );
}

// Holistic Education and Beyond Academics sit side by side, as the site brief suggests.
export default function HolisticAndBeyond() {
  return (
    <section className="relative isolate overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
      {/* Moving gold backdrop behind the section, as on the inner pages */}
      <FlowArt id="holistic-flow" lines={false} className="-z-10" />
      {/* Animated gold medals at both sides, as on the inner pages */}
      <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="badge" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.2s" />
      <div className="relative site-container grid gap-10 sm:gap-12 xl:gap-0 xl:grid-cols-2">
        {/* Holistic Education */}
        <div className="xl:pr-12">
          <SectionHeading tag="Mind, body & character" plain="Holistic" accent="Education" sub="We nurture the whole child – mind, body and character – not just the marks." />
          <div className="mt-5 sm:mt-7 space-y-3 sm:space-y-4">
            {HOLISTIC.map((h, i) => (
              <Link style={enterDelay(i, 1)}
                key={h.title}
                href="/testimonials"
                className={`${enter(i, 1)} ll-card group block rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
              >
                <span className={`relative flex items-center gap-3 sm:gap-4 overflow-hidden rounded-[calc(1rem-1.5px)] p-3.5 sm:p-5 ${IVORY}`}>
                  <span
                    className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                    style={{ animationDelay: `${i * 1.4}s` }}
                    aria-hidden="true"
                  />
                  <Medal icon={h.icon} className="relative shrink-0 w-11 h-11 sm:w-16 sm:h-16" iconSize={22} iconClassName={h.motion} />
                  <span className="relative min-w-0 flex-1">
                    <span className="block font-heading font-black text-[#14183a] text-[17px] sm:text-xl">{h.title}</span>
                    <span className="mt-1 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                    <span className="mt-1.5 block text-[13px] sm:text-sm text-slate-600 leading-relaxed">{h.desc}</span>
                  </span>
                  <span className={`relative shrink-0 w-7 h-7 sm:w-8 sm:h-8 ${GOLD_ARROW}`}>
                    <ChevronRight size={18} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 mx-auto w-fit flex items-center gap-2 rounded-full bg-[#fffaf1] ring-1 ring-[#e6cf9a] px-4 sm:px-5 py-2 text-[12.5px] sm:text-sm font-medium text-[#14183a] shadow-[0_10px_20px_-14px_rgba(120,80,0,0.7)]">
            <Leaf size={18} className="text-[#b57f12]" />
            Practised daily, from pre-primary to Grade 12.
          </p>
        </div>

        {/* Beyond Academics */}
        <div className="xl:pl-12 xl:border-l border-[#e6cf9a]">
          <SectionHeading tag="Sports, arts, clubs & events" plain="Beyond" accent="Academics" sub="Every child discovers a passion beyond the classroom – and a stage to express it." />
          <div className="mt-5 sm:mt-7 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-2 gap-3 sm:gap-4">
            {BEYOND.map((b, i) => (
              <Link style={enterDelay(i, 2)}
                key={b.label}
                href={b.href}
                className={`${enter(i, 2)} ll-card group block rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
              >
                <span className="relative block overflow-hidden rounded-[calc(1rem-1.5px)]">
                  <span className="ll-photo relative block aspect-[4/3] sm:aspect-[266/150] overflow-hidden">
                    <Image
                      src={b.img}
                      alt={b.label}
                      fill
                      sizes="(min-width: 1280px) 22vw, 50vw"
                      className={`object-cover ${b.pos}`}
                    />
                    <span
                      className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                      style={{ animationDelay: `${i * 1.4}s` }}
                      aria-hidden="true"
                    />
                  </span>
                  {/* Maroon or navy label band with a gold edge, over the bottom of the photo */}
                  <span className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-[#e3b64a] bg-gradient-to-r ${b.band} px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-white`}>
                    <span className="flex items-center gap-1.5 sm:gap-2 font-heading font-black text-sm sm:text-lg">
                      <b.icon size={20} className="text-[#f0cf7a]" /> {b.label}
                    </span>
                    <span className={`w-6 h-6 sm:w-7 sm:h-7 ${GOLD_ARROW}`}>
                      <ChevronRight size={16} />
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/campus-life/infrastructure/sports-infrastructure"
              className="ll-cta group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] text-white font-bold text-sm px-7 py-3.5 shadow-[0_12px_22px_-10px_rgba(120,0,8,0.8)]"
            >
              Explore Sports <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/campus-life/celebration"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#c9962c] bg-white text-[#14183a] hover:bg-[#fdf4e1] font-bold text-sm px-6 py-3 transition-colors"
            >
              Explore Celebrations <ArrowRight size={16} className="text-brand-red transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
