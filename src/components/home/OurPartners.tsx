"use client";

import React from "react";
import Image from "@/components/ui/SmartImage";
import { Briefcase, Users, TrendingUp } from "lucide-react";
import { assetImg } from "@/data/assetImages";

const Logo_Accenture = assetImg("company-logos-trimmed/Accenture.webp");
const Logo_ACIES = assetImg("company-logos-trimmed/ACIES.webp");
const Logo_amazon = assetImg("company-logos-trimmed/amazon.webp");
const Logo_AMI = assetImg("company-logos-trimmed/AMI.webp");
const Logo_Appaswamy_associates = assetImg("company-logos-trimmed/Appaswamy-associates.webp");
const Logo_AVASOFT = assetImg("company-logos-trimmed/AVASOFT.webp");
const Logo_Bhel = assetImg("company-logos-trimmed/Bhel.webp");
const Logo_Capgemini = assetImg("company-logos-trimmed/Capgemini.webp");
const Logo_cognizant = assetImg("company-logos-trimmed/cognizant.webp");
const Logo_cooapps = assetImg("company-logos-trimmed/cooapps.webp");
const Logo_DELL = assetImg("company-logos-trimmed/DELL.webp");
const Logo_DLF = assetImg("company-logos-trimmed/DLF.webp");
const Logo_EMD = assetImg("company-logos-trimmed/EMD.webp");
const Logo_Fastenex = assetImg("company-logos-trimmed/Fastenex.webp");
const Logo_GESTAMPS_1 = assetImg("company-logos-trimmed/GESTAMPS-1.webp");
const Logo_Havells = assetImg("company-logos-trimmed/Havells.webp");
const Logo_HCCB = assetImg("company-logos-trimmed/HCCB.webp");
const Logo_HCL = assetImg("company-logos-trimmed/HCL.webp");
const Logo_Hexaware = assetImg("company-logos-trimmed/Hexaware.webp");
const Logo_IBM = assetImg("company-logos-trimmed/IBM.webp");
const Logo_Infosys = assetImg("company-logos-trimmed/Infosys.webp");
const Logo_integra = assetImg("company-logos-trimmed/integra.webp");
const Logo_Jaypee = assetImg("company-logos-trimmed/Jaypee.webp");
const Logo_JBM = assetImg("company-logos-trimmed/JBM.webp");
const Logo_jenomaran = assetImg("company-logos-trimmed/jenomaran.webp");
const Logo_kumaran_systems = assetImg("company-logos-trimmed/kumaran-systems.webp");
const Logo_Learny = assetImg("company-logos-trimmed/Learny.webp");
const Logo_Lenovo = assetImg("company-logos-trimmed/Lenovo.webp");
const Logo_Leo_Royal_Logo = assetImg("company-logos-trimmed/Leo_Royal_Logo.webp");
const Logo_LI_CREATIVE = assetImg("company-logos-trimmed/LI-CREATIVE.webp");
const Logo_LT = assetImg("company-logos-trimmed/LT.webp");
const Logo_Microsoft = assetImg("company-logos-trimmed/Microsoft.webp");
const Logo_mitsogo = assetImg("company-logos-trimmed/mitsogo.webp");
const Logo_Mitsuba = assetImg("company-logos-trimmed/Mitsuba.webp");
const Logo_movate = assetImg("company-logos-trimmed/movate.webp");
const Logo_mphasis = assetImg("company-logos-trimmed/mphasis.webp");
const Logo_neeyamo = assetImg("company-logos-trimmed/neeyamo.webp");
const Logo_Omega_health_care = assetImg("company-logos-trimmed/Omega-health-care.webp");
const Logo_Orange = assetImg("company-logos-trimmed/Orange.webp");
const Logo_palle_technologies = assetImg("company-logos-trimmed/palle-technologies.webp");
const Logo_Prime_estimators = assetImg("company-logos-trimmed/Prime-estimators.webp");
const Logo_prometheon = assetImg("company-logos-trimmed/prometheon.webp");
const Logo_Pyung_hwa = assetImg("company-logos-trimmed/Pyung-hwa.webp");
const Logo_qspider = assetImg("company-logos-trimmed/qspider.webp");
const Logo_renault_nissan = assetImg("company-logos-trimmed/renault-nissan.webp");
const Logo_sakthi_auto_component = assetImg("company-logos-trimmed/sakthi-auto-component.webp");
const Logo_shiash = assetImg("company-logos-trimmed/shiash.webp");
const Logo_sight_spectrum = assetImg("company-logos-trimmed/sight-spectrum.webp");
const Logo_SIVA_WIND_TURBINES_INDIA = assetImg("company-logos-trimmed/SIVA-WIND-TURBINES-INDIA.webp");
const Logo_SMC = assetImg("company-logos-trimmed/SMC.webp");
const Logo_sodecia = assetImg("company-logos-trimmed/sodecia.webp");
const Logo_SPI_GLOBAL = assetImg("company-logos-trimmed/SPI-GLOBAL.webp");
const Logo_sri_sai_power = assetImg("company-logos-trimmed/sri-sai-power.webp");
const Logo_sriram_finance = assetImg("company-logos-trimmed/sriram-finance.webp");
const Logo_Supreme = assetImg("company-logos-trimmed/Supreme.webp");
const Logo_sutherland = assetImg("company-logos-trimmed/sutherland.webp");
const Logo_SYSBIS = assetImg("company-logos-trimmed/SYSBIS.webp");
const Logo_TCS = assetImg("company-logos-trimmed/TCS.webp");
const Logo_ushafire = assetImg("company-logos-trimmed/ushafire.webp");
const Logo_WABCO = assetImg("company-logos-trimmed/WABCO.webp");
const Logo_wipro = assetImg("company-logos-trimmed/wipro.webp");
const Logo_zcts = assetImg("company-logos-trimmed/zcts.webp");
const Logo_zynofus = assetImg("company-logos-trimmed/zynofus.webp");

const HIGHLIGHTS = [
  { icon: Briefcase, label: "Top Global Brands", tone: "bg-rose-50", iconTone: "text-brand-red" },
  { icon: Users, label: "Diverse Career Opportunities", tone: "bg-amber-50", iconTone: "text-amber-600" },
  { icon: TrendingUp, label: "Industry-Aligned Placements", tone: "bg-purple-50", iconTone: "text-purple-600" },
];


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
    <section id="our-partners" className="pt-5 pb-8 lg:pt-6 lg:pb-16 bg-transparent scroll-mt-20 overflow-hidden">
      <div className="site-container">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
          <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Global Collaborations</span>
          <span className="h-[2px] w-10 sm:w-16 rounded-full bg-brand-red" />
        </div>
        <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2.5 sm:mt-3 font-bold min-[400px]:text-3xl tracking-tight text-[#14183a]">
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
      <div className="mt-8 lg:mt-10 space-y-4">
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
