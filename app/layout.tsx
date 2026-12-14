import type { Metadata } from "next";
import Tracking from "@/components/Tracking";
import JsonLd from "@/components/JsonLd";
import MobileCallBar from "@/components/MobileCallBar";
import { SITE, home, businessSchema } from "@/lib/site";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={businessSchema()} />
        {children}
        <MobileCallBar />
        <Tracking />
      </body>
    </html>
  );
}
