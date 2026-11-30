import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, Brain, PersonStanding, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { ARTS, Medallion } from "@/components/beyond-academics/FiveArtsDetail";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { Band, CreamSection, Diamond, GOLD_TEXT, GoldPhoto, KitHeading, LAUREL, RedMedal, Story } from "@/components/beyond-academics/PremiumKit";
import { assetImg } from "@/data/assetImages";

const introPhoto = assetImg("wow-students/Wow-13.webp");

// The 5 Arts page (ACHARIYA core content, "12. 5 Arts"), with the arts in the order of the core content

const SERIF = { fontFamily: "var(--font-founder), serif" };

// Each art in a line and a closing phrase, exactly as the core content gives them
export const FIVE_ART_LINES = [
  { id: "meditation", lead: "Stillness that builds focus.", tag: "In a distracted world, it is the survival of the focused." },
  { id: "malkhamb", lead: "Strength, balance and courage on the pole", tag: "The fearless body." },
  { id: "yoga", lead: "Breath, flexibility and calm", tag: "The balanced body and the steady mind." },
  { id: "silambam", lead: "Speed, rhythm and reflex from an ancient Tamil martial art", tag: "Heritage in motion." },
  { id: "chess", lead: "Strategy, patience and foresight", tag: "Thinking three moves ahead in life." },
];
// "inner engineering for body, mind and spirit"
const PILLARS = [
  { icon: PersonStanding, label: "Body" },
  { icon: Brain, label: "Mind" },
  { icon: Sparkles, label: "Spirit" },
];
const FIVE = FIVE_ART_LINES.map((a) => ({ ...a, art: ARTS.find((x) => x.id === a.id)! }));

