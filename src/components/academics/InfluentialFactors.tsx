import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { Band, CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import CountUp from "@/components/ui/CountUp";
import footballPhoto from "@/assets/images/sports/sports-2.webp";
import sportsMeetPhoto from "@/assets/images/sports/sports-1.webp";
import highJumpPhoto from "@/assets/images/sports/sports-4.webp";
import archeryPhoto from "@/assets/images/sports/sports-12.webp";

// Content from pages 47 to 53 of the ACHARIYA prospectus

const NAVY = "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white";
const CARD = "rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]";
const SERIF = { fontFamily: "var(--font-founder), serif" };
const img = (name: string) => `/images/influential/${name}.webp`;

const WOW_AT_HOME = [
  "Blindfolded domestic activity", "Photo frame making", "Super speed cards", "Making best out of waste", "Origami", "Vegetable carving", "Photography", "Tables recitation",
  "Puppet show dance", "Tattoo making", "T-shirt colouring activity", "Greeting card preparation", "Kitchen gardening", "Creative writing", "Sharing best jokes", "Catch them young",
  "100 days challenges", "Clay modeling", "Communication letters", "Wrist band making", "Art & craft work", "Creating home appliances", "Chanting mantras", "Sketch / pencil / painting",
  "Wall hanging models", "Thirukkural recitation", "Self-cooking videos", "Juice preparation", "Story card activity",
];

const HATS = [
  { title: "Process", color: "#4f8fc9", text: "Planning for action. What type of thinking is needed? Thinking about thinking." },
  { title: "Creativity", color: "#3fae49", text: "Ideas, possibilities, pie-in-the-sky alternatives. Imagining all kinds of solutions." },
  { title: "Cautions", color: "#33343a", text: "Expressing weaknesses, risks, difficulties and dangers with logical reasons." },
  { title: "Facts", color: "#cfd3d8", text: "What do we know? What do I need to find out? Gathering all information and data." },
  { title: "Benefits", color: "#f2c32c", text: "Seeing the positive and plus factors and advantages with logical reasoning." },
  { title: "Feelings", color: "#d9342b", text: "Usage of intuition and instinct, boldly sharing the inner feelings and the gut feelings." },
];

const BOOKS = [
  { src: img("book-white-book"), title: "My White Book", alt: "Cover of My White Book" },
  { src: img("book-life-blueprint"), title: "My Life Blue Print", alt: "Cover of My Life Blue Print, a career clusters guide" },
  { src: img("book-green-book"), title: "My Green Book", alt: "Cover of My Green Book, Dream to Destiny" },
];

const HPE_LIST = ["Physical fitness assessment (Fit India & Khelo India programmes)", "Gross motor skill assessment (skill test)", "Annual sports meet"];
const MULTI_SPORT_LIST = [
  "Sports specific fitness assessment",
  "Sports skill assessment (skill test)",
  "Intra / inter-school competitions",
  "Participation in various levels of tournaments (District / State / National)",
  "Summer coaching camps",
  "Sports quota facilities and scholarships for outstanding performers",
];

const SPORT_PHOTOS = [
  { src: img("card-enriching-strategies"), alt: "ACHARIYA students playing hockey on a green field" },
  { src: footballPhoto, alt: "An ACHARIYA student striking a football" },
  { src: sportsMeetPhoto, alt: "Young students racing on the stadium track at an annual sports meet" },
  { src: highJumpPhoto, alt: "An ACHARIYA student clearing the bar in the high jump" },
  { src: archeryPhoto, alt: "Three ACHARIYA students practising archery" },
];

const WOW_PETALS = [
  { title: "Focusing on", color: "#e8732a", items: ["10 MI and happiness activities for 4H increase"] },
  { title: "Nurturing", color: "#e6a81f", items: ["21st Century Skills with 108 activities"] },
  { title: "Spinning on", color: "#2f6fb7", items: ["5 ICONs", "6 Thinking Hats", "7 Habits", "8 Skillsets of Life", "9 Life Values", "10 Dasavadhani domains"] },
  { title: "Exploring on Expression Labs", color: "#5d4a5e", items: ["Think Labs", "ICON Labs", "Innovation Labs", "Enriching Labs"] },
];

const FORMULA = ["Education = Excellence", "Energy = Expression", "Expression = Positivity + Possibility (P²)", "P² = Expertise", "Expertise = Excellence"];

const GROWTH = [
  { tag: "3C", lead: "Start with", items: ["Connect", "Create", "Co-create"], color: "#d9342b" },
  { tag: "3D", lead: "to get", items: ["Digital Learning", "Direct Learning", "Delivery Outcome (task based)"], color: "#8e2a8b" },
  { tag: "3C", lead: "and become", items: ["Change Maker", "Choice Maker", "Chance Maker"], color: "#1aa4c8" },
  { tag: "5H", lead: "with", items: ["Head", "Heart", "Happiness", "Hand", "Health"], color: "#e8732a" },
];

const STARS = ["Empowering 5R", "Enlivening 5I", "Enriching 5M", "Ensuring 5M", "Enabling 5P"];

const STATS = [
  { value: "243+", label: "National Achievements", note: "In sports, ECA and CCA activities" },
  { value: "225+", label: "World Records", note: "187 individual and mass events, 38 individual and blindfolded events" },
  { value: "10,000", label: "Hours of Practice", note: "108 activities through WOW Skilling" },
  { value: "12K", label: "People", note: "Oneness Meditation for life transformation" },
  { value: "100+", label: "Education Supplements", note: "To unlock the WOW in Me" },
  { value: "4 + 11", label: "Awards", note: "Global school partnerships and school awards" },
];

const RESULTS_2020 = [
  { score: "600", count: 6, color: "#d9342b" },
  { score: "500", count: 9, color: "#3a9c3f" },
  { score: "400", count: 22, color: "#1b8fa8" },
  { score: "350", count: 94, color: "#6a2a86" },
  { score: "300", count: 127, color: "#8b9a2c" },
];

const ROAD_MAP = [
  { stage: "Pre Primary", text: "World of Wonders" },
  { stage: "Primary", text: "Working out Wonders" },
  { stage: "Higher Secondary", text: "Wonder of the World" },
];

const SUPPLEMENTS = ["Students Anthem", "ICON Practices", "Divya Vidya", "Dhivya Drishty", "Kingdom Concepts", "Top 12 WOW Books", "WOW @ Home", "WOW @ School", "LIFT Design"];

function Photo({ src, alt, className = "", sizes = "(min-width: 1024px) 30vw, 47vw" }: { src: string | StaticImageData; alt: string; className?: string; sizes?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl bg-[#14183a] ring-1 ring-[#c9962c]/50 shadow-[0_18px_32px_-22px_rgba(60,30,0,0.8)] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
    </figure>
  );
}

function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={item} style={{ "--i": i } as React.CSSProperties} className={`cur-chip rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold ring-1 ${dark ? "bg-white/[0.08] ring-[#e3b64a]/50 text-white" : "bg-[#fbf3e2] ring-[#e6cf9a] text-[#14183a]"}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

function Hat({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 64 40" className="w-16 h-10" aria-hidden="true">
      <ellipse cx="32" cy="31" rx="30" ry="8" fill={color} stroke="#14183a" strokeOpacity="0.25" />
      <path d="M16 30C15 12 22 3 27 5C30 6 34 6 37 5C42 3 49 12 48 30C38 34 26 34 16 30Z" fill={color} stroke="#14183a" strokeOpacity="0.25" />
      <path d="M16 25C26 29 38 29 48 25V30C38 34 26 34 16 30Z" fill="#14183a" fillOpacity="0.28" />
    </svg>
  );
}

function Numbered({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ol className="space-y-2.5">
      {items.map((item, i) => (
        <li key={item} className={`flex gap-3 items-start text-sm sm:text-[15px] leading-relaxed ${dark ? "text-white/90" : "text-slate-700"}`}>
          <span className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] text-xs font-bold">{i + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function EmpoweringStrategies() {
  return (
    <>
      <CreamSection flow id="inf-0" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="shield" className="sg-swing right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <SectionHeading label="Learning Continues at Home">
            WOW @ Home <span className="text-[#98141a]">Activities</span>
          </SectionHeading>
          <div className={`mt-8 ${CARD}`}><Chips items={WOW_AT_HOME} /></div>
        </div>
      </CreamSection>

      <Band id="inf-1">
        <StageArt tone="medal" kind="shield" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-swing left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="badge" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="checklist" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <SectionHeading label="Decision Making" dark intro="Six Thinking Hats is a powerful technique for decision-making that includes different points of view. It allows emotion and uncertainty to be brought into what might normally be a purely rational process, and it opens up the opportunity for creativity within decision making.">
            My Six <span className="text-[#f0cf7a]">Thinking Hats</span>
          </SectionHeading>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HATS.map((hat) => (
              <div key={hat.title} className="rounded-2xl bg-white p-5 text-center transition-transform duration-300 hover:-translate-y-1">
                <span className="flex justify-center"><Hat color={hat.color} /></span>
                <h3 className="mt-2 font-bold text-xl text-[#14183a]">{hat.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{hat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <CreamSection flow id="inf-2" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <div className="site-container">
          <SectionHeading label="Tools for Every Learner">
            Books <span className="text-[#98141a]">&amp; Charts</span>
          </SectionHeading>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 max-w-3xl mx-auto">
            {BOOKS.map((book) => (
              <div key={book.title} className="text-center">
                <Photo src={book.src} alt={book.alt} className="aspect-[3/4]" sizes="(min-width: 768px) 240px, 30vw" />
                <h3 className="mt-2 font-bold text-xs sm:text-base text-[#14183a]">{book.title}</h3>
              </div>
            ))}
          </div>
          <div className={`mt-8 grid md:grid-cols-2 gap-6 items-center ${CARD}`}>
            <Photo src={img("chart-achievement")} alt="My Achievement Chart and the WOW Schooling happiness index card" className="aspect-[1764/892]" sizes="(min-width: 768px) 45vw, 90vw" />
            <div>
              <h3 className="font-bold text-2xl text-[#14183a]">My Achievement Chart</h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">WOW Schooling: exploring the happiness index, with a chart to track what a child does each day.</p>
            </div>
          </div>
        </div>
      </CreamSection>
    </>
  );
}

export function EnrichingStrategies() {
  return (
    <CreamSection flow id="inf-3" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
      <StageArt tone="medal" kind="football" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="cap" className="aw-float left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="bulb" className="sg-bob right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="hockey" className="sg-swing right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="Enriching Strategies">
          Fitness, Skills <span className="text-[#98141a]">&amp; Competition</span>
        </SectionHeading>
        <div className="mt-8 grid md:grid-cols-2 gap-5">
          <div className={`rounded-3xl p-5 sm:p-7 ring-[1.5px] ring-[#e8b531] shadow-[0_0_24px_rgba(240,191,60,0.3)] ${NAVY}`}>
            <h3 className="font-bold text-xl sm:text-2xl text-[#f0cf7a] mb-4">Health &amp; Physical Education</h3>
            <Numbered items={HPE_LIST} dark />
          </div>
          <div className={`rounded-3xl p-5 sm:p-7 ring-[1.5px] ring-[#e8b531] shadow-[0_0_24px_rgba(240,191,60,0.3)] ${NAVY}`}>
            <h3 className="font-bold text-xl sm:text-2xl text-[#f2cf63] mb-4">Multi-Sport Activities</h3>
            <Numbered items={MULTI_SPORT_LIST} dark />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-[460px]">
          {SPORT_PHOTOS.map((photo, i) => (
            <Photo key={photo.alt} src={photo.src} alt={photo.alt} className={i === 0 ? "col-span-2 lg:row-span-2 aspect-[3/2] lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"} sizes={i === 0 ? "(min-width: 1024px) 50vw, 94vw" : "(min-width: 1024px) 25vw, 47vw"} />
          ))}
        </div>
      </div>
    </CreamSection>
  );
}

export function ImpactCreation() {
  return (
    <>
      <CreamSection flow id="inf-4" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <StageArt tone="medal" kind="bulb" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="hockey" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="trophy" className="sg-swing right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <SectionHeading label="How We Do" intro="WOW in Me through WOW Schooling. Excellence through ELITE expressions.">
            WOW <span className="text-[#98141a]">Schooling</span>
          </SectionHeading>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WOW_PETALS.map((petal) => (
              <div key={petal.title} className="relative overflow-hidden rounded-3xl p-5 text-white transition-transform duration-300 hover:-translate-y-1" style={{ backgroundColor: petal.color }}>
                <span className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-white/15" aria-hidden="true" />
                <h3 className="relative font-bold text-xl leading-snug">{petal.title}</h3>
                <ul className="relative mt-3 space-y-1.5 text-sm font-medium">
                  {petal.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </CreamSection>

      <Band id="inf-5">
        <StageArt tone="medal" kind="trophy" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-swing left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="shield" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container text-center">
          <SectionHeading label="The Formula" dark>
            &ldquo;WOW in Me&rdquo; <span className="text-[#f2cf63]">Formula</span>
          </SectionHeading>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {FORMULA.map((line, i) => (
              <span key={line} style={{ "--i": i * 2 } as React.CSSProperties} className="cur-chip rounded-full bg-white text-[#14183a] px-4 py-2 text-xs sm:text-base font-bold">{line}</span>
            ))}
          </div>
          <p className="mt-7 font-bold text-lg sm:text-3xl text-[#f2cf63]" style={SERIF}>Peak Positive Energy = Peak Expression = Peak Possibility</p>
        </div>
      </Band>

      <CreamSection flow id="inf-6" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <div className="site-container">
          <SectionHeading label="T: Talent, Time, Thoughts, Tool, Technique, Technology">
            WOW T <span className="text-[#98141a]">Upgrade</span>
          </SectionHeading>
          <h3 className="mt-8 text-center font-bold text-xl sm:text-2xl text-[#14183a]">3D Growth Through</h3>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GROWTH.map((step, i) => (
              <div key={`${step.tag}-${i}`} className={`relative ${CARD}`}>
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8f6c22]">{step.lead}</span>
                <span className="mt-1 block font-bold text-2xl sm:text-3xl lg:text-4xl" style={{ ...SERIF, color: step.color }}>{step.tag}</span>
                <ul className="mt-2 space-y-1 text-sm font-medium text-slate-700">
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {i < GROWTH.length - 1 && <ArrowRight size={22} className="cur-nudge hidden lg:block absolute top-1/2 -right-[19px] -translate-y-1/2 text-[#c9962c]" aria-hidden="true" />}
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm sm:text-base font-semibold text-[#14183a]">To strategize, stabilize and get standardized with 5M and 5P</p>
          <div className="mt-4 flex justify-center"><Chips items={STARS} /></div>
        </div>
      </CreamSection>
    </>
  );
}

// The path from 3C to 5H, also shown on the 3D Education page
export function GrowthStrip() {
  return (
    <Band id="inf-7">
      <StageArt tone="medal" kind="badge" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="checklist" className="aw-float left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
      <StageArt tone="medal" kind="football" className="sg-bob right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
      <StageArt tone="medal" kind="cap" className="sg-swing right-[3%] top-[64%] w-16 h-16" delay="-2s" />
      <div className="site-container">
        <SectionHeading label="WOW T Upgrade" dark>
          3D Growth <span className="text-[#f2cf63]">Through</span>
        </SectionHeading>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GROWTH.map((step, i) => (
            <div key={`${step.tag}-${i}`} className="rounded-3xl bg-white p-5 text-[#14183a] transition-transform duration-300 hover:-translate-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8f6c22]">{step.lead}</span>
              <span className="mt-1 block font-bold text-2xl sm:text-3xl lg:text-4xl" style={{ ...SERIF, color: step.color }}>{step.tag}</span>
              <ul className="mt-2 space-y-1 text-sm font-medium text-slate-700">
                {step.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Band>
  );
}

export function WhyAchariyaSchool() {
  return (
    <>
      <CreamSection flow id="inf-8" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <StageArt tone="medal" kind="football" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="bulb" className="sg-swing right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="hockey" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <SectionHeading label="As Recorded in the 2022 Prospectus">
            Why ACHARIYA <span className="text-[#98141a]">School?</span>
          </SectionHeading>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className={`text-center transition-transform duration-300 hover:-translate-y-1 ${CARD}`}>
                <span className="block font-bold text-3xl sm:text-5xl lining-nums text-[#98141a]" style={SERIF}><CountUp value={stat.value} /></span>
                <span className="mt-1 block font-bold text-sm sm:text-base text-[#14183a]">{stat.label}</span>
                <span className="mt-1 block text-xs sm:text-sm leading-relaxed text-slate-600">{stat.note}</span>
              </div>
            ))}
          </div>
        </div>
      </CreamSection>

      <Band id="inf-9">
        <StageArt tone="medal" kind="bulb" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="hockey" className="sg-swing left-[4%] top-[64%] w-14 h-14" delay="-1.4s" />
        <StageArt tone="medal" kind="trophy" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.7s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[3%] top-[64%] w-16 h-16" delay="-2s" />
        <div className="site-container">
          <SectionHeading label="NEET / JEE, Since 2017" dark>
            Top <span className="text-[#f0cf7a]">Results</span>
          </SectionHeading>
          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[{ value: 372, label: "Joined Medicine" }, { value: 1068, label: "Joined Engineering" }].map((item) => (
              <div key={item.label} className="rounded-3xl bg-white/[0.07] ring-1 ring-[#e8b531]/60 p-6 text-center">
                <span className="block font-bold text-3xl sm:text-4xl lg:text-5xl lining-nums text-[#f0cf7a]" style={SERIF}><CountUp value={item.value} /></span>
                <span className="mt-1 block font-bold">{item.label}</span>
                <span className="block text-xs text-white/70">Results 2017 to 2021</span>
              </div>
            ))}
          </div>
          <h3 className="mt-8 text-center font-bold text-xl sm:text-2xl">Results of 2020</h3>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {RESULTS_2020.map((row) => (
              <div key={row.score} className="overflow-hidden rounded-2xl bg-white text-center last:col-span-2 sm:last:col-span-1">
                <span className="block py-2 text-white font-bold" style={{ backgroundColor: row.color }}>{row.score} and above</span>
                <span className="block py-2.5 font-bold text-2xl lining-nums text-[#14183a]" style={SERIF}><CountUp value={row.count} /></span>
                <span className="block pb-2 text-xs font-semibold text-slate-600">students</span>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <CreamSection flow id="inf-10" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <div className="site-container">
          <SectionHeading label="End to End Design" intro="Avadhany to Dasavadhany, with 3D growth from entry at KG to exit at Grade 12.">
            K12 Road <span className="text-[#98141a]">Map</span>
          </SectionHeading>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {ROAD_MAP.map((item) => (
              <div key={item.stage} className={`text-center ${CARD}`}>
                <h3 className="font-bold text-xl text-[#14183a]">{item.stage}</h3>
                <p className="mt-1 font-semibold italic text-[#98141a]">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/academics/wow-schooling/wow-journey" className="inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
              See the full WOW Journey <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className={`mt-8 ${CARD}`}>
            <h3 className="flex items-center gap-2 font-bold text-xl text-[#14183a]"><Sparkles size={18} className="text-[#c9962c]" aria-hidden="true" /> Education Supplements</h3>
            <div className="mt-4"><Chips items={SUPPLEMENTS} /></div>
          </div>
        </div>
      </CreamSection>
    </>
  );
}
