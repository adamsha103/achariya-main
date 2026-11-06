"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import defaultBanner from "@/assets/images/campus/TT-Building.webp";
import { pageSerif } from "@/components/about/PageHero";
import { bannerFor } from "@/data/pageBanners";

interface BannerAndBreadCrumbProps {
  title?: string;
  img?: any;
}

const BannerAndBreadCrumb = ({ title = "Page Title", img }: BannerAndBreadCrumbProps) => {
  const pathname = usePathname();

  // A photo passed in (such as a festival's own) wins, then this page's banner
  const banner = bannerFor(pathname);
  const safeImage = img || banner?.photo || defaultBanner;
  const position = img ? "object-center" : banner?.photoPosition || "object-center";

  // Breadcrumb path segments
  const pathnames = pathname.split("/").filter(Boolean);

  return (
    <>
      <section
        className="
          w-full 
          h-[260px] md:h-[320px]
          relative flex items-center justify-center text-white overflow-hidden
         font-sans
        "
      >
        {/* Background Image using Next.js Image component for maximum performance */}
        <div className="absolute inset-0 z-0">
          <Image
            src={safeImage}
            alt=""
            fill
            preload
            sizes="100vw"
            className={`object-cover ${position}`}
          />
        </div>

        {/* Navy wash, as on PageHero */}
        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(20,24,58,0.72)_0%,rgba(20,24,58,0.45)_60%,rgba(20,24,58,0.6)_100%)]" />

        {/* Title Centered */}
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className={`${pageSerif.className} text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wide leading-tight drop-shadow-lg`}>
            {title}
          </h1>
          <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-16 bg-[#d4a437]" />
            <span className="w-2 h-2 rotate-45 bg-[#d4a437]" />
            <span className="h-px w-16 bg-[#d4a437]" />
          </span>
        </div>
      </section>

      {/* Breadcrumbs Bar below the Banner */}
      <div className="w-full bg-brand-light/30 dark:bg-[#121212] border-b border-brand-dark/5 dark:border-white/5 py-4 px-6 md:px-10 font-sans">
        <div className="container px-4 sm:px-6 mx-auto flex flex-wrap items-center gap-1.5 md:gap-2 text-xs md:text-sm font-bold tracking-wide text-brand-dark/65 dark:text-white/60">
          <Link href="/" className="hover:text-brand-red transition-colors duration-150">
            Home
          </Link>

          {pathnames.length > 0 && <span className="text-brand-dark/30 dark:text-white/30">/</span>}

          {pathnames.map((name, index) => {
            const isLast = index === pathnames.length - 1;
            const routePath = "/" + pathnames.slice(0, index + 1).join("/");
            // The address keeps its old spelling so existing links still work
            const label = name === "curriculam" ? "Curriculum" : name.replace(/-/g, " ");

            return isLast ? (
              <span key={name} className="capitalize text-brand-red font-black">
                {label}
              </span>
            ) : (
              <span key={name} className="flex items-center gap-1.5 md:gap-2">
                <Link href={routePath} className="capitalize hover:text-brand-red transition-colors duration-150">
                  {label}
                </Link>
                <span className="text-brand-dark/30 dark:text-white/30">/</span>
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BannerAndBreadCrumb;
