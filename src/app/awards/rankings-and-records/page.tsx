import { RankingsAndRecords } from "@/components/prospectus/MorePages";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rankings & Records | Achariya Awards",
  description: "Achariya's school rankings, the British Council International School Award and the Swachh Vidyalaya Puraskar Award.",
  path: "/awards/rankings-and-records",
});

export default function RankingsPage() {
  return (
    <SinglePageShell title="Rankings & Records" subtitle="Recognition for Achariya" trail={[{"name":"Awards & Honours","path":"/awards"},{"name":"Rankings & Records","path":"/awards/rankings-and-records"}]} cta={<CurriculumCTA />}>
      <RankingsAndRecords />
    </SinglePageShell>
  );
}
