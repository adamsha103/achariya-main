import Image from "@/components/ui/SmartImage";
import { BookOpen, GraduationCap, MapPin, School } from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";
import { CreamDecor, LAUREL } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import SideRails from "@/components/ui/SideRails";

const SERIF = { fontFamily: "var(--font-founder), serif" };

// Number of campuses in the campus list whose code starts with one of these prefixes
const count = (...prefixes: string[]) => allSchoolsData.filter((s) => prefixes.some((p) => s.schoolCode.startsWith(p))).length;

const BRANDS = [
  { name: "ACHARIYA Siksha Mandir", short: "ASM", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030612/asm-villianur_jhcvvt.webp", campuses: count("ASM"), text: "The flagship ACHARIYA schools, from Montessori to Class 12, including the residential campus at ACHARIYAPURAM, Villianur." },
  { name: "ACHARIYA Bala Siksha Mandir", short: "ABSM", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030611/absm-thengaitittu_hyc4ke.webp", campuses: count("ABSM"), text: "Neighbourhood schools that bring multiple-intelligence learning close to home across Puducherry and Tamil Nadu." },
  { name: "Aklavya International School", short: "Aklavya", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030612/aklavya-international-school_vuazbf.webp", campuses: count("AKLAVYA"), text: "International learning in Puducherry, recognised with the British Council International School Award." },
  { name: "ACHARIYA Sri Sampourna Vidyalayam", short: "SSV", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030927/sri-sampourna-villianur_en3eof.webp", campuses: count("SSV"), text: "Pre-Montessori to Class 10 at Villianur, winner of the Swachh Vidyalaya Puraskar Award." },
];

const STAGES = [
  { title: "Pre-Primary", grades: "Pre-Montessori & Montessori", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033207/03A_Pre_Primary_01_shnevv.webp", text: "Joyful, hands-on early years where curiosity, language and confidence take root." },
  { title: "Primary", grades: "Classes 1 – 5", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033208/03B_Primary_01_erldpm.webp", text: "Strong foundations in literacy and numeracy, taught to each child's multiple intelligences." },
  { title: "Middle School", grades: "Classes 6 – 8", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033209/03C_Middle_school_uoyqsf.webp", text: "Labs, clubs and projects that turn subjects into skills, with the 5 Arts woven in." },
  { title: "Secondary & Higher Secondary", grades: "Classes 9 – 12", photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033211/03D_Secondary_Higher_secondary_01_bd5b4m.webp", text: "Board-exam excellence alongside career guidance, leadership and competitive-exam readiness." },
];

function Heading({ kicker, first, accent, sub }: { kicker: string; first: string; accent: string; sub?: string }) {
  return (
    <div className="relative text-center max-w-[64rem] mx-auto lg:px-32">
      {/* Swaying gold laurels either side of the heading, as on Colleges and News */}
      <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block h-32 w-auto pointer-events-none absolute left-0 top-0" aria-hidden="true" />
      <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block h-32 w-auto pointer-events-none absolute right-0 top-0 -scale-x-100" aria-hidden="true" />
      <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#c9962c]">
        <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
        {kicker}
        <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
      </span>
      <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">
        {first} <span className="text-[#98141a]">{accent}</span>
      </h2>
      {sub && <p className="mt-4 text-sm sm:text-lg text-slate-600 leading-relaxed">{sub}</p>}
    </div>
  );
}

export default function SchoolsOverview() {
  return (
    <>
      {/* Numbers */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)] pt-12 lg:pt-16">
        <CreamDecor id="schools-decor" bottom={false} className="-z-10" />
        <FlowArt id="schools-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[35%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="cap" className="sg-bob right-[3%] top-[35%] w-16 h-16" delay="-1.2s" />
        {/* Dotted gold side lines with a running light and rising sparks, as on Colleges */}
        <SideRails />
        <div className="site-container">
          <Heading kicker="Since 2000" first="Schools That Grow" accent="Every Child" sub="ACHARIYA schools see every child as a future icon. Each campus teaches to a child's multiple intelligences, from the first Montessori day to the Class 12 board exams." />
          <div className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { v: "43", l: "Schools", icon: School },
              { v: "12,000+", l: "Students", icon: GraduationCap },
              { v: "3", l: "Boards: ICSE, CBSE, State", icon: BookOpen },
              { v: "2", l: "States: Puducherry & Tamil Nadu", icon: MapPin },
            ].map((s, i) => (
              <div key={s.l} style={{ animationDelay: `${i * 0.12}s` }} className="he-enter he-enter-1 relative rounded-2xl bg-white ring-1 ring-[#ecdcb4] px-4 py-6 text-center shadow-[0_16px_30px_-24px_rgba(120,80,0,0.8)]">
                <s.icon className="mx-auto text-[#c9962c]" size={26} aria-hidden="true" />
                <span className="mt-2 block text-3xl sm:text-4xl font-bold text-[#98141a] lining-nums" style={SERIF}>{s.v}</span>
                <span className="mt-1 block text-xs sm:text-sm font-semibold text-slate-600">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School families */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#fffdf7_0%,#f9f1e1_100%)] py-8 lg:py-12">
        <FlowArt id="families-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="book" className="aw-float left-[3%] top-[35%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[35%] w-16 h-16" delay="-1.2s" />
        {/* Dotted gold side lines with a running light and rising sparks, as on Colleges */}
        <SideRails />
        <div className="site-container">
          <Heading kicker="Our School Family" first="Four Names," accent="One Promise" />
          <div className="mt-8 lg:mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANDS.map((b, i) => (
              <article key={b.name} style={{ animationDelay: `${i * 0.15}s` }} className={`he-enter he-enter-${i === 0 ? 0 : i === 3 ? 2 : 1} relative group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#e6cf9a] shadow-[0_22px_40px_-30px_rgba(120,80,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#c9962c]`}>
                <span className="relative block aspect-[4/3] overflow-hidden bg-[#14183a]">
                  <Image src={b.photo} alt={`${b.name} campus`} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 47vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#14183a]/85 px-3 py-1 text-xs font-extrabold tracking-wider text-[#f0cf7a] ring-1 ring-[#e8b531]">{b.short}</span>
                  {b.campuses > 0 && <span className="absolute right-3 bottom-3 rounded-full bg-[#98141a] px-3 py-1 text-xs font-bold text-white">{b.campuses} {b.campuses === 1 ? "campus" : "campuses"}</span>}
                </span>
                <span className="flex-1 p-5">
                  <h3 className="font-bold text-lg leading-snug text-[#14183a]" style={SERIF}>{b.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)] py-8 lg:py-12 text-white">
        {/* Moving gold light and dust on the navy */}
        <FlowArt id="stages-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="blocks" className="aw-float left-[3%] top-[35%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="badge" className="sg-bob right-[3%] top-[35%] w-16 h-16" delay="-1.2s" />
        {/* Dotted gold side lines with a running light and rising sparks, as on Colleges */}
        <SideRails dark />
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#f0cf7a]">From I CAN to ICON</span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight">Every Stage of <span className="text-[#f0cf7a]">School Life</span></h2>
          </div>
          <div className="mt-8 lg:mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STAGES.map((s, i) => (
              <article key={s.title} style={{ animationDelay: `${i * 0.15}s` }} className={`he-enter he-enter-${i === 0 ? 0 : i === 3 ? 2 : 1} relative group overflow-hidden rounded-3xl bg-white/[0.06] ring-1 ring-[#e3b64a]/40 transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#e3b64a]`}>
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image src={encodeURI(s.photo)} alt={`ACHARIYA ${s.title} students`} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 47vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 flex items-center justify-center w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] font-bold text-[#14183a]" style={SERIF}>{i + 1}</span>
                </span>
                <span className="block p-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f0cf7a]">{s.grades}</span>
                  <h3 className="mt-1 font-bold text-xl" style={SERIF}>{s.title}</h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">{s.text}</p>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
