import type { MetadataRoute } from "next";
import { SITE, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const all = ["", "/about", "/services", "/univers", "/realisations", "/galerie", "/blog", "/boutique", "/faq", "/contact", "/reservation", "/vibes", "/vibes/concept", "/vibes/evenements", "/vibes/evenements/sunset-ritual", "/vibes/evenements/onomo-vibes", "/vibes/galerie", "/vibes/partenaires", "/vibes/contact"];
  // The VIBES address only lists its own pages; the group pages belong to the SŌMA address.
  const routes = SITE === "vibes" ? all.filter((r) => r.startsWith("/vibes")) : all;
  return (["fr", "en"] as const).flatMap((lang) => routes.map((route) => ({ url: `${base}/${lang}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" as const : "monthly" as const, priority: route === "" || route === "/vibes" ? 1 : .7 })));
}
