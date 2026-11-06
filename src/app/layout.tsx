import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import FloatingButtons from "@/components/ui/FloatingButtons";
import FloatingSocials from "@/components/ui/FloatingSocials";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollReveal from "@/components/home/ScrollReveal";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, organizationSchema } from "@/lib/seo";
import siteBg from "@/assets/images/campus/AASC-Build-2.webp";
import logo from "@/assets/images/achariya-logos/Achariya-Logo-01.webp";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const museo = localFont({
  variable: "--font-museo",
  src: [
    {
      path: "./fonts/MUSEO500-REGULAR.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Museo700-Regular.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/MUSEO900-REGULAR.otf",
      weight: "900",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "ACHARIYA World Class Education | Admissions Open 2026-27",
  description:
    "ACHARIYA World Class Education - Pre-Mont to Grade 12. Admissions open for the academic year 2026-27. Empowering Minds... Enriching Lives.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${museo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <JsonLd data={organizationSchema(logo.src)} />
        {/* Faint campus-building overlay across the whole site (fixed, never blocks clicks) */}
                  <div
            aria-hidden="true"
            className="site-bg-overlay"
            style={{ backgroundImage: `url(${siteBg.src})` }}
          />
        <Navbar />
        {children}
        <Footer />
        <FloatingButtons />
        <FloatingSocials />
        <CursorGlow />
        {/* Headings, text, cards and gold dividers animate in as they scroll into view */}
        <ScrollReveal />
      </body>
    </html>
  );
}
