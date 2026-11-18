import CommunityService from "@/components/beyond-academics/CommunityService";
import CommunityGallery from "@/components/beyond-academics/CommunityGallery";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { PAGE_BANNERS } from "@/data/pageBanners";

export const metadata = {
  title: "Community Service & Social Leadership | ACHARIYA",
  description: "How our students learn empathy and responsibility through active local campaigns, environmental stewardship, and leadership workshops.",
};

export default function CommunityServicePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <AboutHero
        {...PAGE_BANNERS["/campus-life/community-service"]}
        label="Campus Life"
        title="Community Service"
        subtitle="Raising Compassionate and Active Citizens"
        trail={[{ label: "Campus Life", href: "/campus-life" }]}
        current="Community Service"
      />
      <CommunityService />
      <CommunityGallery />
      <EnrolCTA />
    </main>
  );
}
