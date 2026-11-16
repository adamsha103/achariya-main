import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import {
  Auditorium, Campuses, CentreOfExcellence, HealthAndSafety, InfrastructureCTA, Residential, SchoolTransport, ThinkRooms,
} from "@/components/beyond-academics/Infrastructure";
import Hostel from "@/components/beyond-academics/Hostel";
import HostelGallery from "@/components/beyond-academics/HostelGallery";
import ResidentialSchools from "@/components/beyond-academics/ResidentialSchools";
import EnrichingIct from "@/components/beyond-academics/EnrichingIct";
import SportsFields from "@/components/beyond-academics/SportsFields";
import Transport from "@/components/beyond-academics/Transport";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { INFRASTRUCTURE_GROUP as GROUP, findSubPage } from "@/data/subPages";
import { AUDITORIUM_FAQS, CAMPUS_FAQS, CENTRE_OF_EXCELLENCE_FAQS, ENRICHING_ICT_FAQS, SPORTS_FAQS, THINK_ROOM_FAQS } from "@/data/pageFaqs";
import type { Faq } from "@/lib/seo";

// Questions and answers for the pages built from the ACHARIYA core content
const FAQS: Record<string, Faq[]> = {
  "our-campuses": CAMPUS_FAQS,
  "think-rooms": THINK_ROOM_FAQS,
  "enriching-ict-labs": ENRICHING_ICT_FAQS,
  auditorium: AUDITORIUM_FAQS,
  "centre-of-excellence": CENTRE_OF_EXCELLENCE_FAQS,
  "sports-infrastructure": SPORTS_FAQS,
};

const SECTIONS: Record<string, ComponentType> = {
  "our-campuses": Campuses,
  "think-rooms": ThinkRooms,
  "enriching-ict-labs": EnrichingIct,
  auditorium: Auditorium,
  "centre-of-excellence": CentreOfExcellence,
  // Fields of Focus: the sports at ACHARIYA (this also replaces the old /campus-life/sports page)
  "sports-infrastructure": SportsFields,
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
  // Residential facilities, then the hostel details, the residential schools and the hostel gallery
  // (this replaces the old /campus-life/hostel and /campus-life/hostel/residential-schools pages)
  "residential-facilities": () => (
    <>
      <Residential />
      <div className="py-8 bg-white space-y-12">
        <Hostel />
      </div>
      <ResidentialSchools />
      <div className="py-8 bg-white">
        <HostelGallery />
      </div>
    </>
  ),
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
    <SubPageShell group={GROUP} page={page} cta={<InfrastructureCTA />} faqs={FAQS[section]}>
      <Section />
    </SubPageShell>
  );
}
