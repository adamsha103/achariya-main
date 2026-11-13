"use client";

import { useEffect, useRef, useState } from "react";

// A glowing bulb pinned to a point in a hero photo. The photo is cropped differently at
// each screen size (object-fit: cover), so the position is worked out from the image itself.
export default function HeroBulbGlow({ alt, x, y, visible }: { alt: string; x: number; y: number; visible: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    const box = ref.current?.closest<HTMLElement>("[data-hero-photo]");
    const img = box?.querySelector<HTMLImageElement>(`img[alt="${alt}"]`);
    if (!box || !img) return;

    // object-position can come back as words ("center", "top") or be missing a value, so read it safely
    const KEYWORDS: Record<string, number> = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 };
    const fraction = (v: string | undefined) => {
      if (!v) return 0.5;
      if (v in KEYWORDS) return KEYWORDS[v];
      const n = parseFloat(v) / 100;
      return Number.isFinite(n) ? n : 0.5;
    };

    const place = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const { width: bw, height: bh } = box.getBoundingClientRect();
      if (!bw || !bh) return;
      const scale = Math.max(bw / img.naturalWidth, bh / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const [vx, vy] = getComputedStyle(img).objectPosition.trim().split(/\s+/);
      const left = (bw - w) * fraction(vx) + w * x;
      const top = (bh - h) * fraction(vy) + h * y;
      // Never hand the browser NaN; keep the last good position instead
      if (Number.isFinite(left) && Number.isFinite(top)) setPos({ left, top });
    };

    place();
    img.addEventListener("load", place);
    const observer = new ResizeObserver(place);
    observer.observe(box);
    return () => {
      img.removeEventListener("load", place);
      observer.disconnect();
    };
  }, [alt, x, y]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`absolute w-0 h-0 transition-opacity duration-700 ${pos && visible ? "opacity-100" : "opacity-0"}`}
      style={pos ? { left: pos.left, top: pos.top } : undefined}
    >
      <span className="hero-bulb-halo absolute -left-[clamp(55px,8vw,110px)] -top-[clamp(55px,8vw,110px)] w-[clamp(110px,16vw,220px)] h-[clamp(110px,16vw,220px)] rounded-full mix-blend-screen bg-[radial-gradient(circle,rgba(255,244,190,0.95)_0%,rgba(255,214,90,0.55)_28%,rgba(255,180,40,0.18)_52%,rgba(255,170,20,0)_70%)]" />
      <span className="hero-bulb-rays absolute -left-[clamp(36px,5vw,70px)] -top-[clamp(36px,5vw,70px)] w-[clamp(72px,10vw,140px)] h-[clamp(72px,10vw,140px)] rounded-full mix-blend-screen bg-[repeating-conic-gradient(rgba(255,240,170,0.55)_0deg_5deg,transparent_5deg_30deg)] [mask-image:radial-gradient(circle,#000_15%,transparent_70%)]" />
      <span className="hero-bulb-core absolute -left-3 -top-3 w-6 h-6 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#fff3b8_45%,rgba(255,220,100,0)_100%)]" />
    </span>
  );
}
