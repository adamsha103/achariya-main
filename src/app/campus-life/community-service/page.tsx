import React from "react";
import CommunityService from "@/components/beyond-academics/CommunityService";
import CommunityGallery from "@/components/beyond-academics/CommunityGallery";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

export const metadata = {
  title: "Community Service & Social Leadership | ACHARIYA",
  description: "How our students learn empathy and responsibility through active local campaigns, environmental stewardship, and leadership workshops.",
};

export default function CommunityServicePage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Community Service" />

      {/* Content wrapper */}
      <div className="py-8 bg-white dark:bg-brand-dark space-y-12">
        <CommunityService />
        <CommunityGallery />
      </div>
    </main>
  );
}
