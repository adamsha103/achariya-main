// Small gold four-point stars that twinkle in turn
const SPOTS = [
  { x: "8%", y: "18%", d: 0, s: 14 },
  { x: "22%", y: "70%", d: 1.1, s: 10 },
  { x: "48%", y: "8%", d: 2.2, s: 12 },
  { x: "76%", y: "22%", d: 0.6, s: 16 },
  { x: "90%", y: "64%", d: 1.7, s: 11 },
  { x: "64%", y: "88%", d: 2.6, s: 9 },
];

export default function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {SPOTS.map((p) => (
        <svg key={`${p.x}${p.y}`} viewBox="-10 -10 20 20" className="aw-twinkle absolute" style={{ left: p.x, top: p.y, width: p.s, height: p.s, animationDelay: `${p.d}s` }}>
          <path d="M0-10Q0 0 10 0 0 0 0 10 0 0-10 0 0 0 0-10Z" fill="#e8b531" />
        </svg>
      ))}
    </div>
  );
}
