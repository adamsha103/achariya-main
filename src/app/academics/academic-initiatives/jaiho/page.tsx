"use client";

import Image from "next/image";
import { pageSerif } from "@/components/about/PageHero";
import JaihoIncubation from "@/components/academic-initiatives/jaiho/JaihoIncubation";
import JaihoOverview from "@/components/academic-initiatives/jaiho/JaihoOverview";
import JaihoPrograms from "@/components/academic-initiatives/jaiho/JaihoPrograms";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { JaihoEntrepreneurSchool } from "@/components/prospectus/MorePages";
import BrandBand from "@/components/ui/BrandBand";
import PremiumHero from "@/components/ui/PremiumHero";
import jaihoLogo from "@/assets/images/assosiates-logo/JAIHO.webp";

export default function JaihoPage() {
  return (
    <main className={`founder-page flex-1 bg-[#fdf8ef] ${pageSerif.variable}`}>
      <PremiumHero title="JaiHo Academy" subtitle="Born to Win" />
      <BrandBand />
      <div className="flex justify-center pb-2">
        <span className="rounded-2xl bg-white px-5 py-3 ring-1 ring-[#e6cf9a] shadow-[0_14px_26px_-18px_rgba(120,80,0,0.8)]">
          <Image src={jaihoLogo} alt="JAIHO logo" className="h-16 sm:h-20 w-auto object-contain" />
        </span>
      </div>
      <JaihoOverview />
      <JaihoEntrepreneurSchool />
      <JaihoPrograms />
      <JaihoIncubation />
      <CurriculumCTA />
    </main>
  );
}
