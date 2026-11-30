import type { ReactNode } from "react";
import Image from "@/components/ui/SmartImage";

const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";

// Gold rule, small label and serif heading used by the Curriculum, WOW Schooling and other section pages.
// Centred headings sit between swaying laurels with a gold diamond rule below.
export default function SectionHeading({ label, children, intro, dark = false, align = "center" }: { label: string; children: ReactNode; intro?: string; dark?: boolean; align?: "center" | "left" }) {
  const center = align === "center";
  return (
    <div className={center ? "relative text-center max-w-4xl mx-auto sm:px-24" : ""}>
      {center && (
        <>
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-0 h-24 w-auto" aria-hidden="true" />
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-0 h-24 w-auto -scale-x-100" aria-hidden="true" />
        </>
      )}
      <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className={`h-[2px] w-8 sm:w-14 bg-gradient-to-r ${center ? "from-transparent" : "from-[#c9962c]"} to-[#c9962c]`} aria-hidden="true" />
        <span className={`text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.3em] ${dark ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>{label}</span>
        {center && <span className="h-[2px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />}
      </div>
      <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold leading-tight ${dark ? "text-white" : "text-[#14183a]"}`} style={{ fontFamily: "var(--font-founder), serif" }}>{children}</h2>
      <span className={`mt-4 flex items-center gap-2 ${center ? "justify-center" : ""}`} aria-hidden="true">
        <span className={`h-[2px] w-20 sm:w-32 bg-gradient-to-r ${center ? "from-transparent" : "from-[#c9962c]"} to-[#c9962c]`} />
        <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
        {center && <span className="h-[2px] w-20 sm:w-32 bg-gradient-to-l from-transparent to-[#c9962c]" />}
      </span>
      {intro && <p className={`mt-4 text-sm sm:text-base leading-relaxed ${dark ? "text-white/85" : "text-slate-700"}`}>{intro}</p>}
    </div>
  );
}
