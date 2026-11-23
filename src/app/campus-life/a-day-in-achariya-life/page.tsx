import { pageSerif } from "@/components/about/PageHero";
import DayInAchariya, { DayCTA } from "@/components/beyond-academics/DayInAchariya";
import JsonLd from "@/components/seo/JsonLd";
import AboutHero from "@/components/about/AboutHero";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import { DAY_STEPS_FAQS } from "@/data/pageFaqs";

const PATH = "/campus-life/a-day-in-achariya-life";

export const metadata = pageMeta({
  title: "A Day in ACHARIYA Life | School Day at ACHARIYA",
  description:
    "A school day designed as a journey: seven steps from Golden Smile Meditation to My Habit-o-Meter, and the evening at the hostel.",
  path: PATH,
});

export default function DayInAchariyaPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "A Day in ACHARIYA Life", description: "The seven steps of a school day at ACHARIYA, from Golden Smile Meditation to My Habit-o-Meter, and the evening at the hostel.", path: "/campus-life/a-day-in-achariya-life", about: ["School day","Golden Smile Meditation","Boarding school"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "A Day in ACHARIYA Life", path: PATH }])} />
      <AboutHero label="Campus Life" title="A Day in ACHARIYA Life" subtitle="Every Day, from a Little More to Lot More" trail={[{ label: "Campus Life", href: "/campus-life" }]} current="A Day in ACHARIYA Life" />
      <DayInAchariya />
      <QuickAnswers
        faqs={DAY_STEPS_FAQS}
        title="A Day at ACHARIYA: Quick Answers"
        maroon
        laurels
        art={
          <>
            <FlowArt id="day-qa-flow" />
            <StageArt tone="medal" kind="question" className="aw-float left-[6%] top-[18%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="bulb" className="sg-bob left-[10%] top-[62%] w-14 h-14" delay="-1.4s" />
            <StageArt tone="medal" kind="thought" className="aw-float right-[6%] top-[18%] w-16 h-16" delay="-0.7s" />
            <StageArt tone="medal" kind="book" className="sg-bob right-[10%] top-[62%] w-14 h-14" delay="-2s" />
          </>
        }
      />
      <DayCTA />
    </main>
  );
}
