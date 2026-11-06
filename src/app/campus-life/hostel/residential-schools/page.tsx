import ResidentialSchools from "@/components/beyond-academics/ResidentialSchools";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Residential Schools | Achariya Hostels",
  description: "Achariya's residential schools in Puducherry and Tamil Nadu, with their values and boarding aims: a home away from home for every boarder.",
  path: "/campus-life/hostel/residential-schools",
});

export default function ResidentialSchoolsPage() {
  return (
    <SinglePageShell title="Residential Schools" subtitle="A Home Away from Home" trail={[{ name: "Campus Life", path: "/campus-life" }, { name: "Hostel", path: "/campus-life/hostel" }, { name: "Residential Schools", path: "/campus-life/hostel/residential-schools" }]}>
      <ResidentialSchools />
    </SinglePageShell>
  );
}
