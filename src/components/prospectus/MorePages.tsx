import Image from "next/image";
import Link from "next/link";
import { Award, ChefHat, ChevronRight, Cpu, GraduationCap, Medal, Music2, Trophy, type LucideIcon } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";

// Content from pages 51 to 59 of the ACHARIYA prospectus, for the pages it belongs to

const CREAM = "bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]";
const NAVY = "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white";
const MAROON = "bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white";
const CARD = "rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]";
const img = (name: string) => `/images/influential/${name}.webp`;

function Photo({ src, alt, className = "", sizes = "(min-width: 1024px) 45vw, 92vw" }: { src: string; alt: string; className?: string; sizes?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl bg-[#14183a] ring-1 ring-[#c9962c]/50 shadow-[0_18px_32px_-22px_rgba(60,30,0,0.8)] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
    </figure>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={item} style={{ "--i": i } as React.CSSProperties} className="cur-chip rounded-full bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#14183a]">{item}</span>
      ))}
    </div>
  );
}

// ── Rankings & Records ──
const ACCOLADES: { title: string; note: string; icon: LucideIcon }[] = [
  { title: "Ranked No. 1 Co-Education School in Pondicherry", note: "Educationworld India School Rankings 2021-2022", icon: Trophy },
  { title: "7 Star Rated School, Ranked 1st among 250 Schools", note: "Ranking by CED, powered by MSME", icon: Medal },
  { title: "British Council International School Award 2019-22", note: "ACHARIYA Bala Siksha Mandir, Thengaithittu; ACHARIYA Siksha Mandir, Villianur; and Aklavya International School, Thengaithittu, for embedding international learning into the curriculum", icon: Award },
  { title: "Swachh Vidyalaya Puraskar Award", note: "ACHARIYA Sri Sampourna Vidyalayam, conferred by Shri. Prakash Javadekar, the Hon'ble Minister of Human Resources Development. It came with a grant of Rs 50,000 from the Government of India and Rs 50,000 from the State Government of Puducherry.", icon: Award },
];

