import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

// The closing line shared by the ICON Academy and JAIHO pages (ACHARIYA core content, "5. Academic Initiatives"),
// followed by a card linking to the other initiative.

const SERIF = { fontFamily: "var(--font-founder), serif" };

export default function InitiativesClosing({ other }: { other: { title: string; text: string; href: string; logo: StaticImageData } }) {
  return (
    <section className="py-8 lg:py-12 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
      <div className="site-container">
        <Reveal>
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Together, ICON Academy and JAIHO raise Change-makers, Choice-makers and Chance-makers – students who do not wait
              for opportunities, but <span className="font-bold text-[#fad000]">create them.</span>
            </p>
          </blockquote>
        </Reveal>

        {/* The other initiative */}
        <Reveal delay={0.2} className="mt-8 lg:mt-10">
          <Link href={other.href} className="group mx-auto flex max-w-3xl items-center gap-5 rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_18px_34px_-22px_rgba(120,60,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.45)]">
            <span className="flex w-full items-center gap-5 rounded-[calc(1rem-1.5px)] bg-white px-5 py-4">
              <Image src={other.logo} alt="" className="h-12 sm:h-14 w-auto shrink-0 object-contain" />
              <span className="flex-1 min-w-0">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#98141a]">Also an Academic Initiative</span>
                <span className="mt-0.5 block font-bold text-lg sm:text-xl text-[#14183a]" style={SERIF}>{other.title}</span>
                <span className="block text-sm text-slate-600">{other.text}</span>
              </span>
              <ArrowRight className="shrink-0 text-[#98141a] transition-transform group-hover:translate-x-1" size={22} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
