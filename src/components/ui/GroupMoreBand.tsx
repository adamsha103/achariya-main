import CardReveal from "@/components/ui/CardReveal";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { bannerFor } from "@/data/pageBanners";
import { subHref, type SubPage, type SubPageGroup } from "@/data/subPages";

const SERIF = { fontFamily: "var(--font-founder), serif" };
// A line under the heading, for the groups that have one
const TAGLINES: Record<string, string> = {
  "/campus-life/infrastructure": "Explore the spaces, resources and facilities that enrich every ACHARIYA learner’s journey.",
  "/campus-life/five-arts": "Five Arts. One Awakening.",
  "/academics/curriculum": "Nurturing Excellence Across All Stages",
  "/academics/academic-initiatives": "Change-makers, Choice-makers and Chance-makers",
  "/academics/wow-schooling": "Class to World Class Education",
  "/academics/influential-factors": "Proactive Support, Constant Progression",
};

// The end of a group page: the next three pages of the group as photo cards, then previous and next,
// on cream between red and gold waves
export default function GroupMoreBand({ group, page, icons }: { group: SubPageGroup; page: SubPage; icons: Record<string, LucideIcon> }) {
  const i = group.pages.findIndex((p) => p.slug === page.slug);
  const pages = [1, 2, 3].map((n) => group.pages[(i + n) % group.pages.length]).filter((p) => p.slug !== page.slug);
  const prev = group.pages[i - 1];
  const next = group.pages[i + 1];
  const pill = "group flex-1 flex items-center gap-4 rounded-full p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_16px_30px_-20px_rgba(120,60,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(240,191,60,0.45)]";
  const inner = "flex w-full items-center gap-4 rounded-full bg-[linear-gradient(180deg,#ffffff_0%,#fffaf0_100%)] px-4 sm:px-5 py-3";
  const arrow = "shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-[#fbeccb] text-[#98141a] ring-1 ring-[#e8b531] transition-colors duration-300 group-hover:bg-[#98141a] group-hover:text-[#fbe7b0]";
  const small = "block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c9962c]";
  const prevLink = prev ? { href: subHref(group, prev), label: prev.label, tag: "Previous" } : { href: group.href, label: group.label, tag: "Back to" };
  const nextLink = next ? { href: subHref(group, next), label: next.label, tag: "Next" } : { href: group.href, label: group.label, tag: "Back to" };

  return (
    <section className="relative overflow-hidden pt-8 lg:pt-12 pb-8 lg:pb-12 bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
      {/* Gold drawing of the domed campus building on the left */}
      <span className="aw-float hidden xl:block pointer-events-none absolute left-[2%] top-12 w-[20rem] h-44" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014575/strip-campus-dome_d1jyqi.webp" alt="" fill sizes="320px" className="object-contain drop-shadow-[0_14px_20px_rgba(150,100,10,0.25)]" />
      </span>

      <div className="relative site-container">
        <div className="text-center">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014576/strip-campus-gold_ldov92.webp" alt="" width={1236} height={359} sizes="200px" className="mx-auto h-12 w-auto drop-shadow-[0_4px_8px_rgba(150,100,10,0.3)]" aria-hidden="true" />
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
            <span className="hidden md:block h-[2px] w-20 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
            <span style={SERIF}>More in <span className="text-[#98141a]">{group.label}</span></span>
            <span className="hidden md:block h-[2px] w-20 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
          </h2>
          {TAGLINES[group.href] && <p className="mt-3 text-base sm:text-lg italic font-semibold text-[#14183a]" style={SERIF}>{TAGLINES[group.href]}</p>}
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-5 sm:gap-6 max-w-[72rem] mx-auto">
          {pages.map((p, k) => {
            const href = subHref(group, p);
            // The card-shaped photo first: a wide banner photo would have its sides cut off in this card
            const photo = p.moreImage ?? p.image ?? bannerFor(href)?.photo;
            const Icon = icons[p.slug];
            return (
              <CardReveal key={p.slug} delay={k * 0.14}>
              <Link href={href} className="group relative block rounded-3xl p-[2px] bg-[linear-gradient(145deg,#f0dcae_0%,#c9962c_50%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(110,11,16,0.75)] transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(240,191,60,0.55),0_22px_40px_-24px_rgba(110,11,16,0.75)]">
                <span className="relative block aspect-[1380/872] overflow-hidden rounded-[calc(1.5rem-2px)] bg-[#14183a]">
                  {photo && <Image src={photo} alt="" fill sizes="(min-width: 640px) 30vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />}
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/30 to-transparent" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4">
                    {Icon && (
                      <span className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[#98141a]/90 ring-1 ring-[#e8b531] text-[#f6c945]" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.7} />
                      </span>
                    )}
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-lg sm:text-xl leading-snug text-white" style={SERIF}>{p.label}</span>
                      <span className="mt-1 block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#f6c945] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                    </span>
                    <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] text-[#7a0f14] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                      <ChevronRight size={18} strokeWidth={2.5} />
                    </span>
                  </span>
                </span>
              </Link>
              </CardReveal>
            );
          })}
        </div>

        {/* Previous and next */}
        <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 max-w-[72rem] mx-auto">
          <Link href={prevLink.href} className={`${pill} w-full`}>
            <span className={inner}>
              <span className={arrow} aria-hidden="true"><ChevronLeft size={18} strokeWidth={2.5} /></span>
              <span>
                <span className={small}>{prevLink.tag}</span>
                <span className="block font-bold text-[#14183a]">{prevLink.label}</span>
              </span>
            </span>
          </Link>
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030921/more-book-laurel_fslndc.webp" alt="" width={149} height={84} className="hidden sm:block shrink-0 h-16 w-auto mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_75%,transparent_100%)]" aria-hidden="true" />
          <Link href={nextLink.href} className={`${pill} w-full`}>
            <span className={`${inner} justify-end text-right`}>
              <span>
                <span className={small}>{nextLink.tag}</span>
                <span className="block font-bold text-[#14183a]">{nextLink.label}</span>
              </span>
              <span className={arrow} aria-hidden="true"><ChevronRight size={18} strokeWidth={2.5} /></span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
