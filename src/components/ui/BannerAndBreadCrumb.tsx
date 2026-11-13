"use client";

import { usePathname } from "next/navigation";
import type { StaticImageData } from "next/image";
import defaultBanner from "@/assets/images/campus/TT-Building.webp";
import AboutHero from "@/components/about/AboutHero";
import { bannerFor } from "@/data/pageBanners";

// Page banner in the About page style, with this page's own photo and a breadcrumb built from the address.
// A photo passed in (such as a festival's own) wins, then this page's banner, then the campus building.
export default function BannerAndBreadCrumb({ title = "Page Title", img }: { title?: string; img?: StaticImageData | string }) {
  const pathname = usePathname();
  const banner = bannerFor(pathname);
  const parts = pathname.split("/").filter(Boolean);
  const nice = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const trail = parts.slice(0, -1).map((part, i) => ({ label: nice(part), href: `/${parts.slice(0, i + 1).join("/")}` }));
  const cleanTitle = title.trim();

  return (
    <AboutHero
      label="ACHARIYA"
      title={cleanTitle}
      subtitle=""
      trail={trail}
      current={cleanTitle}
      photo={img || banner?.photo || defaultBanner}
      photoPosition={img ? "object-center" : banner?.photoPosition || "object-center"}
    />
  );
}
