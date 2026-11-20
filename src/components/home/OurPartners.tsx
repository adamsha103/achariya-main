"use client";

import React from "react";
import Image from "next/image";
import { Briefcase, Users, TrendingUp } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Briefcase, label: "Top Global Brands", tone: "bg-rose-50", iconTone: "text-brand-red" },
  { icon: Users, label: "Diverse Career Opportunities", tone: "bg-amber-50", iconTone: "text-amber-600" },
  { icon: TrendingUp, label: "Industry-Aligned Placements", tone: "bg-purple-50", iconTone: "text-purple-600" },
];

import Logo_Accenture from "@/assets/images/company-logos-trimmed/Accenture.webp";
import Logo_ACIES from "@/assets/images/company-logos-trimmed/ACIES.webp";
import Logo_amazon from "@/assets/images/company-logos-trimmed/amazon.webp";
import Logo_AMI from "@/assets/images/company-logos-trimmed/AMI.webp";
import Logo_Appaswamy_associates from "@/assets/images/company-logos-trimmed/Appaswamy-associates.webp";
import Logo_AVASOFT from "@/assets/images/company-logos-trimmed/AVASOFT.webp";
import Logo_Bhel from "@/assets/images/company-logos-trimmed/Bhel.webp";
import Logo_Capgemini from "@/assets/images/company-logos-trimmed/Capgemini.webp";
import Logo_cognizant from "@/assets/images/company-logos-trimmed/cognizant.webp";
import Logo_cooapps from "@/assets/images/company-logos-trimmed/cooapps.webp";
import Logo_DELL from "@/assets/images/company-logos-trimmed/DELL.webp";
import Logo_DLF from "@/assets/images/company-logos-trimmed/DLF.webp";
import Logo_EMD from "@/assets/images/company-logos-trimmed/EMD.webp";
import Logo_Fastenex from "@/assets/images/company-logos-trimmed/Fastenex.webp";
import Logo_GESTAMPS_1 from "@/assets/images/company-logos-trimmed/GESTAMPS-1.webp";
import Logo_Havells from "@/assets/images/company-logos-trimmed/Havells.webp";
import Logo_HCCB from "@/assets/images/company-logos-trimmed/HCCB.webp";
import Logo_HCL from "@/assets/images/company-logos-trimmed/HCL.webp";
import Logo_Hexaware from "@/assets/images/company-logos-trimmed/Hexaware.webp";
import Logo_IBM from "@/assets/images/company-logos-trimmed/IBM.webp";
import Logo_Infosys from "@/assets/images/company-logos-trimmed/Infosys.webp";
import Logo_integra from "@/assets/images/company-logos-trimmed/integra.webp";
import Logo_Jaypee from "@/assets/images/company-logos-trimmed/Jaypee.webp";
import Logo_JBM from "@/assets/images/company-logos-trimmed/JBM.webp";
import Logo_jenomaran from "@/assets/images/company-logos-trimmed/jenomaran.webp";
import Logo_kumaran_systems from "@/assets/images/company-logos-trimmed/kumaran-systems.webp";
import Logo_Learny from "@/assets/images/company-logos-trimmed/Learny.webp";
import Logo_Lenovo from "@/assets/images/company-logos-trimmed/Lenovo.webp";
import Logo_Leo_Royal_Logo from "@/assets/images/company-logos-trimmed/Leo_Royal_Logo.webp";
import Logo_LI_CREATIVE from "@/assets/images/company-logos-trimmed/LI-CREATIVE.webp";
import Logo_LT from "@/assets/images/company-logos-trimmed/LT.webp";
import Logo_Microsoft from "@/assets/images/company-logos-trimmed/Microsoft.webp";
import Logo_mitsogo from "@/assets/images/company-logos-trimmed/mitsogo.webp";
import Logo_Mitsuba from "@/assets/images/company-logos-trimmed/Mitsuba.webp";
import Logo_movate from "@/assets/images/company-logos-trimmed/movate.webp";
import Logo_mphasis from "@/assets/images/company-logos-trimmed/mphasis.webp";
import Logo_neeyamo from "@/assets/images/company-logos-trimmed/neeyamo.webp";
import Logo_Omega_health_care from "@/assets/images/company-logos-trimmed/Omega-health-care.webp";
import Logo_Orange from "@/assets/images/company-logos-trimmed/Orange.webp";
import Logo_palle_technologies from "@/assets/images/company-logos-trimmed/palle-technologies.webp";
import Logo_Prime_estimators from "@/assets/images/company-logos-trimmed/Prime-estimators.webp";
import Logo_prometheon from "@/assets/images/company-logos-trimmed/prometheon.webp";
import Logo_Pyung_hwa from "@/assets/images/company-logos-trimmed/Pyung-hwa.webp";
import Logo_qspider from "@/assets/images/company-logos-trimmed/qspider.webp";
import Logo_renault_nissan from "@/assets/images/company-logos-trimmed/renault-nissan.webp";
import Logo_sakthi_auto_component from "@/assets/images/company-logos-trimmed/sakthi-auto-component.webp";
import Logo_shiash from "@/assets/images/company-logos-trimmed/shiash.webp";
import Logo_sight_spectrum from "@/assets/images/company-logos-trimmed/sight-spectrum.webp";
import Logo_SIVA_WIND_TURBINES_INDIA from "@/assets/images/company-logos-trimmed/SIVA-WIND-TURBINES-INDIA.webp";
import Logo_SMC from "@/assets/images/company-logos-trimmed/SMC.webp";
import Logo_sodecia from "@/assets/images/company-logos-trimmed/sodecia.webp";
import Logo_SPI_GLOBAL from "@/assets/images/company-logos-trimmed/SPI-GLOBAL.webp";
import Logo_sri_sai_power from "@/assets/images/company-logos-trimmed/sri-sai-power.webp";
import Logo_sriram_finance from "@/assets/images/company-logos-trimmed/sriram-finance.webp";
import Logo_Supreme from "@/assets/images/company-logos-trimmed/Supreme.webp";
import Logo_sutherland from "@/assets/images/company-logos-trimmed/sutherland.webp";
import Logo_SYSBIS from "@/assets/images/company-logos-trimmed/SYSBIS.webp";
import Logo_TCS from "@/assets/images/company-logos-trimmed/TCS.webp";
import Logo_ushafire from "@/assets/images/company-logos-trimmed/ushafire.webp";
import Logo_WABCO from "@/assets/images/company-logos-trimmed/WABCO.webp";
import Logo_wipro from "@/assets/images/company-logos-trimmed/wipro.webp";
import Logo_zcts from "@/assets/images/company-logos-trimmed/zcts.webp";
import Logo_zynofus from "@/assets/images/company-logos-trimmed/zynofus.webp";

