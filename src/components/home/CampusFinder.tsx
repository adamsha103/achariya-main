"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, School, GraduationCap, Search, X, MapPin, Phone, ArrowRight, Mail, Building2, Navigation } from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";
import { higherEducationData } from "@/data/collegesData";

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

const TYPE_LABELS: Record<string, string> = {
  MONTESSORI: "Montessori",
  PRIMARY_SCHOOL: "Primary School",
  HIGH_SCHOOL: "High School",
  HIGHER_SECONDARY: "Higher Secondary",
  FEEDER_CENTER: "Feeder Centre",
};

const STREAMS = ["Arts & Science", "Engineering", "Hotel Management"] as const;

// Region cards open the results popup pre-filtered.
// TODO: confirm these match the state/city values stored in the school database.
const REGIONS = [
  { name: "Puducherry", img: "/images/campus-finder/puducherry-2.webp", state: "Puducherry", city: "" },
  { name: "Chennai", img: "/images/campus-finder/tamil-nadu-2.webp", state: "Tamil Nadu", city: "Chennai" },
  { name: "Rest of Tamil Nadu", img: "/images/campus-finder/chennai-2.webp", state: "Tamil Nadu", city: "" },
];

const uniqueSorted = (values: (string | undefined)[]) =>
  Array.from(new Set(values.filter(Boolean) as string[])).sort();

const triggerClass =
  "w-full flex items-center rounded-xl border border-slate-200 bg-white pl-9 pr-8 h-11 sm:h-12 text-left text-[13px] sm:text-sm font-semibold text-slate-800 shadow-[0_6px_14px_-10px_rgba(20,24,58,0.45)] outline-none transition hover:border-brand-red/40 focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 disabled:opacity-50 disabled:cursor-not-allowed";

