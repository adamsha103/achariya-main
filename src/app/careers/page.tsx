import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Flame, Heart, Quote, ShieldCheck, Sprout, Users } from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import facultyPhoto from "@/assets/images/campus/Faculty-1.webp";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { CAREERS_FAQS } from "@/data/pageFaqs";

// Careers (ACHARIYA core content, "15. Careers")
// Still to come from ACHARIYA: the careers e-mail address or application form link, and the list of current openings.
// Until then the Apply button opens the Contact page.

const PATH = "/careers";

export const metadata = pageMeta({
  title: "Careers | Come as a Professional. Grow as a Transformer. | ACHARIYA",
  description:
    "ACHARIYA does not offer jobs. It offers a purpose. Careers in teaching, administration and campus services across 43 schools and 3 college streams in Puducherry and Tamil Nadu.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const QUALITIES = [
  { icon: ShieldCheck, name: "Integrity" },
  { icon: Flame, name: "Energy" },
  { icon: Sprout, name: "The Hunger to Grow" },
];
const AREAS = ["Teaching", "Administration", "Campus Services"];
const CULTURE = ["Empower", "Enliven", "Enrich", "Ensure", "Enable"];

export default function CareersPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Careers – Come as a Professional. Grow as a Transformer.", description: "Careers in teaching, administration and campus services across 43 schools and 3 college streams.", path: PATH, about: ["Teaching jobs","Careers in education"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: PATH }])} />
      <PageHero label="Connect" title="Careers" subtitle="Come as a Professional. Grow as a Transformer." crumb="Careers" parent={null} />

      {/* Introduction */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Come as a Professional. <span className="text-[#98141a]">Grow as a Transformer.</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              ACHARIYA does not offer jobs. It offers a purpose.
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
                <Image src={facultyPhoto} alt="An ACHARIYA campus building with gardens in front" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                If you believe that <strong className="font-bold text-[#98141a]">education can change a child</strong>, and that{" "}
                <strong className="font-bold text-[#98141a]">a child can change the world</strong>, you belong at ACHARIYA.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                We look for people with integrity, energy and the hunger to grow – in teaching, administration and campus services.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {AREAS.map((a) => (
                  <li key={a} className="rounded-full bg-[#14183a] px-4 py-1.5 text-sm font-bold text-[#f0cf7a] ring-1 ring-[#e8b531]/60">{a}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* What we look for */}
          <ul className="mt-14 grid sm:grid-cols-3 gap-x-5 gap-y-10">
            {QUALITIES.map((q, i) => (
              <Reveal as="li" key={q.name} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-4 pt-11 pb-6 text-center ${IVORY}`}>
                  <h3 className="relative font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>{q.name}</h3>
                  <span className="relative mx-auto mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={q.icon} className="w-14 h-14 ring-4 ring-white rounded-full" iconSize={24} />
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What ACHARIYA gives */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container grid md:grid-cols-3 gap-5 lg:gap-6">
          <Reveal className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6">
              <Medal icon={BadgeCheck} className="w-14 h-14" iconSize={25} />
              <h3 className="mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>Structured <span className={GOLD_TEXT}>Training and Certification</span></h3>
              <p className="mt-3 text-sm sm:text-base text-white/85">Through the ACHARIYA Centre of Excellence.</p>
              <Link href="/campus-life/infrastructure/centre-of-excellence" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#f0cf7a] hover:text-white transition-colors">
                The Centre of Excellence <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6">
              <Medal icon={Heart} className="w-14 h-14" iconSize={25} />
              <h3 className="mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>A Culture of <span className={GOLD_TEXT}>Five E&apos;s</span></h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CULTURE.map((c) => (
                  <li key={c} className="rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-3.5 py-1 text-sm font-semibold">{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6">
              <Medal icon={Building2} className="w-14 h-14" iconSize={25} />
              <h3 className="mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>Room to <span className={GOLD_TEXT}>Grow</span></h3>
              <p className="mt-3 text-sm sm:text-base text-white/85">Growth across 43 schools and 3 college streams in Puducherry and Tamil Nadu.</p>
              <div className="mt-4 flex gap-3">
                <span className="rounded-2xl bg-white/[0.07] ring-1 ring-[#e3b64a]/50 px-4 py-2 text-center"><span className={`block font-bold text-2xl lining-nums ${GOLD_TEXT}`} style={SERIF}>43</span><span className="text-[11px] font-bold uppercase tracking-wide text-white/75">Schools</span></span>
                <span className="rounded-2xl bg-white/[0.07] ring-1 ring-[#e3b64a]/50 px-4 py-2 text-center"><span className={`block font-bold text-2xl lining-nums ${GOLD_TEXT}`} style={SERIF}>3</span><span className="text-[11px] font-bold uppercase tracking-wide text-white/75">College Streams</span></span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <QuickAnswers faqs={CAREERS_FAQS} title="Careers: Quick Answers" maroon />
      {/* Closing line and how to apply */}
      <section className="py-14 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Join us, and help raise <span className="font-bold text-[#fad000]">Change-makers, Choice-makers and Chance-makers.</span>
            </p>
            <Link href="/contact" className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] px-6 py-3 text-sm font-bold text-[#14183a] shadow-lg transition-transform hover:-translate-y-0.5">
              <Users size={16} aria-hidden="true" /> Apply to ACHARIYA <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </blockquote>
        </Reveal>
      </section>
    </main>
  );
}
