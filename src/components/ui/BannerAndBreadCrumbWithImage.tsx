"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "@/components/ui/SmartImage";
import { bannerFor } from "@/data/pageBanners";
import { assetImg } from "@/data/assetImages";

const textureBg = assetImg("bg/texture-bg.webp");

interface BannerAndBreadCrumbWithImageProps {
  logoSrc: any;
  bgSrc?: any;
  logoAlt?: string;
}

const BannerAndBreadCrumbWithImage = ({
  logoSrc,
  bgSrc,
  logoAlt = "Logo",
}: BannerAndBreadCrumbWithImageProps) => {
  const pathname = usePathname();
  const banner = bannerFor(pathname);
  const pathnames = pathname.split("/").filter(Boolean);

  return (
    <>
      <section
        className="
          w-full 
          h-[280px] md:h-[370px]
          relative flex items-center justify-center text-white overflow-hidden
          font-sans
        "
      >
        {/* Background Image using Next.js Image component */}
        <div className="absolute inset-0 z-0">
          <Image
            src={bgSrc || banner?.photo || textureBg}
            alt=""
            fill
            preload
            sizes="100vw"
            className={`object-cover ${bgSrc ? "object-center" : banner?.photoPosition || "object-center"}`}
          />
        </div>

        {/* Navy wash, as on PageHero */}
        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(20,24,58,0.72)_0%,rgba(20,24,58,0.45)_60%,rgba(20,24,58,0.6)_100%)]" />

        {/* Logo on a white plaque, so it reads on any photo */}
        <div className="relative z-20 rounded-2xl bg-white/95 ring-2 ring-[#e3b64a] px-6 py-4 flex flex-col items-center justify-center shadow-[0_22px_40px_-20px_rgba(0,0,0,0.8)]">
          <Image
            src={logoSrc}
            alt={logoAlt}
            preload
            className="object-contain max-h-[150px] md:max-h-[220px] w-auto"
          />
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
            const label = name.replace(/-/g, " ");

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

export default BannerAndBreadCrumbWithImage;
