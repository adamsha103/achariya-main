import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { CreamDecor, LAUREL } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import SideRails from "@/components/ui/SideRails";
import { ArrowRight, BookOpen, Check, ClipboardCheck, GraduationCap, Landmark, MapPin, Target, X } from "lucide-react";

const SERIF = { fontFamily: "var(--font-founder), serif" };

type Board = {
  id: string;
  short: string;
  name: string;
  body: string;
  tagline: string;
  intro: string;
  exams: string;
  syllabus: string;
  assessment: string;
  strengths: string[];
  bestFor: string[];
  entrance: string;
  atAchariya: string[];
  theme: { badge: string; ring: string; accent: string };
};

const BOARDS: Board[] = [
  {
    id: "icse",
    short: "ICSE",
    name: "Indian Certificate of Secondary Education",
    body: "Council for the Indian School Certificate Examinations (CISCE), New Delhi",
    tagline: "Depth, language and a broad, balanced education",
    intro:
      "ICSE is known for a detailed, wide-ranging syllabus with a strong command of English. Children study languages, sciences, mathematics, humanities and the arts in real depth, and learn to explain their thinking clearly in their own words.",
    exams: "ICSE examination at Class 10 and ISC (Indian School Certificate) examination at Class 12.",
    syllabus: "A comprehensive CISCE syllabus with English language and literature at its heart, and a wide choice of subjects including arts, environmental science and computer applications.",
    assessment: "Board examinations together with internal assessment, practical work and projects in each subject, so steady effort through the year counts.",
    strengths: [
      "Excellent English, writing and presentation skills",
      "Analytical, application-based learning rather than rote",
      "Balanced weight to sciences, humanities and the arts",
      "Practical and project work in every subject",
      "Widely respected by universities in India and abroad",
    ],
    bestFor: ["Strong readers and communicators", "Children who enjoy a broad range of subjects", "Families considering study abroad later", "Future careers in law, humanities, media, management and the sciences"],
    entrance: "The ISC sciences cover what entrance exams need; ACHARIYA adds focused preparation for JEE, NEET and CUET in the senior classes.",
    atAchariya: ["Aklavya International School, Thengaithittu (Puducherry)", "Standard I to XII, ICSE and ISC", "About 20 students per classroom for individual attention", "British Council International School Award campus"],
    theme: { badge: "from-[#2a3270] to-[#14183a]", ring: "ring-[#2a3270]/25", accent: "text-[#2a3270]" },
  },
  {
    id: "cbse",
    short: "CBSE",
    name: "Central Board of Secondary Education",
    body: "Central Board of Secondary Education, under the Ministry of Education, Government of India",
    tagline: "The national curriculum and the gateway to entrance exams",
    intro:
      "CBSE is India's most widely followed school board, with schools in every state. Its NCERT-based syllabus is focused and well structured, and it lines up closely with the national entrance examinations for engineering, medicine and university admissions.",
    exams: "Board examinations at Class 10 (Secondary) and Class 12 (Senior Secondary).",
    syllabus: "NCERT textbooks and a structured, concept-focused syllabus, now moving to competency-based learning under the National Education Policy (NEP) 2020.",
    assessment: "Board examinations with internal assessment, practicals and periodic tests, and a growing share of competency and case-based questions.",
    strengths: [
      "Syllabus closely matches JEE, NEET and CUET",
      "Clear, focused NCERT content",
      "Recognised across India: easy transfers between cities",
      "Strong emphasis on mathematics and science",
      "Competency-based learning in line with NEP 2020",
    ],
    bestFor: ["Engineering and medical aspirants", "Families who may move between cities or states", "Children who like a clear, structured syllabus", "Students aiming for central universities through CUET"],
    entrance: "The strongest fit for JEE, NEET and CUET, which are built on the NCERT syllabus. ACHARIYA adds coaching and special classes from Class 9.",
    atAchariya: ["CBSE Primary (Classes I – V), Upper Primary (VI – VIII) and Secondary (IX – X)", "Higher Secondary (XI – XII) with Science, Commerce and Computer streams", "ACHARIYA Indu International School, Erode", "ACHARIYA Western Ghats International School, Ettimadai"],
    theme: { badge: "from-[#b3262c] to-[#7a0f14]", ring: "ring-[#98141a]/25", accent: "text-[#98141a]" },
  },
  {
    id: "state-board",
    short: "State Board",
    name: "Tamil Nadu State Board",
    body: "Directorate of Government Examinations, Tamil Nadu (the Samacheer Kalvi uniform syllabus)",
    tagline: "Rooted in the region, with a strong path to state colleges",
    intro:
      "The State Board follows the Tamil Nadu syllabus, built around the region's language, history and context. Its clear, exam-focused structure and the weight given to Class 12 marks make it a strong route into colleges across Tamil Nadu and Puducherry.",
    exams: "SSLC public examination at Class 10, and Higher Secondary public examinations at Class 11 (+1) and Class 12 (+2).",
    syllabus: "The Tamil Nadu State Board (Samacheer Kalvi) syllabus, with Tamil as a language and content grounded in local context.",
    assessment: "Public examinations with practicals and internal marks; Class 12 marks play a major part in state college admissions.",
    strengths: [
      "Strong grounding in Tamil and regional context",
      "Clear, well-defined syllabus and exam pattern",
      "Class 12 marks count for many state college admissions",
      "Comfortable pace for steady, all-round learning",
      "Familiar to families across Tamil Nadu and Puducherry",
    ],
    bestFor: ["Families planning higher studies in Tamil Nadu or Puducherry", "Children who want Tamil as a strong language", "Students aiming for state engineering and arts colleges", "Learners who do well with a clearly structured exam pattern"],
    entrance: "Class 12 marks matter for state engineering counselling; ACHARIYA adds NEET and JEE preparation for students who want national options too.",
    atAchariya: ["ACHARIYA Siksha Mandir, Villianur: Higher Secondary (Classes 11 – 12)", "Science, Commerce and Computer streams", "Extra coaching and special classes aiming for distinction and state ranks"],
    theme: { badge: "from-[#e8b531] to-[#a86a05]", ring: "ring-[#c9962c]/30", accent: "text-[#a86a05]" },
  },
];

