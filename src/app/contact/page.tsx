import Contact from "@/components/contact/Contact";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";

export const metadata = {
  title: "Contact Us | ACHARIYA Group of Institutions",
  description:
    "Get in touch with ACHARIYA Group of Institutions. Submit admission enquiries, locate our campuses, or speak to our toll-free helpline.",
};

export default function ContactPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <AboutHero {...PAGE_BANNERS["/contact"]} label="Connect" title="Contact Us" subtitle="Admissions 2027–28" current="Contact Us" />
      <Contact />
    </main>
  );
}
