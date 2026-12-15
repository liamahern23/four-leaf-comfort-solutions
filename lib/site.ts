// Typed access to content/site.json. That file is GENERATED from the playbook source
// (Marketing/Local SEO 2026-12/content_v2.py): edit the copy there and rerun it, don't edit the JSON by hand.
import data from "@/content/site.json";

export type Img = { src: string; w: number; h: number; alt: string; caption: string };
export type QA = { q: string; a: string };
export type Section = { h: string; p?: string[]; list?: string[]; sub?: { h: string; p: string[] }[] };
export type Service = {
  slug: string; name: string; short: string; title: string; meta: string; h1: string; lede: string; gbp: string;
  image: Img; image2?: Img; sections: Section[]; faqs: QA[]; related: string[];
};
export type City = {
  slug: string; city: string; title: string; meta: string; h1: string; image: Img; intro: string[];
  sections: Section[]; faqs: QA[]; nearby: string[];
};

export const business = data.business;
export const services = data.services as Service[];
export const cities = data.cities as City[];
export const serviceArea = data.serviceArea as string[];
export const counties = data.counties as string[];
export const home = data.home;
export const areasPage = data.areasPage;
export const homeFaqs = data.homeFaqs as QA[];
export const SITE = business.site;
export const TEL = "tel:3307528971";

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
export const getCity = (slug: string) => cities.find((c) => c.slug === slug)!;

const BIZ_ID = `${SITE}/#business`;

// One business entity, referenced by @id from every other page's schema.
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BIZ_ID,
    name: business.name,
    alternateName: business.alternateNames,
    legalName: business.legalName,
    url: SITE,
    telephone: business.phoneE164,
    logo: `${SITE}/images/logo-primary.png`,
    image: [`${SITE}/images/site/four-leaf-insulation-truck.jpg`, `${SITE}/images/team/aidan-liam-owners.jpg`],
    description:
      "Family-owned residential insulation company in Fairlawn, Ohio: attic insulation, insulation for existing walls, air sealing, attic baffles and insulation removal.",
    foundingDate: "2026-01",
    founder: [
      { "@type": "Person", name: "Liam Ahern" },
      { "@type": "Person", name: "Aidan Ahern" },
    ],
    // ADDRESS: if the owners switch the Google profile to a service-area business (hidden address),
    // keep this PostalAddress but drop streetAddress, so the site and the profile stay consistent.
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.lat, longitude: business.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      ...serviceArea.map((c) => ({ "@type": "City", name: `${c}, OH` })),
      ...counties.map((c) => ({ "@type": "AdministrativeArea", name: `${c} County, OH` })),
    ],
    sameAs: [business.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Residential insulation services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE}/${s.slug}` },
      })),
    },
  };
}

// Tells Google the site's name and the short forms people search for ("four leaf", "fourleaf").
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: SITE,
    name: business.name,
    alternateName: business.alternateNames,
    publisher: { "@id": BIZ_ID },
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.short,
    description: s.gbp,
    url: `${SITE}/${s.slug}`,
    provider: { "@id": BIZ_ID },
    areaServed: counties.map((c) => ({ "@type": "AdministrativeArea", name: `${c} County, OH` })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  };
}

// Shared social-sharing fields. A page that sets its own openGraph replaces the parent's,
// so every page spreads this in to keep the image and site name.
export const ogBase = {
  type: "website" as const,
  siteName: "Four Leaf Comfort Solutions",
  locale: "en_US",
  images: [
    {
      url: "/opengraph-image.jpg",
      width: 1200,
      height: 630,
      alt: "Four Leaf Comfort Solutions logo next to the company box truck",
    },
  ],
};
