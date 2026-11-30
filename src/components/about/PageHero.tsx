import localFont from "next/font/local";
import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const heroPhoto = assetImg("campus/TT-Building.webp");

// Serif headings for the premium pages (applied through .founder-page in globals.css).
// Playfair Display is stored in the project (one variable file covering weights 600-800),
// so the build never has to download it from Google Fonts.
export const pageSerif = localFont({
  src: "../../app/fonts/PlayfairDisplay-latin.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  variable: "--font-founder",
  fallback: ["Georgia", "serif"],
});

function GoldLine() {
  return <span className="block h-[2px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#d4a437]" aria-hidden="true" />;
}

// Campus photo under a navy wash, with a serif title and a breadcrumb.
export default function PageHero({ label, title, subtitle, crumb, photo = heroPhoto, photoPosition = "object-[50%_65%]", parent = { label: "About ACHARIYA", href: "/about" } }: { label: string; title: string; subtitle?: string; crumb: string; parent?: { label: string; href: string } | null; photo?: StaticImageData | string; photoPosition?: string }) {
  return (
    <>
      <section className="relative h-[280px] sm:h-[340px] flex items-center justify-center overflow-hidden text-white bg-[#0b0b10]">
        <Image src={photo} alt="" fill preload sizes="100vw" className={`object-cover ${photoPosition}`} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.72)_0%,rgba(20,24,58,0.45)_60%,rgba(20,24,58,0.6)_100%)]" />
        <div className="relative px-4 text-center">
          <div className="flex items-center justify-center gap-3">
            <GoldLine />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-white/90">{label}</span>
            <span className="-scale-x-100"><GoldLine /></span>
          </div>
          <h1 className="mt-3 font-bold uppercase text-3xl sm:text-5xl lg:text-6xl tracking-wide drop-shadow-lg">{title}</h1>
          <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-16 bg-[#d4a437]" />
            <span className="w-2 h-2 rotate-45 bg-[#d4a437]" />
            <span className="h-px w-16 bg-[#d4a437]" />
          </span>
          {subtitle && <p className="mt-4 text-sm sm:text-lg font-medium text-white/95 drop-shadow">{subtitle}</p>}
        </div>
      </section>
      <nav aria-label="Breadcrumb" className="bg-[#f7f1e6] border-b border-[#ecdfc6]">
        <div className="site-container flex flex-wrap items-center gap-1.5 py-3 text-xs sm:text-sm font-semibold text-[#14183a]/70">
          <Link href="/" className="hover:text-[#98141a]">Home</Link>
          <ChevronRight size={14} />
          {parent && (
            <>
              <Link href={parent.href} className="hover:text-[#98141a]">{parent.label}</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span className="text-[#98141a]">{crumb}</span>
        </div>
      </nav>
    </>
  );
}
