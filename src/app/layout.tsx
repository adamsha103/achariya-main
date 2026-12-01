import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import FloatingButtons from "@/components/ui/FloatingButtons";
import FloatingSocials from "@/components/ui/FloatingSocials";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollReveal from "@/components/home/ScrollReveal";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { pageSerif } from "@/components/about/PageHero";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
  title: "ACHARIYA World Class Education | Admissions Open 2027–28",
  description:
    "ACHARIYA World Class Education - Pre-Mont to Grade 12. Admissions open for the academic year 2027–28. Empowering Minds. Enriching Lives.",
  // Logo icons (WebP), alongside app/favicon.ico for older browsers
  icons: {
    icon: [{ url: "/icons/icon.webp", type: "image/webp", sizes: "192x192" }],
    apple: [{ url: "/icons/apple-icon.webp", type: "image/webp", sizes: "180x180" }],
  },
  verification: {
    google: "9f0ZJSAE-pR8NzyjZfAe6H67W8y5AOFh7ZBs0UXRd1Q",
  },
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
      className={`${poppins.variable} ${museo.variable} ${pageSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
        <FloatingButtons />
        <FloatingSocials />
        <CursorGlow />
        {/* Headings, text, cards and gold dividers animate in as they scroll into view */}
        <ScrollReveal />
        {/* Google Tags (all pages) */}
        <Script
          id="gtm-5ccnv4b2"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5CCNV4B2"
          strategy="afterInteractive"
        />
        <Script
          id="gtm-aw-16467219642"
          src="https://www.googletagmanager.com/gtm.js?id=AW-16467219642"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
