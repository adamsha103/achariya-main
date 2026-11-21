import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, ChevronRight, Clock, PenLine, Phone } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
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
    <main className="flex-1 bg-[#fdf8ef]">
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

      {/* Title over the post's photo */}
      <section className="relative overflow-hidden bg-[#14183a] text-white">
        <Image src={post.image} alt="" fill preload sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.8)_0%,rgba(20,24,58,0.65)_100%)]" />
        <div className="relative site-container max-w-4xl py-12 sm:py-16 text-center">
          <span className="inline-block rounded-full ring-1 ring-[#e3b64a] bg-[#14183a]/60 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#f0cf7a]">{post.category}</span>
          <h1 className={`${pageSerif.className} mt-4 font-bold text-3xl sm:text-5xl leading-tight drop-shadow-lg`}>{post.title}</h1>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-medium text-white/90">
            <span className="flex items-center gap-1.5"><PenLine size={15} className="text-[#f0cf7a]" /> {post.author}</span>
            <span className="flex items-center gap-1.5"><CalendarDays size={15} className="text-[#f0cf7a]" /> {formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock size={15} className="text-[#f0cf7a]" /> {readTime(post)}</span>
          </div>
        </div>
      </section>
      <nav aria-label="Breadcrumb" className="bg-[#f7f1e6] border-b border-[#ecdfc6]">
        <div className="site-container flex flex-wrap items-center gap-1.5 py-3 text-xs sm:text-sm font-semibold text-[#14183a]/70">
          <Link href="/" className="hover:text-[#98141a]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/blogs" className="hover:text-[#98141a]">Blog</Link>
          <ChevronRight size={14} />
          <span className="text-[#98141a]">{post.title}</span>
        </div>
      </nav>

      <div className="site-container py-10 sm:py-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <article className="lg:col-span-8 min-w-0">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)]">
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1rem-2px)] bg-[#14183a]">
              <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            </div>
          </div>

          {/* The short answer comes first */}
          <div className="mt-6 rounded-2xl border-l-4 border-[#c9962c] bg-white p-5 sm:p-6 shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)]">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#98141a]">The Short Answer</h2>
            <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-[#14183a]">{post.answer}</p>
          </div>

          <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
            {post.sections.map((s, i) => {
              if (s.type === "heading") {
                return <h2 key={i} id={headingId(s.text)} className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} pt-4 font-bold leading-snug text-[#14183a] scroll-mt-40`}>{s.text}</h2>;
              }
              if (s.type === "paragraph") return <p key={i}>{s.text}</p>;
              if (s.type === "list") {
                return (
                  <ul key={i} className="space-y-2.5">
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
                    <Link key={l.href} href={l.href} className="inline-flex items-center gap-2 rounded-full bg-[#14183a] ring-1 ring-[#e3b64a] text-[#f0cf7a] hover:bg-[#98141a] hover:text-white font-bold text-sm px-5 py-2.5 transition-colors">
                      {l.label} <ArrowRight size={15} />
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-40">
          <nav aria-label="In this article" className="rounded-2xl bg-white ring-1 ring-[#ecdfc6] p-5">
            <h2 className={`${pageSerif.className} font-bold text-lg text-[#14183a]`}>In This Article</h2>
            <ul className="mt-3 space-y-2.5 text-sm font-medium text-slate-700">
              {headings.map((h) => (
                <li key={h}><a href={`#${headingId(h)}`} className="hover:text-[#98141a]">{h}</a></li>
              ))}
            </ul>
          </nav>
          <div className="rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)]">
            <div className="rounded-[calc(1rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)] p-5 text-white">
              <h2 className={`${pageSerif.className} font-bold text-xl`}>Admissions Open 2027–28</h2>
              <p className="mt-2 text-sm text-white/90 leading-relaxed">Talk to our team about the right campus for your child.</p>
              <a href="tel:18008901969" className="mt-3 flex items-center gap-2 font-bold text-[#f0cf7a]"><Phone size={16} /> 1800 890 1969</a>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f0cf7a] to-[#c9962c] text-[#14183a] font-bold text-sm px-5 py-2.5">
                Enquire Now <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <QuickAnswers faqs={post.faqs} title="Questions Parents Ask" />

      {more.length > 0 && (
        <section className="py-8 lg:py-10 bg-[#fdf8ef]">
          <div className="site-container">
            <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} text-center font-bold uppercase tracking-wide text-[#14183a]`}>More to Read</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {more.map((p) => <BlogCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
