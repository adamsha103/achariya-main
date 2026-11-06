"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Gold reading-progress bar, and photos that open large when clicked
export default function PagePolish() {
  const bar = useRef<HTMLSpanElement>(null);
  const [photo, setPhoto] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const page = document.documentElement;
      const total = page.scrollHeight - page.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${total > 0 ? page.scrollTop / total : 0})`;
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const img = target.closest("main figure")?.querySelector("img");
      if (img) setPhoto({ src: img.currentSrc || img.src, alt: img.alt });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhoto(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <span ref={bar} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#c9962c] via-[#ffe98a] to-[#c9962c]" aria-hidden="true" />
      {photo && (
        <div role="dialog" aria-modal="true" aria-label={photo.alt} onClick={() => setPhoto(null)} className="prem-lightbox fixed inset-0 z-[80] flex flex-col items-center justify-center gap-3 bg-[#0c1236]/90 p-4 backdrop-blur-sm">
          <button type="button" onClick={() => setPhoto(null)} aria-label="Close photo" className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#14183a]">
            <X size={20} aria-hidden="true" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} className="max-h-[80vh] w-auto max-w-[min(92vw,1000px)] rounded-2xl ring-2 ring-[#e8b531] object-contain" />
          <p className="max-w-2xl text-center text-sm text-white/90">{photo.alt}</p>
        </div>
      )}
    </>
  );
}
