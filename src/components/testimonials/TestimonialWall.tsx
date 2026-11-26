"use client";

import { useState, type MouseEvent } from "react";
import { Play, Quote } from "lucide-react";
import { SERIF } from "@/components/beyond-academics/PremiumKit";

// short: a YouTube Short (tall video), which has its own tall cover photo
export type Testimonial = { id: string; name: string; role: string; group: string; short?: boolean };

// Heights of the voice-wave bars on each card, in per cent
const WAVE = [40, 75, 100, 60, 85, 45, 95, 55, 70, 35, 80, 50];

// The card leans towards the pointer, like a photo held in the hand
const tilt = (e: MouseEvent<HTMLLIElement>) => {
  const card = e.currentTarget.firstElementChild as HTMLElement | null;
  if (!card) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty("--tw-rx", `${(-y * 9).toFixed(2)}deg`);
  card.style.setProperty("--tw-ry", `${(x * 11).toFixed(2)}deg`);
};
const untilt = (e: MouseEvent<HTMLLIElement>) => {
  const card = e.currentTarget.firstElementChild as HTMLElement | null;
  card?.style.setProperty("--tw-rx", "0deg");
  card?.style.setProperty("--tw-ry", "0deg");
};

const thumb = (id: string, short?: boolean) => `https://i.ytimg.com/vi/${id}/${short ? "oar2" : "hqdefault"}.jpg`;

// Testimonial videos as tall cards (the YouTube Shorts shape, 9:16) with filter chips.
// Each card shows the video's cover photo, who is speaking and a play button; the video itself loads
// only when the card is pressed, so the page opens fast and one video plays at a time.
export default function TestimonialWall({ items }: { items: Testimonial[] }) {
  const groups = ["All", ...Array.from(new Set(items.map((t) => t.group)))];
  const [group, setGroup] = useState("All");
  const [playing, setPlaying] = useState<string | null>(null);
  const shown = group === "All" ? items : items.filter((t) => t.group === group);

  return (
    <div>
      {/* Filter chips (not shown when every video is in the same group) */}
      {groups.length > 2 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter testimonials">
          {groups.map((g) => {
            const on = g === group;
            return (
              <button
                key={g}
                type="button"
                aria-pressed={on}
                onClick={() => { setGroup(g); setPlaying(null); }}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] sm:px-5 sm:py-2.5 sm:text-sm font-bold transition-all duration-300 cursor-pointer ${on ? "bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] text-white shadow-[0_12px_22px_-12px_rgba(122,15,20,0.9)] ring-1 ring-[#e8b531]" : "bg-white text-[#14183a] ring-1 ring-[#e6d6b0] hover:ring-[#e8b531] hover:-translate-y-0.5"}`}
              >
                {g}
              </button>
            );
          })}
        </div>
      )}

      {/* Video cards */}
      <ul className="mt-8 lg:mt-10 mx-auto grid max-w-[26rem] sm:max-w-[80rem] grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {shown.map((t, i) => {
          const on = playing === t.id;
          return (
            <li key={t.id} className="tw-card [perspective:900px]" style={{ animationDelay: `${(i % 5) * 80}ms` }} onMouseMove={tilt} onMouseLeave={untilt}>
              <div className="tw-tilt group relative rounded-[1.6rem] p-[2.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_24px_44px_-24px_rgba(60,30,0,0.8)] transition-shadow duration-500 hover:shadow-[0_0_30px_rgba(240,191,60,0.45),0_30px_50px_-24px_rgba(60,30,0,0.85)]">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[calc(1.6rem-2.5px)] bg-[#14183a]">
                  {on ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${t.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={`Testimonial: ${t.name}, ${t.role}`}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <button type="button" onClick={() => setPlaying(t.id)} aria-label={`Play testimonial: ${t.name}, ${t.role}`} className="absolute inset-0 block w-full cursor-pointer text-left">
                      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube cover photo */}
                      <img src={thumb(t.id, t.short)} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ${t.short ? "group-hover:scale-110" : "scale-[1.36] group-hover:scale-[1.5]"}`} />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.35)_0%,rgba(20,24,58,0)_30%,rgba(20,24,58,0.15)_55%,rgba(14,17,48,0.95)_100%)]" aria-hidden="true" />
                      {/* Light sweeping across on hover */}
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 group-hover:translate-x-[420%]" aria-hidden="true" />
                      {/* Group tag and quote mark */}
                      <span className="absolute left-2 top-2 sm:left-3 sm:top-3 rounded-full bg-[#14183a]/80 px-2 py-0.5 text-[9px] sm:px-2.5 sm:py-1 sm:text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f6d77a] ring-1 ring-[#e8b531]/60 backdrop-blur">{t.group}</span>
                      <Quote className="tw-quote absolute right-2 top-2 sm:right-3 sm:top-3 h-4 w-4 sm:h-[22px] sm:w-[22px] text-[#f6d77a] drop-shadow" style={{ animationDelay: `${i * -0.7}s` }} aria-hidden="true" />
                      {/* Play button with gold ripples */}
                      <span className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-11 w-11 sm:h-14 sm:w-14 lg:h-16 lg:w-16">
                        <span className="tw-ripple absolute inset-0 rounded-full" aria-hidden="true" />
                        <span className="tw-ripple absolute inset-0 rounded-full" style={{ animationDelay: "1.1s" }} aria-hidden="true" />
                        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[linear-gradient(145deg,#fff1a8_0%,#fad000_55%,#d48f00_100%)] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] ring-2 ring-white/80 transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-5 w-5 sm:h-6 sm:w-6 translate-x-0.5 fill-[#7a0f14] text-[#7a0f14]" aria-hidden="true" />
                        </span>
                      </span>
                      {/* Who is speaking */}
                      <span className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3.5 lg:p-4">
                        {/* Voice wave: gold bars that move like a voice, faster while the card is hovered */}
                        <span className="tw-wave mb-1.5 sm:mb-2 flex h-4 sm:h-5 items-end gap-[2px] sm:gap-[3px]" aria-hidden="true">
                          {WAVE.map((h, k) => (
                            <span key={k} className="tw-bar w-[3px] rounded-full bg-[linear-gradient(180deg,#fff1a8,#fad000)]" style={{ height: `${h}%`, animationDelay: `${(k * 0.13 + i * 0.21) % 1.2}s` }} />
                          ))}
                        </span>
                        <span className="block text-sm sm:text-base lg:text-lg font-bold leading-tight text-white" style={SERIF}>{t.name}</span>
                        <span className="mt-1 block h-[2px] w-8 rounded-full bg-[linear-gradient(90deg,#fad000,transparent)] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                        <span className="mt-1.5 block text-[11px] sm:text-xs font-semibold text-[#f6d77a]">{t.role}</span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
