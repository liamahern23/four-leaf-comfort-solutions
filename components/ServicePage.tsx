import type { Metadata } from "next";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SubHero, Figure, Sections, Sidebar, RelatedServices } from "@/components/Subpage";
import { GuideCards } from "@/components/Guides";
import { articlesFor } from "@/lib/articles";
import { getService, serviceSchema, breadcrumbSchema, ogBase } from "@/lib/site";

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  return {
    title: { absolute: s.title },
    description: s.meta,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { ...ogBase, title: s.title, description: s.meta, url: `/${s.slug}` },
  };
}

export default function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/#services" }, { name: s.short }];
  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: s.short, path: `/${s.slug}` }])} />
      <Nav home="/" />
      <main>
        <SubHero eyebrow="Four Leaf Comfort Solutions · Fairlawn, OH" h1={s.h1} lede={s.lede} crumbs={crumbs} />
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
            <div className="flex flex-col gap-12">
              <Figure img={s.image} priority />
              <Sections sections={s.sections} />
              {s.image2 && <Figure img={s.image2} />}
            </div>
            <Sidebar current={s.slug} />
          </div>
        </section>
        <RelatedServices slugs={s.related} />
        <GuideCards items={articlesFor(s.slug)} title={`Guides related to ${s.short.toLowerCase()}`} bg="bg-cream" />
        <FAQ items={s.faqs} title={`${s.short} questions.`} id="questions" />
        <ContactCTA location={`service_${s.slug}`} defaultService={s.short} />
      </main>
      <Footer home="/" />
    </>
  );
}
