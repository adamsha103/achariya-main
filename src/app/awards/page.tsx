import AchievementsAndAwards from "@/components/home/AchievementsAndAwards";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

export const metadata = {
  title: "Awards & Honours | ACHARIYA World Class Education",
  description: "Awards and honours received by Achariya schools and colleges.",
};

export default function AwardsPage() {
  return (
    <main className="flex-1">
      <BannerAndBreadCrumb title="Awards & Honours" />
      <AchievementsAndAwards />
    </main>
  );
}
