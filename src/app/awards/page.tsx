import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import CrownOfHonours from "@/components/awards/CrownOfHonours";
import EnrolCTA from "@/components/awards/EnrolCTA";
import CertificatesGallery from "@/components/awards/CertificatesGallery";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import AwardsFaq from "@/components/awards/AwardsFaq";
import { AWARDS_FAQS } from "@/data/pageFaqs";
import ScrollEnter from "@/components/ui/ScrollEnter";

const PATH = "/awards";

export const metadata = pageMeta({
  title: "Awards & Honours | The Crown of Honours | ACHARIYA",
  description:
    "600+ World Records, 540+ National Awards, 300+ National Champions and 1,000+ State-Level Champions. The honours conferred on ACHARIYA and its Founder, Dr. J. Arawindhan.",
  path: PATH,
});

export default function AwardsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <ScrollEnter />
      <AboutHero
        label="About ACHARIYA"
        title="Awards & Honours"
        subtitle="The Crown of Honours"
        trail={[{ label: "About Us", href: "/about" }]}
        current="Awards & Honours"
      />
      <CrownOfHonours />
      <CertificatesGallery />
      <AwardsFaq faqs={AWARDS_FAQS} />
      <EnrolCTA />
    </main>
  );
}
