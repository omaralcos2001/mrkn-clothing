import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { StoreProvider } from "@/components/providers/store-provider";
import { AnnouncementBar, Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { PageTransition } from "@/components/layout/page-transition";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MRKN — Move With Purpose",
    template: "%s — MRKN",
  },
  description:
    "A Filipino lifestyle and running apparel brand. Movement for mental health, purchases for animal welfare. Every step gives hope.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <StoreProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:bg-jet focus:px-4 focus:py-2 focus:text-paper"
          >
            Skip to content
          </a>
          <AnnouncementBar />
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <SearchOverlay />
          <Toaster />
          <CookieBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
