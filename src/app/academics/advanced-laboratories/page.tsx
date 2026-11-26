import { pageSerif } from "@/components/about/PageHero";
import Laboratories from "@/components/home/Laboratories";
import PageSchema from "@/components/seo/PageSchema";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { pageMeta } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/academics/advanced-laboratories";
const DESCRIPTION =
  "ACHARIYA's advanced physics, chemistry, biology and computer laboratories, with precision instruments, safety stations, high-powered microscopes and modern coding workstations.";

export const metadata = pageMeta({ title: "Advanced Laboratories | Physics, Chemistry, Biology & Computer Labs | ACHARIYA", description: DESCRIPTION, path: PATH });

export default function AdvancedLaboratoriesPage() {
  return (
    <div className={pageSerif.variable}>
      <PageSchema title="Advanced Laboratories at ACHARIYA" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Advanced Laboratories", path: PATH }]} about={["Science laboratories", "Computer laboratory", "STEM education"]} />
      <BannerAndBreadCrumb title=" Our Advanced Labs" />
      <Laboratories />
    <PageFaqs path={PATH} />
    </div>
  );
}
