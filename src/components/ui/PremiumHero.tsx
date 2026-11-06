"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import defaultBanner from "@/assets/images/campus/TT-Building.webp";
import { pageSerif } from "@/components/about/PageHero";
import { bannerFor } from "@/data/pageBanners";

// Photo banner with a label, a gold ribbon, a curved gold edge and the breadcrumb floating on the curve
export default function PremiumHero({ title, subtitle, label = "Achariya" }: { title: string; subtitle?: string; label?: string }) {
  const pathname = usePathname();
  const banner = bannerFor(pathname);
  const parts = pathname.split("/").filter(Boolean);

  return (
    <section className="relative h-[300px] sm:h-[360px] lg:h-[400px] overflow-hidden text-white bg-[#14183a]">
      <Image src={banner?.photo || defaultBanner} alt="" fill preload sizes="100vw" className={`prem-kenburns object-cover ${banner?.photoPosition || "object-center"}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.72)_0%,rgba(20,24,58,0.42)_55%,rgba(20,24,58,0.55)_100%)]" />

      <div className="relative z-10 h-full flex flex-col items-center pt-7 sm:pt-11 px-4 text-center">
        <div className="prem-rise flex items-center gap-3">
          <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#f2cf63]" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#f2cf63]">{label}</span>
          <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#f2cf63]" aria-hidden="true" />
        </div>
        <h1 className={`${pageSerif.className} mt-2 font-bold uppercase text-[1.7rem] sm:text-5xl lg:text-6xl leading-tight tracking-wide drop-shadow-lg`}>{title}</h1>
        {subtitle && (
          <p className="prem-ribbon mt-3 relative overflow-hidden bg-gradient-to-r from-[#c9962c] via-[#f6dc8f] to-[#c9962c] px-7 sm:px-10 py-1.5 sm:py-2 text-xs sm:text-base font-bold text-[#14183a]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Curved edge into the page */}
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px w-full h-[58px] sm:h-[84px] z-10" aria-hidden="true">
        <path d="M0 58C260 112 500 88 720 58C940 28 1190 8 1440 58V100H0Z" fill="#fdf8ef" />
        <path d="M0 58C260 112 500 88 720 58C940 28 1190 8 1440 58" fill="none" stroke="#d4a437" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="absolute z-20 left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 max-w-[94%]">
        <ol className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap overflow-hidden rounded-full bg-white px-3 sm:px-5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-[#14183a] shadow-[0_10px_22px_-10px_rgba(20,24,58,0.7)]">
          <li>
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#98141a]"><Home size={13} aria-hidden="true" /> Home</Link>
          </li>
          {parts.map((part, i) => {
            const href = `/${parts.slice(0, i + 1).join("/")}`;
            const name = part.replace(/-/g, " ");
            const last = i === parts.length - 1;
            return (
              <li key={href} className={`inline-flex items-center gap-1 sm:gap-1.5 capitalize ${last ? "" : "max-sm:hidden"}`}>
                <ChevronRight size={12} className="text-[#c9962c]" aria-hidden="true" />
                {last ? <span aria-current="page" className="text-[#98141a] truncate">{name}</span> : <Link href={href} className="hover:text-[#98141a]">{name}</Link>}
              </li>
            );
          })}
        </ol>
      </nav>
    </section>
  );
}