export function RankingsAndRecords() {
  return (
    <>
      <section className={`py-10 sm:py-16 ${CREAM}`}>
        <div className="site-container">
          <SectionHeading label="Recognition">
            Rankings <span className="text-[#98141a]">&amp; Records</span>
          </SectionHeading>
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            {ACCOLADES.map((item) => (
              <div key={item.title} className={`flex gap-4 items-start transition-transform duration-300 hover:-translate-y-1 ${CARD}`}>
                <span className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]"><item.icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <span>
                  <span className={`${pageSerif.className} block font-bold text-lg leading-snug text-[#14183a]`}>{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.note}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`py-12 sm:py-16 bg-[#f9f1e1]`}>
        <div className="site-container">
          <SectionHeading label="Moments of Pride">
            Awards <span className="text-[#98141a]">&amp; Blindfolded Records</span>
          </SectionHeading>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <Photo src={img("award-stage")} alt="An ACHARIYA student receiving a world record certificate on stage" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
            <Photo src={img("blindfold-chess")} alt="Students playing chess blindfolded" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
            <Photo src={img("blindfold-cups")} alt="A blindfolded student stacking cups" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
            <Photo src={img("scholarship-cheque")} alt="ACHARIYA students on stage holding a large cheque" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
            <Photo src={img("swachh-award")} alt="An ACHARIYA student and the Chief Mentor receiving the Swachh Vidyalaya Puraskar" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
            <Photo src={img("british-council")} alt="ACHARIYA staff at the British Council International School Award" className="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 47vw" />
          </div>
        </div>
      </section>
    </>
  );
}

// ── Shambala ──
export function Shambala() {
  return (
    <section className={`py-10 sm:py-16 ${NAVY}`}>
      <div className="site-container">
        <SectionHeading label="Oneness Meditation" dark>
          <span className="text-[#f0cf7a]">Shambala</span>
        </SectionHeading>
        <div className="mt-8 grid sm:grid-cols-3 gap-3">
          {[{ v: "12.12.12", t: "The First Oneness Meditation" }, { v: "12,000", t: "Achariyans Came Together" }, { v: "World Peace", t: "And Harmony" }].map((s) => (
            <div key={s.t} className="rounded-2xl bg-[#e8b531]/10 ring-1 ring-[#e8b531]/60 px-4 py-5 text-center">
              <span className={`${pageSerif.className} block font-bold text-3xl sm:text-4xl text-[#f0cf7a]`}>{s.v === "12,000" ? <CountUp value={s.v} /> : s.v}</span>
              <span className="mt-1 block text-sm font-semibold text-white/90">{s.t}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 grid lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          <Photo src={img("shambala-main")} alt="Thousands of Achariyans holding candles in a spiral at night" className="lg:col-span-7 aspect-[3/2] lg:aspect-auto lg:min-h-[420px]" sizes="(min-width: 1024px) 55vw, 94vw" />
          <div className="lg:col-span-5 space-y-3">
            {[
              { title: "What is Shambala?", text: "Meditation in a unique spiral arrangement, with soul-stirring music specially chosen for the occasion and the elevated awareness of fellow meditators." },
              { title: "History", text: "On 12.12.12, 12,000 Achariyans came together for the first Oneness Meditation for world peace and harmony." },
              { title: "Motto", text: "Join us at Shambala to connect and commune with the cosmos. Together, happily, let's make the world a better place to live in." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white/[0.07] ring-1 ring-white/15 p-5 transition-colors duration-300 hover:ring-[#e8b531]">
                <h3 className="font-bold text-xl text-[#f0cf7a]">{item.title}</h3>
                <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-white/90">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Courses Offered ──
const COLLEGES: { name: string; short: string; photo: string; alt: string; icon: LucideIcon; groups: { title: string; items: string[] }[] }[] = [
  {
    name: "ACHARIYA Arts and Science College",
    short: "AASC",
    photo: img("aasc"),
    alt: "ACHARIYA Arts and Science College building",
    icon: GraduationCap,
    groups: [
      { title: "UG Science", items: ["B.Sc Mathematics", "B.Sc Computer Science", "B.Sc Multimedia and Visual Communication", "B.C.A", "B.Sc Information Technology", "B.Sc Biotechnology"] },
      { title: "UG Arts", items: ["B.A English", "B.Com", "B.Com CS", "B.B.A"] },
      { title: "PG Arts", items: ["M.Com"] },
    ],
  },
  {
    name: "ACHARIYA College of Catering & Hotel Management",
    short: "ACCHM",
    photo: img("acchm-kitchen"),
    alt: "Catering students cooking with a chef in the college kitchen",
    icon: ChefHat,
    groups: [
      { title: "Diploma Course (3 years, 10th pass)", items: ["Diploma in Catering & Hotel Administration"] },
      { title: "UG Course (3 years, 12th pass)", items: ["B.Sc Catering & Hotel Administration"] },
      { title: "Craft Course (1 year, 10th pass)", items: ["Food Production", "Food & Beverage Service", "House Keeping", "Front Office"] },
      { title: "PG Course (with any UG)", items: ["MBA (Hotel Management & Catering Science)"] },
    ],
  },
  {
    name: "ACHARIYA College of Engineering Technology",
    short: "ACET",
    photo: img("acet"),
    alt: "ACHARIYA College of Engineering Technology building",
    icon: Cpu,
    groups: [{ title: "Courses Offered", items: ["Civil Engineering", "Computer Science Engineering", "Electronics & Communication Engineering", "Electrical & Electronics Engineering", "Mechanical Engineering"] }],
  },
];

export function CoursesOffered() {
  return (
    <section className={`py-10 sm:py-16 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="Continue as an Achariyan" intro="On completion of schooling, our students have a wide range of opportunities to continue their higher education as an Achariyan at our place, exploring their potential towards excellence.">
          Courses <span className="text-[#98141a]">Offered</span>
        </SectionHeading>
        <div className="mt-10 space-y-8">
          {COLLEGES.map((college, i) => (
            <article key={college.short} className={`grid lg:grid-cols-2 gap-6 items-center ${CARD}`}>
              <Photo src={college.photo} alt={college.alt} className={`aspect-[3/2] ${i % 2 ? "lg:order-last" : ""}`} />
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531] text-[#f0cf7a]"><college.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3 className="font-bold text-xl sm:text-2xl leading-snug text-[#14183a]">{college.name}</h3>
                </div>
                <div className="mt-4 space-y-4">
                  {college.groups.map((group) => (
                    <div key={group.title}>
                      <h4 className="font-bold text-xs uppercase tracking-[0.14em] text-[#98141a]">{group.title}</h4>
                      <div className="mt-2"><Chips items={group.items} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Our Institutions ──
const INSTITUTIONS = [
  { title: "Our Schools", items: ["ACHARIYA Siksha Mandir", "ACHARIYA Bala Siksha Mandir", "Aklavya International School", "ACHARIYA Sri Sampourna Vidyalayam"] },
  { title: "Our Colleges", items: ["ACHARIYA Arts and Science College", "ACHARIYA College of Engineering Technology", "ACHARIYA College of Catering & Hotel Management"] },
  { title: "Empowered By", items: ["ACHARIYA IAS Academy", "MiWay Private Limited", "I Can Academy", "JaiHo Academy", "WOW Academy"] },
];

export function OurInstitutions() {
  return (
    <section className={`py-10 sm:py-16 ${CREAM}`}>
      <div className="site-container grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 text-center">
          <Photo src={img("proud-achariyan")} alt="A smiling ACHARIYA student with a hand on the heart" className="aspect-[4/5] max-w-[340px] mx-auto" sizes="(min-width: 1024px) 30vw, 80vw" />
          <p className={`${pageSerif.className} mt-4 font-bold text-xl text-[#98141a]`}>I Am Proud to Be an Achariyan</p>
        </div>
        <div className="lg:col-span-8">
          <SectionHeading label="ACHARIYA World Class Education" align="left">
            Our <span className="text-[#98141a]">Institutions</span>
          </SectionHeading>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {INSTITUTIONS.map((group) => (
              <div key={group.title} className={CARD}>
                <h3 className="font-bold text-lg text-[#98141a]">{group.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm font-semibold leading-snug text-[#14183a]">
                      <span className="mt-[6px] w-2 h-2 shrink-0 rotate-45 bg-[#c9962c]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/#find-campuses" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
            Find your nearest campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const CAMPUS_PHOTOS = [
  { src: "/images/infrastructure/asm-villianur.webp", name: "ACHARIYA Siksha Mandir" },
  { src: "/images/infrastructure/absm-thengaitittu.webp", name: "ACHARIYA Bala Siksha Mandir" },
  { src: "/images/infrastructure/aklavya-thengaitittu.webp", name: "Aklavya International School" },
  { src: "/images/infrastructure/sri-sampourna-villianur.webp", name: "ACHARIYA Sri Sampourna Vidyalayam" },
  { src: img("aasc"), name: "ACHARIYA Arts and Science College" },
  { src: img("acet"), name: "ACHARIYA College of Engineering Technology" },
];

// The group in numbers, and its campuses
export function InstitutionsShowcase() {
  return (
    <>
      <section className={`py-10 sm:py-14 ${NAVY}`}>
        <div className="site-container grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[{ v: "43", t: "Schools" }, { v: "12,000+", t: "Students" }, { v: "1,000+", t: "Educators and Professionals" }, { v: "2000", t: "Our Journey Began" }].map((s) => (
            <div key={s.t} className="rounded-2xl bg-white/[0.07] ring-1 ring-[#e8b531]/60 px-3 py-5 text-center">
              <span className={`${pageSerif.className} block font-bold text-3xl sm:text-5xl text-[#f0cf7a]`}>{s.v === "2000" ? s.v : <CountUp value={s.v} />}</span>
              <span className="mt-1 block text-xs sm:text-sm font-semibold text-white/90">{s.t}</span>
            </div>
          ))}
        </div>
      </section>
      <section className={`py-10 sm:py-16 ${CREAM}`}>
        <div className="site-container">
          <SectionHeading label="Where Achariyans Learn">
            Our <span className="text-[#98141a]">Campuses</span>
          </SectionHeading>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {CAMPUS_PHOTOS.map((c) => (
              <figure key={c.name} className="group relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#14183a] ring-1 ring-[#c9962c]/50">
                <Image src={c.src} alt={c.name} fill sizes="(min-width: 1024px) 30vw, 47vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e1130]/95 to-transparent px-3 pt-8 pb-2.5 font-bold text-xs sm:text-sm text-white">{c.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ── Academic Rules ──
const RULES = [
  "Offering gifts (cash or kind) to the members of the teaching staff, either by parents or by students, is prohibited. Serious action shall be taken if the management comes to know of such cases.",
  "Parents / guardians can visit their ward(s) after obtaining written permission from the Principal / Vice Principal. Only parents are allowed to take the children out from the school / hostel.",
  "During the vacation, if the parents desire that the students be taken home by an authorized person, that person must carry an authorization letter with the signature of the person coming, duly attested by the parent whose signature should be in the school records.",
  "The school reserves the right to expel a student at any time for indulging in misconduct or any discipline case. Such students, depending on the severity of the offense, may be handed over to the parents and the TC will be issued immediately with the remarks \"Expelled for misconduct\".",
  "All students attending school must wear the prescribed school uniform during journeys while traveling from and to the school.",
  "The complete medical records of the child / ward must be furnished for perusal at the time of admission. The medical report must contain all the relevant medical information relating to the child since birth.",
  "Colour dress is permitted to be worn by the entire school on certain occasions deemed fit by the management. However, a child is permitted to wear their best outfit on their birthday. Proper dress code is to be maintained at all times.",
  "A student may be expelled from the school for any gross indiscipline. In all such cases, the parents are to come and pick up such children from the school.",
  "A student is not permitted to make calls to parents / guardians. Frequent telephone calls from parents are discouraged since they interfere with the academic performance of the student. Parents may call their wards a maximum of twice a month.",
  "Students are strictly not allowed to carry and use mobile phones.",
  "The school reserves the right to add, delete or amend the regulations as and when necessary.",
  "The school reserves the right to strike the name of a student off the Roll, or stop them from appearing for any examination, for non-payment of fees and other dues before the commencement of examinations.",
];

export function AcademicRules() {
  return (
    <CreamSection id="academic-rules">
      <StageArt kind="checklist" className="sg-bob left-[2%] top-[16%] w-14 h-14" delay="0s" />
      <StageArt kind="book" className="sg-bob left-[2%] top-[56%] w-14 h-14" delay="-1.2s" />
      <StageArt kind="shield" className="aw-float right-[2%] top-[16%] w-14 h-14" delay="-0.6s" />
      <StageArt kind="pencil" className="sg-swing right-[2%] top-[56%] w-12 h-12" delay="-1.8s" />
      <div className="relative z-10 site-container">
        <SectionHeading label="For Parents & Students">
          Academic Rules <span className="text-[#98141a]">&amp; Regulations</span>
        </SectionHeading>
        <ol className="relative z-10 mt-10 grid lg:grid-cols-2 gap-4 max-w-[76rem] mx-auto">
          {RULES.map((rule, i) => (
            <Reveal as="li" key={rule} delay={(i % 6) * 0.05} className={`group rounded-2xl p-[1.5px] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
              <span className={`flex h-full gap-4 items-start rounded-[calc(1rem-1.5px)] p-4 sm:p-5 ${IVORY}`}>
                <span className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] font-bold text-sm lining-nums text-[#fbe7b0] shadow-[0_6px_12px_-6px_rgba(110,11,16,0.8)] transition-transform duration-700 group-hover:rotate-[360deg]" style={{ fontFamily: "var(--font-founder), serif" }}>{i + 1}</span>
                <span className="text-sm sm:text-[15px] leading-relaxed text-slate-700">{rule}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </CreamSection>
  );
}

// ── On the Celebrations page ──
export function CelebrationHighlights() {
  return (
    <section className={`founder-page ${pageSerif.variable} py-10 sm:py-14 ${MAROON}`}>
      <div className="site-container grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div className="lg:col-span-5">
          <SectionHeading label="Celebration" dark align="left">
            Winners <span className="text-[#f2cf63]">at Every Level</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/90">
            Winners in Regional, Zonal, State and National levels in various games: Athletics, Hockey (boys and girls), Football (boys and girls), Kabaddi, Badminton, Karate and more.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 font-bold text-[#f2cf63]"><Music2 size={17} aria-hidden="true" /> Hostel Day &amp; Yoga Day</p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 gap-3">
          <Photo src={img("celebrate-malkhamb")} alt="Students performing Mallakhamb on a pole" className="aspect-[3/2]" sizes="(min-width: 1024px) 28vw, 47vw" />
          <Photo src={img("celebrate-yoga")} alt="A student holding a yoga pose on stage" className="aspect-[3/2]" sizes="(min-width: 1024px) 28vw, 47vw" />
          <Photo src={img("celebrate-games")} alt="Students running a bucket relay at a sports day" className="aspect-[3/2]" sizes="(min-width: 1024px) 28vw, 47vw" />
          <Photo src={img("celebrate-fire")} alt="A blindfolded student spinning a flaming staff" className="aspect-[3/2]" sizes="(min-width: 1024px) 28vw, 47vw" />
        </div>
      </div>
    </section>
  );
}

// ── On the JaiHo page ──
const PYRAMID = ["Enterprise", "Entrepreneurship", "Self-Employment", "Employment"];

export function JaihoEntrepreneurSchool() {
  return (
    <section className={`founder-page ${pageSerif.variable} py-10 sm:py-16 ${MAROON}`}>
      <div className="site-container grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <SectionHeading label="Creative Entrepreneur School" dark align="left">
            Born <span className="text-[#f2cf63]">to Win</span>
          </SectionHeading>
          <p className="mt-4 font-semibold text-sm sm:text-lg leading-relaxed">Entrepreneurship is the key to economic growth of a country and an integral solution for sustainable development.</p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/90">Entrepreneurship and enterprise creation through skill and innovation. Finding Neo, the chosen one.</p>
          <div className="mt-4 rounded-2xl bg-white/10 ring-1 ring-[#f2cf63]/50 p-4">
            <h3 className="font-bold text-xl text-[#f2cf63]">PROFIT</h3>
            <p className="mt-1 text-sm leading-relaxed">Transformation Idea Factory Optimising Resources of the Planet: Achariyans&apos; initiative to create young entrepreneurs.</p>
          </div>
        </div>
        <div>
          <h3 className="text-center font-bold text-lg mb-3 text-[#f2cf63]">JaiHo Pyramid</h3>
          <ol className="space-y-2.5">
            {PYRAMID.map((step, i) => (
              <li key={step} className="mx-auto rounded-xl px-4 py-3 text-center font-bold text-sm sm:text-base text-[#14183a] bg-gradient-to-r from-[#f6dc8f] to-[#e8b531] transition-transform duration-300 hover:scale-[1.02]" style={{ width: `${55 + i * 15}%` }}>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
