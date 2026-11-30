"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AboutHero from "@/components/about/AboutHero";
import { bannerFor } from "@/data/pageBanners";
import { assetImg } from "@/data/assetImages";

const defaultBanner = assetImg("campus/TT-Building.webp");

// Page banner in the About page style (navy left with the title, the page's own photo on the right,
// maroon and gold wave, breadcrumb below). The photo and breadcrumb come from the page address.
export default function PremiumHero({ title, subtitle, label = "ACHARIYA", decor, photoClassName }: { title: string; subtitle?: string; label?: string; decor?: ReactNode; photoClassName?: string }) {
  const pathname = usePathname();
  const banner = bannerFor(pathname);
  const parts = pathname.split("/").filter(Boolean);
  const nice = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  // "/help-desk" has no page of its own any more (only Academic Rules under it), so it is left out of the trail
  const trail = parts.slice(0, -1).map((part, i) => ({ label: nice(part), href: `/${parts.slice(0, i + 1).join("/")}` })).filter((t) => t.href !== "/help-desk");

  return (
    <AboutHero
      label={label}
      title={title}
      subtitle={subtitle ?? ""}
      trail={trail}
      current={title}
      photo={banner?.photo || defaultBanner}
      photoPosition={banner?.photoPosition || "object-center"}
      decor={decor}
      photoClassName={photoClassName}
    />
  );
}
