import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Process from "@/components/Process";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Owners from "@/components/Owners";
import FourLeaves from "@/components/FourLeaves";
import TrustStats from "@/components/TrustStats";
import AboutCTA from "@/components/AboutCTA";
import BeforeAfter from "@/components/BeforeAfter";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import ServiceAreasStrip from "@/components/ServiceAreasStrip";
import { GuideCards } from "@/components/Guides";
import type { Metadata } from "next";
import { home } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: home.title },
  description: home.meta,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Process />
        <Services />
        <WhyUs />
        <About />
        <Owners />
        <FourLeaves />
        <TrustStats />
        <AboutCTA />
        <BeforeAfter />
        <Gallery />
        <ServiceAreasStrip />
        <GuideCards title="Insulation guides for Northeast Ohio homes" intro="Plain answers to the winter questions homeowners search for most: ice dams, drafts, cold rooms, heating bills and how much attic insulation you need." />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
