import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { StudioProvider } from "@/components/providers/studio-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { themeScript } from "@/components/providers/theme-toggle";
import { Preloader } from "@/components/motion/preloader";
import { Cursor } from "@/components/motion/cursor";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PageTransition } from "@/components/motion/page-transition";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { GarmentModal } from "@/components/rail/garment-modal";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "HALFSTITCH · Custom apparel studio, Mumbai",
    template: "%s · HALFSTITCH",
  },
  description:
    "Custom tees, polos, hoodies, jerseys, uniforms and merch, designed, printed, embroidered and stitched in Lower Parel, Mumbai. Made to your mark.",
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
};

const seenScript = `(function(){try{if(sessionStorage.getItem('hs-seen')){document.documentElement.classList.add('hs-seen')}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + seenScript }} />
      </head>
      <body className={`${anton.variable} ${inter.variable} ${mono.variable} antialiased`}>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[300] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <StudioProvider>
            <SmoothScroll>
              <Preloader />
              <ScrollProgress />
              <Header />
              <main id="main">{children}</main>
              <Footer />
              <WhatsAppFloat />
              <GarmentModal />
              <PageTransition />
              <Cursor />
              <div className="grain" aria-hidden />
            </SmoothScroll>
          </StudioProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
