import Image from "@/components/ui/SmartImage";
import { LAUREL } from "@/components/beyond-academics/PremiumKit";
import { Plus } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema, type Faq } from "@/lib/seo";

// Visible questions and answers, plus the matching FAQ data for search engines and AI answer tools.
// Answers stay in the page even when closed, so they can always be read by crawlers.
// `laurels`: gold laurels either side of the heading
// `art`: optional decorations (such as floating gold icons) placed along the sides of the section
export default function QuickAnswers({ faqs, title = "Quick Answers", intro, maroon = false, art, laurels = false, includeSchema = true }: { faqs: Faq[]; title?: string; intro?: string; maroon?: boolean; art?: React.ReactNode; laurels?: boolean; includeSchema?: boolean }) {
  return (
    <section aria-label={title} className="relative overflow-hidden py-8 lg:py-10 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
      {art}
      {includeSchema && <JsonLd data={faqSchema(faqs)} />}
      <div className="relative site-container max-w-4xl">
        <div className="relative text-center">
          {laurels && (
            <>
              <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute -left-36 top-1 h-32 w-auto" aria-hidden="true" />
              <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute -right-36 top-1 h-32 w-auto -scale-x-100" aria-hidden="true" />
            </>
          )}
          <div className="flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
            <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-3 font-bold uppercase tracking-wide text-[#14183a]`}>{title}</h2>
          {intro && <p className="mt-3 text-sm sm:text-base text-slate-700">{intro}</p>}
        </div>
        <div className="mt-7 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.question}
              open={i === 0}
              className="qa-item group rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)]"
            >
              <summary className={`flex items-center gap-3 sm:gap-4 cursor-pointer list-none rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] group-open:rounded-b-none ${maroon ? "group-open:bg-[linear-gradient(90deg,#7a0f14,#98141a)]" : "group-open:bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_65%,#0e1130_100%)]"} px-4 sm:px-5 py-3.5 transition-colors`}>
                <h3 className={`${pageSerif.className} flex-1 font-bold text-base sm:text-lg leading-snug text-[#14183a] ${maroon ? "group-open:text-white" : "group-open:text-[#f0cf7a]"}`}>{f.question}</h3>
                <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-[#fbeed3] text-[#98141a] group-open:bg-[#f0cf7a] group-open:text-[#14183a] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                  <Plus size={17} strokeWidth={2.5} />
                </span>
              </summary>
              <p className={`rounded-b-[calc(1rem-1.5px)] px-4 sm:px-5 pb-4 text-sm sm:text-[15px] leading-relaxed ${maroon ? "bg-white pt-3 text-slate-700" : "bg-[#14183a] pt-1 text-white/90"}`}>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
