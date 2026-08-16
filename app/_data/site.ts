import type { Metadata } from "next";

export const siteUrl = "https://croquetavie.fr";
export const bookingUrl = "https://diet.alivio.fr/dieteticien/anna-lorand";
export const phoneDisplay = "06 79 09 49 00";
export const phoneHref = "tel:+33679094900";
export const email = "anna.lorand.diet@gmail.com";
export const address = "7 avenue de la Gare, 65240 Arreau";

export const routes = [
  { href: "/", label: "Accueil" },
  { href: "/consultations-suivis-tarifs", label: "Consultations & tarifs" },
  { href: "/pourquoi-consulter-dieteticienne", label: "Pourquoi consulter" },
  { href: "/dieteticienne-arreau-vallee-aure", label: "Anna à Arreau" },
  { href: "/consultation-dietetique-domicile-vallee-aure", label: "À domicile" },
  { href: "/consultation-dietetique-visio", label: "En visio" },
  { href: "/suivi-dietetique-alivio", label: "Suivi ALIVIO" },
  { href: "/ateliers-dietetiques-vallee-aure", label: "Ateliers" },
] as const;

export function pageMetadata(title: string, description: string, path: string, image: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Croque Ta Vie", locale: "fr_FR", type: "website", images: [{ url: `${siteUrl}${image}` }] },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}${image}`] },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "ProfessionalService"],
  "@id": `${siteUrl}/#organization`,
  name: "Croque Ta Vie — Anna Lorand",
  url: siteUrl,
  image: `${siteUrl}/anna-randonnee.jpg`,
  telephone: phoneDisplay,
  email,
  address: { "@type": "PostalAddress", streetAddress: "7 avenue de la Gare", postalCode: "65240", addressLocality: "Arreau", addressCountry: "FR" },
  founder: { "@type": "Person", name: "Anna Lorand", jobTitle: "Diététicienne nutritionniste" },
  areaServed: ["Arreau", "Vallée d’Aure", "France"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Croque Ta Vie",
  url: siteUrl,
  inLanguage: "fr-FR",
  publisher: { "@id": `${siteUrl}/#organization` },
};

export function serviceJsonLd(name: string, description: string, path: string, areaServed: string | string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    description,
    url: `${siteUrl}${path}`,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed,
  };
}

export function breadcrumbJsonLd(label: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteUrl },
      { "@type": "ListItem", position: 2, name: label, item: `${siteUrl}${path}` },
    ],
  };
}
