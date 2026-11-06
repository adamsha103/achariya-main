import { CoursesOffered } from "@/components/prospectus/MorePages";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Courses Offered | Achariya Colleges",
  description: "UG, PG, diploma and craft courses at Achariya's Arts and Science, Catering and Hotel Management, and Engineering colleges in Puducherry.",
  path: "/academics/higher-education/courses-offered",
});

export default function CoursesPage() {
  return (
    <SinglePageShell title="Courses Offered" subtitle="Continue as an Achariyan" trail={[{"name":"Academics","path":"/academics"},{"name":"Higher Education","path":"/academics/higher-education"},{"name":"Courses Offered","path":"/academics/higher-education/courses-offered"}]} cta={<CurriculumCTA />}>
      <CoursesOffered />
    </SinglePageShell>
  );
}
