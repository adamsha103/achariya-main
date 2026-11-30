"use client";

import Image from "@/components/ui/SmartImage";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { shambalaImg } from "@/data/shambalaImages";

const VIDEOS = [
  { id: "BFmtDtD0WS4", title: "Life Secrets" },
  { id: "9ABk6Yz4_uc", title: "Life Transformation" },
  { id: "XA0KtAyh6dE", title: "Quantum Habits" },
  { id: "xLCFA-8bjH0", title: "Peaceful Mind" },
  { id: "Nnoulm3Ba2Y", title: "Divine Awakening" },
  { id: "cpHU89Aaj0Q", title: "Inner Energy" },
];

// Happy Shambala seeker testimonials: YouTube thumbnails that play in a pop-up
export default function ShambalaTestimonials() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {VIDEOS.map((v, i) => (
          <Reveal key={v.id} delay={(i % 3) * 0.12}>
          <button
            type="button"
            onClick={() => setOpen(v.id)}
            className="group sh-shine block w-full h-full text-left rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-3 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)] transition-all duration-500 hover:-translate-y-2 hover:ring-[#e8b531] hover:shadow-[0_0_36px_rgba(240,191,60,0.4)]"
            aria-label={`Play testimonial: ${v.title}`}
          >
            <span className="relative block aspect-video overflow-hidden rounded-2xl bg-[#14183a]">
              <Image src={shambalaImg(`yt-${v.id}`)} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <span className="absolute inset-0 bg-[#0e1130]/10 transition-colors duration-500 group-hover:bg-[#0e1130]/35" aria-hidden="true" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="sh-ring flex w-14 h-14 items-center justify-center rounded-full bg-[#14183a]/85 ring-2 ring-[#e8b531] text-[#f0cf7a] transition-transform duration-300 group-hover:scale-125">
                  <Play size={22} className="ml-1" fill="currentColor" aria-hidden="true" />
                </span>
              </span>
            </span>
            <span className="mt-3 flex items-center justify-between gap-3 px-1 pb-1">
              <span className="font-bold text-base sm:text-lg text-[#14183a]">{v.title}</span>
              <span className="rounded-full bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#98141a]">Testimonial</span>
            </span>
          </button>
          </Reveal>
        ))}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Testimonial video" className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0e26]/90 p-4" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close video" className="absolute -top-12 right-0 flex w-10 h-10 items-center justify-center rounded-full bg-white text-[#14183a]">
              <X size={20} />
            </button>
            <div className="relative aspect-video overflow-hidden rounded-2xl ring-2 ring-[#e8b531]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${open}?autoplay=1&rel=0`}
                title="Happy Shambala testimonial"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
