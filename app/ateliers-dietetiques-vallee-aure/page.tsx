import { Breadcrumbs } from "../_components/Breadcrumbs"; import { ContactCta } from "../_components/ContactCta"; import { JsonLd } from "../_components/JsonLd"; import { PageHero } from "../_components/PageHero"; import { SiteFooter } from "../_components/SiteFooter"; import { SiteHeader } from "../_components/SiteHeader"; import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";
const path = "/ateliers-dietetiques-vallee-aure";
export const dynamic = "force-static";
export const metadata = pageMetadata("Ateliers diététiques en Vallée d’Aure — Croque Ta Vie", "Ateliers diététiques collectifs avec Anna Lorand en Vallée d’Aure. Retour prévu fin 2026.", path, "/images/ateliers-dietetiques.jpg");
const themes = [
  "Apprendre à déchiffrer les étiquettes alimentaires",
  "Alléger ou enrichir ses plats du quotidien",
  "Gestion des troubles du comportement alimentaire",
  "Adapter son alimentation selon ses allergies (gluten, lactose…)",
  "Les clés de l’alimentation végétarienne",
  "Les rôles du microbiote intestinal",
  "Alimentation anti-inflammatoire",
  "Diversification alimentaire avec bébé",
];
export default function WorkshopsPage() { return <main><SiteHeader /><PageHero eyebrow="Ateliers en Vallée d’Aure" title="Apprendre ensemble." emphasis="Agir pour soi." text="Des formats collectifs pour comprendre, échanger et pratiquer dans une ambiance bienveillante." image="/images/ateliers-dietetiques.jpg" alt="Table colorée préparée pour un atelier autour de l’alimentation" tone="butter" /><Breadcrumbs current="Ateliers diététiques" />
  <section className="content-section intro-grid"><div><p className="eyebrow"><span /> Le principe</p><h2>Un thème.<br /><em>Des outils concrets.</em></h2></div><div><p className="lead">Chaque atelier dure une heure et aborde un sujet choisi selon les besoins exprimés.</p><p>Je propose ces temps en groupe pour apprendre, échanger et découvrir de nouvelles approches avec des personnes qui partagent les mêmes questions ou problématiques.</p><p>Le contenu s’adapte au public concerné : adultes, parents, enfants ou groupes réunis autour d’un même sujet. L’objectif est de mieux comprendre l’alimentation et de repartir avec des repères applicables au quotidien.</p></div></section>
  <section className="workshop-theme-list"><p className="eyebrow light"><span /> Thèmes possibles</p>{themes.map((theme) => <div key={theme}>{theme}</div>)}</section>
  <section className="content-section intro-grid"><div><p className="eyebrow"><span /> Comment participer</p><h2>Vos besoins peuvent<br /><em>donner le thème.</em></h2></div><div><p className="lead">Les ateliers sont organisés en fonction des demandes.</p><p>Une question vous intéresse ou un sujet manque dans la liste ? Contactez-moi pour me proposer le thème que vous aimeriez voir abordé.</p><p>Lorsqu’un atelier est programmé, son créneau est annoncé quelques semaines à l’avance sur ce site et sur mes réseaux sociaux. Aucun calendrier plus précis n’est arrêté pour le moment.</p></div></section>
  <section className="return-banner"><span>Les ateliers reviennent</span><strong>fin 2026</strong><p>Vous pouvez dès maintenant me contacter pour proposer un thème ou manifester votre intérêt.</p></section><ContactCta title="Envie d’apprendre autrement ?" /><SiteFooter /><JsonLd data={serviceJsonLd("Ateliers diététiques en Vallée d’Aure", "Ateliers collectifs d’une heure autour de l’alimentation, organisés selon les demandes en Vallée d’Aure.", path, "Vallée d’Aure")} /><JsonLd data={breadcrumbJsonLd("Ateliers diététiques", path)} /></main>; }
