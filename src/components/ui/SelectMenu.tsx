"use client";

import { useEffect, useId, useMemo, useRef, useState, type ElementType, type KeyboardEvent } from "react";
import { Check } from "lucide-react";

export type SelectOption = { value: string; label: string };

// A dropdown drawn by the page (not the browser), so its list matches the box on every device: same width and font,
// scrolls inside a fixed height, and long names wrap instead of being cut off. It opens below the box, or above it when
// there is more room there (for example near the bottom of a popup).
// Keyboard: arrows, Home/End, Enter/Space, Escape, Tab, and typing a letter to jump.
// placeholder: the first, empty choice ("All Cities", "Select Campus"); shown in grey in the box when nothing is chosen,
// unless mutedPlaceholder is false (when it is a real choice, like "All Cities").
export default function SelectMenu({
  value,
  onChange,
  options,
  placeholder,
  icon: Icon,
  disabled,
  labelId,
  triggerClassName = "",
  mutedPlaceholder = true,
  wrap = false,
}: {
  value: string;
  onChange: (v: string) => void;
  options: (SelectOption | string)[];
  placeholder: string;
  icon?: ElementType;
  disabled?: boolean;
  // id of the visible label element, for screen readers
  labelId?: string;
  // size and look of the box (height, text size, border); the list follows the same text size
  triggerClassName?: string;
  mutedPlaceholder?: boolean;
  // Let a long choice wrap onto a second line in the box instead of being cut off (give the box a min height, not a height)
  wrap?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [upward, setUpward] = useState(false);
  // The list's height limit: up to 256px, less when the room on the chosen side is smaller
  const [maxH, setMaxH] = useState(256);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();
  const items = useMemo(
    () => [{ value: "", label: placeholder }, ...options.map((o) => (typeof o === "string" ? { value: o, label: o } : o))],
    [placeholder, options],
  );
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

  const openList = () => {
    // Room below the box, inside the nearest scrolling area (a popup) or the window
    const box = rootRef.current?.getBoundingClientRect();
    let scroller = rootRef.current?.parentElement ?? null;
    while (scroller && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement;
    const area = scroller?.getBoundingClientRect() ?? { top: 0, bottom: window.innerHeight };
    if (box) {
      const below = Math.min(area.bottom, window.innerHeight) - box.bottom;
      const above = box.top - Math.max(area.top, 0);
      const up = below < 270 && above > below;
      setUpward(up);
      // Shrink the list to the room available (keeping at least 140px, about four choices), so it is never clipped
      setMaxH(Math.max(140, Math.min(256, (up ? above : below) - 14)));
    }
    setActive(selectedIndex);
    setOpen(true);
  };
  const choose = (i: number) => { onChange(items[i].value); setOpen(false); };

  const onKeyDown = (e: KeyboardEvent) => {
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
      const hit = [...items.slice(from), ...items.slice(0, from)].findIndex((it) => it.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit >= 0) setActive((from + hit) % items.length);
    }
  };

  return (
    <div ref={rootRef} className="relative min-w-0">
      {Icon && <Icon size={16} className="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-brand-red" aria-hidden="true" />}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={labelId}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`w-full flex items-center rounded-xl border bg-white ${Icon ? "pl-9 sm:pl-10" : "pl-3.5"} pr-9 text-left outline-none transition hover:border-brand-red/40 focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 disabled:opacity-50 disabled:cursor-not-allowed ${open ? "border-brand-red ring-2 ring-brand-red/20" : "border-slate-200"} ${triggerClassName}`}
      >
        <span className={`${wrap ? "line-clamp-2 break-words py-1" : "truncate"} ${selectedIndex === 0 && mutedPlaceholder ? "text-slate-500" : "text-[#14183a]"}`}>{items[selectedIndex].label}</span>
      </button>
      <svg className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={labelId}
          style={{ maxHeight: maxH }}
          className={`absolute left-0 right-0 z-50 overflow-y-auto overscroll-contain rounded-xl border border-[#e6cf9a] bg-white py-1.5 shadow-[0_22px_40px_-18px_rgba(20,24,58,0.55)] [scrollbar-width:thin] [scrollbar-color:#d9a21b_transparent] ${upward ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]"}`}
        >
          {items.map((it, i) => (
            <li
              key={it.value || "__empty"}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={i === selectedIndex}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`mx-1.5 flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] sm:text-sm leading-snug cursor-pointer select-none transition-colors ${i === active ? "bg-[#fbeed3] text-[#98141a]" : i === 0 && mutedPlaceholder ? "text-slate-500" : "text-slate-700"} ${i === selectedIndex ? "font-bold" : "font-medium"}`}
            >
              <span>{it.label}</span>
              {i === selectedIndex && <Check size={15} className="shrink-0 text-brand-red" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
