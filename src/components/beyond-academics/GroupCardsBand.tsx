import CardReveal from "@/components/ui/CardReveal";
import type { ReactNode } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronRight, Quote, Sparkles, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Band, Diamond, LAUREL, SERIF } from "@/components/beyond-academics/PremiumKit";
import { bannerFor } from "@/data/pageBanners";
import { subHref, type SubPageGroup } from "@/data/subPages";

// The pages of a group as numbered photo cards on a navy band, with gold drawings at the sides
export default function GroupCardsBand({ id, group, icons, title, art, footer }: { id: string; group: SubPageGroup; icons: Record<string, LucideIcon>; title: ReactNode; art?: ReactNode; footer?: ReactNode }) {
  return (
    <Band id={id} ribbons={false} goldCurves>
      {art}
      <div className="site-container">
        <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-0 h-24 w-auto" aria-hidden="true" />
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-0 h-24 w-auto -scale-x-100" aria-hidden="true" />
          <Sparkles size={30} strokeWidth={1.6} className="aw-float mx-auto text-[#f6c945] drop-shadow-[0_0_8px_rgba(246,201,69,0.6)]" aria-hidden="true" />
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1 font-bold leading-tight" style={SERIF}>
            {title}
          </h2>
          <Diamond dark />
        </Reveal>

        <ul className={`mt-8 lg:mt-10 grid sm:grid-cols-2 gap-5 sm:gap-6 mx-auto ${group.pages.length === 4 ? "max-w-[52rem]" : "lg:grid-cols-3 max-w-[74rem]"}`}>
          {group.pages.map((page, i) => {
            const href = subHref(group, page);
            const photo = page.image ?? bannerFor(href)?.photo;
            const Icon = icons[page.slug];
            return (
              <CardReveal as="li" key={page.slug} from={group.pages.length === 4 ? (i % 2 ? "right" : "left") : "up"} delay={(i % 3) * 0.12}>
                <Link href={href} className="group block h-full rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_0_22px_rgba(240,191,60,0.3),0_22px_40px_-24px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_34px_rgba(240,191,60,0.6),0_22px_40px_-24px_rgba(0,0,0,0.8)]">
                  <span className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-2px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf0da_100%)]">
                    {/* A band of light crossing the card on hover */}
                    <span className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-1000 group-hover:translate-x-[420%]" aria-hidden="true" />
                    <span className="relative block aspect-[1380/872] overflow-hidden">
                      {photo && <Image src={photo} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />}
                      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/30 to-transparent" aria-hidden="true" />
                      {/* Thin gold frame inside the photo */}
                      <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#f0cf7a]/45" aria-hidden="true" />
                      <span className="absolute left-4 top-4 flex items-center justify-center w-10 h-10 rounded-full p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#a86a05_100%)] shadow-[0_0_12px_rgba(246,201,69,0.6)]">
                        <span className="flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_40%_30%,#2a3270_0%,#14183a_100%)] font-bold lining-nums text-sm text-[#f6c945]" style={SERIF}>{String(i + 1).padStart(2, "0")}</span>
                      </span>
                      <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 pb-5">
                        {Icon && (
                          <span className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#a86a05_100%)] shadow-[0_0_14px_rgba(246,201,69,0.55)] transition-transform duration-700 group-hover:rotate-[360deg]" aria-hidden="true">
                            <span className="flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] text-[#fbe7b0]">
                              <Icon size={21} strokeWidth={1.8} />
                            </span>
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block font-bold text-lg sm:text-xl leading-snug text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style={SERIF}>{page.label}</span>
                          <span className="mt-1 block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                    {/* Gold and red wave between the photo and the text */}
                    <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="relative -mt-2.5 block w-full h-5" aria-hidden="true">
                      <path d="M0 10C70 2 150 18 300 6V20H0Z" fill="#fffdf8" />
                      <path d="M0 10C70 2 150 18 300 6" fill="none" stroke="#e8b531" strokeWidth="2.5" />
                    </svg>
                    <span className="relative flex flex-1 flex-col px-5 pt-2 pb-5">
                      <Quote className="absolute right-4 top-0 w-8 h-8 text-[#e8b531]/25 fill-[#e8b531]/15" aria-hidden="true" />
                      <span className="flex-1 pr-6 text-sm sm:text-[15px] italic leading-relaxed text-[#14183a]/85" style={SERIF}>{page.text}</span>
                      <span className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-[#e6cf9a] pt-3.5">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-4 py-1.5 text-xs sm:text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_8px_16px_-8px_rgba(110,11,16,0.8)] transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(240,191,60,0.55)]">
                          View page
                          <ChevronRight size={15} strokeWidth={2.6} className="text-[#f6c945] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        <span className="flex items-center gap-1" aria-hidden="true">
                          <span className="w-1.5 h-1.5 rotate-45 bg-[#e8b531]/50" />
                          <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
                          <span className="w-1.5 h-1.5 rotate-45 bg-[#e8b531]/50" />
                        </span>
                      </span>
                    </span>
                    {/* Red and gold sweep in the bottom corner */}
                    <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 w-24 h-7" aria-hidden="true">
                      <path d="M120 0C90 20 50 34 0 40H120Z" fill="#98141a" />
                      <path d="M120 8C92 26 56 37 14 40" fill="none" stroke="#e8b531" strokeWidth="2.5" />
                    </svg>
                  </span>
                </Link>
              </CardReveal>
            );
          })}
        </ul>
        {footer}
      </div>
    </Band>
  );
}
