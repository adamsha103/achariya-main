import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { assetImg } from "@/data/assetImages";

const Logo_ASM = assetImg("brand-logos/ASM.webp");
const Logo_ABSM = assetImg("brand-logos/ABSM.webp");
const Logo_SSV = assetImg("brand-logos/SSV.webp");
const Logo_Aklavya = assetImg("brand-logos/Aklavya.webp");
const Logo_ACET = assetImg("brand-logos/ACET.webp");
const Logo_AASC = assetImg("brand-logos/AASC.webp");
const Logo_ACCHM = assetImg("brand-logos/ACHM.webp");


const brands: { name: string; logo: ReturnType<typeof assetImg>; href: string; imgClass?: string }[] = [
  { name: "ACHARIYA Siksha Mandir", logo: Logo_ASM, href: "https://asm.edu.in/" },
  { name: "ACHARIYA Bala Siksha Mandir", logo: Logo_ABSM, href: "https://absm.edu.in/" },
  { name: "ACHARIYA SSV", logo: Logo_SSV, href: "https://ssv.edu.in/" },
  { name: "Aklavya International School", logo: Logo_Aklavya, href: "https://aklavya.in/", imgClass: "-translate-y-2 sm:-translate-y-2.5" },
  { name: "ACHARIYA College of Engineering Technology", logo: Logo_ACET, href: "https://acet.edu.in/" },
  { name: "ACHARIYA Arts and Science College", logo: Logo_AASC, href: "https://aasc.edu.in/" },
  { name: "ACHARIYA College of Catering and Hotel Management", logo: Logo_ACCHM, href: "https://asthm.edu.in/" },
];

export default function BrandLogos() {
  return (
    <section aria-label="ACHARIYA schools and colleges" className="relative bg-[#ececec] py-8 lg:py-8 overflow-hidden">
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
                className={`max-w-full max-h-full w-auto h-auto object-contain ${brand.imgClass ?? ""}`}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
