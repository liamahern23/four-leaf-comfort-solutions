import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { SubHero } from "@/components/Subpage";
import { GuideCards } from "@/components/Guides";
import { guidesIndex, GUIDES } from "@/lib/articles";
import { breadcrumbSchema, ogBase } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: guidesIndex.title },
  description: guidesIndex.meta,
  alternates: { canonical: GUIDES },
  openGraph: { ...ogBase, title: guidesIndex.title, description: guidesIndex.meta, url: GUIDES },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insulation Guides", path: GUIDES }])} />
      <Nav home="/" />
      <main>
        <SubHero
          eyebrow="Four Leaf Comfort Solutions · Homeowner guides"
          h1={guidesIndex.h1}
          lede={guidesIndex.lede}
          crumbs={[{ name: "Home", path: "/" }, { name: "Insulation Guides" }]}
        />
        <GuideCards title="Winter questions, answered" bg="bg-cream" />
        <ContactCTA location="guides_index" />
      </main>
      <Footer home="/" />
    </>
  );
}
