import { AcademicRules } from "@/components/prospectus/MorePages";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Academic Rules & Regulations | ACHARIYA",
  description: "The academic rules and regulations for parents and students at ACHARIYA schools, including visits, uniforms, phones and fees.",
  path: "/help-desk/academic-rules",
});

export default function AcademicRulesPage() {
  return (
    <SinglePageShell description={String(metadata.description)} title="Academic Rules" subtitle="For Parents & Students" trail={[{"name":"Help Desk","path":"/help-desk"},{"name":"Academic Rules","path":"/help-desk/academic-rules"}]}>
      <AcademicRules />
    </SinglePageShell>
  );
}
