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
  // Build time = when this content was last deployed.
  const lastModified = new Date();
  return paths.map((p) => ({
    url: `${SITE}${p}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/privacy") ? 0.2 : 0.7,
  }));
}
