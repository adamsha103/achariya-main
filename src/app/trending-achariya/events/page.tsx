import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Quote } from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { BLOG_POSTS, formatDate } from "@/data/blogs";
import { PAST_NEWS, UPCOMING_NEWS, type NewsItem } from "@/data/news";
import { PAGE_BANNERS } from "@/data/pageBanners";
import { breadcrumbSchema, eventSchema, pageMeta, webPageSchema } from "@/lib/seo";
import QuickAnswers from "@/components/seo/QuickAnswers";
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
          {/* Date first */}
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#c0313a,#7a0f14)] px-3 py-1.5 text-xs sm:text-sm font-bold text-white ring-2 ring-[#f0cf7a] shadow-md">
            <CalendarDays size={14} className="text-[#fad000]" aria-hidden="true" /> {item.dateLabel}
          </span>
        </span>
        <span className="relative flex-1 px-5 sm:px-6 pt-5 pb-6">
          {/* Action next, benefit last */}
          <span className="block font-bold text-xl sm:text-2xl leading-tight text-[#14183a]" style={SERIF}>{item.headline}</span>
          <span className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
          <span className="mt-3 block text-sm sm:text-base leading-relaxed text-slate-700">{item.text}</span>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#98141a]">
            Find out more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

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
        image: p.image,
        imageAlt: p.imageAlt,
      }));

  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "News – ACHARIYA in Action", description: "Admissions 2027–28, Maha Shambala 2026 and ACHARIYA Multiversity.", path: PATH, type: "CollectionPage", about: ["School news","Admissions 2027–28"] })} />
      <JsonLd data={eventSchema({ name: "Maha Shambala 2026", description: "The flagship ACHARIYA gathering.", date: "2026-12-21", place: "Puducherry", path: "/campus-life/shambala", image: "/images/shambala/maha-shambala.webp" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "News", path: PATH }])} />
      <PageHero {...PAGE_BANNERS[PATH]} label="Media" title="News" subtitle="ACHARIYA in Action" crumb="News" parent={null} />

      {/* Introduction and upcoming news */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              ACHARIYA <span className="text-[#98141a]">in Action</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              What we did yesterday, and what we are creating tomorrow.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <Reveal className="mt-10 flex items-center gap-3">
            <span className="relative flex w-3 h-3" aria-hidden="true"><span className="absolute inset-0 rounded-full bg-[#98141a] animate-ping opacity-60" /><span className="relative w-3 h-3 rounded-full bg-[#98141a]" /></span>
            <h2 className="font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>Upcoming</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" />
          </Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {UPCOMING_NEWS.map((item, i) => <NewsCard key={item.slug} item={item} i={i} />)}
          </div>

          <Reveal className="mt-14 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#c9962c]" aria-hidden="true" />
            <h2 className="font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>Past</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-[#c9962c] to-transparent" aria-hidden="true" />
          </Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {past.map((item, i) => <NewsCard key={item.slug} item={item} i={i} />)}
          </div>
        </div>
      </section>

      <QuickAnswers faqs={NEWS_FAQS} title="News: Quick Answers" maroon />
      {/* Closing line */}
      <section className="pb-14 sm:pb-16 bg-[#f9f1e1]">
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              At ACHARIYA, news is not what happened. <span className="font-bold text-[#fad000]">It is what our children made happen.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
    </main>
  );
}
