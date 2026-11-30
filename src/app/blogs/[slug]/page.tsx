import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CalendarDays, Clock, Lightbulb, ListChecks, PenLine, Phone } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { CreamSection, GOLD_FRAME, GoldPhoto, KitHeading, RedMedal, SERIF } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import Reveal from "@/components/ui/Reveal";
import BlogCard from "@/components/blogs/BlogCard";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { BLOG_POSTS, formatDate, getPost, headingId, readTime } from "@/data/blogs";
import { ORG_ID, absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the posts in the data file exist; any other address is a real 404
export const dynamicParams = false;
export const generateStaticParams = () => BLOG_POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: `${post.title} | ACHARIYA`,
    description: post.description,
    path: `/blogs/${post.slug}`,
    image: { url: post.image, alt: post.imageAlt },
    type: "article",
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const headings = post.sections.flatMap((s) => (s.type === "heading" ? [s.text] : []));
  const more = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          mainEntityOfPage: absoluteUrl(`/blogs/${post.slug}`),
          headline: post.title,
          description: post.description,
          abstract: post.answer,
          image: absoluteUrl(post.image),
          datePublished: post.date,
          dateModified: post.date,
          articleSection: post.category,
          keywords: post.tags.join(", "),
          inLanguage: "en-IN",
          author: { "@type": "Organization", name: post.author, url: absoluteUrl("/about") },
          publisher: { "@id": ORG_ID },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: post.title, path: `/blogs/${post.slug}` },
        ])}
      />

      {/* The same navy and gold banner as the rest of the site, with the post's own photo */}
      <AboutHero label={post.category} title={post.title} longTitle subtitle={`${post.author} · ${formatDate(post.date)} · ${readTime(post)}`} trail={[{ label: "Blog", href: "/blogs" }]} current={post.title} photo={post.image} photoPosition="object-[50%_35%]" />

      {/* The article on the shared cream background, with gold medals down the sides and the moving gold backdrop */}
      <CreamSection id="post" flow className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <StageArt tone="medal" kind="book" className="aw-float left-[2%] top-[8%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="pencil" className="sg-bob left-[3%] top-[40%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="cap" className="aw-float left-[2%] top-[74%] w-16 h-16" delay="-2.4s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[2%] top-[8%] w-16 h-16" delay="-0.6s" />
        <StageArt tone="medal" kind="thought" className="aw-float right-[3%] top-[40%] w-14 h-14" delay="-1.8s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[2%] top-[74%] w-16 h-16" delay="-3s" />
        <div className="site-container grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <article className="lg:col-span-8 min-w-0">
            <Reveal>
              <GoldPhoto src={post.image} alt={post.imageAlt} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 60vw, 100vw" label={post.category} />
            </Reveal>

            {/* The short answer comes first */}
            <Reveal delay={0.1} className={`mt-7 rounded-3xl p-[2px] ${GOLD_FRAME} shadow-[0_0_26px_rgba(240,191,60,0.25),0_26px_50px_-26px_rgba(120,60,0,0.6)]`}>
              <div className="flex gap-4 rounded-[calc(1.5rem-2px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] p-5 sm:p-7">
                <RedMedal icon={Lightbulb} size="w-12 h-12 sm:w-14 sm:h-14" iconSize={24} />
                <div className="min-w-0">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#98141a]">The Short Answer</h2>
                  <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-[#14183a]">{post.answer}</p>
                </div>
              </div>
            </Reveal>

            <div className="mt-7 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
              {post.sections.map((s, i) => {
                if (s.type === "heading") {
                  return (
                    <div key={i} className="pt-5">
                      <h2 id={headingId(s.text)} className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[#14183a] scroll-mt-40" style={SERIF}>{s.text}</h2>
                      <span className="mt-3 flex items-center gap-2" aria-hidden="true"><span className="h-[2px] w-20 bg-gradient-to-r from-[#c9962c] to-transparent" /><span className="w-2 h-2 rotate-45 bg-[#c9962c]" /></span>
                    </div>
                  );
                }
                if (s.type === "paragraph") return <p key={i}>{s.text}</p>;
                if (s.type === "list") {
                  return (
                    <ul key={i} className="space-y-2.5 rounded-2xl bg-white/70 ring-1 ring-[#ecd9ae] p-4 sm:p-5">
                      {s.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 w-2 h-2 shrink-0 rotate-45 bg-[#c9962c]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <div key={i} className="flex flex-wrap gap-3 pt-3">
                    {s.items.map((l) => (
                      <Link key={l.href} href={l.href} className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_10px_20px_-10px_rgba(110,11,16,0.8)] transition-all hover:-translate-y-0.5">
                        {l.label} <ArrowRight size={15} className="text-[#f6c945]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                );
              })}
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <Reveal from="right" className={`rounded-3xl p-[2px] ${GOLD_FRAME} shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)]`}>
              <nav aria-label="In this article" className="rounded-[calc(1.5rem-2px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <RedMedal icon={ListChecks} size="w-11 h-11" iconSize={20} />
                  <h2 className="font-bold text-xl text-[#14183a]" style={SERIF}>In This <em className="text-[#98141a]" style={SERIF}>Article</em></h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm font-semibold text-slate-700">
                  {headings.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rotate-45 bg-[#c9962c]" aria-hidden="true" />
                      <a href={`#${headingId(h)}`} className="hover:text-[#98141a]">{h}</a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-dashed border-[#e6cf9a] pt-4 text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5"><PenLine size={14} className="text-[#98141a]" aria-hidden="true" /> {post.author}</span>
                  <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-[#98141a]" aria-hidden="true" /> {formatDate(post.date)}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#98141a]" aria-hidden="true" /> {readTime(post)}</span>
                </div>
              </nav>
            </Reveal>
            <Reveal from="right" delay={0.15} className={`rounded-3xl p-[2px] ${GOLD_FRAME} shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)]`}>
              <div className="rounded-[calc(1.5rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)] p-5 sm:p-6 text-white">
                <h2 className="font-bold text-2xl" style={SERIF}>Admissions Open <em className="text-[#f6c945]" style={SERIF}>2027–28</em></h2>
                <p className="mt-2 text-sm text-white/90 leading-relaxed">Talk to our team about the right campus for your child.</p>
                <a href="tel:18008901969" className="mt-3 flex items-center gap-2 font-bold text-[#f0cf7a]"><Phone size={16} aria-hidden="true" /> 1800 890 1969</a>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f0cf7a] to-[#c9962c] text-[#14183a] font-bold text-sm px-5 py-2.5 transition-transform hover:-translate-y-0.5">
                  Enquire Now <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </CreamSection>

      <QuickAnswers
        faqs={post.faqs}
        title="Questions Parents Ask"
        maroon
        laurels
        art={
          <>
            <FlowArt id="post-qa-flow" lines={false} />
            <StageArt tone="medal" kind="question" className="aw-float left-[4%] top-[22%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="thought" className="sg-bob right-[4%] top-[22%] w-16 h-16" delay="-1.2s" />
          </>
        }
      />

      {more.length > 0 && (
        <CreamSection id="more" flow className="pt-10 pb-12 lg:pt-14 lg:pb-20">
          <StageArt tone="medal" kind="book" className="aw-float left-[3%] top-[45%] w-16 h-16" delay="0s" />
          <StageArt tone="medal" kind="notes" className="sg-bob right-[3%] top-[45%] w-16 h-16" delay="-1.2s" />
          <div className="site-container">
            <KitHeading eyebrow="ACHARIYA Blog">
              More to <em className="text-[#98141a]" style={SERIF}>Read</em>
            </KitHeading>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {more.map((p, i) => <Reveal key={p.slug} delay={i * 0.12}><BlogCard post={p} /></Reveal>)}
            </div>
            <div className="mt-8 text-center">
              <Link href="/blogs" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_10px_20px_-10px_rgba(110,11,16,0.8)] transition-all hover:-translate-y-0.5">
                <BookOpen size={16} className="text-[#f6c945]" aria-hidden="true" /> All Articles <ArrowRight size={15} className="text-[#f6c945]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </CreamSection>
      )}
      <EnrolCTA />
    </main>
  );
}
