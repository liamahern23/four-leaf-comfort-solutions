import type { Metadata } from "next";
import Tracking from "@/components/Tracking";
import JsonLd from "@/components/JsonLd";
import MobileCallBar from "@/components/MobileCallBar";
import { SITE, home, businessSchema, websiteSchema } from "@/lib/site";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";

// Self-hosted at build time: no render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: home.title, template: "%s | Four Leaf Comfort Solutions" },
  description: home.meta,
  openGraph: {
    type: "website",
    siteName: "Four Leaf Comfort Solutions",
    locale: "en_US",
    title: home.title,
    description: home.meta,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
  // Ownership checks for Search Console and Meta. Each tag appears only once its value is set.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.META_DOMAIN_VERIFICATION
      ? { "facebook-domain-verification": process.env.META_DOMAIN_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
        {children}
        <MobileCallBar />
        <Tracking />
      </body>
    </html>
  );
}
