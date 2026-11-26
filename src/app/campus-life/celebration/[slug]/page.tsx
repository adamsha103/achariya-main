import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, Sparkles } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { CreamSection, GOLD_FRAME, GoldPhoto, KitHeading, RedMedal, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import PageSchema from "@/components/seo/PageSchema";
import Reveal from "@/components/ui/Reveal";
import celebrationsData from "@/data/celebrationsData.json";
import { pageMeta } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

type Fest = { slug: string; title: string; desc: string; inDepthDesc: string; date: string; highlights: string[]; image: string; gallery: string[] };
type Props = { params: Promise<{ slug: string }> };

const FESTS = celebrationsData as Fest[];
const getFest = (slug: string) => FESTS.find((f) => f.slug === slug);

// Only the celebrations in the data file exist; any other address is a real 404
export const dynamicParams = false;
export const generateStaticParams = () => FESTS.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fest = getFest((await params).slug);
  if (!fest) return {};
  return pageMeta({ title: `${fest.title} | Celebrations at ACHARIYA`, description: fest.desc, path: `/campus-life/celebration/${fest.slug}`, image: { url: fest.image, alt: fest.title } });
}

// Photo shapes for the gallery, so the grid has a varied rhythm
const ASPECTS = ["aspect-[4/3]", "aspect-[3/2]", "aspect-[4/3]", "aspect-[16/10]"];

export default async function CelebrationDetailPage({ params }: Props) {
  const fest = getFest((await params).slug);
  if (!fest) notFound();

  const path = `/campus-life/celebration/${fest.slug}`;
  // The banner already shows the main photo, so the gallery shows the others
  const others = fest.gallery.filter((src) => src !== fest.image);
  const [lead, ...gallery] = others.length ? others : [fest.image];

  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title={fest.title} description={fest.desc} path={path} crumbs={[{ name: "Campus Life", path: "/campus-life" }, { name: "Celebration", path: "/campus-life/celebration" }, { name: fest.title, path }]} about={["School celebrations", fest.title]} />
      <AboutHero
        label="Celebrations"
        title={fest.title}
        subtitle={fest.date}
        trail={[{ label: "Campus Life", href: "/campus-life" }, { label: "Celebration", href: "/campus-life/celebration" }]}
        current={fest.title}
        photo={fest.image}
        photoPosition="object-[50%_35%]"
      />

      {/* About the celebration: photo and text on the left, date and highlights on the right */}
      <CreamSection id="celebration" flow>
        <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[16%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="masks" className="sg-bob left-[4%] top-[62%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="trophy" className="sg-bob right-[3%] top-[16%] w-14 h-14" delay="-0.6s" />
        <StageArt tone="medal" kind="lotus" className="aw-float right-[4%] top-[62%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="Festival Overview">
            {fest.title.split(" ").slice(0, -1).join(" ")} <em className="text-[#98141a]" style={SERIF}>{fest.title.split(" ").slice(-1)}</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-3xl text-center text-lg sm:text-xl italic text-[#98141a]" style={SERIF}>{fest.desc}</p>
          </Reveal>

          <div className="mt-8 lg:mt-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-[78rem] mx-auto">
            <Reveal from="left" className="lg:col-span-7">
              <GoldPhoto src={lead} alt={`${fest.title} at ACHARIYA`} aspect="aspect-[16/10]" sizes="(min-width: 1024px) 700px, 92vw" label={fest.date} />
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700">{fest.inDepthDesc}</p>
              <Link href="/campus-life/celebration" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#98141a] px-6 py-3 text-sm font-bold text-[#fbe7b0] ring-1 ring-[#e8b531] transition hover:bg-[#7d0f14]">
                <ArrowLeft size={16} aria-hidden="true" /> All Celebrations
              </Link>
            </Reveal>

            <Reveal from="right" delay={0.15} className="lg:col-span-5">
              <div className={`rounded-[1.4rem] p-[2px] ${GOLD_FRAME} shadow-[0_22px_40px_-22px_rgba(120,60,0,0.7)]`}>
                <div className="rounded-[calc(1.4rem-2px)] bg-[linear-gradient(160deg,#fffdf6_0%,#fbf1dc_100%)] p-6 sm:p-8">
                  <div className="flex items-center gap-4 border-b border-[#e8b531]/50 pb-5">
                    <RedMedal icon={CalendarDays} />
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#98141a]">When</span>
                      <span className="block text-xl font-bold text-[#14183a]" style={SERIF}>{fest.date}</span>
                    </div>
                  </div>
                  <h2 className="mt-5 flex items-center gap-2 text-lg font-bold text-[#14183a]" style={SERIF}>
                    <Sparkles size={18} className="text-[#c9962c]" aria-hidden="true" /> Key Highlights
                  </h2>
                  <ul className="mt-4 space-y-3.5">
                    {fest.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700">
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#98141a]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {gallery.length > 0 && (
        <CreamSection id="fest-gallery" flow>
          <StageArt tone="medal" kind="badge" className="aw-float left-[3%] top-[30%] w-14 h-14" delay="0s" />
          <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[30%] w-14 h-14" delay="-0.8s" />
          <div className="site-container">
            <KitHeading eyebrow="Visual Memories" small>
              Fest <em className="text-[#98141a]" style={SERIF}>Gallery</em>
            </KitHeading>
            <div className="mt-8 lg:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[78rem] mx-auto items-start">
              {gallery.map((src, i) => (
                <Reveal key={src} delay={(i % 3) * 0.12}>
                  <GoldPhoto src={src} alt={`${fest.title} at ACHARIYA, photo ${i + 2}`} aspect={ASPECTS[i % ASPECTS.length]} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" />
                </Reveal>
              ))}
            </div>
          </div>
        </CreamSection>
      )}
      <PageFaqs path={path} />
      <EnrolCTA />
    </main>
  );
}
