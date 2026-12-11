import type { Metadata } from "next";
import Tracking from "@/components/Tracking";
import "./globals.css";

export const metadata: Metadata = {
  title: "Four Leaf Comfort Solutions | Residential Insulation — Northeast Ohio",
  description:
    "Family-owned residential insulation company serving Northeast Ohio. Attic insulation, wall insulation, air sealing, and more. Schedule your free home inspection today.",
  keywords:
    "insulation company northeast ohio, attic insulation, wall insulation, air sealing, residential insulation, home comfort",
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
        {children}
        <Tracking />
      </body>
    </html>
  );
}
