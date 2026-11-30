"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Image from "@/components/ui/SmartImage";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export type GalleryPhoto = { src: string; alt: string; label: string; group: string };

const SERIF = { fontFamily: "var(--font-founder), serif" };
const HEIGHTS = ["aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[16/11]"];

// Photos with category filters. On wide screens they sit in four columns that scroll by themselves,
// one down and the next up in turn; resting the pointer on a photo shows it larger, and a click opens it full size.
export default function GalleryGrid({ photos, groups }: { photos: GalleryPhoto[]; groups: string[] }) {
  const [group, setGroup] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [peek, setPeek] = useState<number | null>(null);
  const rest = useRef<number | null>(null);
  const shown = group === "All" ? photos : photos.filter((p) => p.group === group);

  const stopRest = () => {
    if (rest.current) window.clearTimeout(rest.current);
    rest.current = null;
  };
  const moveOn = (e: MouseEvent<HTMLButtonElement>, i: number) => {
    // Tilt the photo towards the pointer
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(0)}%`);
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(0)}%`);
    // When the pointer stops moving for a moment, show the photo larger
    stopRest();
    if (peek !== i) setPeek(null);
    rest.current = window.setTimeout(() => setPeek(i), 650);
  };
  const leave = (e: MouseEvent<HTMLButtonElement>) => {
    stopRest();
    setPeek(null);
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  useEffect(() => stopRest, []);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % shown.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + shown.length) % shown.length));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, shown.length]);

  // One photo card
  const card = (p: GalleryPhoto, i: number, key: string) => (
    <div key={key} className="mb-4">
      <button
        type="button"
        onClick={() => { setPeek(null); setOpen(i); }}
        onMouseMove={(e) => moveOn(e, i)}
        onMouseLeave={leave}
        className="group block w-full rounded-2xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_18px_32px_-22px_rgba(120,60,0,0.7)] transition-[transform,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))_scale(1.03)] hover:shadow-[0_0_30px_rgba(240,191,60,0.6),0_24px_40px_-20px_rgba(20,24,58,0.7)] motion-reduce:transform-none"
        aria-label={`Open photo: ${p.label}`}
      >
        <span className={`relative block overflow-hidden rounded-[calc(1rem-2px)] ${HEIGHTS[i % HEIGHTS.length]}`}>
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
          {/* Light that follows the pointer, and a band of light crossing on hover */}
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,240,168,0.35),transparent_45%)]" aria-hidden="true" />
          <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-[420%]" aria-hidden="true" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#14183a]/85 via-[#14183a]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
          <span className="absolute right-3 top-3 flex w-9 h-9 items-center justify-center rounded-full bg-white/90 text-[#98141a] opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
            <Expand size={16} />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-3 text-left">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#f6c945]">{p.group}</span>
            <span className="mt-0.5 block font-bold text-sm sm:text-base leading-snug text-white" style={SERIF}>{p.label}</span>
          </span>
        </span>
      </button>
    </div>
  );

  // Four columns for wide screens, the photos dealt out in turn
  const cols = [0, 1, 2, 3].map((c) => shown.map((p, i) => ({ p, i })).filter((_, i) => i % 4 === c));
  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_35%_30%,#c7343a,#98141a_60%,#6e0b10)] ring-2 ring-white text-white shadow-lg transition-transform hover:scale-110";

  return (
    <>
      <style>{`
        .gal-up { animation: galUp var(--d, 40s) linear infinite; }
        .gal-down { animation: galDown var(--d, 40s) linear infinite; }
        .gal-col:hover .gal-up, .gal-col:hover .gal-down { animation-play-state: paused; }
        @keyframes galUp { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes galDown { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        .gal-peek { animation: galPeek 0.3s ease-out both; }
        @keyframes galPeek { from { opacity: 0; scale: 0.94; } to { opacity: 1; scale: 1; } }
        @media (prefers-reduced-motion: reduce) { .gal-up, .gal-down, .gal-peek { animation: none; } }
      `}</style>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2.5">
        {["All", ...groups].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => { setGroup(g); setPeek(null); }}
            aria-pressed={group === g}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${group === g ? "bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] text-white ring-2 ring-[#e8b531] shadow-[0_0_16px_rgba(240,191,60,0.45)]" : "bg-white text-[#14183a] ring-1 ring-[#e6cf9a] hover:-translate-y-0.5 hover:ring-[#c9962c]"}`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Wide screens: four moving columns, one down and the next up */}
      <div key={`cols-${group}`} className="mt-8 lg:mt-10 hidden lg:grid grid-cols-4 gap-4 h-[56rem] overflow-hidden [perspective:1200px]">
        {cols.map((col, c) => (
          <div key={c} className="gal-col relative">
            <div className={c % 2 ? "gal-down" : "gal-up"} style={{ "--d": `${50 + c * 6}s` } as CSSProperties}>
              {/* Each column twice over, so the scroll loops without a gap */}
              {[0, 1].map((copy) => col.map(({ p, i }) => card(p, i, `${copy}-${p.src}`)))}
            </div>
          </div>
        ))}
      </div>

      {/* Smaller screens: the photos in a grid */}
      <div key={group} className="mt-8 lg:mt-10 lg:hidden columns-1 sm:columns-2 gap-4">
        {shown.map((p, i) => card(p, i, p.src))}
      </div>

      {/* Larger preview while the pointer rests on a photo */}
      {peek !== null && open === null && shown[peek] && (
        <div className="gal-peek pointer-events-none fixed inset-0 z-[90] hidden md:flex items-center justify-center bg-[#0b0e26]/35" aria-hidden="true">
          <figure className="w-[min(70vw,880px)] rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_0_50px_rgba(240,191,60,0.45),0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)] bg-[#0b0e26]">
              <Image src={shown[peek].src} alt="" fill sizes="70vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14183a]/90 to-transparent px-6 pt-16 pb-5 text-white">
                <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-[#f6c945]">{shown[peek].group}</span>
                <span className="mt-1 block font-bold text-2xl" style={SERIF}>{shown[peek].label}</span>
                <span className="mt-1 block text-xs text-white/70">Click to open full size</span>
              </span>
            </div>
          </figure>
        </div>
      )}

      {/* Full-size viewer */}
      {open !== null && shown[open] && (
        <div role="dialog" aria-modal="true" aria-label={shown[open].label} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0e26]/90 backdrop-blur-sm p-4" onClick={() => setOpen(null)}>
          <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute top-5 right-5 flex w-11 h-11 items-center justify-center rounded-full bg-white text-[#14183a] shadow-lg">
            <X size={20} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + shown.length) % shown.length); }} aria-label="Previous photo" className={`${arrow} left-4`}>
            <ChevronLeft size={22} />
          </button>
          <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl ring-[3px] ring-[#e8b531] shadow-[0_0_40px_rgba(240,191,60,0.35)]">
              <Image src={shown[open].src} alt={shown[open].alt} fill sizes="90vw" className="object-contain bg-[#0b0e26]" />
            </div>
            <figcaption className="mt-4 text-center text-white">
              <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-[#f6c945]">{shown[open].group}</span>
              <span className="mt-1 block font-bold text-lg" style={SERIF}>{shown[open].label}</span>
              <span className="mt-1 block text-xs text-white/60">{open + 1} / {shown.length}</span>
            </figcaption>
          </figure>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % shown.length); }} aria-label="Next photo" className={`${arrow} right-4`}>
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </>
  );
}
