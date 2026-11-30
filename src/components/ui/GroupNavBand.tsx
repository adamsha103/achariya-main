import CardReveal from "@/components/ui/CardReveal";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronDown, Quote, type LucideIcon } from "lucide-react";
import { subHref, type SubPage, type SubPageGroup } from "@/data/subPages";

const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";
const SERIF = { fontFamily: "var(--font-founder), serif" };
const IMG = "object-contain drop-shadow-[0_16px_20px_rgba(120,80,0,0.28)]";

function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 28" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M24 26C20 20 20 10 24 3C28 10 28 20 24 26Z" />
      <path d="M24 26C18 23 13 16 13 8C19 11 23 18 24 26Z" />
      <path d="M24 26C30 23 35 16 35 8C29 11 25 18 24 26Z" />
      <path d="M24 26C16 26 8 22 4 15C12 15 19 19 24 26Z" />
      <path d="M24 26C32 26 40 22 44 15C36 15 29 19 24 26Z" />
    </svg>
  );
}

// The top of a group page: the group name, the page name on a red ribbon, a menu of the group's pages with an icon each,
// and the page's lead line, on cream with red and gold waves along the bottom
export default function GroupNavBand({ group, page, icons, groupIcon: GroupIcon }: { group: SubPageGroup; page: SubPage; icons: Record<string, LucideIcon>; groupIcon: LucideIcon }) {
  const items = [{ href: group.href, label: group.label, Icon: GroupIcon, current: false }, ...group.pages.map((p) => ({ href: subHref(group, p), label: p.label, Icon: icons[p.slug], current: p.slug === page.slug }))];
  return (
    <section className={`relative overflow-hidden pt-8 lg:pt-8 pb-10 lg:pb-20 bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]`}>
      {/* Red and gold waves along the bottom */}
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-32" aria-hidden="true">
        <defs>
          <linearGradient id="gb-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8161d" /><stop offset="1" stopColor="#6e0b10" /></linearGradient>
          <linearGradient id="gb-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
        </defs>
        <path d="M0 40C120 110 260 150 420 160H0Z" fill="url(#gb-red)" />
        <path d="M0 26C130 104 280 146 470 160" fill="none" stroke="url(#gb-gold)" strokeWidth="6" />
        <path d="M1440 40C1320 110 1180 150 1020 160H1440Z" fill="url(#gb-red)" />
        <path d="M1440 26C1310 104 1160 146 970 160" fill="none" stroke="url(#gb-gold)" strokeWidth="6" />
        <path d="M300 160C600 120 840 120 1140 160" fill="none" stroke="url(#gb-gold)" strokeWidth="2" opacity="0.7" />
      </svg>
      {/* Red and gold sweeps in the top corners */}
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-x-0 top-0 w-full h-56" aria-hidden="true">
        <path d="M0 0H170C110 40 50 110 0 220Z" fill="url(#gb-red)" />
        <path d="M0 240C40 120 110 40 200 0" fill="none" stroke="url(#gb-gold)" strokeWidth="6" />
        <path d="M1440 0H1270C1330 40 1390 110 1440 220Z" fill="url(#gb-red)" opacity="0.9" />
        <path d="M1440 240C1400 120 1330 40 1240 0" fill="none" stroke="url(#gb-gold)" strokeWidth="6" />
      </svg>
      {/* Lotus outlines in the lower corners */}
      <Lotus className="hidden md:block pointer-events-none absolute left-[6%] bottom-24 w-36 h-24 text-[#e3c27a]/70" />
      <Lotus className="hidden md:block pointer-events-none absolute right-[6%] bottom-24 w-36 h-24 text-[#e3c27a]/70" />
      {/* Cap and books on the left, the ACHARIYA Siksha Mandir building on the right */}
      <span className="aw-float hidden xl:block pointer-events-none absolute left-[5%] top-12 w-[17rem] h-44" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014563/art-cap-books_vuubiq.webp" alt="" fill sizes="280px" className={IMG} />
      </span>
      <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute right-[5%] top-8 w-[15rem] h-52" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" alt="" fill sizes="250px" className={IMG} />
      </span>

      <div className="relative site-container text-center">
        <p className="flex items-center justify-center gap-4 text-xs sm:text-base font-bold uppercase tracking-[0.35em] text-[#14183a]">
          <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          ACHARIYA World Class Education
          <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </p>
        <div className="relative mx-auto mt-3 w-fit max-w-full lg:px-28">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute left-0 top-2 h-32 w-auto" aria-hidden="true" />
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute right-0 top-2 h-32 w-auto -scale-x-100" aria-hidden="true" />
          <p className="font-bold text-3xl sm:text-5xl lg:text-[3.4rem] lg:whitespace-nowrap leading-tight text-[#14183a]" style={SERIF}>{group.label}</p>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] relative mx-auto mt-3 w-fit rounded-xl bg-[linear-gradient(180deg,#b3262c_0%,#98141a_50%,#7a0f14_100%)] px-10 sm:px-16 py-2 sm:py-2.5 font-bold text-white ring-[3px] ring-[#e8b531] shadow-[0_14px_26px_-14px_rgba(110,11,16,0.9)] [clip-path:polygon(4%_0,96%_0,100%_50%,96%_100%,4%_100%,0_50%)]" style={SERIF}>
            {page.label}
          </h2>
        </div>
        <p className="mt-4 flex items-center justify-center gap-3 font-bold italic text-base sm:text-xl text-[#98141a]" style={SERIF}>
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          Empowering Minds. Enriching Lives.
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </p>

        {/* The pages of the group */}
        <nav aria-label={`${group.label} pages`} className="mt-7 sm:mt-9 mx-auto max-w-[82rem]">
          <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {items.map(({ href, label, Icon, current }, i) => (
              <CardReveal as="li" key={href} float={false} delay={i * 0.1} className={`relative w-[calc(50%-0.4rem)] sm:w-[7.5rem] ${current ? "z-10" : ""}`}>
                <Link
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`group relative block h-full rounded-2xl p-[2px] transition-all duration-300 ${current ? "lg:scale-110 bg-[linear-gradient(145deg,#fff4c2_0%,#f6c945_40%,#d99a1c_70%,#fff0a8_100%)] shadow-[0_0_26px_rgba(246,201,69,0.75),0_16px_30px_-14px_rgba(110,11,16,0.9)]" : "bg-[linear-gradient(145deg,#fff0a8_0%,#f2c94c_40%,#d9a21b_70%,#f6d77a_100%)] shadow-[0_0_14px_rgba(240,191,60,0.45),0_12px_22px_-16px_rgba(120,60,0,0.7)] hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.7),0_16px_26px_-16px_rgba(120,60,0,0.7)]"}`}
                >
                  <span className={`flex h-full min-h-[5.5rem] sm:min-h-[7rem] flex-col items-center justify-center gap-2 rounded-[calc(1rem-2px)] px-2 py-3 text-center text-[13px] sm:text-sm font-bold leading-tight ${current ? "bg-[radial-gradient(ellipse_at_50%_20%,#c7343a_0%,#98141a_55%,#6e0b10_100%)] text-white" : "bg-[linear-gradient(180deg,#ffffff_0%,#fdf5e6_100%)] text-[#14183a]"}`}>
                    {Icon && <Icon size={34} strokeWidth={1.6} className={`transition-transform duration-500 group-hover:scale-110 ${current ? "text-[#fbe7b0] drop-shadow-[0_0_8px_rgba(246,201,69,0.8)]" : "text-[#a8161d]"}`} aria-hidden="true" />}
                    <span>{label}</span>
                  </span>
                  {current && (
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center w-6 h-6 rotate-45 rounded-[4px] bg-[#7a0f14] ring-2 ring-[#f6c945]" aria-hidden="true">
                      <ChevronDown size={14} strokeWidth={3} className="-rotate-45 text-[#fbe7b0]" />
                    </span>
                  )}
                </Link>
              </CardReveal>
            ))}
          </ul>
        </nav>

        {/* The page's lead line */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 text-[#c9962c]" aria-hidden="true">
          <span className="h-[2px] w-20 sm:w-32 bg-gradient-to-r from-transparent to-[#c9962c]" />
          <Lotus className="w-10 h-6" />
          <span className="h-[2px] w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#c9962c]" />
        </div>
        <p className="relative mx-auto mt-3 w-fit max-w-5xl px-10 sm:px-14 text-lg sm:text-[1.7rem] italic font-semibold leading-snug text-[#7a0f14]" style={SERIF}>
          <Quote className="absolute left-0 -top-1 w-7 h-7 sm:w-9 sm:h-9 rotate-180 text-[#c9962c] fill-[#c9962c]" aria-hidden="true" />
          {page.text}
          <Quote className="absolute right-0 -top-1 w-7 h-7 sm:w-9 sm:h-9 text-[#c9962c] fill-[#c9962c]" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
