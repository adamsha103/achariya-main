import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, Bed, Dumbbell, Gift, Heart, Navigation, Palette, School, Sunrise } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { CreamSection, KitHeading, RedMedal } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import JsonLd from "@/components/seo/JsonLd";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import CardReveal from "@/components/ui/CardReveal";
import Reveal from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import {
  CAMPUS_LIFE_BREADCRUMB_SCHEMA,
  CAMPUS_LIFE_FAQ_SCHEMA,
  CAMPUS_LIFE_ITEM_LIST_SCHEMA,
  CAMPUS_LIFE_PAGE_SCHEMA,
} from "@/data/campusLifeSchemas";
import PageFaqs from "@/components/seo/PageFaqs";
import { assetImg } from "@/data/assetImages";

const fiveArtsPhoto = assetImg("sports/art-3.webp");
const communityPhoto = assetImg("wow-students/Wow-12.webp");

const PATH = "/campus-life";
const DESCRIPTION =
  "Explore ACHARIYA's rich co-curricular programmes: sports academies, the 5 Arts curriculum, premium hostels, safe transport, infrastructure, and community service.";

export const metadata = pageMeta({ title: "Campus Life | ACHARIYA World Class Education", description: DESCRIPTION, path: PATH });

const SERIF = { fontFamily: "var(--font-founder), serif" };

const cards = [
  {
    title: "A Day in ACHARIYA Life",
    desc: "Follow a typical school day, from the morning bus and meditation to classes, sports, the 5 Arts and the evening at the hostel.",
    href: "/campus-life/a-day-in-achariya-life",
    icon: Sunrise,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015328/day-in-achariya-life_ftxxjo.webp",
  },
  {
    title: "Sports & Athletics",
    desc: "State-of-the-art training, professional coaching, fitness curricula, and championships in cricket, football, and track.",
    href: "/campus-life/infrastructure/sports-infrastructure",
    icon: Dumbbell,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015335/sports-athletics_fagzon.webp",
  },
  {
    title: "5 Arts Curriculum",
    desc: "Nurturing balanced hemispheres through Meditation, Mallakhamb, Yoga, Silambam and Chess as part of daily schooling.",
    href: "/campus-life/five-arts",
    icon: Palette,
    image: fiveArtsPhoto,
  },
  {
    title: "School Infrastructure",
    desc: "Modern campus spaces, science & robotics labs, smart workspaces, and libraries designed to support learning stages.",
    href: "/campus-life/infrastructure",
    icon: School,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015334/infrastructure_qyqpbl.webp",
  },
  {
    title: "Hostel Facilities",
    desc: "Safe, healthy, and premium student residences offering personal mentoring, healthy nutrition, and study guidance.",
    href: "/campus-life/infrastructure/residential-facilities",
    icon: Bed,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015333/hostel_pox0ds.webp",
  },
  {
    title: "Transport System",
    desc: "Secure, GPS-tracked bus networks covering major regions with trained drivers and dynamic safety protocols.",
    href: "/campus-life/infrastructure/school-transport",
    icon: Navigation,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015336/transport_tnbv2b.webp",
  },
  {
    title: "Community Service",
    desc: "Instilling social leadership and empathy through community campaigns, charity collections, and nature activities.",
    href: "/campus-life/community-service",
    icon: Heart,
    image: communityPhoto,
  },
  {
    title: "School Celebrations",
    desc: "Vibrant student life filled with ACHARIYA Days, sports meets, cultural fests, and musical performances.",
    href: "/campus-life/celebration",
    icon: Gift,
    image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015328/celebrations_nc4olz.webp",
  },
];

export default function BeyondAcademicsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={CAMPUS_LIFE_PAGE_SCHEMA} />
      <JsonLd data={CAMPUS_LIFE_BREADCRUMB_SCHEMA} />
      <JsonLd data={CAMPUS_LIFE_ITEM_LIST_SCHEMA} />
      <JsonLd data={CAMPUS_LIFE_FAQ_SCHEMA} />
      <BannerAndBreadCrumb title="Campus Life" />

      {/* Introduction and the eight parts of campus life, in the same cream-and-gold design as the other section pages */}
      <CreamSection id="campus-life">
        <StageArt kind="lotus" className="aw-float left-[3%] top-[10%] w-16 h-16" delay="0s" />
        <StageArt kind="football" className="sg-bob left-[4%] top-[42%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="masks" className="aw-float left-[3%] top-[74%] w-16 h-16" delay="-2.2s" />
        <StageArt kind="trophy" className="sg-bob right-[3%] top-[10%] w-16 h-16" delay="-0.6s" />
        <StageArt kind="school" className="aw-float right-[4%] top-[42%] w-14 h-14" delay="-1.8s" />
        <StageArt kind="bus" className="sg-bob right-[3%] top-[74%] w-16 h-16" delay="-2.8s" />
        <div className="site-container">
          <KitHeading eyebrow="Holistic Development">
            Nurturing Mind, Body <em className="text-[#98141a]" style={SERIF}>&amp; Spirit</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-3xl text-center text-base sm:text-lg leading-relaxed text-slate-700">
              ACHARIYA education goes beyond classroom instructions. We focus on building leadership, empathy, creative skills, and competitive strength, preparing students to lead lives of choice and abundance. Explore our specialized activities and facilities below.
            </p>
          </Reveal>

          <ul className="mt-10 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8max-w-[80rem] mx-auto">
            {cards.map((card, i) => (
              <CardReveal as="li" key={card.href} delay={(i % 4) * 0.12}>
                <Link href={card.href} className={`group relative block h-full rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                  <span className={`relative flex h-full flex-col overflow-hidden rounded-[calc(1rem-1.5px)] ${IVORY}`}>
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image src={card.image} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#14183a]/70 to-transparent" aria-hidden="true" />
                      {/* Light sweeping across the photo */}
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} aria-hidden="true" />
                    </span>
                    <span className="relative flex flex-1 flex-col items-center px-5 pt-11 pb-10 text-center">
                      {/* The medal sits on the line between photo and text, so it never covers a face in the photo */}
                      <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={card.icon} spin /></span>
                      <span className="font-bold text-xl leading-snug text-[#14183a]" style={SERIF}>{card.title}</span>
                      <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                      <span className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{card.desc}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#98141a]">Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                    </span>
                    <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                      <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                      <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                    </svg>
                  </span>
                </Link>
              </CardReveal>
            ))}
          </ul>
        </div>
      </CreamSection>
      <PageFaqs path={PATH} includeSchema={false} />
      <EnrolCTA />
    </main>
  );
}
