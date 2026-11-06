import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import {
  Auditorium, Campuses, CentreOfExcellence, HealthAndSafety, InfrastructureCTA, Labs, Residential, SchoolTransport, SportsInfrastructure, ThinkRooms,
} from "@/components/beyond-academics/Infrastructure";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { INFRASTRUCTURE_GROUP as GROUP, findSubPage } from "@/data/subPages";

const SECTIONS: Record<string, ComponentType> = {
  "our-campuses": Campuses,
  "think-rooms": ThinkRooms,
  "enriching-ict-labs": Labs,
  auditorium: Auditorium,
  "centre-of-excellence": CentreOfExcellence,
  "sports-infrastructure": SportsInfrastructure,
  "health-food-safety": HealthAndSafety,
  "school-transport": SchoolTransport,
  "residential-facilities": Residential,
};

export const dynamicParams = false;
export const generateStaticParams = () => GROUP.pages.map((page) => ({ section: page.slug }));

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props) {
  const page = findSubPage(GROUP, (await params).section);
  return page ? subPageMeta(GROUP, page) : {};
}

export default async function InfrastructureSectionPage({ params }: Props) {
  const { section } = await params;
  const page = findSubPage(GROUP, section);
  const Section = SECTIONS[section];
  if (!page || !Section) notFound();
  return (
    <SubPageShell group={GROUP} page={page} cta={<InfrastructureCTA />}>
      <Section />
    </SubPageShell>
  );
}
