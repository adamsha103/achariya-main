import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import PageSchema from "@/components/seo/PageSchema";
import PremiumHero from "@/components/ui/PremiumHero";
import { pageMeta } from "@/lib/seo";

const PATH = "/privacy-policy";
const DESCRIPTION =
  "Privacy Policy for ACHARIYA World Class Education (www.achariya.in). Learn how we collect, use, protect, and manage information shared through our admission enquiry and website forms.";

export const metadata = pageMeta({
  title: "Privacy Policy | ACHARIYA World Class Education",
  description: DESCRIPTION,
  path: PATH,
});

const SECTIONS: { title: string; paragraphs: string[]; bullets?: string[] }[] = [
  {
    title: "1. Introduction & Scope",
    paragraphs: [
      "ACHARIYA World Class Education, managed by the ACHARIYA Educational Public Trust (\"ACHARIYA\", \"we\", \"our\", or \"us\"), respects the privacy of parents, guardians, students, alumni, educators, and visitors who use www.achariya.in.",
      "This Privacy Policy explains what information we collect when you browse our website or submit an admission, contact, or alumni form, how we use and safeguard that information, and the choices available to you.",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: [
      "We collect information that you voluntarily provide through our website forms, as well as limited technical usage data needed to operate and improve the site:",
    ],
    bullets: [
      "Admission & Contact Enquiry Details: Student name, parent or guardian name, 10-digit mobile number, email address, preferred region, school campus or college, grade or programme of interest, and any optional message you submit.",
      "Alumni Registration Details: Full name, batch/year of passing, ACHARIYA school or college attended, email address, optional mobile number, current occupation/city, and optional message.",
      "Technical & Analytics Data: Device type, browser type, pages visited, referral source, and general interaction metrics collected through standard web analytics tools.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    paragraphs: [
      "Information submitted on www.achariya.in is used solely for genuine educational, admissions, communication, and website improvement purposes:",
    ],
    bullets: [
      "To respond to your admission or general enquiries by phone call, SMS, WhatsApp, or email.",
      "To connect you with the admissions team at your selected ACHARIYA school campus or college and guide you through campus visits, interactions, and documentation.",
      "To coordinate alumni outreach and institutional events when you register through the Alumni Network.",
      "To measure website performance, understand visitor navigation, and improve our pages and admission services.",
    ],
  },
  {
    title: "4. Cookies, Analytics & Third-Party Services",
    paragraphs: [
      "Our website uses trusted third-party tools and embedded services to deliver media, process enquiry forms, and analyse traffic:",
    ],
    bullets: [
      "Google Tag Manager & Analytics: Used to measure page visits, form conversion completions, and campaign performance.",
      "Microsoft Clarity: Used to understand aggregated user interaction patterns (such as page scrolls and clicks) to improve usability.",
      "Enquiry Storage & Communication: Form submissions are securely routed to our internal admissions records (including Google Workspace / Sheets) or email support so our team can follow up promptly.",
      "Embedded Media & Maps: Images, videos, and campus maps may be delivered via Cloudinary, YouTube, and OpenStreetMap/Leaflet, which operate under their respective privacy policies.",
    ],
  },
  {
    title: "5. Children's Privacy",
    paragraphs: [
      "Our school and college enquiry forms are intended to be completed by parents, legal guardians, or adult applicants. We do not knowingly collect personal data directly from young children without parental or guardian involvement.",
      "If you believe a child's personal details were submitted on this website without guardian consent, please contact us at hello@achariya.org and we will promptly review and remove the record.",
    ],
  },
  {
    title: "6. Data Sharing & Security",
    paragraphs: [
      "We do not sell, rent, or trade your personal information to third-party marketers.",
      "Your enquiry details are shared only internally with authorized ACHARIYA admissions staff and relevant campus coordinators, or with trusted technical service providers strictly required to host the website and deliver your enquiry. We apply reasonable administrative and technical safeguards to protect submitted records from unauthorized access or misuse.",
    ],
  },
  {
    title: "7. Data Retention & Your Rights",
    paragraphs: [
      "We retain admission and communication records only for as long as reasonably necessary to respond to your enquiry, complete admission formalities, maintain institutional records, or comply with applicable Indian laws (including the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000).",
      "You may request access to, correction of, or deletion of your personal contact details submitted through this website, or withdraw consent for follow-up communication, at any time by writing to hello@achariya.org.",
    ],
  },
  {
    title: "8. Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect changes in our website tools, institutional practices, or applicable legal requirements. Any updates will be published on this page with the revised effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema
        title="Privacy Policy"
        description={DESCRIPTION}
        path={PATH}
        crumbs={[{ name: "Privacy Policy", path: PATH }]}
        about={["Privacy Policy", "Data protection", "ACHARIYA World Class Education"]}
      />
      <PremiumHero
        title="Privacy Policy"
        subtitle="How ACHARIYA World Class Education collects, uses, and safeguards your information"
      />

      <CreamSection id="privacy-policy" flow className="pt-10 pb-14 sm:pt-14 sm:pb-20">
        <StageArt tone="medal" kind="shield" className="aw-float left-[2.5%] top-[10%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-bob right-[2.5%] top-[18%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="star" className="aw-float left-[2.5%] bottom-[16%] w-14 h-14" delay="-2s" />

        <div className="site-container max-w-4xl">
          <KitHeading eyebrow="Legal & Data Protection" small>
            Privacy <em className="text-[#98141a]" style={SERIF}>Policy</em>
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

              {/* Contact / Grievance details */}
              <div className="rounded-2xl bg-white p-5 sm:p-6 ring-1 ring-[#e6cf9a]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-bold text-lg sm:text-xl text-[#14183a]" style={SERIF}>
                      Contact Us Regarding Privacy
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
                  <Link href="/terms-and-conditions" className="text-[#98141a] hover:underline">
                    Read Terms &amp; Conditions &rarr;
                  </Link>
                  <Link href="/contact" className="text-[#14183a] hover:text-[#98141a]">
                    Contact Admissions &rarr;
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