export default function FiveArtsAwakening() {
  return (
    <>
      {/* Introduction */}
      <CreamSection id="five-intro">
        <div className="site-container">
          <KitHeading eyebrow="ACHARIYA 5 Arts">
            Five Arts. <em className="text-[#98141a]" style={SERIF}>One Awakening.</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="-mt-1 text-center text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              The Mahashakthi is within every child. The 5 Arts awaken it.
            </p>
          </Reveal>

          {/* The five medallions on a gold line, with a light travelling along it */}
          <Reveal delay={0.15} className="relative mt-8 lg:mt-10 max-w-3xl mx-auto">
            <span className="absolute left-[8%] right-[8%] top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#e8b531] to-transparent" aria-hidden="true" />
            <span className="fa-travel absolute top-1/2 left-[8%] w-3 h-3 -translate-y-1/2 rounded-full bg-[#fff4c2] shadow-[0_0_14px_4px_rgba(246,201,69,0.85)]" aria-hidden="true" />
            <ul className="relative flex items-center justify-between">
              {FIVE.map(({ id, art }, i) => (
                <li key={id}>
                  <Link href={`/campus-life/five-arts/${id}`} className="group flex flex-col items-center gap-2" aria-label={art.title}>
                    <span className="fa-bob prem-pulse rounded-full transition-transform duration-300 group-hover:scale-110" style={{ "--glow": art.color, animationDelay: `${-i * 0.5}s` } as React.CSSProperties}>
                      <Medallion art={art} size="w-14 h-14 sm:w-20 sm:h-20" />
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wide text-[#14183a] transition-colors group-hover:text-[#98141a]">{art.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-8 lg:mt-12 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src={introPhoto} alt="ACHARIYA students practising one of the 5 Arts" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={Sparkles}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Long before a child masters a subject, a child must <strong className="font-bold text-[#98141a]">master the self</strong>.
                </p>
                <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                  The 5 Arts curriculum, practised from <strong className="font-bold text-[#98141a]">pre-primary to Grade 12</strong>, is
                  ACHARIYA&apos;s inner engineering for <strong className="font-bold text-[#98141a]">body, mind and spirit</strong>.
                </p>
                {/* Body, mind and spirit */}
                <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                  {PILLARS.map((p, i) => (
                    <Reveal as="li" key={p.label} delay={0.2 + i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                      <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-2 pt-5 pb-8 flex flex-col items-center gap-3 text-center ${IVORY}`}>
                        <RedMedal icon={p.icon} spin />
                        <span className="block font-bold text-xs sm:text-sm uppercase tracking-[0.14em] text-[#14183a]">{p.label}</span>
                        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                          <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                          <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                        </svg>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </Story>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* The five arts, joined by a gold line */}
      <Band id="five-arts" ribbons={false} goldCurves>
        <StageArt kind="lotus" className="sg-bob left-[3%] top-[10%] w-20 h-20" delay="0s" />
        <StageArt kind="diya" className="au-glow left-[4%] top-[48%] w-16 h-16" delay="-1s" />
        <StageArt kind="star" className="aw-float left-[3%] top-[82%] w-14 h-14" delay="-2s" />
        <StageArt kind="star" className="aw-float right-[4%] top-[12%] w-12 h-12" delay="-0.5s" />
        <StageArt kind="lotus" className="sg-bob right-[3%] top-[46%] w-20 h-20" delay="-1.6s" />
        <StageArt kind="diya" className="au-glow right-[4%] top-[80%] w-16 h-16" delay="-2.4s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              The <span className={GOLD_TEXT}>5 Arts</span>
            </h2>
            <Diamond dark />
          </Reveal>

          <ol className="relative mt-8 lg:mt-12 space-y-10 sm:space-y-14 max-w-[74rem] mx-auto">
            {/* The gold spine, with a light running down it */}
            <span className="hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-[2px] bg-[repeating-linear-gradient(180deg,#e8b531_0_8px,transparent_8px_16px)]" aria-hidden="true" />
            <span className="fa-drop hidden md:block absolute left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-[#fff4c2] shadow-[0_0_16px_5px_rgba(246,201,69,0.85)]" aria-hidden="true" />
            {FIVE.map(({ id, art, lead, tag }, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={id} className="relative grid md:grid-cols-2 gap-5 md:gap-28 items-center">
                  {/* Number on the gold line */}
                  <span className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 items-center justify-center rounded-full p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#a86a05_100%)] shadow-[0_0_26px_rgba(240,191,60,0.7)]">
                    <span className="flex w-full h-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] text-[#fbe7b0] text-2xl font-bold lining-nums" style={SERIF}>{i + 1}</span>
                  </span>

                  <Reveal from={flip ? "right" : "left"} className={`group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.35),0_24px_44px_-22px_rgba(0,0,0,0.8)] ${flip ? "md:order-2" : ""}`}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1.5rem-3px)]">
                      <Image src={art.photo} alt={art.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,17,48,0.7)_100%)]" aria-hidden="true" />
                      <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#f0cf7a]/50" aria-hidden="true" />
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent" style={{ animationDelay: `${i * 1.6}s` }} aria-hidden="true" />
                      <span className="md:hidden absolute top-3 left-3 flex w-10 h-10 items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-2 ring-[#f0cf7a] text-[#fbe7b0] text-lg font-bold lining-nums" style={SERIF}>{i + 1}</span>
                    </div>
                  </Reveal>

                  <Reveal from={flip ? "left" : "right"} delay={0.1} className={`rounded-3xl border-[1.5px] border-[#f0c35a]/70 bg-[linear-gradient(170deg,rgba(255,255,255,0.08)_0%,rgba(40,30,90,0.3)_100%)] p-6 sm:p-7 shadow-[0_0_24px_rgba(240,191,60,0.2)] ${flip ? "md:order-1 md:text-right" : ""}`}>
                    <div className={`flex items-center gap-4 ${flip ? "md:flex-row-reverse" : ""}`}>
                      <span className="prem-pulse rounded-full" style={{ "--glow": art.color } as React.CSSProperties}><Medallion art={art} size="w-14 h-14" /></span>
                      <h3 className="font-bold text-3xl sm:text-4xl leading-tight" style={SERIF}><span className={GOLD_TEXT}>{art.title}</span></h3>
                    </div>
                    <span className={`mt-4 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c] ${flip ? "md:ml-auto" : ""}`} aria-hidden="true" />
                    <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">{lead}</p>
                    <p className="mt-2 text-lg sm:text-xl italic text-[#f0cf7a]" style={SERIF}>{tag}</p>
                    <Link href={`/campus-life/five-arts/${id}`} className="group/b mt-5 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-5 py-2.5 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_8px_16px_-8px_rgba(0,0,0,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(240,191,60,0.55)]">
                      Explore {art.title} <ArrowRight size={15} className="text-[#f6c945] transition-transform group-hover/b:translate-x-1" aria-hidden="true" />
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Band>
    </>
  );
}
