import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";

// This page runs in the browser, so its title and description are set here.
// It repeats /trending-achariya/activities, so the canonical address points there.
export const metadata = pageMeta({
  title: "Student Activities | ACHARIYA",
  description: "ACHARIYA student activities: sports, arts and clubs with structured curricula, trained coaches and dedicated facilities on every campus.",
  path: "/trending-achariya/activities",
});

export default function TrendingActivitiesLayout({ children }: { children: ReactNode }) {
  return children;
}
