import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SubHero, Figure, Sections, Sidebar } from "@/components/Subpage";
import { GuideCards } from "@/components/Guides";
import { getCity, services, breadcrumbSchema, ogBase } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export function cityMetadata(slug: string): Metadata {
  const c = getCity(slug);
  const path = `/service-areas/${c.slug}`;
  return {
    title: { absolute: c.title },
    description: c.meta,
    alternates: { canonical: path },
    openGraph: { ...ogBase, title: c.title, description: c.meta, url: path },
  };
}

export default function CityPage({ slug }: { slug: string }) {
  const c = getCity(slug);
  const path = `/service-areas/${c.slug}`;
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: `${c.city}, OH`, path },
        ])}
      />
      <Nav home="/" />
      <main>
        <SubHero
          eyebrow={c.city === "Fairlawn" ? "Family-owned and based in Fairlawn" : `Serving ${c.city} from Fairlawn`}
          h1={c.h1}
          lede={c.intro[0]}
          crumbs={[{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }, { name: `${c.city}, OH` }]}
        />
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
            <div className="flex flex-col gap-12">
              <Figure img={c.image} priority />
              <Sections sections={c.sections} />
              <section>
                <h2 className="font-serif text-3xl md:text-[34px] text-charcoal leading-tight mb-6">
                  Insulation services in {c.city}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => (
                    <a key={s.slug} href={`/${s.slug}`} className="group bg-white rounded-2xl p-6 border border-cream-warm hover:border-green/25 transition-colors">
                      <p className="text-charcoal font-semibold mb-1.5 group-hover:text-green-dark">{s.short}</p>
                      <span className="inline-flex items-center gap-1.5 text-green-dark text-sm">
                        How it works <ArrowRight size={14} />
                      </span>
                    </a>
                  ))}
                </div>
              </section>
              <section>
                <h2 className="font-serif text-3xl md:text-[34px] text-charcoal leading-tight mb-5">How a free inspection works</h2>
                <ol className="flex flex-col gap-4 max-w-3xl list-decimal pl-5 text-charcoal-light text-[17px] leading-relaxed">
                  <li><strong className="text-charcoal">You call or send the form.</strong> We set a time that works for you.</li>
                  <li><strong className="text-charcoal">We inspect.</strong> We measure the attic, check the insulation you have now in several spots, look for air leaks and check the vents, baffles and hatch. If a room runs cold or hot, we look at those walls too.</li>
                  <li><strong className="text-charcoal">You get a written scope and price.</strong> Each part of the job is its own line. No obligation.</li>
                </ol>
              </section>
              <section>
                <h2 className="font-serif text-3xl md:text-[34px] text-charcoal leading-tight mb-5">Why {c.city} homeowners call Four Leaf</h2>
                <ul className="flex flex-col gap-3 max-w-3xl text-charcoal-light text-[17px] leading-relaxed list-disc pl-5">
                  <li><strong className="text-charcoal">Family-owned and local.</strong> Started by brothers born and raised in Akron and based in Fairlawn. We come to your home for the inspection.</li>
                  <li><strong className="text-charcoal">Experience behind us.</strong> Our father has more than 25 years in the insulation industry.</li>
                  <li><strong className="text-charcoal">Measured, written quotes.</strong> We measure first and put the price in writing.</li>
                  <li><strong className="text-charcoal">Insured.</strong></li>
                </ul>
              </section>
            </div>
            <Sidebar />
          </div>
        </section>
        <GuideCards title={`Winter guides for ${c.city} homeowners`} intro="Ice dams, drafts, cold rooms and how much attic insulation a Northeast Ohio home needs, explained without the sales pitch." />
        <FAQ items={c.faqs} title={`${c.city} insulation questions.`} id="questions" />
        <ContactCTA location={`city_${c.slug}`} />
      </main>
      <Footer home="/" />
    </>
  );
}
