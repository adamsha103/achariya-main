import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, CalendarDays, Flag, Flame, HeartHandshake, MapPin, PartyPopper, Sparkles, type LucideIcon } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { Band, CreamSection, Diamond, GoldPhoto, KitHeading, LAUREL, QuoteFaq, RedMedal, Story } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import { breadcrumbSchema, eventSchema, pageMeta, webPageSchema } from "@/lib/seo";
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
    photos: [{ src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015462/card-krishna-jayanthi_dx4xux.webp", alt: "Two young ACHARIYA children dressed as Krishna and Radha for Krishna Jayanthi" }],
    link: { label: "Heritage festivals", href: "/campus-life/celebration/heritage-festivals" },
  },
  {
    icon: Flag,
    title: "National Pride",
    items: ["Independence Day celebrations on every campus"],
    photos: [{ src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015458/card-cadets-parade_vapeuu.webp", alt: "ACHARIYA cadets in uniform lined up in front of the ACHARIYA emblem" }],
    link: { label: "National days", href: "/campus-life/celebration/patriotic-national-days" },
  },
  {
    icon: HeartHandshake,
    title: "Family",
    items: ["Grandparents' Day", "The Healthy Baby Contest"],
    photos: [{ src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015460/card-family-hug_to79rh.webp", alt: "A little child hugging a teacher during a family celebration at ACHARIYA" }],
  },
  {
    icon: Flame,
    title: "Energy",
    items: ["The Annual Sports Meet", "5 Arts showcases"],
    photos: [{ src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015461/card-ground-games_mvh5p0.webp", alt: "ACHARIYA students playing a traditional pole game on the school ground" }],
    link: { label: "The 5 Arts", href: "/campus-life/five-arts" },
  },
];

export default function CelebrationPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Celebrations & Events – We Celebrate Life", description: "Maha Shambala, festivals, Independence Day, family days, the Annual Sports Meet and 5 Arts showcases.", path: PATH, about: ["Maha Shambala","School festivals"] })} />
      <JsonLd data={eventSchema({ name: "Maha Shambala 2026", description: "The flagship ACHARIYA gathering.", date: "2026-12-21", place: "Puducherry", path: "/campus-life/shambala", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "Celebrations & Events", path: PATH }])} />
      <AboutHero
        {...PAGE_BANNERS[PATH]}
        label="Campus Life"
        title="Celebrations & Events"
        subtitle="We Do Not Conduct Events. We Celebrate Life."
        trail={[{ label: "Campus Life", href: "/campus-life" }]}
        current="Celebrations & Events"
      />

      {/* Introduction */}
      <CreamSection id="celebrations">
        <FlowArt id="celebrations-flow" lines={false} className="overflow-visible!" />
        <StageArt tone="medal" kind="masks" className="sg-bob left-[3%] top-[28%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="diya" className="au-glow left-[4%] top-[70%] w-16 h-16" delay="-1.2s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[28%] w-14 h-14" delay="-0.6s" />
        <StageArt tone="medal" kind="notes" className="au-note right-[4%] top-[70%] w-16 h-16" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="Celebrations at ACHARIYA">
            We Do Not Conduct Events.<br /><em className="text-[#98141a]" style={SERIF}>We Celebrate Life.</em>
          </KitHeading>
          <Reveal className="text-center max-w-4xl mx-auto">
            {/* Connect – Create – Co-Create – Collaborate – Celebrate */}
            <ol className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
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

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015470/intro-prize-giving_jrfiy6.webp" alt="An ACHARIYA student receiving a prize on stage" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={PartyPopper}>
              <p className="text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
                At ACHARIYA, every celebration is a classroom without walls.
              </p>
              <ul className="mt-5 space-y-3">
                {WHY.map((w, i) => (
                  <Reveal as="li" key={w} delay={0.15 + i * 0.08} className={`group rounded-2xl p-[1.5px] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                    <span className={`flex items-center gap-3 rounded-[calc(1rem-1.5px)] px-4 py-3 text-sm sm:text-base font-semibold text-[#14183a] ${IVORY}`}>
                      <RedMedal icon={[Sparkles, Flag, HeartHandshake, PartyPopper][i]} size="w-9 h-9" iconSize={16} spin />
                      {w}
                    </span>
                  </Reveal>
                ))}
              </ul>
              </Story>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* Maha Shambala */}
      <section className="relative overflow-hidden text-white border-y-4 border-[#e8b531] shadow-[0_0_30px_rgba(240,191,60,0.35)]">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032862/shambala-candles_jypwuc.webp" alt="Hands holding up lit lamps in the dark at a group meditation" fill sizes="100vw" className="object-cover object-[50%_52%]" />
        <span className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,17,48,0.92)_0%,rgba(20,24,58,0.78)_45%,rgba(122,15,20,0.45)_100%)]" aria-hidden="true" />
        <div className="relative site-container py-14 sm:py-20">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-[#e8b531]/60 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">
              <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-[#fad000] animate-ping opacity-75" /><span className="relative w-2 h-2 rounded-full bg-[#fad000]" /></span>
              The Flagship ACHARIYA Gathering
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-4 font-bold leading-tight" style={SERIF}>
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
      <Band id="celebration-groups">
        <StageArt kind="diya" className="au-glow left-[3%] top-[16%] w-16 h-16" delay="0s" />
        <StageArt kind="lotus" className="sg-bob left-[4%] top-[70%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="trophy" className="aw-float right-[3%] top-[16%] w-16 h-16" delay="-0.6s" />
        <StageArt kind="star" className="aw-float right-[4%] top-[70%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              A Year of <span className={GOLD_TEXT}>Celebrations</span>
            </h2>
            <Diamond dark />
          </Reveal>
        </div>
        <div className="mt-8 lg:mt-12 site-container grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 max-w-[80rem]">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className="group rounded-3xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,60,0,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(240,191,60,0.45),0_28px_50px_-24px_rgba(120,60,0,0.7)]">
              <article className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={g.photos[0].src} alt={g.photos[0].alt} fill sizes="(min-width: 1280px) 300px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                </div>
                <div className="relative flex-1 px-5 pt-9 pb-6">
                  <span className="absolute -top-7 left-5"><RedMedal icon={g.icon} spin /></span>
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
      </Band>

      <QuoteFaq
        id="celebration"
        quote={<>Where there is celebration, there is energy.<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">Where there is energy, there is ACHARIYA.</span></>}
        faqs={CELEBRATION_FAQS}
        title="Celebrations"
        icons={["search", "award", "chart"]}
        leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp"
      />
    </main>
  );
}
