import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, History, Sparkles } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { Band, CreamSection, Diamond, GOLD_TEXT, KitHeading, LAUREL, QuoteFaq, RedMedal } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { BLOG_POSTS, formatDate } from "@/data/blogs";
import { PAST_NEWS, UPCOMING_NEWS, type NewsItem } from "@/data/news";
import { PAGE_BANNERS } from "@/data/pageBanners";
import { breadcrumbSchema, eventSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { NEWS_FAQS } from "@/data/pageFaqs";

// Past & Upcoming News (ACHARIYA core content, "14. Past & Upcoming News"). The news itself is in src/data/news.ts.

const PATH = "/trending-achariya/events";

export const metadata = pageMeta({
  title: "News | ACHARIYA in Action",
  description: "What ACHARIYA did yesterday, and what we are creating tomorrow: Admissions 2027–28, Maha Shambala 2026 and ACHARIYA Multiversity.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };

function NewsCard({ item, i }: { item: NewsItem; i: number }) {
  return (
    <Reveal delay={i * 0.1} className="group rounded-3xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,60,0,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(240,191,60,0.45),0_28px_50px_-24px_rgba(120,60,0,0.7)]">
      <Link href={item.href} className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] flex flex-col">
        <span className="relative block aspect-[16/10] overflow-hidden">
          <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(20,24,58,0.6)_100%)]" aria-hidden="true" />
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
          {/* Date on the photo, along its bottom edge */}
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#c0313a,#7a0f14)] px-3 py-1.5 text-xs sm:text-sm font-bold text-white ring-2 ring-[#f0cf7a] shadow-md">
            <CalendarDays size={14} className="text-[#fad000]" aria-hidden="true" /> {item.dateLabel}
          </span>
        </span>
        <span className="relative flex-1 flex flex-col px-5 sm:px-6 pt-5 pb-6">
          {/* Action next, benefit last */}
          <span className="block font-bold text-xl sm:text-2xl leading-tight text-[#14183a]" style={SERIF}>{item.headline}</span>
          <span className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
          <span className="mt-3 block text-sm sm:text-base leading-relaxed text-slate-700">{item.text}</span>
          <span className="mt-5 self-start inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-4 py-1.5 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_8px_16px_-8px_rgba(110,11,16,0.8)] transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(240,191,60,0.55)]">
            Find out more <ArrowRight size={15} className="text-[#f6c945] transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

// News-page photos for the blog stories shown under Past News (the blog pages keep their own images)
const PAST_NEWS_IMAGES: Record<string, { image: string; imageAlt: string }> = {
  "a-day-in-achariya-life-seven-steps": {
    image: "/images/Media & Content/01/Past News.webp",
    imageAlt: "An ACHARIYA student meditating on the lawn in school uniform",
  },
  "achariya-awards-and-honours": {
    image: "/images/Media & Content/01/01 Past News.webp",
    imageAlt: "ACHARIYA students cheering together in the science lab",
  },
  "achariya-teachers-and-centre-of-excellence": {
    image: "/images/Media & Content/01/03 Past News.webp",
    imageAlt: "An ACHARIYA teacher guiding young students at a classroom table",
  },
};

export default function NewsPage() {
  // Until past news is added to src/data/news.ts, the Past section shows the latest stories from the blog
  const past: NewsItem[] = PAST_NEWS.length
    ? PAST_NEWS
    : BLOG_POSTS.slice(0, 3).map((p) => ({
        slug: p.slug,
        date: p.date,
        dateLabel: formatDate(p.date),
        headline: p.title,
        text: p.description,
        href: `/blogs/${p.slug}`,
        image: PAST_NEWS_IMAGES[p.slug]?.image ?? p.image,
        imageAlt: PAST_NEWS_IMAGES[p.slug]?.imageAlt ?? p.imageAlt,
      }));

  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "News – ACHARIYA in Action", description: "Admissions 2027–28, Maha Shambala 2026 and ACHARIYA Multiversity.", path: PATH, type: "CollectionPage", about: ["School news","Admissions 2027–28"] })} />
      <JsonLd data={eventSchema({ name: "Maha Shambala 2026", description: "The flagship ACHARIYA gathering.", date: "2026-12-21", place: "Puducherry", path: "/campus-life/shambala", image: "/images/shambala/maha-shambala.webp" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "News", path: PATH }])} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Media" title="News" subtitle="ACHARIYA in Action" current="News" />

      {/* Introduction and upcoming news */}
      <CreamSection id="news">
        <StageArt kind="star" className="aw-float left-[3%] top-[22%] w-14 h-14" delay="0s" />
        <StageArt kind="masks" className="sg-bob left-[4%] top-[66%] w-16 h-16" delay="-1.2s" />
        <StageArt kind="diya" className="au-glow right-[3%] top-[22%] w-16 h-16" delay="-0.6s" />
        <StageArt kind="trophy" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="News">
            ACHARIYA <em className="text-[#98141a]" style={SERIF}>in Action</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="-mt-1 text-center text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>What we did yesterday, and what we are creating tomorrow.</p>
          </Reveal>

          <Reveal className="mt-8 lg:mt-12 flex items-center gap-4 max-w-[76rem] mx-auto">
            <RedMedal icon={Sparkles} size="w-12 h-12" iconSize={20} />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold text-[#14183a]" style={SERIF}>Upcoming</h2>
            <span className="h-[2px] flex-1 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" />
          </Reveal>
          <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 max-w-[76rem] mx-auto">
            {UPCOMING_NEWS.map((item, i) => <NewsCard key={item.slug} item={item} i={i} />)}
          </div>
        </div>
      </CreamSection>

      {/* Past news on a navy band */}
      <Band id="past-news" ribbons={false} goldCurves>
        <StageArt kind="book" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt kind="badge" className="aw-float left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt kind="star" className="aw-float right-[3%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt kind="lotus" className="sg-bob right-[4%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <History size={34} strokeWidth={1.6} className="aw-float mx-auto text-[#f6c945] drop-shadow-[0_0_8px_rgba(246,201,69,0.6)]" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1 font-bold leading-tight" style={SERIF}>
              <span className={GOLD_TEXT}>Past</span> News
            </h2>
            <Diamond dark />
          </Reveal>
          <div className="mt-8 lg:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 max-w-[76rem] mx-auto">
            {past.map((item, i) => <NewsCard key={item.slug} item={item} i={i} />)}
          </div>
        </div>
      </Band>

      <QuoteFaq
        id="news"
        quote={<>At ACHARIYA, news is not what happened.<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">It is what our children made happen.</span></>}
        faqs={NEWS_FAQS}
        title="News"
        icons={["search", "award", "chart"]}
        leftArt="/images/infrastructure/coe-globe-books.webp"
      />
    </main>
  );
}
