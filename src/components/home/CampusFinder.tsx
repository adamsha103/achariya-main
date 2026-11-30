"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowLeft, School, GraduationCap, Search, X, MapPin, Phone, ArrowRight, Mail, Building2, Navigation } from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";
import { higherEducationData } from "@/data/collegesData";
import AdmissionForm from "@/components/home/AdmissionForm";
import SelectMenu from "@/components/ui/SelectMenu";

interface SchoolRow {
  schoolCode: string;
  schoolName: string;
  shortName: string;
  board: string;
  type: string;
  city?: string;
  address?: { line1?: string; line2?: string; landmark?: string };
  fullAddress?: string;
  phones?: string[];
  classes?: string;
  district: string;
  state: string;
}

type Tab = "schools" | "colleges";

// What the in-popup enquiry form is for: a named school or college, or (no name) a general enquiry
type Enquiry = { kind: "school" | "college"; name?: string };

const TYPE_LABELS: Record<string, string> = {
  MONTESSORI: "Montessori",
  PRIMARY_SCHOOL: "Primary School",
  HIGH_SCHOOL: "High School",
  HIGHER_SECONDARY: "Higher Secondary",
  FEEDER_CENTER: "Feeder Centre",
};

const STREAMS = ["Arts & Science", "Engineering", "Hotel Management"] as const;

