// Typed access to content/articles.json, GENERATED from Marketing/Local SEO 2026-12/articles_v1.py.
// Edit the copy there and rerun it; don't edit the JSON by hand.
import data from "@/content/articles.json";
import type { Img, QA, Section } from "@/lib/site";
import { SITE } from "@/lib/site";

export type Article = {
  slug: string; title: string; meta: string; h1: string; lede: string; card: string; image: Img;
  services: string[]; sections: Section[]; faqs: QA[]; sources: { title: string; url: string }[];
  published: string; modified: string;
};

export const guidesIndex = data.index;
export const articles = data.articles as Article[];
export const GUIDES = "/insulation-guides";
export const guidePath = (slug: string) => `${GUIDES}/${slug}`;
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articlesFor = (service: string) => articles.filter((a) => a.services.includes(service));

export function articleSchema(a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.h1,
    description: a.meta,
    image: [`${SITE}${a.image.src}`],
    datePublished: a.published,
    dateModified: a.modified,
    author: { "@type": "Organization", name: "Four Leaf Comfort Solutions", url: SITE },
    publisher: { "@id": `${SITE}/#business` },
    mainEntityOfPage: `${SITE}${guidePath(a.slug)}`,
    citation: a.sources.map((s) => s.url),
  };
}
