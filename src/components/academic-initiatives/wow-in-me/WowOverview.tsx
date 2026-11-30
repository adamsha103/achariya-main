"use client";

import CardReveal from "@/components/ui/CardReveal";
import Reveal from "@/components/ui/Reveal";
import React from "react";
import Heading from "@/components/ui/Heading";
import Image from "@/components/ui/SmartImage";
import { CheckCircle } from "lucide-react";

const WowOverview = () => {
  return (
    <section className="pt-5 pb-8 lg:pt-6 lg:pb-16 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Content */}
        <Reveal from="left" className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Life Skills Curriculum"
            title="WOW in Me Programme"
            align="left"
          />

          <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            &ldquo;WOW in Me&rdquo; is ACHARIYA&rsquo;s signature life-skills curriculum designed for students from Grades 1 to 12. Developed in collaboration with MiWay Teaching Aids, this structured programme goes far beyond traditional academics to build core capabilities.
          </p>

          <p className="text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            The curriculum is fully embedded into the regular school timetable, ensuring life skills are taught as an integral part of everyday education, rather than as an extra-curricular afterthought.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Character & Value Building</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Critical Thinking Skills</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Financial Literacy training</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Communication Mechanics</span>
            </div>
          </div>
        </Reveal>

        {/* Right Side: Stretched Image */}
        <CardReveal from="right" float={false} delay={0.1} className="lg:col-span-5 relative w-full h-full min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/wow-in-me-programme_na8h1b.webp"
            alt="ACHARIYA students in the WOW in Me programme"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center"
          />
        </CardReveal>
      </div>
    </section>
  );
};

export default WowOverview;