// Region cards open the results popup pre-filtered.
// excludeCity: "Rest of Tamil Nadu" is Tamil Nadu without Chennai (Chennai has its own card; Puducherry is its own state)
const REGIONS = [
  { name: "Puducherry", img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015209/puducherry-2_mrfg5a.webp", state: "Puducherry", city: "", excludeCity: "" },
  { name: "Chennai", img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015210/tamil-nadu-2_f9sjtc.webp", state: "Tamil Nadu", city: "Chennai", excludeCity: "" },
  { name: "Rest of Tamil Nadu", img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015207/chennai-2_mp8lrt.webp", state: "Tamil Nadu", city: "", excludeCity: "Chennai" },
];

// Areas whose schools are listed first in the results
const FIRST_AREAS = ["Alapakkam"];

const uniqueSorted = (values: (string | undefined)[]) =>
  Array.from(new Set(values.filter(Boolean) as string[])).sort();

// One finder filter: its label over the shared dropdown (src/components/ui/SelectMenu.tsx)
function Filter({
  label,
  value,
  onChange,
  options,
  allLabel,
  disabled,
  icon,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allLabel: string;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      <span id={`${id}-label`} className="text-xs font-bold text-[#14183a] text-center">{label}</span>
      <SelectMenu
        value={value}
        onChange={onChange}
        options={options}
        placeholder={allLabel}
        icon={icon}
        disabled={disabled}
        labelId={`${id}-label`}
        mutedPlaceholder={false}
        triggerClassName="h-11 sm:h-12 text-[13px] sm:text-sm font-semibold shadow-[0_6px_14px_-10px_rgba(20,24,58,0.45)]"
      />
    </div>
  );
}

export default function CampusFinder() {
  const [tab, setTab] = useState<Tab>("schools");
  const schools = allSchoolsData.filter((c) => c.type === "school") as SchoolRow[];
  const loading = false;

  // School filters (site brief: State, City, Area, plus Board)
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  // A city left out of the results (set by the "Rest of Tamil Nadu" card, cleared when State or City is changed by hand)
  const [excludeCity, setExcludeCity] = useState("");
  const [area, setArea] = useState("");
  const [board, setBoard] = useState("");
  // College filters (Stream, City)
  const [stream, setStream] = useState("");
  const [collegeCity, setCollegeCity] = useState("");

  const [popupOpen, setPopupOpen] = useState(false);
  // The enquiry form shown inside the popup: for one school or college, a general enquiry, or none (the results list)
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Closing the popup also leaves the enquiry form, so it reopens at the results
  const closePopup = () => {
    setPopupOpen(false);
    setEnquiry(null);
  };

  // Each filter only offers values that still match the filters chosen before it
  const cityOf = (s: SchoolRow) => s.city || s.district;
  const areaOf = (s: SchoolRow) => s.address?.line2 || s.address?.landmark || "";
  const inState = (s: SchoolRow) => !state || s.state === state;
  const inCity = (s: SchoolRow) => !city || cityOf(s) === city;
  const inArea = (s: SchoolRow) => !area || areaOf(s) === area;

  const states = useMemo(() => uniqueSorted(schools.map((s) => s.state)), [schools]);
  const cities = useMemo(() => uniqueSorted(schools.filter(inState).map(cityOf)), [schools, state]);
  const areas = useMemo(() => uniqueSorted(schools.filter((s) => inState(s) && inCity(s)).map(areaOf)), [schools, state, city]);
  const boards = useMemo(
    () => uniqueSorted(schools.filter((s) => inState(s) && inCity(s) && inArea(s)).map((s) => s.board)),
    [schools, state, city, area]
  );

  const schoolResults = useMemo(() => {
    const found = schools.filter((s) => inState(s) && inCity(s) && inArea(s) && (!board || s.board === board) && (!excludeCity || cityOf(s) !== excludeCity));
    // Alapakkam schools first; otherwise the list keeps its usual order
    const first = (s: SchoolRow) => FIRST_AREAS.some((a) => areaOf(s) === a || s.schoolName.includes(a));
    return [...found.filter(first), ...found.filter((s) => !first(s))];
  }, [schools, state, city, area, board, excludeCity]);
  const collegeCities = useMemo(() => uniqueSorted(higherEducationData.map((c) => c.city)), []);
  const collegeResults = useMemo(
    () => higherEducationData.filter((c) => (!stream || c.stream === stream) && (!collegeCity || c.city === collegeCity)),
    [stream, collegeCity]
  );

  // Popup: lock page scroll, close on Escape, focus the close button
  useEffect(() => {
    if (!popupOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePopup();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [popupOpen]);

  const resultCount = tab === "schools" ? schoolResults.length : collegeResults.length;
  const filterSummary =
    tab === "schools"
      ? [state, city || (excludeCity ? `outside ${excludeCity}` : ""), area, board].filter(Boolean).join(" · ") || "All schools"
      : [stream, collegeCity].filter(Boolean).join(" · ") || "All colleges";

  return (
    <section id="find-campuses" className="relative overflow-hidden pt-5 lg:pt-6 pb-8 lg:pb-8 bg-[linear-gradient(180deg,#fffaf3_0%,#fffdf9_50%,#fff8ee_100%)] scroll-mt-28">
      {/* Faint gold contour lines behind the content */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="#e3b64a" strokeWidth="1" aria-hidden="true">
        <g opacity="0.3">
          <path d="M0 90C300 20 520 130 800 70S1240 10 1440 80" vectorEffect="non-scaling-stroke" />
          <path d="M0 120C300 50 520 160 800 100S1240 40 1440 110" vectorEffect="non-scaling-stroke" />
          <path d="M0 560C280 480 540 620 820 540S1250 470 1440 550" vectorEffect="non-scaling-stroke" />
          <path d="M0 590C280 510 540 650 820 570S1250 500 1440 580" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>

      {/* Side images (desktop): each one's bottom inner corner meets a bottom corner of the finder card (880px wide, then 1000px).
          The students tuck 12px behind the card's left border; a rounded cut on their bottom-right corner follows the card's rounded corner. */}
      <div className="hidden xl:block pointer-events-none absolute top-[390px] -translate-y-full right-[calc(50%+428px)] w-[min(calc(50%-438px),380px)] min-[1600px]:right-[calc(50%+488px)] min-[1600px]:w-[min(calc(50%-498px),380px)]" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015209/students-3_yinxsr.webp" alt="" width={760} height={740} className="w-full h-auto [mask-image:linear-gradient(90deg,transparent_0%,#000_14%),linear-gradient(180deg,#000_96%,transparent_100%),radial-gradient(circle_at_100%_100%,transparent_30px,#000_33px)] [mask-composite:intersect]" />
      </div>
      {/* College students on the right, mirroring the school students on the left */}
      <div className="hidden xl:block pointer-events-none absolute top-[390px] -translate-y-full left-[calc(50%+428px)] w-[min(calc(50%-438px),380px)] min-[1600px]:left-[calc(50%+488px)] min-[1600px]:w-[min(calc(50%-498px),380px)]" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015208/college-students_bgoogn.webp" alt="" width={984} height={823} className="w-full h-auto [mask-image:linear-gradient(180deg,#000_96%,transparent_100%),radial-gradient(circle_at_0%_100%,transparent_30px,#000_33px)] [mask-composite:intersect]" />
      </div>

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="w-2.5 h-5 rounded-l-full border-l-[3px] border-brand-gold" aria-hidden="true" />
            <GraduationCap size={18} className="text-brand-red" aria-hidden="true" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">43 Schools &amp; 3 College Streams</span>
            <span className="w-2.5 h-5 rounded-r-full border-r-[3px] border-brand-gold" aria-hidden="true" />
          </div>
          <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold tracking-tight text-[#14183a]">
            Find Your{" "}
            <span className="relative inline-block text-brand-red">
              Campus
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base font-medium text-slate-700">
            Choose school or college, select your location and board, and find the ACHARIYA campus closest to your child.
          </p>
        </div>

        {/* Finder card */}
        <div className="relative mt-7 max-w-[880px] min-[1600px]:max-w-[1000px] mx-auto rounded-3xl bg-white ring-2 ring-[#f3dfb1] shadow-[0_28px_60px_-28px_rgba(120,0,8,0.5)] p-4 sm:p-5">
          {/* Pill tabs */}
          <div role="tablist" aria-label="Campus type" className="mx-auto w-fit grid grid-cols-2 gap-1 rounded-2xl bg-[#f6f1ea] p-1">
            {(
              [
                { id: "schools", label: "Schools", icon: School },
                { id: "colleges", label: "Colleges", icon: GraduationCap },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-6 sm:px-9 py-2 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                  tab === t.id ? "bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] text-white shadow-md shadow-red-900/30" : "text-[#14183a] hover:bg-white"
                }`}
              >
                <t.icon size={19} />
                {t.label}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="mt-4">
            {tab === "schools" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end sm:max-lg:[&>*:last-child]:col-span-2">
                <Filter icon={MapPin} label="State" value={state} onChange={(v) => { setExcludeCity(""); setState(v); setCity(""); setArea(""); setBoard(""); }} options={states} allLabel="All States" disabled={loading} />
                <Filter icon={Building2} label="City" value={city} onChange={(v) => { setExcludeCity(""); setCity(v); setArea(""); setBoard(""); }} options={cities} allLabel="All Cities" disabled={loading} />
                <Filter icon={Navigation} label="Area" value={area} onChange={(v) => { setArea(v); setBoard(""); }} options={areas} allLabel="All Areas" disabled={loading || areas.length === 0} />
                <Filter icon={School} label="Board" value={board} onChange={setBoard} options={boards} allLabel="All Boards" disabled={loading || boards.length === 0} />
                <FindButton loading={loading} onClick={() => setPopupOpen(true)} />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end sm:max-lg:[&>*:last-child]:col-span-2">
                <div className="lg:col-span-2">
                  <Filter icon={GraduationCap} label="Stream" value={stream} onChange={setStream} options={[...STREAMS]} allLabel="All Streams" />
                </div>
                <Filter icon={Building2} label="City" value={collegeCity} onChange={setCollegeCity} options={collegeCities} allLabel="All Cities" />
                <FindButton loading={false} onClick={() => setPopupOpen(true)} />
              </div>
            )}
            <p className="mt-2.5 text-center text-[13px] text-slate-500">
              {tab === "schools" && loading
                ? "Loading campuses…"
                : (tab === "schools" ? !state && !city && !area && !board : !stream && !collegeCity)
                  ? `Choose your location${tab === "schools" ? " or board" : ""} to find the nearest ACHARIYA ${tab === "schools" ? "school" : "college"}.`
                  : `${resultCount} ${tab === "schools" ? "school" : "college"}${resultCount === 1 ? "" : "s"} match your filters.`}
            </p>
          </div>
        </div>
        {/* Explore by region */}
        <div className="mt-9 flex items-center justify-center gap-4">
          <span className="h-[3px] w-6 sm:w-10 rounded-full bg-brand-gold" />
          <h3 className="font-heading font-black text-xl sm:text-3xl text-[#14183a] whitespace-nowrap">Explore Our Campuses</h3>
          <span className="h-[3px] w-6 sm:w-10 rounded-full bg-brand-gold" />
        </div>
        <div className="relative mt-5 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {REGIONS.map((r) => (
            <button
              key={r.name}
              type="button"
              onClick={() => {
                setTab("schools");
                setBoard("");
                setArea("");
                setState(r.state);
                setCity(r.city);
                setExcludeCity(r.excludeCity);
                setPopupOpen(true);
              }}
              className="group text-left rounded-2xl bg-white overflow-hidden ring-1 ring-slate-100 shadow-[0_18px_36px_-20px_rgba(120,0,8,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-brand-gold cursor-pointer"
            >
              <span className="relative block aspect-[328/99] overflow-hidden">
                <Image src={r.img} alt={`ACHARIYA campus, ${r.name}`} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              {/* Stacked while the three cards are narrow, one row from 1024px */}
              <span className="flex items-center justify-between gap-2 px-4 py-3 sm:max-lg:flex-col sm:max-lg:items-start">
                <span className="flex items-center gap-2 font-heading font-black text-[#14183a]">
                  <MapPin size={17} className="text-brand-red" /> {r.name}
                </span>
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full ring-[1.5px] ring-brand-red/70 px-3 py-1.5 text-xs font-bold text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                  Explore Campus <ArrowRight size={14} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Results popup */}
      {popupOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="campus-results-title">
          <div className="absolute inset-0 bg-[#14183a]/70 backdrop-blur-sm" onClick={closePopup} />
          <div className="campus-popup relative w-full sm:max-w-3xl max-h-[92dvh] sm:max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl">
            <div className="flex items-start justify-between gap-4 px-4 sm:px-7 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-slate-100">
              <div>
                <h3 id="campus-results-title" className="font-heading font-black text-lg sm:text-2xl leading-tight text-[#14183a]">
                  {enquiry ? (
                    <>Admission <span className="text-brand-red">Enquiry</span></>
                  ) : (
                    <>{resultCount} {tab === "schools" ? "School" : "College"}{resultCount === 1 ? "" : "s"} Found</>
                  )}
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-500 mt-0.5">
                  {enquiry ? (enquiry.name ?? `Share your details and our admissions team will help you choose a ${enquiry.kind === "college" ? "college" : "campus"}.`) : filterSummary}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closePopup}
                aria-label="Close results"
                className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-brand-red hover:text-white text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* The enquiry form, in place of the results: pre-filled with the chosen school, or blank from the footer button */}
            {enquiry && (
              <div className="overflow-y-auto px-4 sm:px-7 py-3.5 sm:py-5">
                <button
                  type="button"
                  onClick={() => setEnquiry(null)}
                  className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-red hover:text-brand-red-dark cursor-pointer"
                >
                  <ArrowLeft size={15} /> Back to results
                </button>
                <AdmissionForm
                  key={`${enquiry.kind}-${enquiry.name ?? "general"}`}
                  kind={enquiry.kind}
                  defaultCampus={enquiry.kind === "school" ? enquiry.name : ""}
                  defaultCollege={enquiry.kind === "college" ? enquiry.name : ""}
                  sourcePage="campus-finder"
                  compact
                  hideHeading
                  wide
                />
              </div>
            )}

            <div className={`overflow-y-auto px-3.5 sm:px-7 py-3.5 sm:py-5 space-y-2.5 sm:space-y-3 ${enquiry ? "hidden" : ""}`}>
              {resultCount === 0 && (
                <div className="text-center py-10">
                  <p className="font-bold text-[#14183a]">No campuses match these filters.</p>
                  <p className="text-sm text-slate-500 mt-1">
                    Try fewer filters, or call us on{" "}
                    <a href="tel:18008901969" className="text-brand-red font-semibold">1800 890 1969</a> (toll free).
                  </p>
                </div>
              )}

              {tab === "schools" &&
                schoolResults.map((s, i) => (
                  <div key={s.schoolCode} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }} className="campus-row grid grid-cols-[auto_minmax(0,1fr)] sm:flex sm:flex-row sm:items-center gap-x-3 gap-y-2.5 sm:gap-5 rounded-2xl border border-slate-100 p-3 sm:p-4 hover:border-brand-red/40 hover:shadow-md transition">
                    <span className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full bg-rose-50 text-brand-red flex items-center justify-center">
                      <School className="w-[17px] h-[17px] sm:w-5 sm:h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[15px] sm:text-base text-[#14183a] leading-snug">{s.schoolName}</p>
                      <p className="mt-0.5 sm:mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-slate-500">
                        {s.board && <span className="font-semibold text-brand-red">{s.board}</span>}
                        {TYPE_LABELS[s.type] && <span>{TYPE_LABELS[s.type]}</span>}
                        {s.classes && <span>{s.classes}</span>}
                      </p>
                      <p className="mt-1 flex items-start gap-1.5 text-[13px] text-slate-500">
                        <MapPin size={12} className="mt-0.5 shrink-0" />
                        {s.fullAddress}
                      </p>
                      {s.phones?.[0] && (
                        <a href={`tel:${s.phones[0].startsWith("0") ? s.phones[0] : `+91${s.phones[0]}`}`} className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-brand-red">
                          <Phone size={12} /> {s.phones[0]}
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setEnquiry({ kind: "school", name: s.schoolName })}
                      className="max-sm:col-span-2 shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2 sm:py-2.5 transition-colors cursor-pointer"
                    >
                      Enquire <ArrowRight size={14} />
                    </button>
                  </div>
                ))}

              {tab === "colleges" &&
                collegeResults.map((c, i) => (
                  <div key={c.id} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }} className="campus-row grid grid-cols-[auto_minmax(0,1fr)] sm:flex sm:flex-row gap-x-3 gap-y-2.5 sm:gap-4 rounded-2xl border border-slate-100 p-3 sm:p-4 hover:border-brand-red/40 hover:shadow-md transition">
                    <span className="relative w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                      <Image src={c.logo} alt="" fill sizes="64px" className="object-contain p-1.5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-red bg-rose-50 rounded-full px-2 py-0.5">
                        {c.stream}
                      </span>
                      <p className="mt-1 font-bold text-[15px] sm:text-base text-[#14183a] leading-snug">{c.name}</p>
                      <div className="mt-1.5 space-y-1 text-[13px] text-slate-500">
                        <p className="flex items-start gap-1.5"><MapPin size={12} className="mt-0.5 shrink-0" />{c.location}</p>
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <a href={`tel:${c.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-brand-red"><Phone size={12} />{c.phones[0]}</a>
                          <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 hover:text-brand-red"><Mail size={12} />{c.email}</a>
                        </p>
                      </div>
                    </div>
                    <div className="max-sm:col-span-2 self-stretch sm:self-center shrink-0 flex sm:flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setEnquiry({ kind: "college", name: c.name })}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2 sm:py-2.5 transition-colors cursor-pointer"
                      >
                        Enquire <ArrowRight size={14} />
                      </button>
                      <Link
                        href={`/colleges#${c.href}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full ring-1 ring-brand-red/40 hover:bg-rose-50 text-brand-red text-xs font-bold px-4 py-2 sm:py-2.5 transition-colors"
                      >
                        View College
                      </Link>
                    </div>
                  </div>
                ))}
            </div>

            {!enquiry && (
              <div className="px-4 sm:px-7 py-2.5 sm:py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-3 bg-slate-50 sm:rounded-b-3xl">
                <p className="text-xs sm:text-[13px] text-slate-500">Not sure which campus suits your child?</p>
                <button
                  type="button"
                  onClick={() => setEnquiry({ kind: tab === "colleges" ? "college" : "school" })}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 text-[13px] sm:text-sm font-bold px-5 py-2 sm:py-2.5 max-sm:w-full max-sm:justify-center transition-colors cursor-pointer"
                >
                  Make an Admission Enquiry <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function FindButton({ loading, onClick }: { loading: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="find-glow inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold text-[13px] sm:text-sm px-5 h-11 sm:h-12 transition-all hover:-translate-y-0.5 cursor-pointer"
    >
      <Search size={17} />
      Find Campus
    </button>
  );
}