const COMPARE = [
  { label: "Board body", values: ["CISCE, New Delhi", "CBSE, Government of India", "Government of Tamil Nadu"] },
  { label: "Board exams", values: ["ICSE (Class 10), ISC (Class 12)", "Class 10 and Class 12", "SSLC (Class 10), +1 and +2"] },
  { label: "Textbooks", values: ["CISCE syllabus, varied publishers", "NCERT", "Tamil Nadu State textbooks"] },
  { label: "Main strength", values: ["English and all-round depth", "National entrance exams", "Regional language and state colleges"] },
  { label: "Moving cities", values: ["Good", "Easiest", "Best within Tamil Nadu"] },
  { label: "Study abroad", values: [true, true, false] },
];

function Fact({ icon: Icon, title, children }: { icon: typeof BookOpen; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[#fdf8ef] ring-1 ring-[#ecdcb4] p-4">
      <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#14183a]">
        <Icon size={16} className="text-[#c9962c]" aria-hidden="true" />
        {title}
      </span>
      <p className="mt-2 text-sm text-slate-700 leading-relaxed">{children}</p>
    </div>
  );
}

// The three school boards explained in depth, with a side-by-side comparison
export default function BoardsDetail() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)] pt-12 pb-16 lg:pt-16 lg:pb-24">
      {/* Red corners, gold lines and the moving gold backdrop, as on the Colleges page */}
      <CreamDecor id="boards-decor" className="-z-10" />
      <FlowArt id="boards-flow" lines={false} className="-z-10" />
      {/* Dotted gold side lines with a running light and rising sparks, as on Colleges */}
      <SideRails />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[12%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[4%] top-[45%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="pencil" className="aw-float left-[3%] top-[78%] w-16 h-16" delay="-2.4s" />
        <StageArt tone="medal" kind="cap" className="sg-bob right-[3%] top-[12%] w-16 h-16" delay="-0.6s" />
        <StageArt tone="medal" kind="bulb" className="aw-float right-[4%] top-[45%] w-14 h-14" delay="-1.8s" />
        <StageArt tone="medal" kind="badge" className="sg-bob right-[3%] top-[78%] w-16 h-16" delay="-3s" />
      <div className="site-container">
        <div className="relative text-center max-w-[64rem] mx-auto lg:px-32">
          {/* Swaying gold laurels either side of the heading, as on Colleges and News */}
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block h-32 w-auto pointer-events-none absolute left-0 top-0" aria-hidden="true" />
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block h-32 w-auto pointer-events-none absolute right-0 top-0 -scale-x-100" aria-hidden="true" />
          <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#c9962c]">
            <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
            Choose the Right Board
            <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-tight text-[#14183a]">
            ICSE, CBSE <span className="text-[#98141a]">and State Board</span>
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-600 leading-relaxed">
            ACHARIYA schools offer all three major boards. Whichever you choose, your child learns the ACHARIYA way: multiple-intelligence teaching, the 5 Arts, labs and clubs, and the Dasavadani curriculum on top of the board syllabus.
          </p>
        </div>

        {/* Jump links */}
        <nav aria-label="Boards" className="mt-8 flex flex-wrap justify-center gap-3">
          {BOARDS.map((b) => (
            <a key={b.id} href={`#${b.id}`} className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${b.theme.badge} px-5 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5`}>
              {b.short} <ArrowRight size={15} className="rotate-90" aria-hidden="true" />
            </a>
          ))}
        </nav>

        {/* One detailed panel per board */}
        <div className="mt-8 lg:mt-10 space-y-8">
          {BOARDS.map((b, i) => (
            <article key={b.id} id={b.id} className={`he-enter he-enter-${i % 2 ? 2 : 0} relative scroll-mt-32 overflow-hidden rounded-3xl bg-white ring-1 ${b.theme.ring} shadow-[0_26px_50px_-36px_rgba(20,24,58,0.8)]`}>
              <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
                {/* Board summary */}
                <div className={`relative bg-gradient-to-br ${b.theme.badge} p-6 sm:p-8 text-white`}>
                  <span className="inline-flex items-center justify-center min-w-20 h-20 px-4 rounded-2xl bg-white/15 ring-2 ring-white/50 text-2xl font-bold" style={SERIF}>{b.short}</span>
                  <h3 className="mt-5 font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>{b.name}</h3>
                  <p className="mt-2 text-white/90 font-semibold">{b.tagline}</p>
                  <p className="mt-4 flex gap-2 text-sm text-white/80"><Landmark size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{b.body}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/90">{b.intro}</p>

                  <div className="mt-6 rounded-2xl bg-white/12 ring-1 ring-white/30 p-4">
                    <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em]"><MapPin size={15} aria-hidden="true" />At ACHARIYA</span>
                    <ul className="mt-3 space-y-2">
                      {b.atAchariya.map((a) => (
                        <li key={a} className="flex gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <Fact icon={GraduationCap} title="Board exams">{b.exams}</Fact>
                    <Fact icon={BookOpen} title="Syllabus">{b.syllabus}</Fact>
                    <Fact icon={ClipboardCheck} title="Assessment">{b.assessment}</Fact>
                  </div>

                  <div className="mt-6 grid sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className={`font-bold text-lg ${b.theme.accent}`} style={SERIF}>Key strengths</h4>
                      <ul className="mt-3 space-y-2">
                        {b.strengths.map((s) => (
                          <li key={s} className="flex gap-2 text-sm text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className={`font-bold text-lg ${b.theme.accent}`} style={SERIF}>Best suited for</h4>
                      <ul className="mt-3 space-y-2">
                        {b.bestFor.map((s) => (
                          <li key={s} className="flex gap-2 text-sm text-slate-700"><Target size={16} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-6 rounded-2xl border-l-4 border-[#c9962c] bg-[#fdf8ef] px-4 py-3 text-sm text-slate-700">
                    <strong className="text-[#14183a]">Entrance exams: </strong>{b.entrance}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Side-by-side comparison */}
        <div className="mt-8 lg:mt-12">
          <h3 className="text-center font-bold text-2xl sm:text-3xl text-[#14183a]" style={SERIF}>
            The Three Boards <span className="text-[#98141a]">at a Glance</span>
          </h3>
          <div className="he-enter he-enter-1 relative mt-6 overflow-x-auto rounded-3xl ring-1 ring-[#ecdcb4] bg-white shadow-[0_20px_40px_-32px_rgba(20,24,58,0.8)]">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-[#14183a] text-white">
                  <th scope="col" className="px-4 py-3 text-left font-bold">&nbsp;</th>
                  {BOARDS.map((b) => (
                    <th key={b.id} scope="col" className="px-4 py-3 text-left font-bold text-[#f0cf7a]">{b.short}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-[#fdf8ef]" : "bg-white"}>
                    <th scope="row" className="px-4 py-3 text-left font-bold text-[#14183a]">{row.label}</th>
                    {row.values.map((v, j) => (
                      <td key={j} className="px-4 py-3 text-slate-700">
                        {typeof v === "boolean" ? (
                          v ? <span className="inline-flex items-center gap-1 font-semibold text-emerald-700"><Check size={16} aria-hidden="true" />Well recognised</span>
                            : <span className="inline-flex items-center gap-1 text-slate-500"><X size={16} aria-hidden="true" />Less common</span>
                        ) : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">Board availability, classes and streams vary by campus. Use the campus finder below or call 1800 890 1969 to check a particular school.</p>
          <div className="mt-6 text-center">
            <Link href="/academics/curriculum" className="inline-flex items-center gap-2 rounded-full bg-[#98141a] px-6 py-3 text-sm font-bold text-white hover:bg-[#7a0f14]">
              Explore the ACHARIYA Curriculum <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
