import type { MetadataRoute } from "next";
import { SITE, services, cities } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...services.map((s) => `/${s.slug}`),
    "/service-areas",
    ...cities.map((c) => `/service-areas/${c.slug}`),
    "/privacy-policy",
  ];
  return paths.map((p) => ({ url: `${SITE}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
