import { SideSparks } from "@/components/about/SideAnimation";

// Side decoration for the empty margins either side of the page content (wide screens only), as on the
// Colleges page: a dotted gold line with a light running down it, and gold sparks rising.
// The parent section must be `relative overflow-hidden`.
export default function SideRails({ dark = false }: { dark?: boolean }) {
  return (
    <>
      {[false, true].map((flip) => (
        <div
          key={String(flip)}
          className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`}
          aria-hidden="true"
        >
          <span className={`absolute top-0 bottom-0 left-[46%] w-px bg-[repeating-linear-gradient(180deg,#d4a437_0_4px,transparent_4px_12px)] ${dark ? "opacity-70" : "opacity-50"}`}>
            <span className="he-runner absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#e8b531] shadow-[0_0_10px_3px_rgba(232,181,49,0.6)]" style={{ animationDelay: flip ? "-4s" : "0s" }} />
          </span>
          <SideSparks rise={900} pace={1.6} stars={false} />
        </div>
      ))}
    </>
  );
}
