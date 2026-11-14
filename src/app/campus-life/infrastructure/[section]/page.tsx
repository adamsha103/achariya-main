import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import {
  Auditorium, Campuses, CentreOfExcellence, HealthAndSafety, InfrastructureCTA, Labs, Residential, SchoolTransport, SportsInfrastructure, ThinkRooms,
} from "@/components/beyond-academics/Infrastructure";
import SportsDetails from "@/components/beyond-academics/SportsDetails";
import Transport from "@/components/beyond-academics/Transport";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { INFRASTRUCTURE_GROUP as GROUP, findSubPage } from "@/data/subPages";

const SECTIONS: Record<string, ComponentType> = {
  "our-campuses": Campuses,
  "think-rooms": ThinkRooms,
  "enriching-ict-labs": Labs,
  auditorium: Auditorium,
  "centre-of-excellence": CentreOfExcellence,
  // Courts and fields, then the full sports details (this replaces the old /campus-life/sports page)
  "sports-infrastructure": () => (
    <>
      <SportsInfrastructure />
      <SportsDetails />
    </>
  ),
  "health-food-safety": HealthAndSafety,
  // The fleet section followed by the full transport details (this replaces the old /campus-life/transport page)
  "school-transport": () => (
    <>
      <SchoolTransport />
      <div className="py-8 bg-white">
        <Transport />
      </div>
    </>
  ),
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
