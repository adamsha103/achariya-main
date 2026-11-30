import Image from "@/components/ui/SmartImage";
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
        photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016152/photo-080a0883_yucut3.webp"
        photoPosition="object-[50%_60%]"
      />
      <CommunityService />
      <CommunityGallery />
      <PageFaqs
        path={PATH}
        art={
          <>
            {/* Gold globe and books (care for the world) on the left, a medal (honouring service) on the right; wide screens only */}
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" alt="" width={700} height={661} sizes="220px" className="aw-float hidden min-[1500px]:block pointer-events-none absolute left-[6%] top-[30%] w-[12rem] h-auto drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-medal_ukpxsm.webp" alt="" width={700} height={680} sizes="220px" style={{ animationDelay: "-3s" }} className="aw-float hidden min-[1500px]:block pointer-events-none absolute right-[6%] top-[44%] w-[11rem] h-auto drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" aria-hidden="true" />
          </>
        }
      />
      <EnrolCTA />
    </main>
  );
}
