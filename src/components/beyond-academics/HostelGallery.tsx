"use client";

import React, { useState } from "react";
import Image from "@/components/ui/SmartImage";
import Heading from "../ui/Heading";
import { Award } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const sports1 = assetImg("sports/sports-1.webp");
const sports2 = assetImg("sports/sports-2.webp");
const sports3 = assetImg("sports/sports-3.webp");
const sports4 = assetImg("sports/sports-4.webp");
const sports5 = assetImg("sports/sports-5.webp");
const sports6 = assetImg("sports/sports-6.webp");
const sports7 = assetImg("sports/sports-7.webp");
const sports8 = assetImg("sports/sports-8.webp");
const sports9 = assetImg("sports/sports-9.webp");
const sports10 = assetImg("sports/sports-10.webp");
const sports11 = assetImg("sports/sports-11.webp");
const sports12 = assetImg("sports/sports-12.webp");
const sports13 = assetImg("sports/sports-13.webp");
const sportsMain = assetImg("sports/Sports.webp");
const hp3 = assetImg("sports/hp3.webp");

// Import all sports images to assign to hostel gallery for now

const sportsImages = [
  sports1, sports2, sports3, sports4, sports5, sports6, sports7, sports8,
  sports9, sports10, sports11, sports12, sports13, sportsMain, hp3
];

interface GalleryItem {
  id: number;
  name: string;
  title: string;
  category: string;
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    name: "Spacious Dormitories",
    title: "Clean & personal living areas",
    category: "Rooms"
  },
  {
    id: 2,
    name: "Nutritious Dining Hall",
    title: "Healthy vegetarian meals",
    category: "Dining"
  },
  {
    id: 3,
    name: "Study Areas",
    title: "Dedicated guidance schedules",
    category: "Academics"
  },
  {
    id: 4,
    name: "Recreation Rooms",
    title: "Relaxation and digital gaming",
    category: "Recreation"
  },
  {
    id: 5,
    name: "Vibrant Playgrounds",
    title: "Evening athletic spaces",
    category: "Sports"
  },
  {
    id: 6,
    name: "Daily Meditation Zones",
    title: "Focus and evening mindfulness",
    category: "Mindfulness"
  },
  {
    id: 7,
    name: "Secure Hostel Gates",
    title: "24/7 campus surveillance",
    category: "Security"
  },
  {
    id: 8,
    name: "Reading Hubs",
    title: "Magazines, books & reference papers",
    category: "Reading"
  },
  {
    id: 9,
    name: "Table Tennis Area",
    title: "Evening sports activities",
    category: "Sports"
  },
  {
    id: 10,
    name: "Clean Washrooms",
    title: "Hygienic and sanitary spaces",
    category: "Hygiene"
  }
];

// Assign a height class to each card for varied masonry effect — cycles through 4 sizes
const heightClasses = [
  "h-48",   // short
  "h-64",   // medium-short
  "h-80",   // medium-tall
  "h-56",   // medium
];

function getHeightClass(index: number): string {
  const pattern = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 1, 0, 3, 1, 2, 0];
  return heightClasses[pattern[index % pattern.length]];
}

export default function HostelGallery() {
  return (
    <section id="hostel-gallery" className="pt-5 pb-8 lg:pt-6 lg:pb-16 container mx-auto px-6 bg-transparent scroll-mt-20">
      <Heading
        smallTag="Hostel Gallery"
        title="Explore Our Hostel Life"
        align="center"
      />

      {/* True Masonry Grid — CSS columns with variable image heights */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {galleryData.map((item, index) => (
          <div
            key={item.id}
            className="break-inside-avoid mb-4 group relative rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          >
            {/* Image block */}
            <div className={`relative w-full ${getHeightClass(index)} overflow-hidden`}>
              <Image
                src={sportsImages[index % sportsImages.length]}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-in-out">
                {/* Gradient backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />

                {/* Detail content */}
                <div className="relative px-4 pt-8 pb-4 space-y-2">
                  {/* Name */}
                  <h3 className="font-heading font-black text-sm text-white leading-tight uppercase">
                    {item.name}
                  </h3>
                  {/* Title */}
                  <div className="flex items-center gap-1.5 text-[16px] text-brand-light font-bold uppercase tracking-wider font-mono">
                    <Award className="w-6 h-6 flex-shrink-0" />
                    <span>{item.title}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
