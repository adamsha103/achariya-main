import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";

// The Help Desk page runs in the browser, so its title and description are set here.
// (Help Desk sub-pages such as Academic Rules set their own.) The schema is in page.tsx.
const HELP_DESK_DESCRIPTION = "ACHARIYA Help Desk: submit a query to the support team, find admission and campus contacts, and read the academic rules for parents and students.";

export const metadata = pageMeta({ title: "Help Desk & Support | ACHARIYA", description: HELP_DESK_DESCRIPTION, path: "/help-desk" });

export default function HelpDeskLayout({ children }: { children: ReactNode }) {
  return children;
}
