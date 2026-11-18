import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { WOW_GROUP_ICON, WOW_ICONS } from "@/data/groupIcons";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { GrowthStrip } from "@/components/academics/InfluentialFactors";
import { EnergyToExpression, LifeBlueprint, ThreeCPractices, ThreeDEducation, WowJourney } from "@/components/academics/WowSchooling";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { WOW_GROUP as GROUP, findSubPage } from "@/data/subPages";

const SECTIONS: Record<string, ComponentType> = {
  "3c-practices": ThreeCPractices,
  "3d-education": ThreeDEducation,
  "life-blueprint": LifeBlueprint,
  "energy-to-expression": EnergyToExpression,
  "wow-journey": WowJourney,
};

export const dynamicParams = false;
export const generateStaticParams = () => GROUP.pages.map((page) => ({ section: page.slug }));

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props) {
  const page = findSubPage(GROUP, (await params).section);
  return page ? subPageMeta(GROUP, page) : {};
}

export default async function WowSectionPage({ params }: Props) {
  const { section } = await params;
  const page = findSubPage(GROUP, section);
  const Section = SECTIONS[section];
  if (!page || !Section) notFound();
  return (
    <SubPageShell group={GROUP} page={page} cta={<CurriculumCTA />} navIcons={WOW_ICONS} groupIcon={WOW_GROUP_ICON}>
      <Section />
      {section === "3d-education" && <GrowthStrip />}
    </SubPageShell>
  );
}
