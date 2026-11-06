import { pageSerif } from "@/components/about/PageHero";

// The group's name and tagline, shown at the top of a page's content
export default function BrandBand() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_bottom,#ffffff_0%,#fdf8ef_70%,#f9f1e1_100%)] pt-8 sm:pt-12 text-center">
      <div className="site-container">
        <p className={`${pageSerif.className} font-bold uppercase text-xl sm:text-3xl lg:text-4xl tracking-wide leading-tight text-[#98141a]`}>Achariya World Class Education</p>
        <div className="mt-2.5 flex items-center justify-center gap-3">
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          <p className="font-semibold italic text-sm sm:text-lg text-[#14183a]">Empowering Minds... Enriching Lives...</p>
          <span className="hidden sm:block h-[2px] w-14 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
