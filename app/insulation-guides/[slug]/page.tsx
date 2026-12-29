import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SubHero, Figure, Sections, Sidebar, RelatedServices } from "@/components/Subpage";
import { GuideCards } from "@/components/Guides";
import { articles, getArticle, guidePath, articleSchema, GUIDES } from "@/lib/articles";
import { breadcrumbSchema, ogBase } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  const url = guidePath(a.slug);
  return {
    title: { absolute: `${a.title} | Four Leaf`.length <= 60 ? `${a.title} | Four Leaf` : a.title },
    description: a.meta,
    alternates: { canonical: url },
    openGraph: { ...ogBase, type: "article", title: a.title, description: a.meta, url, publishedTime: a.published, modifiedTime: a.modified },
  };
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function Page({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const url = guidePath(a.slug);
  return (
    <>
      <JsonLd data={articleSchema(a)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insulation Guides", path: GUIDES }, { name: a.h1, path: url }])} />
      <Nav home="/" />
      <main>
        <SubHero
          eyebrow="Homeowner guide · Northeast Ohio"
          h1={a.h1}
          lede={a.lede}
          crumbs={[{ name: "Home", path: "/" }, { name: "Insulation Guides", path: GUIDES }, { name: a.h1 }]}
        />
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start">
            <article className="flex flex-col gap-12">
              <p className="text-charcoal-light/80 text-sm -mb-6">
                By Four Leaf Comfort Solutions · Published <time dateTime={a.published}>{fmt(a.published)}</time>
              </p>
              <Figure img={a.image} priority />
              <Sections sections={a.sections} />
              <section aria-labelledby="sources-heading" className="border-t border-cream-warm pt-8">
                <h2 id="sources-heading" className="text-charcoal font-semibold text-lg mb-3">Sources</h2>
                <ul className="flex flex-col gap-2 text-sm">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="noopener" className="text-green-dark underline underline-offset-2 decoration-green/30 hover:decoration-green-dark">{s.title}</a>
                    </li>
                  ))}
                </ul>
                <p className="text-charcoal-light/80 text-xs leading-relaxed mt-4">
                  General information for homeowners, not a diagnosis of your house. Every home is different; a free inspection is how we tell you what yours needs.
                </p>
              </section>
            </article>
            <Sidebar />
          </div>
        </section>
        <RelatedServices slugs={a.services} />
        <FAQ items={a.faqs} title="Common questions." id="questions" />
        <GuideCards title="More homeowner guides" exclude={a.slug} />
        <ContactCTA location={`guide_${a.slug}`} />
      </main>
      <Footer home="/" />
    </>
  );
}
