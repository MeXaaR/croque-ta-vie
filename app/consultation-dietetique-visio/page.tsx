import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/consultation-dietetique-visio";

export const dynamic = "force-static";
export const metadata = pageMetadata(
  "Consultation diététique en visio partout en France",
  "Consultez Anna Lorand via Google Meet du lundi au vendredi, partout en France.",
  path,
  "/images/consultation-visio.jpg",
);

export default function VisioPage() {
  return <main><SiteHeader /><PageHero eyebrow="Consultation en visio" title="La distance change." emphasis="Pas l’écoute." text="Un accompagnement via Google Meet, partout en France, du lundi au vendredi." image="/images/consultation-visio.jpg" alt="Bureau lumineux avec ordinateur face aux montagnes" /><Breadcrumbs current="Consultation en visio" />
    <section className="content-section intro-grid"><div><p className="eyebrow"><span /> Simple et accessible</p><h2>Depuis chez vous.<br /><em>Partout en France.</em></h2></div><div><p className="lead">La visio permet de bénéficier d’un accompagnement personnalisé lorsque la distance ou les déplacements compliquent une consultation en présentiel.</p><p>Elle convient aussi bien à un premier bilan qu’aux rendez-vous de suivi. Vous avez seulement besoin d’une connexion internet, d’un appareil équipé d’une caméra et d’un endroit calme pour échanger avec moi.</p></div></section>

    <section className="content-section split-cards"><article><span>01</span><h3>À qui convient la visio ?</h3><ul><li>Aux personnes qui vivent loin d’Arreau ou hors de la Vallée d’Aure</li><li>À celles et ceux qui préfèrent consulter depuis leur domicile</li><li>Aux personnes dont les contraintes rendent les déplacements difficiles</li><li>À toute personne située en France et disponible du lundi au vendredi</li></ul></article><article><span>02</span><h3>Ce qui reste identique</h3><ul><li>Un temps d’écoute consacré à votre mode de vie, vos habitudes et votre santé</li><li>Des conseils adaptés à vos besoins, vos contraintes et vos objectifs</li><li>Des fiches résumant les sujets abordés pendant la consultation</li><li>Un accès aux outils et aux échanges proposés dans ALIVIO</li></ul></article></section>

    <section className="process-section"><article><span>01</span><h3>Avant le rendez-vous</h3><p>Installez-vous dans un endroit calme avec une connexion stable. Vous pouvez transmettre dans ALIVIO les documents utiles à l’échange, comme des comptes rendus médicaux ou des prises de sang.</p></article><article><span>02</span><h3>Pendant l’échange</h3><p>Rejoignez le lien Google Meet reçu. Je prends le temps de comprendre votre situation, réponds à vos questions et construis avec vous des objectifs réalistes.</p></article><article><span>03</span><h3>Après la consultation</h3><p>Retrouvez dans ALIVIO vos fiches pratiques, vos objectifs, des recettes et les documents partagés. La messagerie permet aussi de poser vos questions entre les rendez-vous.</p></article></section>

    <section className="content-section intro-grid"><div><p className="eyebrow"><span /> Une limite claire</p><h2>Le même suivi.<br /><em>Sans mesure à distance.</em></h2></div><div><p className="lead">L’échange, les conseils et la personnalisation du suivi se déroulent comme au cabinet ou à domicile.</p><p>L’impédancemètre EBiody ne peut en revanche être utilisé qu’en présentiel. En visio, aucune mesure avec cet appareil n’est donc réalisée. Cela n’empêche pas de travailler sur vos habitudes, vos ressentis, vos difficultés et l’évolution de vos objectifs.</p></div></section>

    <section className="content-section next-links"><a href="/consultations-suivis-tarifs">Voir les formats et tarifs <span>→</span></a><a href="/suivi-dietetique-alivio">Découvrir le suivi ALIVIO <span>→</span></a><a href="/consultation-dietetique-domicile-vallee-aure">Voir les consultations à domicile <span>→</span></a></section><ContactCta /><SiteFooter /><JsonLd data={serviceJsonLd("Consultation diététique en visio", "Bilan nutritionnel et consultations de suivi à distance via Google Meet, partout en France.", path, "France")} /><JsonLd data={breadcrumbJsonLd("Consultation en visio", path)} /></main>;
}
