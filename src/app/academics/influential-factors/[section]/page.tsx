import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { INFLUENTIAL_GROUP_ICON, INFLUENTIAL_ICONS } from "@/data/groupIcons";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { EmpoweringStrategies, EnrichingStrategies, ImpactCreation, WhyAchariyaSchool } from "@/components/academics/InfluentialFactors";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { INFLUENTIAL_GROUP as GROUP, findSubPage } from "@/data/subPages";

const SECTIONS: Record<string, ComponentType> = {
  "empowering-strategies": EmpoweringStrategies,
  "enriching-strategies": EnrichingStrategies,
  "impact-creation": ImpactCreation,
  "why-achariya-school": WhyAchariyaSchool,
};

export const dynamicParams = false;
export const generateStaticParams = () => GROUP.pages.map((page) => ({ section: page.slug }));

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props) {
  const page = findSubPage(GROUP, (await params).section);
  return page ? subPageMeta(GROUP, page) : {};
}

export default async function InfluentialSectionPage({ params }: Props) {
  const { section } = await params;
  const page = findSubPage(GROUP, section);
  const Section = SECTIONS[section];
  if (!page || !Section) notFound();
  return (
    <SubPageShell group={GROUP} page={page} cta={<CurriculumCTA />} navIcons={INFLUENTIAL_ICONS} groupIcon={INFLUENTIAL_GROUP_ICON}>
      <Section />
    </SubPageShell>
  );
}
