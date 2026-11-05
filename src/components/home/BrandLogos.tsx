import Image from "next/image";
import Link from "next/link";

import Logo_ASM from "@/assets/images/brand-logos/ASM.webp";
import Logo_ABSM from "@/assets/images/brand-logos/ABSM.webp";
import Logo_SSV from "@/assets/images/brand-logos/SSV.webp";
import Logo_Aklavya from "@/assets/images/brand-logos/Aklavya.webp";
import Logo_ACET from "@/assets/images/brand-logos/ACET.webp";
import Logo_AASC from "@/assets/images/brand-logos/AASC.webp";
import Logo_ACCHM from "@/assets/images/brand-logos/ACHM.webp";

const brands = [
  { name: "Achariya Siksha Mandir", logo: Logo_ASM, href: "https://asm.edu.in/" },
  { name: "Achariya Bala Siksha Mandir", logo: Logo_ABSM, href: "https://absm.edu.in/" },
  { name: "Achariya SSV", logo: Logo_SSV, href: "https://ssv.edu.in/" },
  { name: "Aklavya International School", logo: Logo_Aklavya, href: "https://aklavya.in/" },
  { name: "Achariya College of Engineering Technology", logo: Logo_ACET, href: "https://acet.edu.in/" },
  { name: "Achariya Arts and Science College", logo: Logo_AASC, href: "https://aasc.edu.in/" },
  { name: "Achariya College of Catering and Hotel Management", logo: Logo_ACCHM, href: "https://asthm.edu.in/" },
];

export default function BrandLogos() {
  return (
    <section aria-label="Achariya schools and colleges" className="relative bg-[#ececec] py-8 sm:py-10 overflow-hidden">
      <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#fad000,var(--home-red,#98141a),#fad000)]" aria-hidden="true" />
      {/* The set is repeated so the strip stays full on wide screens; pauses on hover */}
      <div className="eg-row overflow-hidden">
        <div className="eg-track eg-left flex w-max items-center [animation-duration:35s]">
          {[...brands, ...brands, ...brands, ...brands].map((brand, k) => (
            <Link
              key={k}
              href={brand.href}
              {...(brand.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              aria-hidden={k >= brands.length}
              tabIndex={k >= brands.length ? -1 : undefined}
              title={brand.name}
              className="shrink-0 w-44 sm:w-56 lg:w-64 h-16 sm:h-20 px-5 sm:px-8 flex items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={brand.logo}
                alt={k < brands.length ? brand.name : ""}
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 160px, 130px"
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
