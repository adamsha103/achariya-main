import { pageSerif } from "@/components/about/PageHero";
import PagePolish from "@/components/ui/PagePolish";
import { LotusRule, Mandala } from "@/components/ui/Premium";

// The group's name and tagline, shown at the top of a page's content
export default function BrandBand() {
  return (
    <section className="relative overflow-hidden bg-[#fdf8ef] pt-4 sm:pt-6 pb-6 sm:pb-9 text-center">
      <PagePolish />
      <Mandala className="prem-spin hidden md:block absolute -left-24 -top-24 w-72 h-72 text-[#c9962c]/25" />
      <Mandala className="prem-spin hidden md:block absolute -right-24 -top-24 w-72 h-72 text-[#c9962c]/25" />
      <div className="relative site-container">
        <LotusRule />
        <p className={`${pageSerif.className} mt-2 font-bold uppercase text-xl sm:text-3xl lg:text-4xl tracking-wide leading-tight text-[#98141a]`}>Achariya World Class Education</p>
        <div className="mt-2.5 flex items-center justify-center gap-3">
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          <p className="font-semibold italic text-sm sm:text-lg text-[#14183a]">Empowering Minds... Enriching Lives...</p>
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
