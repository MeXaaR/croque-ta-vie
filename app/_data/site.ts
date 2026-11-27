import type { Metadata } from "next";

export const siteUrl = "https://croquetavie.fr";
export const bookingUrl = "https://diet.alivio.fr/dieteticien/anna-lorand";
export const phoneDisplay = "06 79 09 49 00";
export const phoneHref = "tel:+33679094900";
export const email = "anna.lorand.diet@gmail.com";
export const address = "7 avenue de la Gare, 65240 Arreau";

type MenuLink = { href: string; label: string };
type MenuSection = MenuLink & { overview?: string; children?: MenuLink[] };

export const navigation: MenuSection[] = [
  { href: "/", label: "Accueil" },
  { href: "/pourquoi-consulter-dieteticienne", label: "Pourquoi consulter ?" },
  {
    href: "/consultations-suivis-tarifs", label: "Consultations et tarifs", overview: "Tous les formats et tarifs",
    children: [
      { href: "/consultation-dietetique-domicile-vallee-aure", label: "Au cabinet et à domicile" },
      { href: "/consultation-dietetique-visio", label: "En visio" },
      { href: "/suivi-dietetique-alivio", label: "Accompagnement 5 j/7" },
    ],
  },
  {
    href: "/mes-outils-de-travail", label: "Mes outils de travail", overview: "Découvrir mes outils",
    children: [
      { href: "/application-alivio", label: "ALIVIO" },
      { href: "/impedancemetre-ebiody", label: "L’impédancemètre" },
      { href: "/approche-pluridisciplinaire", label: "Une approche pluridisciplinaire" },
    ],
  },
  {
    href: "/ateliers-dietetiques-vallee-aure", label: "Ateliers", overview: "Tous les ateliers",
    children: [
      { href: "/ateliers-cuisine-la-soulane", label: "Ateliers cuisine à la Soulane" },
      { href: "/interventions-et-ateliers", label: "Interventions et ateliers" },
    ],
  },
  { href: "/dieteticienne-arreau-vallee-aure", label: "Qui suis-je ?" },
  { href: "/me-contacter", label: "Me contacter" },
];

export function parentSection(path: string) {
  return navigation.find(section => section.children?.some(link => link.href === path));
}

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
  const pages = [{ href: "/", label: "Accueil" }];
  const parent = parentSection(path);
  if (parent) pages.push(parent);
  pages.push({ href: path, label });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: pages.map((page, index) => ({
      "@type": "ListItem", position: index + 1, name: page.label, item: new URL(page.href, siteUrl).href,
    })),
  };
}
