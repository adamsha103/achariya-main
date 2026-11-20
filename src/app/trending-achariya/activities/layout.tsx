import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";

// The activities pages run in the browser, so their default title and description are set here.
// Each activity page sets its own in activities/[slug]/layout.tsx.
export const metadata = pageMeta({
  title: "Co-Curricular Activities | ACHARIYA",
  description: "ACHARIYA co-curricular activities: sports, arts and clubs with structured curricula, trained coaches and dedicated facilities on every campus.",
  path: "/trending-achariya/activities",
});

export default function ActivitiesLayout({ children }: { children: ReactNode }) {
  return children;
}
