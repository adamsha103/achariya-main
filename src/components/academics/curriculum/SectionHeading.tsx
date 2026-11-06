import type { ReactNode } from "react";

// Gold rule, small label and serif heading used by every section of the Curriculum page
export default function SectionHeading({ label, children, intro, dark = false, align = "center" }: { label: string; children: ReactNode; intro?: string; dark?: boolean; align?: "center" | "left" }) {
  const center = align === "center";
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : ""}>
      <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className={`h-[2px] w-8 sm:w-12 bg-gradient-to-r ${center ? "from-transparent" : "from-[#c9962c]"} to-[#c9962c]`} aria-hidden="true" />
        <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] ${dark ? "text-[#f0cf7a]" : "text-[#8f6c22]"}`}>{label}</span>
        {center && <span className="h-[2px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />}
      </div>
      <h2 className={`mt-3 font-bold uppercase text-2xl sm:text-4xl tracking-wide leading-tight ${dark ? "text-white" : "text-[#14183a]"}`}>{children}</h2>
      {intro && <p className={`mt-4 text-sm sm:text-base leading-relaxed ${dark ? "text-white/85" : "text-slate-700"}`}>{intro}</p>}
    </div>
  );
}
