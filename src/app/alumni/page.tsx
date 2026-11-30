import Link from "next/link";
import { ArrowRight, Briefcase, CalendarHeart, Globe2, GraduationCap, HandHeart, Lightbulb, Megaphone, Mic, School, Sparkles, Users } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import TestimonialWall, { type Testimonial } from "@/components/testimonials/TestimonialWall";
import { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { Band, CreamSection, GoldPhoto, KitHeading, QuoteFaq, RedMedal, Story } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import JsonLd from "@/components/seo/JsonLd";
import VideoSchema from "@/components/seo/VideoSchema";
import Reveal from "@/components/ui/Reveal";
import { ALUMNI_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

// Alumni testimonial videos from the ACHARIYA YouTube channel (the 11-character video ids)
const ALUMNI_VIDEOS: Testimonial[] = ["P0cG_aZgrCE", "Mq_avDIv3ME", "nao-GpmuHrE", "HAKBzzcLxMw", "gV6JWLKGHXo"].map((id) => ({ id, name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" }));

const PATH = "/alumni";
const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

export const metadata = pageMeta({
  title: "Alumni | ICONs Excelling Across the World | ACHARIYA",
  description: "50,000+ ACHARIYA alumni from I CAN to ICON. Reconnect with your school, share your story, mentor students and join the ACHARIYA Alumni Network.",
  path: PATH,
});

const STATS = [
  { value: "50,000+", label: "Alumni" },
  { value: "25+", label: "Years since 2000" },
  { value: "43", label: "Schools" },
  { value: "3", label: "College Streams" },
];

const FIELDS: { icon: typeof Users; name: string }[] = [
  { icon: Lightbulb, name: "Science & Technology" },
  { icon: Briefcase, name: "Business & Entrepreneurship" },
  { icon: HandHeart, name: "Medicine & Healthcare" },
  { icon: Mic, name: "Arts, Media & Sports" },
  { icon: School, name: "Education & Public Service" },
  { icon: Globe2, name: "Careers Across the World" },
];

const GIVE_BACK: { icon: typeof Users; title: string; text: string }[] = [
  { icon: Users, title: "Mentor a Student", text: "Guide today's Achariyans on careers, college choices and life skills." },
  { icon: Megaphone, title: "Give a Guest Talk", text: "Share your journey on campus, at assemblies, JAIHO clubs and career days." },
  { icon: CalendarHeart, title: "Come Home for Reunions", text: "Meet your batchmates and teachers at alumni meets and celebrations." },
];

export default function AlumniPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "ACHARIYA Alumni – ICONs Excelling Across the World", description: "The ACHARIYA Alumni Network: reconnect, share your story and give back.", path: PATH, about: ["Alumni", "Alumni network"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Alumni", path: PATH }])} />
      <VideoSchema page={PATH} />
      <AboutHero label="Connect" title="Alumni" subtitle="ICONs Excelling Across the World" current="Alumni" photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032503/Auditorium_wm5vyl.webp" photoPosition="object-[50%_50%]" />

      {/* Introduction */}
      <CreamSection id="alumni">
        <StageArt kind="cap" className="aw-float left-[3%] top-[22%] w-16 h-16" delay="0s" />
        <StageArt kind="star" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="trophy" className="aw-float right-[3%] top-[22%] w-14 h-14" delay="-0.6s" />
        <StageArt kind="badge" className="sg-bob right-[4%] top-[64%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="ACHARIYA Alumni">
            Once an Achariyan,<br /><em className="text-[#98141a]" style={SERIF}>Always an Achariyan.</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="-mt-1 text-center text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>From I CAN to ICON – and the journey continues.</p>
          </Reveal>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033417/alumni-campus_e7kh0p.webp" alt="The entrance and gardens of an ACHARIYA campus" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" label="Our Campus" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={GraduationCap}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Since 2000, ACHARIYA has watched <strong className="font-bold text-[#98141a]">more than 50,000 students</strong> walk out of its gates as confident, value-driven young people.
                </p>
                <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                  Today our alumni are <strong className="font-bold text-[#98141a]">ICONs excelling across the world</strong> – and the ACHARIYA family stays with them wherever they go. This is their home to reconnect, share their stories and inspire the next generation.
                </p>
              </Story>
            </Reveal>
          </div>

          {/* Alumni in numbers */}
          <ul className="mt-10 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 max-w-[64rem] mx-auto">
            {STATS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-4 pt-10 pb-6 text-center ${IVORY}`}>
                  <span className="block font-bold text-3xl sm:text-4xl lining-nums text-[#98141a]" style={SERIF}>{s.value}</span>
                  <span className="mx-auto mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <span className="mt-2 block text-sm font-bold uppercase tracking-wide text-[#14183a]">{s.label}</span>
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={[Users, Sparkles, School, GraduationCap][i]} spin /></span>
              </Reveal>
            ))}
          </ul>
        </div>
      </CreamSection>

      {/* Where our alumni shine */}
      <Band id="alumni-fields">
        <StageArt kind="bulb" className="au-glow left-[3%] top-[20%] w-14 h-14" delay="0s" />
        <StageArt kind="gear" className="ce-spin left-[4%] top-[66%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="notes" className="au-note right-[3%] top-[20%] w-14 h-14" delay="-0.6s" />
        <StageArt kind="lotus" className="sg-bob right-[4%] top-[66%] w-14 h-14" delay="-1.8s" />
        <div className="relative site-container max-w-[76rem] mx-auto">
          <KitHeading eyebrow="Where Our Alumni Shine" dark>
            Achariyans in <span className={GOLD_TEXT}>Every Field</span>
          </KitHeading>
          <ul className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
            {FIELDS.map((f, i) => (
              <Reveal as="li" key={f.name} delay={(i % 3) * 0.1} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#e8b531_45%,#f0cf7a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.3),0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_34px_rgba(240,191,60,0.55)]">
                <div className="flex h-full flex-col items-center gap-3 rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-5 sm:p-6 text-center">
                  <RedMedal icon={f.icon} />
                  <h3 className="font-bold text-base sm:text-xl leading-tight text-white" style={SERIF}>{f.name}</h3>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Band>

      {/* Alumni speaking, in video */}
      <CreamSection id="alumni-voices" flow>
        {/* Gold and maroon dots rising through the section, and flowing across it in gentle waves */}
        {[6, 18, 30, 42, 54, 66, 78, 90].map((x, i) => (
          <span key={x} className={`cta-spark pointer-events-none absolute bottom-0 rounded-full ${i % 3 === 0 ? "bg-[#98141a] shadow-[0_0_8px_2px_rgba(152,20,26,0.35)]" : "bg-[#d9a21b] shadow-[0_0_8px_2px_rgba(217,162,27,0.55)]"}`} style={{ left: `${x}%`, width: 5 + (i % 3) * 2, height: 5 + (i % 3) * 2, animationDelay: `${-i * 1.1}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        {[12, 34, 58, 80].map((top, i) => (
          <span key={top} className="tw-flow pointer-events-none absolute left-0" style={{ top: `${top}%`, animationDuration: `${18 + i * 4}s`, animationDelay: `${-i * 5}s` }} aria-hidden="true">
            <span className="tw-flow-dot block h-2 w-2 rounded-full bg-[#d9a21b] shadow-[0_0_10px_3px_rgba(217,162,27,0.5)]" style={{ animationDuration: `${3 + i}s` }} />
          </span>
        ))}
        {/* Voice rings spreading from the top corners */}
        {(["left", "right"] as const).map((side) => (
          <span key={side} className={`pointer-events-none absolute top-0 ${side === "left" ? "left-0" : "right-0"}`} aria-hidden="true">
            {[0, 1, 2].map((r) => (
              <span key={r} className={`tw-ring absolute -top-20 h-40 w-40 rounded-full border-2 ${r % 2 ? "border-[#98141a]/60" : "border-[#d9a21b]"} ${side === "left" ? "-left-20" : "-right-20"}`} style={{ animationDelay: `${r * 1.4 + (side === "left" ? 0 : 0.7)}s` }} />
            ))}
          </span>
        ))}
        <div className="relative site-container max-w-[80rem] mx-auto">
          <KitHeading eyebrow="In Their Words" small>
            Alumni <em className="text-[#98141a]" style={SERIF}>Voices</em>
          </KitHeading>
          <TestimonialWall items={ALUMNI_VIDEOS} />
          <div className="mt-9 text-center">
            <Link href="/testimonials" className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] px-7 py-3.5 text-sm sm:text-base font-bold text-white ring-1 ring-[#e8b531] shadow-[0_14px_26px_-12px_rgba(122,15,20,0.9)] transition-all hover:-translate-y-0.5">
              <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              <span className="relative">View More Testimonials</span>
              <ArrowRight size={18} className="relative transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </CreamSection>

      {/* Give back + join form */}
      <CreamSection id="alumni-join">
        <div className="site-container max-w-[76rem] mx-auto">
          <KitHeading eyebrow="Give Back">
            Light the Way for the <em className="text-[#98141a]" style={SERIF}>Next ICONs</em>
          </KitHeading>
          <div className="mt-8 lg:mt-10 grid md:grid-cols-3 gap-x-5 gap-y-12">
            {GIVE_BACK.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 ${GOLD_BORDER}`}>
                <div className={`relative h-full rounded-[calc(1rem-1.5px)] px-5 pt-11 pb-6 text-center ${IVORY}`}>
                  <h3 className="font-bold text-xl text-[#14183a]" style={SERIF}>{g.title}</h3>
                  <span className="mx-auto mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">{g.text}</p>
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={g.icon} spin /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </CreamSection>

      <QuoteFaq
        id="alumni"
        quote={<>Once an Achariyan,<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">always part of the ACHARIYA family.</span></>}
        faqs={ALUMNI_FAQS}
        title="Alumni"
        icons={["search", "award", "chart"]}
        leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp"
      />
    </main>
  );
}