const partners = [
  { name: "Accenture", logo: Logo_Accenture },
  { name: "ACIES", logo: Logo_ACIES },
  { name: "amazon", logo: Logo_amazon },
  { name: "AMI", logo: Logo_AMI },
  { name: "Appaswamy associates", logo: Logo_Appaswamy_associates },
  { name: "AVASOFT", logo: Logo_AVASOFT },
  { name: "Bhel", logo: Logo_Bhel },
  { name: "Capgemini", logo: Logo_Capgemini },
  { name: "cognizant", logo: Logo_cognizant },
  { name: "cooapps", logo: Logo_cooapps },
  { name: "DELL", logo: Logo_DELL },
  { name: "DLF", logo: Logo_DLF },
  { name: "EMD", logo: Logo_EMD },
  { name: "Fastenex", logo: Logo_Fastenex },
  { name: "GESTAMPS 1", logo: Logo_GESTAMPS_1 },
  { name: "Havells", logo: Logo_Havells },
  { name: "HCCB", logo: Logo_HCCB },
  { name: "HCL", logo: Logo_HCL },
  { name: "Hexaware", logo: Logo_Hexaware },
  { name: "IBM", logo: Logo_IBM },
  { name: "Infosys", logo: Logo_Infosys },
  { name: "integra", logo: Logo_integra },
  { name: "Jaypee", logo: Logo_Jaypee },
  { name: "JBM", logo: Logo_JBM },
  { name: "jenomaran", logo: Logo_jenomaran },
  { name: "kumaran systems", logo: Logo_kumaran_systems },
  { name: "Learny", logo: Logo_Learny },
  { name: "Lenovo", logo: Logo_Lenovo },
  { name: "Leo Royal Logo", logo: Logo_Leo_Royal_Logo },
  { name: "LI CREATIVE", logo: Logo_LI_CREATIVE },
  { name: "LT", logo: Logo_LT },
  { name: "Microsoft", logo: Logo_Microsoft },
  { name: "mitsogo", logo: Logo_mitsogo },
  { name: "Mitsuba", logo: Logo_Mitsuba },
  { name: "movate", logo: Logo_movate },
  { name: "mphasis", logo: Logo_mphasis },
  { name: "neeyamo", logo: Logo_neeyamo },
  { name: "Omega health care", logo: Logo_Omega_health_care },
  { name: "Orange", logo: Logo_Orange },
  { name: "palle technologies", logo: Logo_palle_technologies },
  { name: "Prime estimators", logo: Logo_Prime_estimators },
  { name: "prometheon", logo: Logo_prometheon },
  { name: "Pyung hwa", logo: Logo_Pyung_hwa },
  { name: "qspider", logo: Logo_qspider },
  { name: "renault nissan", logo: Logo_renault_nissan },
  { name: "sakthi auto component", logo: Logo_sakthi_auto_component },
  { name: "shiash", logo: Logo_shiash },
  { name: "sight spectrum", logo: Logo_sight_spectrum },
  { name: "SIVA WIND TURBINES INDIA", logo: Logo_SIVA_WIND_TURBINES_INDIA },
  { name: "SMC", logo: Logo_SMC },
  { name: "sodecia", logo: Logo_sodecia },
  { name: "SPI GLOBAL", logo: Logo_SPI_GLOBAL },
  { name: "sri sai power", logo: Logo_sri_sai_power },
  { name: "sriram finance", logo: Logo_sriram_finance },
  { name: "Supreme", logo: Logo_Supreme },
  { name: "sutherland", logo: Logo_sutherland },
  { name: "SYSBIS", logo: Logo_SYSBIS },
  { name: "TCS", logo: Logo_TCS },
  { name: "ushafire", logo: Logo_ushafire },
  { name: "WABCO", logo: Logo_WABCO },
  { name: "wipro", logo: Logo_wipro },
  { name: "zcts", logo: Logo_zcts },
  { name: "zynofus", logo: Logo_zynofus },
];

