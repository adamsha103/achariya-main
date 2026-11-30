"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "@/components/ui/SmartImage";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { Rocket, Target, Lightbulb } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const incubationImg = assetImg("students/Why-achariya.webp");

const JaihoIncubation = () => {
  const steps = [
    {
      title: "Startup Ideation",
      icon: Lightbulb,
      desc: "Nurturing raw ideas into structured business hypotheses.",
      bgColor: "bg-[#14183a]",
    },
    {
      title: "Pitching Models",
      icon: Target,
      desc: "Creating business pitches to present to investors and mentors.",
      bgColor: "bg-[#98141a]",
    },
    {
      title: "Incubation Support",
      icon: Rocket,
      desc: "Leveraging workspace, resources, and mentoring for real execution.",
      bgColor: "bg-[#b57f12]",
    },
  ];

  return (
    <section className="py-8 lg:py-12 site-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
        {/* Left Side: Stretched Image */}
        <div className="relative w-full h-full lg:col-span-6 min-h-[300px] lg:min-h-full rounded-3xl overflow-hidden ring-[5px] ring-[#d4a437] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
          <Image
            src={incubationImg}
            alt="Startup Incubation Support"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right Side: Content */}
        <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
          <SectionHeading label="Incubation & Innovation" align="left">Startup Incubation Support</SectionHeading>

          <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            We provide our students with robust workspace support, mentoring resources, and pitching programmes to foster a true startup ecosystem. Here is how we guide each step:
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="relative p-5 flex flex-row items-start gap-4 rounded-xl ring-1 ring-[#ecdfc6] bg-white shadow-sm hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 overflow-hidden">
                  <div className={`w-10 h-10 rounded-full ${step.bgColor} text-white flex items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
                    <step.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-base font-heading font-bold text-brand-dark dark:text-brand-light mb-1 uppercase tracking-wide">
                      {step.title}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/70 font-sans font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JaihoIncubation;
