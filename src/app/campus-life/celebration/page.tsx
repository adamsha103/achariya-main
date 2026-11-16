import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Flag, Flame, HeartHandshake, MapPin, Quote, Sparkles, type LucideIcon } from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import { Medal } from "@/components/home/PremiumParts";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import { breadcrumbSchema, eventSchema, pageMeta, webPageSchema } from "@/lib/seo";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { CELEBRATION_FAQS } from "@/data/pageFaqs";

// Celebrations & Events (ACHARIYA core content, "13. Celebrations & Events")

const PATH = "/campus-life/celebration";

export const metadata = pageMeta({
  title: "Celebrations & Events | We Celebrate Life | ACHARIYA",
  description:
    "At ACHARIYA, every celebration is a classroom without walls: Maha Shambala, festivals, Independence Day, Grandparents' Day, the Annual Sports Meet and 5 Arts showcases.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const FIVE_CS = ["Connect", "Create", "Co-Create", "Collaborate", "Celebrate"];

const WHY = [
  "Festivals root our children in culture.",
  "National days fill them with pride.",
  "Family days honour those who raised them.",
  "And our flagship gatherings bring the entire ACHARIYA family together as one.",
];

type Group = { icon: LucideIcon; title: string; items: string[]; photos: { src: string; alt: string }[]; link?: { label: string; href: string } };

const GROUPS: Group[] = [
  {
    icon: Sparkles,
    title: "Festivals",
    items: ["Vinayaka Chaturthi", "Krishna Jayanthi", "Dussehra with Vidya Arambam"],
    photos: [{ src: "/images/celebrations/national-days.webp", alt: "An ACHARIYA student painting Lord Vinayaka" }],
    link: { label: "Heritage festivals", href: "/campus-life/celebration/heritage-festivals" },
  },
  {
    icon: Flag,
    title: "National Pride",
    items: ["Independence Day celebrations on every campus"],
    photos: [{ src: "/images/influential/sports-meet.webp", alt: "ACHARIYA students marching with flags" }],
    link: { label: "National days", href: "/campus-life/celebration/patriotic-national-days" },
  },
  {
    icon: HeartHandshake,
    title: "Family",
    items: ["Grandparents' Day", "The Healthy Baby Contest"],
    photos: [{ src: "/images/celebrations/fest-visit.webp", alt: "Families and guests with ACHARIYA students at a school event" }],
  },
  {
    icon: Flame,
    title: "Energy",
    items: ["The Annual Sports Meet", "5 Arts showcases"],
    photos: [{ src: "/images/celebrations/sports-day.webp", alt: "ACHARIYA students racing at the Annual Sports Meet" }],
    link: { label: "The 5 Arts", href: "/campus-life/five-arts" },
  },
];

export default function CelebrationPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Celebrations & Events – We Celebrate Life", description: "Maha Shambala, festivals, Independence Day, family days, the Annual Sports Meet and 5 Arts showcases.", path: PATH, about: ["Maha Shambala","School festivals"] })} />
      <JsonLd data={eventSchema({ name: "Maha Shambala 2026", description: "The flagship ACHARIYA gathering.", date: "2026-12-21", place: "Puducherry", path: "/campus-life/shambala", image: "/images/shambala/maha-shambala.webp" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "Celebrations & Events", path: PATH }])} />
      <PageHero
        {...PAGE_BANNERS[PATH]}
        label="Campus Life"
        title="Celebrations & Events"
        subtitle="We Do Not Conduct Events. We Celebrate Life."
        crumb="Celebrations & Events"
        parent={{ label: "Campus Life", href: "/campus-life" }}
      />

      {/* Introduction */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              We Do Not Conduct Events. <span className="text-[#98141a]">We Celebrate Life.</span>
            </h2>
            {/* Connect – Create – Co-Create – Collaborate – Celebrate */}
            <ol className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {FIVE_CS.map((c, i) => (
                <li key={c} className="flex items-center gap-2 sm:gap-3">
                  <span className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm sm:text-base font-bold ring-1 ${i === FIVE_CS.length - 1 ? "bg-[linear-gradient(180deg,#c0313a,#7a0f14)] text-[#fad000] ring-[#e8b531]" : "bg-[#14183a] text-[#f0cf7a] ring-[#e8b531]/60"}`}>
                    {c}
                  </span>
                  {i < FIVE_CS.length - 1 && <span className="text-[#c9962c] font-bold" aria-hidden="true">–</span>}
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src="/images/celebrations/fest-music.webp" alt="An ACHARIYA student playing the keyboard on stage" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
                At ACHARIYA, every celebration is a classroom without walls.
              </p>
              <ul className="mt-5 space-y-3">
                {WHY.map((w) => (
                  <li key={w} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-[#e6cf9a] px-4 py-3 text-sm sm:text-base font-semibold text-[#14183a] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#c9962c]">
                    <span className="mt-[7px] w-2 h-2 shrink-0 rotate-45 bg-[#c9962c]" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Maha Shambala */}
      <section className="relative overflow-hidden text-white">
        <Image src="/images/shambala/maha-shambala.webp" alt="Thousands of lamps lit by the ACHARIYA family at Maha Shambala" fill sizes="100vw" className="object-cover" />
        <span className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,17,48,0.92)_0%,rgba(20,24,58,0.78)_45%,rgba(122,15,20,0.45)_100%)]" aria-hidden="true" />
        <div className="relative site-container py-14 sm:py-20">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-[#e8b531]/60 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">
              <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-[#fad000] animate-ping opacity-75" /><span className="relative w-2 h-2 rounded-full bg-[#fad000]" /></span>
              The Flagship ACHARIYA Gathering
            </span>
            <h2 className="mt-4 font-bold text-4xl sm:text-6xl leading-tight" style={SERIF}>
              Maha <span className={GOLD_TEXT}>Shambala</span>
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#14183a]/80 ring-1 ring-[#e8b531]/60 px-4 py-2 text-sm sm:text-base font-bold"><CalendarDays size={17} className="text-[#f0cf7a]" aria-hidden="true" /> 21 December 2026</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#14183a]/80 ring-1 ring-[#e8b531]/60 px-4 py-2 text-sm sm:text-base font-bold"><MapPin size={17} className="text-[#f0cf7a]" aria-hidden="true" /> Puducherry</span>
            </div>
            <Link href="/campus-life/shambala" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] px-6 py-3 text-sm font-bold text-[#14183a] shadow-lg transition-transform hover:-translate-y-0.5">
              About Shambala <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Festivals, national pride, family and energy */}
      <section className="py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className="group rounded-3xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,60,0,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(240,191,60,0.45),0_28px_50px_-24px_rgba(120,60,0,0.7)]">
              <article className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={g.photos[0].src} alt={g.photos[0].alt} fill sizes="(min-width: 1280px) 300px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                </div>
                <div className="relative flex-1 px-5 pt-9 pb-6">
                  <span className="absolute -top-7 left-5 transition-transform duration-700 group-hover:rotate-[360deg]">
                    <Medal icon={g.icon} className="w-14 h-14 ring-4 ring-white rounded-full" iconSize={24} />
                  </span>
                  <h3 className="font-bold text-2xl leading-tight text-[#14183a]" style={SERIF}>{g.title}</h3>
                  <span className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <ul className="mt-4 space-y-2">
                    {g.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] font-semibold text-slate-700">
                        <span className="mt-[7px] w-1.5 h-1.5 shrink-0 rotate-45 bg-[#98141a]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {g.link && (
                    <Link href={g.link.href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                      {g.link.label} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <QuickAnswers faqs={CELEBRATION_FAQS} title="Celebrations: Quick Answers" maroon />
      {/* Closing line */}
      <section className="pb-14 sm:pb-16 bg-[#f9f1e1]">
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Where there is celebration, there is energy. <span className="font-bold text-[#fad000]">Where there is energy, there is ACHARIYA.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
    </main>
  );
}
