import Link from "next/link";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import PageSchema from "@/components/seo/PageSchema";
import PremiumHero from "@/components/ui/PremiumHero";
import { pageMeta } from "@/lib/seo";

const PATH = "/terms-and-conditions";
const DESCRIPTION =
  "Terms and Conditions governing the use of www.achariya.in, admission enquiries, intellectual property, and institutional information for ACHARIYA World Class Education.";

export const metadata = pageMeta({
  title: "Terms & Conditions | ACHARIYA World Class Education",
  description: DESCRIPTION,
  path: PATH,
});

const SECTIONS: { title: string; paragraphs: string[]; bullets?: string[] }[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "Welcome to www.achariya.in, the official website of ACHARIYA World Class Education, managed by the ACHARIYA Educational Public Trust (\"ACHARIYA\", \"we\", \"our\", or \"us\").",
      "By accessing, browsing, or submitting any enquiry form on this website, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using the website.",
    ],
  },
  {
    title: "2. Informational Purpose & Admissions Disclaimer",
    paragraphs: [
      "All details presented on this website regarding schools (ICSE, CBSE, and State Board), colleges (Arts & Science, Engineering, and Tourism & Hotel Management), curricula, hostels, transport, and co-curricular programmes are provided for general information.",
    ],
    bullets: [
      "Submitting an online admission enquiry form registers your interest only and does not constitute confirmed or guaranteed admission.",
      "Admissions are governed by campus-specific eligibility criteria, age norms, seat availability, parent/student interaction, document verification, and institutional policies.",
      "By submitting your contact details, you authorize the ACHARIYA admissions team to contact you via phone call, SMS, WhatsApp, or email regarding your enquiry.",
    ],
  },
  {
    title: "3. Accuracy & Updates to Institutional Information",
    paragraphs: [
      "While we strive to keep campus locations, contact numbers, academic programmes, and event details accurate and current, ACHARIYA reserves the right to modify, update, or discontinue any programme, facility, fee structure, or schedule without prior notice.",
      "For official confirmation of fees, board affiliation, transport routes, or campus rules, please contact the respective campus office or our central admission helpline directly.",
    ],
  },
  {
    title: "4. User Responsibilities & Acceptable Use",
    paragraphs: [
      "When using www.achariya.in, you agree to use the site lawfully and respectfully:",
    ],
    bullets: [
      "Provide true, accurate, and complete contact details when submitting admission, contact, or alumni forms.",
      "Do not submit false enquiries, spam, offensive content, or automated/bot traffic through website forms or APIs.",
      "Do not attempt to disrupt, reverse-engineer, scrape without authorization, or gain unauthorized access to website systems or records.",
    ],
  },
  {
    title: "5. Intellectual Property Rights",
    paragraphs: [
      "All content published on this website — including the ACHARIYA name, emblems, logos, text, programme frameworks (such as Dasavadani, WOW Schooling, MiWay, and 5 Arts descriptions), photographs, videos, graphics, and layout — is owned by or licensed to the ACHARIYA Educational Public Trust.",
      "You may view and print pages for personal, non-commercial family or educational reference only. Any unauthorized reproduction, redistribution, commercial use, or modification of site content without prior written permission from ACHARIYA is prohibited.",
    ],
  },
  {
    title: "6. Academic Rules & Campus Regulations",
    paragraphs: [
      "Enrolled students and parents are additionally governed by ACHARIYA's institutional handbook and campus-level Academic Rules & Regulations, including policies on attendance, uniforms, visits, mobile phones, transport, hostel conduct, and fee payment.",
    ],
  },
  {
    title: "7. Third-Party Links & Services",
    paragraphs: [
      "This website may contain links to third-party platforms (including social media channels, YouTube videos, Google Maps, and college portals). These external sites are not controlled by ACHARIYA, and we are not responsible for their content, availability, or privacy practices.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    paragraphs: [
      "This website is provided on an \"as is\" and \"as available\" basis. ACHARIYA makes no warranty that the site will be uninterrupted or completely error-free, and shall not be liable for any direct, indirect, incidental, or consequential loss arising from the use of or inability to access this website.",
    ],
  },
  {
    title: "9. Governing Law & Jurisdiction",
    paragraphs: [
      "These Terms & Conditions are governed by and construed in accordance with the laws of India. Any dispute arising out of or relating to the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Puducherry, India.",
    ],
  },
  {
    title: "10. Changes to These Terms",
    paragraphs: [
      "ACHARIYA may revise these Terms & Conditions at any time by updating this page. Continued use of the website after updates are posted constitutes your acceptance of the revised terms.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema
        title="Terms & Conditions"
        description={DESCRIPTION}
        path={PATH}
        crumbs={[{ name: "Terms & Conditions", path: PATH }]}
        about={["Terms and Conditions", "Website usage terms", "ACHARIYA World Class Education"]}
      />
      <PremiumHero
        title="Terms & Conditions"
        subtitle="Terms governing the use of www.achariya.in and online enquiries with ACHARIYA"
      />

      <CreamSection id="terms-and-conditions" flow className="pt-10 pb-14 sm:pt-14 sm:pb-20">
        <StageArt tone="medal" kind="checklist" className="aw-float left-[2.5%] top-[10%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="school" className="sg-bob right-[2.5%] top-[18%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="badge" className="aw-float left-[2.5%] bottom-[16%] w-14 h-14" delay="-2s" />

        <div className="site-container max-w-4xl">
          <KitHeading eyebrow="Legal Terms" small>
            Terms &amp; <em className="text-[#98141a]" style={SERIF}>Conditions</em>
          </KitHeading>

          <p className="mt-4 text-center text-xs sm:text-sm font-semibold text-slate-600">
            Effective Date: December 2026 &middot; Applies to <span className="text-[#14183a]">www.achariya.in</span>
          </p>

          <div className={`mt-8 rounded-2xl sm:rounded-3xl p-[2px] shadow-[0_24px_50px_-26px_rgba(120,60,0,0.45)] ${GOLD_BORDER}`}>
            <div className={`rounded-[calc(1rem-2px)] sm:rounded-[calc(1.5rem-2px)] px-5 py-7 sm:px-10 sm:py-10 space-y-8 ${IVORY}`}>
              {SECTIONS.map((section) => (
                <section key={section.title} className="space-y-3 border-b border-[#ebd9b3]/80 pb-6 last:border-b-0 last:pb-0">
                  <h2 className="font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>
                    {section.title}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-2 space-y-2 pl-5 list-disc marker:text-[#98141a] text-sm sm:text-[15px] leading-relaxed text-slate-700">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Contact details */}
              <div className="rounded-2xl bg-white p-5 sm:p-6 ring-1 ring-[#e6cf9a]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]">
                    <FileText size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-bold text-lg sm:text-xl text-[#14183a]" style={SERIF}>
                      Questions About These Terms
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      ACHARIYA Educational Public Trust &mdash; Corporate Headquarters
                    </p>
                  </div>
                </div>

                <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#98141a]" aria-hidden="true" />
                    <span>ACHARIYAPURAM, Villianur, Puducherry &ndash; 605 110, India</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail size={16} className="shrink-0 text-[#98141a]" aria-hidden="true" />
                    <a href="mailto:hello@achariya.org" className="font-semibold text-[#14183a] hover:text-[#98141a]">
                      hello@achariya.org
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5 sm:col-span-2">
                    <Phone size={16} className="shrink-0 text-[#98141a]" aria-hidden="true" />
                    <span>
                      <a href="tel:18008901969" className="font-semibold text-[#14183a] hover:text-[#98141a]">
                        1800 890 1969
                      </a>{" "}
                      <span className="text-xs text-slate-500">(Toll-Free)</span> &middot;{" "}
                      <a href="tel:+916232396232" className="font-semibold text-[#14183a] hover:text-[#98141a]">
                        +91 62323 96232
                      </a>
                    </span>
                  </li>
                </ul>

                <div className="mt-5 pt-4 border-t border-dashed border-[#e6cf9a] flex flex-wrap gap-4 text-xs sm:text-sm font-bold">
                  <Link href="/privacy-policy" className="text-[#98141a] hover:underline">
                    Read Privacy Policy &rarr;
                  </Link>
                  <Link href="/help-desk/academic-rules" className="text-[#14183a] hover:text-[#98141a]">
                    Academic Rules &amp; Regulations &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CreamSection>
    </main>
  );
}
