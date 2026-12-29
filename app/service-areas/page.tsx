import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SubHero, Sidebar } from "@/components/Subpage";
import { GuideCards } from "@/components/Guides";
import { areasPage, cities, serviceArea, counties, breadcrumbSchema, ogBase } from "@/lib/site";
import { ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: areasPage.title },
  description: areasPage.meta,
  alternates: { canonical: "/service-areas" },
  openGraph: { ...ogBase, title: areasPage.title, description: areasPage.meta, url: "/service-areas" },
};

export default function ServiceAreas() {
  const withPage = new Map(cities.map((c) => [c.city, c.slug]));
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }])} />
      <Nav home="/" />
      <main>
        <SubHero
          eyebrow="Based in Fairlawn, OH"
          h1="Insulation Service Areas in Northeast Ohio"
          lede={`We work on existing homes in Akron, Fairlawn and communities across ${counties.join(", ").replace(/, ([^,]*)$/, " and $1")} counties.`}
          crumbs={[{ name: "Home", path: "/" }, { name: "Service Areas" }]}
        />
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="font-serif text-3xl md:text-[34px] text-charcoal leading-tight mb-6">Communities we serve</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 mb-12">
                {serviceArea.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-charcoal-light">
                    <MapPin size={14} className="text-green-mid flex-shrink-0" />
                    {withPage.has(t) ? (
                      <a href={`/service-areas/${withPage.get(t)}`} className="text-green-dark font-semibold hover:underline">{t}</a>
                    ) : (
                      <span>{t}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-charcoal-light text-[17px] leading-relaxed max-w-3xl mb-10">
                Searching for insulation contractors or installers near me? If you live in one of these towns, we come to you:
                the free inspection happens at your home. Don&apos;t see your town? If you&apos;re in {counties.join(", ").replace(/, ([^,]*)$/, " or $1")} County, call{" "}
                <a href="tel:3307528971" className="text-green-dark font-semibold">(330) 752-8971</a> and ask.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {cities.map((c) => (
                  <a key={c.slug} href={`/service-areas/${c.slug}`} className="group bg-white rounded-2xl p-7 border border-cream-warm hover:border-green/25 transition-colors">
                    <p className="font-serif text-2xl text-charcoal mb-2 group-hover:text-green-dark">{c.city}, OH</p>
                    <p className="text-charcoal-light text-sm leading-relaxed mb-4">{c.meta}</p>
                    <span className="inline-flex items-center gap-1.5 text-green-dark text-sm font-semibold">
                      Insulation in {c.city} <ArrowRight size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <Sidebar />
          </div>
        </section>
        <GuideCards title="Homeowner guides" intro="Questions homeowners in these towns ask us most often, answered plainly." />
        <ContactCTA location="service_areas" />
      </main>
      <Footer home="/" />
    </>
  );
}
