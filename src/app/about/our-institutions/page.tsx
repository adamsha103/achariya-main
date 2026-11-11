import { InstitutionsShowcase, OurInstitutions } from "@/components/prospectus/MorePages";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Institutions | ACHARIYA World Class Education",
  description: "The schools, colleges and academies of ACHARIYA World Class Education, from ACHARIYA Siksha Mandir to WOW Academy.",
  path: "/about/our-institutions",
});

export default function InstitutionsPage() {
  return (
    <SinglePageShell title="Our Institutions" subtitle="I Am Proud to Be an Achariyan" trail={[{"name":"About Us","path":"/about"},{"name":"Our Institutions","path":"/about/our-institutions"}]} cta={<CurriculumCTA />}>
      <OurInstitutions />
      <InstitutionsShowcase />
    </SinglePageShell>
  );
}
