import Link from "next/link";
import { Mail, Phone } from "lucide-react";

// The Academics pages that exist on this site
const ACADEMICS_LINKS = [
  { label: "Overview", href: "/academics" },
  { label: "Methodology & Learning Styles", href: "/academics/methods-and-learning-styles" },
  { label: "Curriculum", href: "/academics/curriculum" },
  { label: "WOW Schooling", href: "/academics/wow-schooling" },
  { label: "Influential Factors", href: "/academics/influential-factors" },
  { label: "Higher Education", href: "/academics/higher-education" },
  { label: "Faculty", href: "/academics/faculty" },
  { label: "Library", href: "/academics/library" },
  { label: "Advanced Laboratories", href: "/academics/advanced-laboratories" },
  { label: "Academic Initiatives", href: "/academics/academic-initiatives" },
];

// Academics menu with the current page highlighted, and the contact card. Apply Now jumps to the page's #enquiry section.
export default function AcademicsSidebar({ current }: { current: string }) {
  return (
    <div className="order-2 lg:order-1 space-y-5 lg:sticky lg:top-[150px]">
      <nav aria-label="Academics" className="overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_70%)] ring-1 ring-[#e3b64a]/60 p-3 shadow-[0_22px_40px_-24px_rgba(20,24,58,0.9)]">
        <ul className="space-y-1">
          {ACADEMICS_LINKS.map((l) => {
            const isCurrent = l.href === current;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    isCurrent
                      ? "bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] text-[#14183a]"
                      : "text-white/90 hover:bg-white/10 hover:text-[#f0cf7a]"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="rounded-2xl bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)] ring-1 ring-[#e3b64a]/70 p-5 text-center text-white shadow-[0_22px_40px_-24px_rgba(120,0,8,0.9)]">
        <h2 className="font-bold text-lg leading-snug">Achariya World Class Education</h2>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f0cf7a]">Empowering Minds. Enriching Lives.</p>
        <div className="mt-4 space-y-2 text-sm font-medium">
          <a href="mailto:hello@achariya.org" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
            <Mail size={15} className="shrink-0" /> hello@achariya.org
          </a>
          <a href="tel:18008901969" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
            <Phone size={15} className="shrink-0" /> 1800 890 1969
          </a>
          <a href="tel:+916232396232" className="flex items-center justify-center gap-2 hover:text-[#f0cf7a]">
            <Phone size={15} className="shrink-0" /> +91 62323 96232
          </a>
        </div>
        <a href="#enquiry" className="mt-4 block rounded-full bg-brand-gold py-2.5 text-sm font-bold text-[#14183a] transition-colors hover:bg-[#ffe135]">
          Apply Now
        </a>
      </div>
    </div>
  );
}
