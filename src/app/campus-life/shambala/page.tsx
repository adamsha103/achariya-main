import { Shambala } from "@/components/prospectus/MorePages";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shambala Oneness Meditation | ACHARIYA",
  description: "On 12.12.12, 12,000 Achariyans came together for the first Oneness Meditation for world peace and harmony. Discover Shambala at ACHARIYA.",
  path: "/campus-life/shambala",
});

export default function ShambalaPage() {
  return (
    <SinglePageShell title="Shambala" subtitle="Oneness Meditation" trail={[{"name":"Campus Life","path":"/campus-life"},{"name":"Shambala","path":"/campus-life/shambala"}]} cta={<CurriculumCTA />}>
      <Shambala />
    </SinglePageShell>
  );
}
