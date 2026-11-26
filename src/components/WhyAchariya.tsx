import { MessageCircleHeart, Mic } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import TestimonialWall, { type Testimonial } from "@/components/testimonials/TestimonialWall";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";

// Testimonial videos, shown in the tall YouTube Shorts shape (9:16).
// To change one, replace its `id` with the 11-character id of the YouTube Short, and set its name, role and group.
const TESTIMONIALS: Testimonial[] = [
  // Parent testimonials: YouTube Shorts (tall videos)
  { id: "aNlFRXo1_Wg", name: "Parent Voice", role: "ACHARIYA, Tindivanam", group: "Parents", short: true },
  { id: "7SqzbGy6rCI", name: "Parent Voice", role: "ACHARIYA Sri Sampourna Vidyalayam", group: "Parents", short: true },
  { id: "5qC_Sx2Tvw0", name: "Parent Voice", role: "ACHARIYA Sri Sampourna Vidyalayam", group: "Parents", short: true },
  { id: "0-EMfFBPKBE", name: "Parent Voice", role: "ACHARIYA Sri Sampourna Vidyalayam", group: "Parents", short: true },
  { id: "57Kflx_2-SE", name: "Parent Voice", role: "ACHARIYA Parent", group: "Parents", short: true },
  { id: "FoO1vBvuJHk", name: "Parent Voice", role: "ACHARIYA, Ettimadai", group: "Parents", short: true },
  { id: "JqrorJ31GC8", name: "Parent Voice", role: "Admissions 2027–28", group: "Parents", short: true },
  { id: "tU5WOk4VDqM", name: "Parent Voice", role: "Admissions 2027–28", group: "Parents", short: true },
  { id: "7kgk43Q79bM", name: "Parent Voice", role: "ACHARIYA Siksha Mandir, Valasaravakkam", group: "Parents", short: true },
  { id: "6NZmc2fd6gY", name: "Parent Voice", role: "ACHARIYA Siksha Mandir, Valasaravakkam", group: "Parents", short: true },
  // Alumni (wide videos)
  { id: "P0cG_aZgrCE", name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" },
  { id: "Mq_avDIv3ME", name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" },
  { id: "nao-GpmuHrE", name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" },
  { id: "HAKBzzcLxMw", name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" },
  { id: "gV6JWLKGHXo", name: "Alumni Voice", role: "ACHARIYA Alumnus", group: "Alumni" },
  // Student testimonials: YouTube Shorts (tall videos)
  { id: "bUQdPygwaog", name: "Student Voice", role: "ACHARIYA, Moolakulam", group: "Students", short: true },
  { id: "ABJSFemFySs", name: "Student Voice", role: "ACHARIYA, Ettimadai", group: "Students", short: true },
  { id: "86zBmWicLwQ", name: "Student Voice", role: "ACHARIYA, Ettimadai", group: "Students", short: true },
  { id: "9NlHwcA_cds", name: "Student Voice", role: "ACHARIYA, Karaikal", group: "Students", short: true },
  { id: "4ssCIh-R9fg", name: "Student Voice", role: "ACHARIYA, Ettimadai", group: "Students", short: true },
  { id: "Tw5IxDFc9g4", name: "Student Voice", role: "ACHARIYA, Ettimadai", group: "Students", short: true },
  { id: "bOv3eqq_NAs", name: "Student Voice", role: "ACHARIYA Student", group: "Students", short: true },
  { id: "9GL91uAwhIY", name: "Student Voice", role: "ASM, Valasaravakkam", group: "Students", short: true },
  // Students and achievers (wide videos)
  { id: "YFGaeWspdrs", name: "Student Voice", role: "Joined for Grades 11 & 12", group: "Students" },
  { id: "7WWH92f4RF4", name: "Student Voice", role: "Grades 11 & 12, State Board", group: "Students" },
  { id: "SYNlI_Qjst4", name: "ACHARIYA Achiever", role: "How ACHARIYA shaped the journey", group: "Achievers" },
  { id: "s61huln2YqY", name: "ACHARIYA Achiever", role: "A journey at ACHARIYA", group: "Achievers" },
];

// Flowing dots: where each one travels (top), how big it is, how long a crossing takes, how fast it waves and where it starts
const FLOW = Array.from({ length: 12 }, (_, i) => ({
  top: 3 + ((i * 37) % 94) + "%",
  size: 4 + (i % 4) * 2,
  time: 16 + ((i * 5) % 14),
  wave: 3 + (i % 4),
  start: ((i * 7) % 12) / 12,
}));

export default function WhyAchariya() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <AboutHero {...PAGE_BANNERS["/testimonials"]} label="ACHARIYA" title="Testimonials" subtitle="In the Words of Our Parents and Students" current="Testimonials" />

      {/* The testimonial wall on a plain sandal background, with gold dots rising and flowing across it */}
      <section id="testimonials" className="relative overflow-hidden scroll-mt-36 bg-[linear-gradient(180deg,#fffdf8_0%,#fdf6e8_50%,#fffdf8_100%)] pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        {[6, 20, 34, 48, 62, 76, 90].map((x, i) => (
          <span key={x} className={`cta-spark pointer-events-none absolute bottom-0 rounded-full ${i % 4 === 0 ? "bg-[#98141a] shadow-[0_0_8px_2px_rgba(152,20,26,0.35)]" : "bg-[#d9a21b] shadow-[0_0_8px_2px_rgba(217,162,27,0.55)]"}`} style={{ left: `${x}%`, width: 5 + (i % 3) * 2, height: 5 + (i % 3) * 2, animationDelay: `${-i * 0.9}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        {/* Dots flowing across the section in gentle waves */}
        {FLOW.map((d, i) => (
          <span key={i} className={`tw-flow pointer-events-none absolute left-0 ${i % 2 ? "hidden sm:block" : ""}`} style={{ top: d.top, animationDuration: d.time + "s", animationDelay: -d.time * d.start + "s" }} aria-hidden="true">
            <span className={`tw-flow-dot block rounded-full ${i % 5 === 0 ? "bg-[#98141a] shadow-[0_0_8px_2px_rgba(152,20,26,0.3)]" : "bg-[#d9a21b] shadow-[0_0_10px_3px_rgba(217,162,27,0.5)]"}`} style={{ width: d.size, height: d.size, animationDuration: d.wave + "s" }} />
          </span>
        ))}
        {/* Top corners: gold voice rings spreading out from each corner, with a speech bubble floating beside them */}
        {(["left", "right"] as const).map((side) => (
          <span key={side} className={`pointer-events-none absolute top-0 ${side === "left" ? "left-0" : "right-0"}`} aria-hidden="true">
            {[0, 1, 2, 3].map((r) => (
              <span key={r} className={`tw-ring absolute -top-20 h-40 w-40 sm:-top-28 sm:h-56 sm:w-56 rounded-full border-2 ${r % 2 ? "border-[#98141a]/60" : "border-[#d9a21b]"} ${side === "left" ? "-left-20 sm:-left-28" : "-right-20 sm:-right-28"}`} style={{ animationDelay: `${r * 1.1 + (side === "left" ? 0 : 0.55)}s` }} />
            ))}
            <span className={`tw-bubble hidden md:flex absolute top-16 h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(145deg,#fff1a8_0%,#fad000_55%,#d48f00_100%)] text-[#7a0f14] shadow-[0_12px_24px_-10px_rgba(120,60,0,0.7)] ring-4 ring-white ${side === "left" ? "left-20 lg:left-28" : "right-20 lg:right-28"}`} style={{ animationDelay: side === "left" ? "0s" : "-2s" }}>
              {side === "left" ? <MessageCircleHeart size={26} /> : <Mic size={26} />}
            </span>
          </span>
        ))}
        <div className="relative site-container">
          <KitHeading eyebrow="Hear It from Them">
            Voices of <em className="text-[#98141a]" style={SERIF}>ACHARIYA</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-base sm:text-lg leading-relaxed text-slate-700">
              Parents, alumni, students and achievers share what learning at ACHARIYA has meant to them.
            </p>
          </Reveal>

          <TestimonialWall items={TESTIMONIALS} />
        </div>
      </section>

      <EnrolCTA />
    </main>
  );
}
