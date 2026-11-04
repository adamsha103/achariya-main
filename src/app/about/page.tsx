import AboutOverview, { AboutCta } from "@/components/about/AboutOverview";
import PageHero, { pageSerif } from "@/components/about/PageHero";

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      {/* Same hero as the Vision & Mission page; the serif font applies to the hero only */}
      <div className={`founder-page ${pageSerif.variable}`}>
        <PageHero
          label="Story • Schools • Journey"
          title="About Us"
          subtitle="Every child carries a unique kingdom of intelligences."
          crumb="About Us"
        />
      </div>
      <AboutOverview />
      <AboutCta />
    </main>
  );
}
