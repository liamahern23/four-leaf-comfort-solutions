import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Vercel preview deployments also send "X-Robots-Tag: noindex", so previews stay out of Google.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE}/sitemap.xml`, host: SITE };
}
