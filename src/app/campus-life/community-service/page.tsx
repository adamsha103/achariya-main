import CommunityService from "@/components/beyond-academics/CommunityService";
import CommunityGallery from "@/components/beyond-academics/CommunityGallery";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { PAGE_BANNERS } from "@/data/pageBanners";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/campus-life/community-service";
const DESCRIPTION =
  "How our students learn empathy and responsibility through active local campaigns, environmental stewardship, and leadership workshops.";

export const metadata = pageMeta({ title: "Community Service & Social Leadership | ACHARIYA", description: DESCRIPTION, path: PATH });

export default function CommunityServicePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="Community Service" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Campus Life", path: "/campus-life" }, { name: "Community Service", path: "/campus-life/community-service" }]} about={["Community service","Social leadership"]} />
      <AboutHero
        {...PAGE_BANNERS["/campus-life/community-service"]}
        label="Campus Life"
        title="Community Service"
        subtitle="Raising Compassionate and Active Citizens"
        trail={[{ label: "Campus Life", href: "/campus-life" }]}
        current="Community Service"
        photo="/images/drive/photo-080a0883.webp"
        photoPosition="object-[50%_60%]"
      />
      <CommunityService />
      <CommunityGallery />
      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
