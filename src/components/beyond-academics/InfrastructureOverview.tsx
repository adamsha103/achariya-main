import { BedDouble, Brain, BusFront, HeartPulse, Lightbulb, MonitorPlay, School, Sprout, Theater, Trophy, Volleyball, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { CreamSection, GOLD_TEXT, GoldPhoto, KitHeading, QuoteFaq, RedMedal, SERIF, Story } from "@/components/beyond-academics/PremiumKit";
import { PILLARS } from "@/data/infrastructure";
import { INFRASTRUCTURE_GROUP as GROUP } from "@/data/subPages";
import { INFRASTRUCTURE_FAQS } from "@/data/pageFaqs";

// The Infrastructure & Facilities overview page, in the same style as its nine pages

const PAGE_ICONS: Record<string, LucideIcon> = {
  "our-campuses": School,
  "think-rooms": Lightbulb,
  "enriching-ict-labs": MonitorPlay,
  auditorium: Theater,
  "centre-of-excellence": Trophy,
  "sports-infrastructure": Volleyball,
  "health-food-safety": HeartPulse,
  "school-transport": BusFront,
  "residential-facilities": BedDouble,
};
const PILLAR_ICONS = [Brain, Lightbulb, Sprout];

export default function InfrastructureOverview() {
  return (
    <>
      {/* Introduction */}
      <CreamSection id="infra-intro">
        <div className="site-container">
          <KitHeading eyebrow="State-of-the-Art Campuses">
            Infrastructure <em className="text-[#98141a]" style={SERIF}>&amp; Facilities</em>
          </KitHeading>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/erode_bp8pje.webp" alt="The ACHARIYA Erode campus with its pink round entrance building" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={School}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  ACHARIYA&apos;s infrastructure blends <strong className="font-bold text-[#98141a]">world class facilities with Indian values</strong>,
                  offering serene, green and secure campuses designed to inspire learning and holistic growth.
                </p>
                <ul className="mt-6 space-y-3">
                  {PILLARS.map((pillar, i) => (
                    <Reveal as="li" key={pillar} delay={0.15 + i * 0.08} className={`group rounded-2xl p-[1.5px] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                      <span className={`flex items-center gap-4 rounded-[calc(1rem-1.5px)] px-4 py-3 ${IVORY}`}>
                        <RedMedal icon={PILLAR_ICONS[i % PILLAR_ICONS.length]} size="w-11 h-11" iconSize={19} spin />
                        <span className="text-sm sm:text-base font-semibold text-[#14183a]">{pillar}</span>
                      </span>
                    </Reveal>
                  ))}
                </ul>
              </Story>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* The nine pages */}
      <GroupCardsBand
        id="infra-pages"
        group={GROUP}
        icons={PAGE_ICONS}
        title={<>Explore Our <span className={GOLD_TEXT}>Spaces</span></>}
        art={
          <>
            <StageArt kind="school" className="sg-bob left-[3%] top-[12%] w-20 h-20" delay="0s" />
            <StageArt kind="bulb" className="au-glow left-[5%] top-[40%] w-16 h-16" delay="-1s" />
            <StageArt kind="bus" className="aw-float left-[3%] top-[68%] w-20 h-20" delay="-2s" />
            <StageArt kind="compass" className="ce-spin right-[4%] top-[12%] w-16 h-16" delay="0s" />
            <StageArt kind="masks" className="sg-bob right-[3%] top-[40%] w-20 h-20" delay="-1.4s" />
            <StageArt kind="tree" className="sg-swing right-[5%] top-[68%] w-16 h-16" delay="-0.6s" />
          </>
        }
      />

      <QuoteFaq
        id="infra"
        quote={<>We believe that the environment is <span className="font-bold text-[#fad000]">the third teacher.</span></>}
        faqs={INFRASTRUCTURE_FAQS}
        title="Facilities"
        leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp"
        flow
        icons={["search", "award", "chart"]}
      />
    </>
  );
}
