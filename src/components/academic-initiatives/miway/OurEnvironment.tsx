import CardReveal from "@/components/ui/CardReveal";
import React from 'react';
import Heading from '@/components/ui/Heading';

const OurEnvironment = () => {
  return (
    <section className="pt-5 pb-8 lg:pt-6 lg:pb-16 container mx-auto px-6">
      <div className="mb-12">
        <Heading
          smallTag="Our Environment"
          title="Inside Our Learning Environment"
          subtitle="Discover how curiosity, creativity, and collaboration come together every day."
          align="center"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
        {[
          "AQM4_UlADd680PDzoQxhbJ7azYnFdnCCNH1NRRBvQTeqwdc2tcavrsxCKDNjnbAsC9GuUyQfX2Ya0ReuywNuMlShW_NJNLutMp5fQBg_ikol1r",
          "AQPy0cDduwcpUjpskXZKfSLLBhrHqnVcuj_qSR7E5-WNT5xbZ_B-phmNoE-j-IhxeGInLoZGvWwkjsjStqnTuLMOdMZgfCflBROCzZE_lyvy98",
          "AQNlWDCzelkaijFObe2feJC3gVLJADfnDXDv7NOIr54qMCUNn8rvnNcUDn1vBFNmDxk5q2vlazEK16kiYAn74PaAJtxNH8mR4iGbX4M_s5osz9",
        ].map((publicId, index) => (
          <CardReveal
            key={index}
            float={false}
            delay={index * 0.15}
            className="rounded-2xl border-[1.5px] border-[#e8b531]/70 shadow-[0_0_18px_rgba(240,191,60,0.18)] overflow-hidden bg-brand-dark/95 shadow-md hover:shadow-xl hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 w-full mx-auto group"
          >
            <div className="relative w-full aspect-[9/16] overflow-hidden bg-black">
              <iframe
                src={`https://player.cloudinary.com/embed/?cloud_name=dn743e2bt&public_id=${publicId}`}
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </CardReveal>
        ))}
      </div>
    </section>
  );
};

export default OurEnvironment;