import { Globe, Heart, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { CreamSection, GoldPhoto, KitHeading, RedMedal, SERIF, Story } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
const serviceImg = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/photo-4-3_t8sja9.webp";

const PILLARS = [
  { title: "Social Empathy", text: "Inculcating civic responsibility and support for local communities.", icon: Heart },
  { title: "Global Awareness", text: "Fostering awareness about global issues and eco-responsibility.", icon: Globe },
  { title: "Active Engagement", text: "Encouraging hands-on volunteering and social awareness drives.", icon: Users },
];

export default function CommunityService() {
  return (
    <CreamSection id="community-service">
      <StageArt kind="tree" className="sg-swing left-[3%] top-[28%] w-16 h-16" delay="0s" />
      <StageArt kind="aid" className="sg-bob left-[4%] top-[70%] w-14 h-14" delay="-1.2s" />
      <StageArt kind="lotus" className="sg-bob right-[3%] top-[28%] w-16 h-16" delay="-0.6s" />
      <StageArt kind="shield" className="aw-float right-[4%] top-[70%] w-14 h-14" delay="-1.8s" />
      <div className="site-container">
        <KitHeading eyebrow="Civic Contribution">
          Community Service <em className="text-[#98141a]" style={SERIF}>&amp; Values</em>
        </KitHeading>
        <Reveal delay={0.1}>
          <p className="-mt-1 text-center text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>Raising Compassionate and Active Citizens</p>
        </Reveal>

        <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
          <Reveal from="left">
            <div className="relative">
              <GoldPhoto src={serviceImg} alt="ACHARIYA cadets in uniform with their officers" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 560px, 92vw" />
              <span className="pointer-events-none absolute inset-x-[3px] bottom-[3px] rounded-b-[1.2rem] bg-gradient-to-t from-[#14183a]/85 via-[#14183a]/30 to-transparent px-5 pt-14 pb-4 text-white">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6c945]">Social Responsibility</span>
                <span className="block font-bold text-base sm:text-lg leading-snug" style={SERIF}>Enriching Lives, Empowering Minds</span>
              </span>
            </div>
          </Reveal>
          <Reveal from="right" delay={0.1}>
            <Story icon={Heart}>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
                <p>
                  We at <strong className="font-bold text-[#14183a]">ACHARIYA WORLD CLASS EDUCATION</strong> made our beginnings at the dawn of the millennium,
                  humble in origins, lofty in aspirations. Two decades on, we take great pride in having revolutionized the space of education, staying away from
                  the outdated 20th century – <strong className="font-bold text-[#98141a]">INFORMATION based</strong> – schooling and embracing the updated,
                  21st Century, <strong className="font-bold text-[#98141a]">INTELLIGENCE based</strong> schooling.
                </p>
                <p>
                  At the centre of ACHARIYA&apos;s phenomenal success story lies the Multiple Intelligence (MI) based schooling. Our teachers see every child as a
                  future Icon and using advanced tools like BMIT (Brain Mapping Intelligence Tests) map a child&apos;s interests to their inherent abilities and guide
                  them to their destination of glory.
                </p>
                <p>
                  Standing tall as testimony to our approach are thousands of our alumni, excelling in their own ways across fields like academics, sports, fine
                  arts, law, Business, science &amp; technology, medicine and research.
                </p>
              </div>
            </Story>
          </Reveal>
        </div>

        {/* The three social pillars */}
        <ul className="mt-10 lg:mt-16 grid md:grid-cols-3 gap-x-5 gap-y-14 max-w-[70rem] mx-auto">
          {PILLARS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
              <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-6 pt-12 pb-12 text-center ${IVORY}`}>
                <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>{p.title}</h3>
                <span className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8" aria-hidden="true">
                  <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                  <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                </svg>
              </div>
              <span className="absolute z-10 -top-8 left-1/2 -translate-x-1/2"><RedMedal icon={p.icon} size="w-16 h-16" iconSize={28} spin /></span>
            </Reveal>
          ))}
        </ul>
      </div>
    </CreamSection>
  );
}
