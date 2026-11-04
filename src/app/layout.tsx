import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import FloatingButtons from "@/components/ui/FloatingButtons";
import FloatingSocials from "@/components/ui/FloatingSocials";
import CursorGlow from "@/components/ui/CursorGlow";
import siteBg from "@/assets/images/campus/AASC-Build-2.webp";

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
  title: "ACHARIYA World Class Education | Admissions Open 2026-27",
  description:
    "ACHARIYA World Class Education - Pre-Mont to Grade 12. Admissions open for the academic year 2026-27. Empowing Minds... Enriching Lives.",
};

import { headers } from "next/headers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const pathname = headersList.get("x-next-pathname") || "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${museo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Faint campus-building overlay across the whole site (fixed, never blocks clicks) */}
        {!isAdmin && (
          <div
            aria-hidden="true"
            className="site-bg-overlay"
            style={{ backgroundImage: `url(${siteBg.src})` }}
          />
        )}
        {!isAdmin && <Navbar />}
        {children}
        {!isAdmin && <Footer />}
        {!isAdmin && <FloatingButtons />}
        {!isAdmin && <FloatingSocials />}
        {!isAdmin && <CursorGlow />}
      </body>
    </html>
  );
}
