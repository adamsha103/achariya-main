import Link from "next/link";
import { ArrowRight, Brain, GraduationCap, School, Trophy } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { CreamSection, KitHeading, RedMedal, SERIF, Story } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";

const PILLARS = [
  { icon: Trophy, title: "Two Decades of Excellence", subtitle: "20+ Years Legacy", desc: "Founded at the dawn of the millennium. Celebrating two decades of transforming traditional education into modern excellence." },
  { icon: Brain, title: "Multiple Intelligence (MI) Schooling", subtitle: "BMIT Brain Mapping", desc: "Moving away from rote information to intelligence-based learning. We map each child's inherent abilities to guide them to glory." },
  { icon: School, title: "43 Schools, 3 College Streams", subtitle: "A Growing Family", desc: "Managed by the ACHARIYA Educational Public Trust. Serving over 12,000 happy students with class-leading facilities." },
  { icon: GraduationCap, title: "Thousands of Alumni", subtitle: "Excelling Across Fields", desc: "Our graduates stand tall in academics, sports, fine arts, law, business, science & technology, medicine, and research." },
];

export default function WhyAchariya() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <AboutHero {...PAGE_BANNERS["/why-achariya"]} label="ACHARIYA" title="Why ACHARIYA" subtitle="The Choice for World Class Education" current="Why ACHARIYA" />

      <CreamSection id="why-achariya">
        <StageArt kind="trophy" className="aw-float left-[2%] top-[22%] w-16 h-16" delay="0s" />
        <StageArt kind="brain" className="sg-bob left-[3%] top-[62%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="school" className="sg-bob right-[2%] top-[22%] w-16 h-16" delay="-0.6s" />
        <StageArt kind="cap" className="aw-float right-[3%] top-[62%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="Our Philosophy">
            A Legacy of Excellence <em className="text-[#98141a]" style={SERIF}>in Education</em>
          </KitHeading>

          <div className="mt-8 lg:mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start max-w-[76rem] mx-auto">
            {/* The story */}
            <Reveal from="left" className="lg:col-span-7">
              <Story icon={Trophy}>
                <p className="text-lg sm:text-xl italic text-[#98141a]" style={SERIF}>&ldquo;Celebrating TWO decades of excellence in education&rdquo;</p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                  We at ACHARIYA WORLD CLASS EDUCATION made our beginnings at the dawn of the millennium, humble in origins, lofty in aspirations. Two decades
                  on, we take great pride in having revolutionized the space of education, staying away from the outdated 20th century –{" "}
                  <strong className="font-bold text-[#98141a]">INFORMATION based</strong> – schooling and embracing the updated, 21st Century,{" "}
                  <strong className="font-bold text-[#98141a]">INTELLIGENCE based</strong> schooling.
                </p>
                <p className="mt-6 text-lg sm:text-xl italic text-[#98141a]" style={SERIF}>&ldquo;Multiple Intelligence (MI) &amp; BMIT&rdquo;</p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                  At the centre of ACHARIYA&apos;s phenomenal success story lies the <strong className="font-bold text-[#14183a]">Multiple Intelligence (MI) based schooling</strong>.
                  Our teachers see every child as a future Icon and using advanced tools like <strong className="font-bold text-[#14183a]">BMIT (Brain Mapping Intelligence Tests)</strong> map
                  a child&apos;s interests to their inherent abilities and guide them to their destination of glory.
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                  Standing tall as testimony to our approach are thousands of our alumni, excelling in their own ways across fields like academics, sports,
                  fine arts, law, Business, science &amp; technology, medicine and research.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_10px_20px_-10px_rgba(110,11,16,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(240,191,60,0.55)]">
                    Find Campuses <ArrowRight size={16} className="text-[#f6c945]" aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] px-6 py-3 text-sm font-bold text-[#5e0a0e] shadow-[0_10px_20px_-10px_rgba(150,95,0,0.8)] transition-all hover:-translate-y-0.5">
                    Enquire Admissions <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Story>
            </Reveal>

            {/* The core pillars */}
            <div className="lg:col-span-5">
              <Reveal from="right" className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
                <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold text-[#14183a]" style={SERIF}>Core Pillars <span className="text-[#98141a]">of Choice</span></h2>
              </Reveal>
              <ul className="mt-6 space-y-4">
                {PILLARS.map((p, i) => (
                  <Reveal as="li" key={p.title} from="right" delay={0.1 + i * 0.08} className={`group rounded-2xl p-[1.5px] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                    <div className={`flex gap-4 rounded-[calc(1rem-1.5px)] p-5 ${IVORY}`}>
                      <RedMedal icon={p.icon} size="w-12 h-12" iconSize={22} spin />
                      <div>
                        <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#98141a]">{p.subtitle}</span>
                        <h3 className="mt-0.5 font-bold text-lg leading-snug text-[#14183a]" style={SERIF}>{p.title}</h3>
                        <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CreamSection>

      <EnrolCTA />
    </main>
  );
}
