import type { ReactNode } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { pageSerif } from "@/components/about/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { QuoteFaq } from "@/components/beyond-academics/PremiumKit";
import PremiumHero from "@/components/ui/PremiumHero";
import BrandBand from "@/components/ui/BrandBand";
import { bannerFor } from "@/data/pageBanners";
import { faqsFor } from "@/data/faqs";
import { subHref, type SubPage, type SubPageGroup } from "@/data/subPages";
import { breadcrumbSchema, pageMeta, webPageSchema, type Faq } from "@/lib/seo";

export const subPageMeta = (group: SubPageGroup, page: SubPage) =>
  pageMeta({
    title: `${page.label} | ${group.label} | ACHARIYA`,
    // Short lead lines get the page name and where ACHARIYA is, so search results show a full description
    description: page.text.length < 110 ? `${page.text} ${page.label} at ACHARIYA World Class Education, Puducherry and Tamil Nadu.` : page.text,
    path: subHref(group, page),
  });

// Links to the other pages of the group
function GroupLinks({ group, current }: { group: SubPageGroup; current: string }) {
  return (
    <nav aria-label={`${group.label} pages`} className="bg-[#fdf8ef] pb-1">
      <div className="site-container flex flex-wrap justify-center gap-2">
        <Link href={group.href} className="rounded-full bg-[#98141a] px-4 py-2 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#7a0f14]">
          {group.label}
        </Link>
        {group.pages.map((page) => (
          <Link
            key={page.slug}
            href={subHref(group, page)}
            aria-current={page.slug === current ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold ring-1 transition-all duration-300 hover:-translate-y-0.5 ${page.slug === current ? "bg-[#14183a] text-[#f0cf7a] ring-[#e8b531]" : "bg-white text-[#14183a] ring-[#e6cf9a] hover:bg-[#14183a] hover:text-[#f0cf7a]"}`}
          >
            {page.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

// What this page is about, under the page links
function Lead({ page }: { page: SubPage }) {
  return (
    <div className="bg-[#fdf8ef] pt-5 pb-7 sm:pb-9">
      <p className="site-container max-w-3xl text-center text-base sm:text-xl italic leading-relaxed text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{page.text}</p>
    </div>
  );
}

// The next pages of the group, as photo cards
function Related({ group, current }: { group: SubPageGroup; current: string }) {
  const i = group.pages.findIndex((page) => page.slug === current);
  const pages = [1, 2, 3].map((n) => group.pages[(i + n) % group.pages.length]).filter((page) => page.slug !== current);
  return (
    <section className="py-8 lg:py-10 bg-[#f9f1e1]">
      <div className="site-container">
        <div className="flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
          <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
          <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
        </div>
        <h2 className="mt-3 text-center font-bold uppercase text-xl sm:text-3xl tracking-wide text-[#14183a]">More in <span className="text-[#98141a]">{group.label}</span></h2>
        <div className="mt-6 grid sm:grid-cols-3 gap-4 sm:gap-5">
          {pages.map((page) => {
            const photo = bannerFor(subHref(group, page))?.photo;
            return (
              <Link key={page.slug} href={subHref(group, page)} className="prem-sheen group relative block aspect-[3/2] overflow-hidden rounded-3xl bg-[#14183a] ring-1 ring-[#c9962c]/60 shadow-[0_20px_36px_-24px_rgba(60,30,0,0.9)]">
                {photo && <Image src={page.image && !bannerFor(subHref(group, page)) ? page.image : photo} alt="" fill sizes="(min-width: 640px) 30vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />}
                <span className="absolute inset-0 bg-gradient-to-t from-[#0e1130]/95 via-[#0e1130]/35 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-white">
                  <span className="font-bold text-base sm:text-lg leading-snug" style={{ fontFamily: "var(--font-founder), serif" }}>{page.label}</span>
                  <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-[#e8b531] text-[#14183a] transition-transform duration-300 group-hover:translate-x-1"><ChevronRight size={17} aria-hidden="true" /></span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PrevNext({ group, current }: { group: SubPageGroup; current: string }) {
  const i = group.pages.findIndex((page) => page.slug === current);
  const prev = group.pages[i - 1];
  const next = group.pages[i + 1];
  const box = "group flex-1 rounded-2xl bg-white ring-1 ring-[#e6cf9a] px-4 py-3.5 transition-all duration-300 hover:ring-[#c9962c] hover:-translate-y-0.5";
  const small = "block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8f6c22]";
  return (
    <div className="bg-[#fbf7f0] py-8">
      <div className="site-container flex flex-col sm:flex-row gap-3">
        {prev ? (
          <Link href={subHref(group, prev)} className={box}>
            <span className={small}>Previous</span>
            <span className="mt-0.5 flex items-center gap-1 font-bold text-[#14183a]"><ChevronLeft size={16} aria-hidden="true" /> {prev.label}</span>
          </Link>
        ) : (
          <Link href={group.href} className={box}>
            <span className={small}>Back to</span>
            <span className="mt-0.5 flex items-center gap-1 font-bold text-[#14183a]"><ChevronLeft size={16} aria-hidden="true" /> {group.label}</span>
          </Link>
        )}
        {next ? (
          <Link href={subHref(group, next)} className={`${box} sm:text-right`}>
            <span className={small}>Next</span>
            <span className="mt-0.5 flex items-center sm:justify-end gap-1 font-bold text-[#14183a]">{next.label} <ChevronRight size={16} aria-hidden="true" /></span>
          </Link>
        ) : (
          <Link href={group.href} className={`${box} sm:text-right`}>
            <span className={small}>Back to</span>
            <span className="mt-0.5 flex items-center sm:justify-end gap-1 font-bold text-[#14183a]">{group.label} <ChevronRight size={16} aria-hidden="true" /></span>
          </Link>
        )}
      </div>
    </div>
  );
}

// A page of a group: banner, heading, links to the other pages, its own content, then previous and next
// hideLead: leave out the italic line under the group menu, for pages whose own content already says it
// faqs: questions and answers shown after the page content (and sent to search engines as FAQ data)
// navIcons and groupIcon: an icon for each page of the group, which shows the larger group band with an icon menu
export default function SubPageShell({ group, page, children, cta, subtitle, hideLead = false, faqs: ownFaqs, navIcons, groupIcon }: { group: SubPageGroup; page: SubPage; children: ReactNode; cta?: ReactNode; subtitle?: string; hideLead?: boolean; faqs?: Faq[]; navIcons?: Record<string, LucideIcon>; groupIcon?: LucideIcon }) {
  // A page's Quick Answers come from src/data/faqs when it is not given its own
  const faqs = ownFaqs ?? faqsFor(subHref(group, page));
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: group.main.label, path: group.main.href }, { name: group.label, path: group.href }, { name: page.label, path: subHref(group, page) }])} />
      <JsonLd data={webPageSchema({ title: `${page.label} | ${group.label}`, description: page.text, path: subHref(group, page), about: [page.label, group.label] })} />
      <PremiumHero title={page.label} subtitle={subtitle ?? group.label} />
      {navIcons && groupIcon ? (
        <GroupNavBand group={group} page={page} icons={navIcons} groupIcon={groupIcon} />
      ) : (
        <>
          <BrandBand />
          <GroupLinks group={group} current={page.slug} />
          {!hideLead && <Lead page={page} />}
        </>
      )}
      {children}
      {faqs && faqs.length > 0 && (navIcons ? <QuoteFaq id={page.slug} faqs={faqs} title={page.label} icons={["search", "award"]} /> : <QuickAnswers faqs={faqs} title={`${page.label}: Quick Answers`} maroon />)}
      {navIcons ? (
        <GroupMoreBand group={group} page={page} icons={navIcons} />
      ) : (
        <>
          <Related group={group} current={page.slug} />
          <PrevNext group={group} current={page.slug} />
        </>
      )}
      {cta}
    </main>
  );
}

// A single page under a main page, with no group around it
// hero: an optional banner that replaces the standard one
// description: when given, the page is also described with WebPage schema
export function SinglePageShell({ title, subtitle, trail, children, cta, hero, description }: { title: string; subtitle?: string; trail: { name: string; path: string }[]; children: ReactNode; cta?: ReactNode; hero?: ReactNode; description?: string }) {
  const faqs = faqsFor(trail[trail.length - 1].path);
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...trail])} />
      {description && <JsonLd data={webPageSchema({ title: subtitle ? `${title} – ${subtitle}` : title, description, path: trail[trail.length - 1].path })} />}
      {hero ?? <PremiumHero title={title} subtitle={subtitle} />}
      <BrandBand />
      {children}
      {faqs && <QuickAnswers faqs={faqs} title={`${title}: Quick Answers`} maroon />}
      {cta}
    </main>
  );
}

// Overview page cards: one card opens each page of the group
export function SubPageCards({ group, dark = false }: { group: SubPageGroup; dark?: boolean }) {
  const size = "w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]";
  const sizeFour = "w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]";
  return (
    <section className={`py-8 lg:py-12 ${dark ? "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]" : "bg-[#f9f1e1]"}`}>
      <div className="site-container flex flex-wrap justify-center gap-5">
        {group.pages.map((page, i) => {
          const photo = page.image ?? bannerFor(subHref(group, page))?.photo;
          return (
            <Link key={page.slug} href={subHref(group, page)} className={`prem-sheen group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#e6cf9a] shadow-[0_20px_40px_-30px_rgba(120,80,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#c9962c] ${group.pages.length === 4 ? sizeFour : size}`}>
              <span className="relative block aspect-[3/2] overflow-hidden bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_70%)]">
                {photo && <Image src={photo} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 47vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                <span className="absolute left-3 top-3 w-10 h-10 rounded-full flex items-center justify-center bg-[#14183a] ring-2 ring-[#e8b531] font-bold lining-nums text-[#f0cf7a]" style={{ fontFamily: "var(--font-founder), serif" }}>{i + 1}</span>
              </span>
              <span className="flex-1 flex flex-col p-5">
                <span className="font-bold text-lg sm:text-xl leading-snug text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{page.label}</span>
                <span className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{page.text}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#98141a]">View page <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// A band on an existing page that opens its new sub page
export function MoreLink({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <section className="py-8 lg:py-8 bg-[#fbf7f0]">
      <div className="site-container">
        <Link href={href} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-3xl p-5 sm:p-7 text-white bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] ring-1 ring-[#e3b64a]/60">
          <span>
            <span className={`${pageSerif.className} block font-bold text-xl sm:text-2xl text-[#f0cf7a]`}>{title}</span>
            <span className="block mt-1 text-sm sm:text-base text-white/85">{text}</span>
          </span>
          <span className="shrink-0 inline-flex items-center gap-1 font-bold text-sm">Open page <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
      </div>
    </section>
  );
}
