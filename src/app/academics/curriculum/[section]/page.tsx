import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { CURRICULUM_ICONS } from "@/data/curriculumIcons";
import { ArtsAndClubs, CurriculumCTA, IcseCampus, MultiSport, PhysicalEducation } from "@/components/academics/curriculum/CurriculumSections";
import FiveHCurriculum from "@/components/academics/curriculum/FiveHCurriculum";
import StageTabs from "@/components/academics/curriculum/StageTabs";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { CURRICULUM_GROUP as GROUP, findSubPage } from "@/data/subPages";

const SECTIONS: Record<string, ComponentType> = {
  "5h-curriculum": FiveHCurriculum,
  "every-stage": StageTabs,
  "icse-isc-campus": IcseCampus,
  "health-physical-education": PhysicalEducation,
  "multi-sport-activities": MultiSport,
  "music-arts-clubs": ArtsAndClubs,
};

export const dynamicParams = false;
export const generateStaticParams = () => GROUP.pages.map((page) => ({ section: page.slug }));

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props) {
  const page = findSubPage(GROUP, (await params).section);
  return page ? subPageMeta(GROUP, page) : {};
}

export default async function CurriculumSectionPage({ params }: Props) {
  const { section } = await params;
  const page = findSubPage(GROUP, section);
  const Section = SECTIONS[section];
  if (!page || !Section) notFound();
  return (
    <SubPageShell group={GROUP} page={page} cta={<CurriculumCTA />} navIcons={CURRICULUM_ICONS} groupIcon={BookOpen}>
      <Section />
    </SubPageShell>
  );
}
