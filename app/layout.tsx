import type { Metadata } from "next";
import "./globals.css";
import { SITE, SITE_URL, SOMA_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE === "vibes"
    ? { default: "VIBES by SŌMA | Concepts signature à Conakry", template: "%s | VIBES by SŌMA" }
    : { default: "SŌMA Experiences | Agence événementielle à Conakry", template: "%s | SŌMA Experiences" },
  description: SITE === "vibes"
    ? "VIBES by SŌMA, un concept de SŌMA Experiences : des rendez-vous signature à Conakry."
    : "SŌMA Experiences imagine, conçoit et produit des événements élégants et profondément personnalisés à Conakry, en Guinée.",
  keywords: ["agence événementielle Conakry", "organisation événement Guinée", "event planner Guinée", "agence créative Conakry", "photographe Conakry"],
  alternates: { languages: SITE === "vibes" ? { fr: "/fr/vibes", en: "/en/vibes" } : { fr: "/fr", en: "/en" } },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SŌMA Experiences",
    founder: "Catherine Soumah",
    email: "soumahcatherine3@gmail.com",
    telephone: "+224620327391",
    address: { "@type": "PostalAddress", addressLocality: "Conakry", addressCountry: "GN" },
    areaServed: "Guinea",
    sameAs: ["https://www.instagram.com/somaexperiences_/", "https://www.tiktok.com/@somaexperiences"],
  };
  const event = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "VIBES by SŌMA : Sunset Ritual (Édition 02)",
    description: "VIBES by SŌMA, un concept de SŌMA Experiences, revient avec une nouvelle édition au coucher du soleil. Dress code : Sunset Neutrals.",
    startDate: "2026-11-21",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Plage Camayenne", address: { "@type": "PostalAddress", addressLocality: "Conakry", addressCountry: "GN" } },
    organizer: { "@type": "Organization", name: "SŌMA Experiences", url: SOMA_URL },
    offers: { "@type": "Offer", url: "https://billetfacile.com/evenements/soma-experience-vibes-edition-2", availability: "https://schema.org/InStock" },
  };
  return <html lang="fr"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300..800&family=Unbounded:wght@500..800&display=swap" /><meta name="theme-color" content="#0d0b09" /></head><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} /></body></html>;
}