export default function OurPartners() {
  return (
    <section id="our-partners" className="pt-5 pb-8 md:pt-6 md:pb-16 bg-transparent scroll-mt-20 overflow-hidden">
      <div className="site-container">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
          <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Global Collaborations</span>
          <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
        </div>
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2.5 sm:mt-3 font-heading font-black uppercase min-[400px]:text-3xl tracking-tight text-[#14183a]">
          Our Placement <span className="text-brand-red">Partners</span>
        </h2>
        <p className="mt-2.5 sm:mt-4 max-w-3xl mx-auto text-[13.5px] sm:text-base text-slate-700">
          ACHARIYA is proud to be associated with leading global organisations &ndash; opening world class career pathways of choice and abundance for our graduates.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {HIGHLIGHTS.map((h) => (
            <span key={h.label} className={"inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-bold text-[#14183a] " + h.tone}>
              <h.icon size={20} className={h.iconTone} />
              {h.label}
            </span>
          ))}
        </div>
      </div>
      </div>
      
      {/* Two rows of logos scrolling in opposite directions; pause on hover */}
      <div className="mt-10 space-y-4">
        {[partners.slice(0, Math.ceil(partners.length / 2)), partners.slice(Math.ceil(partners.length / 2))].map((row, r) => (
          <div key={r} className="eg-row overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className={"eg-track flex w-max gap-4 md:gap-6 " + (r % 2 ? "eg-right" : "eg-left")} style={{ animationDuration: "200s" }}>
              {[...row, ...row].map((partner, k) => (
                <div
                  key={k}
                  aria-hidden={k >= row.length}
                  className="group shrink-0 w-40 sm:w-52 h-20 sm:h-24 bg-white border border-brand-dark/5 rounded-2xl px-5 py-4 overflow-hidden flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg hover:border-brand-red/30 transition-all duration-300"
                  title={partner.name}
                >
                  <Image
                    src={partner.logo}
                    alt={k < row.length ? partner.name : ""}
                    sizes="(min-width: 640px) 220px, 170px"
                    className="max-w-full max-h-full w-auto h-auto object-contain filter grayscale-[60%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
