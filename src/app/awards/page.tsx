import AchievementsAndAwards from "@/components/home/AchievementsAndAwards";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { MoreLink } from "@/components/ui/SubPageShell";

export const metadata = {
  title: "Awards & Honours | ACHARIYA World Class Education",
  description: "Awards and honours received by Achariya schools and colleges.",
};

export default function AwardsPage() {
  return (
    <main className="flex-1">
      <BannerAndBreadCrumb title="Awards & Honours" />
      <MoreLink href="/awards/rankings-and-records" title="Rankings & Records" text="School rankings, the British Council award and the Swachh Vidyalaya Puraskar." />
      <AchievementsAndAwards />
    </main>
  );
}