// A dropdown drawn by the page (not the browser), so its list matches the box: same width and font on every device,
// opens below the box and scrolls inside a fixed height. Keyboard: arrows, Home/End, Enter/Space, Escape, Tab, and typing a letter.
function Filter({
  label,
  value,
  onChange,
  options,
  allLabel,
  disabled,
  icon: Icon,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allLabel: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();
  const items = useMemo(() => [{ value: "", text: allLabel }, ...options.map((o) => ({ value: o, text: o }))], [allLabel, options]);
  const selectedIndex = Math.max(0, items.findIndex((it) => it.value === value));

  // Close when clicking or tapping anywhere else
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // Keep the highlighted option in view inside the list
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => { setActive(selectedIndex); setOpen(true); };
  const choose = (i: number) => { onChange(items[i].value); setOpen(false); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openList(); }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(items.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(items.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
    else if (/^[a-z0-9]$/i.test(e.key)) {
      const from = active + 1;
      const hit = [...items.slice(from), ...items.slice(0, from)].findIndex((it) => it.text.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit >= 0) setActive((from + hit) % items.length);
    }
  };

  return (
    <div ref={rootRef} className="flex flex-col gap-1.5 min-w-0">
      <span id={`${id}-label`} className="text-xs font-bold text-[#14183a] text-center">{label}</span>
      <div className="relative">
        <Icon size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-red" aria-hidden="true" />
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKeyDown}
          className={`${triggerClass} ${open ? "border-brand-red ring-2 ring-brand-red/20" : ""}`}
        >
          <span className="truncate">{items[selectedIndex].text}</span>
        </button>
        <svg className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {open && (
          <ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            aria-labelledby={`${id}-label`}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-56 sm:max-h-64 overflow-y-auto overscroll-contain rounded-xl border border-[#e6cf9a] bg-white py-1.5 shadow-[0_22px_40px_-18px_rgba(20,24,58,0.55)] [scrollbar-width:thin] [scrollbar-color:#d9a21b_transparent]"
          >
            {items.map((it, i) => (
              <li
                key={it.value || "all"}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === selectedIndex}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={`mx-1.5 flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] sm:text-sm cursor-pointer select-none transition-colors ${i === active ? "bg-[#fbeed3] text-[#98141a]" : "text-slate-700"} ${i === selectedIndex ? "font-bold" : "font-medium"}`}
              >
                <span className="truncate">{it.text}</span>
                {i === selectedIndex && <Check size={15} className="shrink-0 text-brand-red" aria-hidden="true" />}
              </li>
            ))}
          </ul>
        )}
      </div>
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
  const [area, setArea] = useState("");
  const [board, setBoard] = useState("");
  // College filters (Stream, City)
  const [stream, setStream] = useState("");
  const [collegeCity, setCollegeCity] = useState("");

  const [popupOpen, setPopupOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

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

  const schoolResults = useMemo(
    () => schools.filter((s) => inState(s) && inCity(s) && inArea(s) && (!board || s.board === board)),
    [schools, state, city, area, board]
  );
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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPopupOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [popupOpen]);

  const resultCount = tab === "schools" ? schoolResults.length : collegeResults.length;
  const filterSummary =
    tab === "schools"
      ? [state, city, area, board].filter(Boolean).join(" · ") || "All schools"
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
        <Image src="/images/campus-finder/students-3.webp" alt="" width={760} height={740} className="w-full h-auto [mask-image:linear-gradient(90deg,transparent_0%,#000_14%),linear-gradient(180deg,#000_96%,transparent_100%),radial-gradient(circle_at_100%_100%,transparent_30px,#000_33px)] [mask-composite:intersect]" />
      </div>
      {/* College students on the right, mirroring the school students on the left */}
      <div className="hidden xl:block pointer-events-none absolute top-[390px] -translate-y-full left-[calc(50%+428px)] w-[min(calc(50%-438px),380px)] min-[1600px]:left-[calc(50%+488px)] min-[1600px]:w-[min(calc(50%-498px),380px)]" aria-hidden="true">
        <Image src="/images/campus-finder/college-students.webp" alt="" width={984} height={823} className="w-full h-auto [mask-image:linear-gradient(180deg,#000_96%,transparent_100%),radial-gradient(circle_at_0%_100%,transparent_30px,#000_33px)] [mask-composite:intersect]" />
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
                <Filter icon={MapPin} label="State" value={state} onChange={(v) => { setState(v); setCity(""); setArea(""); setBoard(""); }} options={states} allLabel="All States" disabled={loading} />
                <Filter icon={Building2} label="City" value={city} onChange={(v) => { setCity(v); setArea(""); setBoard(""); }} options={cities} allLabel="All Cities" disabled={loading} />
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
          <div className="absolute inset-0 bg-[#14183a]/70 backdrop-blur-sm" onClick={() => setPopupOpen(false)} />
          <div className="campus-popup relative w-full sm:max-w-3xl max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl">
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-slate-100">
              <div>
                <h3 id="campus-results-title" className="font-heading font-black text-xl sm:text-2xl text-[#14183a]">
                  {resultCount} {tab === "schools" ? "School" : "College"}{resultCount === 1 ? "" : "s"} Found
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-500 mt-0.5">{filterSummary}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setPopupOpen(false)}
                aria-label="Close results"
                className="shrink-0 w-10 h-10 rounded-full bg-slate-100 hover:bg-brand-red hover:text-white text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto px-5 sm:px-7 py-5 space-y-3">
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
                  <div key={s.schoolCode} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }} className="campus-row flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 rounded-2xl border border-slate-100 p-4 hover:border-brand-red/40 hover:shadow-md transition">
                    <span className="w-11 h-11 shrink-0 rounded-full bg-rose-50 text-brand-red flex items-center justify-center">
                      <School size={20} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#14183a] leading-snug">{s.schoolName}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-slate-500">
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
                    <Link
                      href="/contact"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2.5 transition-colors"
                    >
                      Enquire <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}

              {tab === "colleges" &&
                collegeResults.map((c, i) => (
                  <div key={c.id} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }} className="campus-row flex flex-col sm:flex-row gap-4 rounded-2xl border border-slate-100 p-4 hover:border-brand-red/40 hover:shadow-md transition">
                    <span className="relative w-16 h-16 shrink-0 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                      <Image src={c.logo} alt="" fill sizes="64px" className="object-contain p-1.5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-red bg-rose-50 rounded-full px-2 py-0.5">
                        {c.stream}
                      </span>
                      <p className="mt-1 font-bold text-[#14183a] leading-snug">{c.name}</p>
                      <div className="mt-1.5 space-y-1 text-[13px] text-slate-500">
                        <p className="flex items-start gap-1.5"><MapPin size={12} className="mt-0.5 shrink-0" />{c.location}</p>
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <a href={`tel:${c.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-brand-red"><Phone size={12} />{c.phones[0]}</a>
                          <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 hover:text-brand-red"><Mail size={12} />{c.email}</a>
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/colleges#${c.href}`}
                      className="self-start sm:self-center shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2.5 transition-colors"
                    >
                      View College <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
            </div>

            <div className="px-5 sm:px-7 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 rounded-b-3xl">
              <p className="text-[13px] text-slate-500">Not sure which campus suits your child?</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 text-sm font-bold px-5 py-2.5 transition-colors"
              >
                Make an Admission Enquiry <ArrowRight size={15} />
              </Link>
            </div>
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
