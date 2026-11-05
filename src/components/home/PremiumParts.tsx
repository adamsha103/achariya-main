import type { LucideIcon } from "lucide-react";

// Shared look for the premium home page cards; their animations are the .ll-* classes in globals.css
export const GOLD_BORDER = "bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)]";
export const IVORY = "bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_60%,#fdf4e1_100%)]";

// Gold-ringed navy medal holding an icon
export function Medal({
  icon: Icon,
  className,
  iconSize,
  iconClassName,
}: {
  icon: LucideIcon;
  className: string;
  iconSize: number;
  iconClassName?: string;
}) {
  return (
    <span className={`ll-icon block shrink-0 rounded-full p-[2px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-[0_8px_14px_-6px_rgba(120,75,0,0.75)] ${className}`}>
      <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] text-[#f0cf7a] flex items-center justify-center">
        <Icon size={iconSize} strokeWidth={1.8} className={iconClassName} />
      </span>
    </span>
  );
}
