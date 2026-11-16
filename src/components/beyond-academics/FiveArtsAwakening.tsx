import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { ARTS } from "@/components/beyond-academics/FiveArtsDetail";
import introPhoto from "@/assets/images/wow-students/Wow-13.webp";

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
const FIVE = FIVE_ART_LINES.map((a) => ({ ...a, art: ARTS.find((x) => x.id === a.id)! }));

export default function FiveArtsAwakening() {
  return (
    <>
      {/* Introduction */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Five Arts. <span className="text-[#98141a]">One Awakening.</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              The Mahashakthi is within every child. The 5 Arts awaken it.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src={introPhoto} alt="ACHARIYA students practising one of the 5 Arts" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Long before a child masters a subject, a child must <strong className="font-bold text-[#98141a]">master the self</strong>.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                The 5 Arts curriculum, practised from <strong className="font-bold text-[#98141a]">pre-primary to Grade 12</strong>, is
                ACHARIYA&apos;s inner engineering for <strong className="font-bold text-[#98141a]">body, mind and spirit</strong>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The five arts, joined by a gold line */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <ol className="relative space-y-8 sm:space-y-10">
            <span className="hidden md:block absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-[2px] bg-[repeating-linear-gradient(180deg,#e8b531_0_8px,transparent_8px_16px)]" aria-hidden="true" />
            {FIVE.map(({ id, art, lead, tag }, i) => {
              const flip = i % 2 === 1;
              return (
                <Reveal as="li" key={id} delay={0.05} className="relative grid md:grid-cols-2 gap-5 md:gap-28 items-center">
                  {/* Number on the gold line */}
                  <span className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-4 ring-[#14183a] text-[#7a0f14] text-2xl font-bold lining-nums shadow-[0_0_24px_rgba(240,191,60,0.6)]" style={SERIF}>{i + 1}</span>

                  <div className={`group rounded-3xl p-[2px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] ${flip ? "md:order-2" : ""}`}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1.5rem-2px)]">
                      <Image src={art.photo} alt={art.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,17,48,0.7)_100%)]" aria-hidden="true" />
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                      <span className="md:hidden absolute top-3 left-3 flex w-10 h-10 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#7a0f14] text-lg font-bold lining-nums" style={SERIF}>{i + 1}</span>
                    </div>
                  </div>

                  <div className={flip ? "md:order-1 md:text-right" : ""}>
                    <h3 className="font-bold text-3xl sm:text-4xl leading-tight" style={SERIF}>{art.title}</h3>
                    <span className={`mt-3 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c] ${flip ? "md:ml-auto" : ""}`} aria-hidden="true" />
                    <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">{lead}</p>
                    <p className="mt-2 text-lg sm:text-xl italic text-[#f0cf7a]" style={SERIF}>{tag}</p>
                    <Link href={`/campus-life/five-arts/${id}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] px-5 py-2.5 text-sm font-bold text-[#14183a] shadow-lg transition-transform hover:-translate-y-0.5">
                      Explore {art.title} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
