import { Breadcrumbs } from "../_components/Breadcrumbs";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/interventions-et-ateliers";
const description = "Des ateliers diététiques d’une heure et des interventions collectives en vallée d’Aure. Choisissez un thème ou proposez un sujet pour votre groupe.";
const themes = [
  "Déchiffrer les étiquettes alimentaires",
  "Alléger ou enrichir ses plats du quotidien",
  "Comprendre les troubles du comportement alimentaire",
  "Adapter les repas en cas d’allergie ou d’intolérance",
  "Découvrir les clés de l’alimentation végétarienne",
  "Comprendre le rôle du microbiote intestinal",
  "Faire le point sur l’alimentation anti-inflammatoire",
  "Aborder la diversification alimentaire avec bébé",
];

export const dynamic = "force-static";
export const metadata = pageMetadata("Interventions et ateliers diététiques en groupe — Croque Ta Vie", description, path, "/images/consultations-tarifs.jpg");

export default function GroupWorkshopsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Interventions et ateliers" title="Un groupe," emphasis="un sujet à explorer."
        text="Vous réunissez des familles, une association ou un groupe qui partage la même question sur l’alimentation ? Je construis le thème de l’intervention avec vous."
        image="/images/consultations-tarifs.jpg" alt="Carnet et légumes disposés sur une table" tone="butter" compact />
      <Breadcrumbs current="Interventions et ateliers" path={path} />
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Les ateliers thématiques</p>
          <h2>Une heure<br /><em>pour échanger.</em></h2>
        </div>
        <div>
          <p className="lead">Au rayon des soupes, deux briques portent presque le même nom. Que regarder pour savoir ce qu’il y a dedans ? Voilà de quoi ouvrir un atelier sur les étiquettes.</p>
          <p>Dans la liste, les ingrédients figurent par ordre de poids décroissant. Cherchez où apparaît le légume mis en avant sur le paquet et quels ingrédients le précèdent. C’est un premier repère à réutiliser dès vos prochaines courses.</p>
          <a className="text-link" href="https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/etiquetage-des-denrees-alimentaires-les-regles-connaitre">Lire la fiche pratique de la DGCCRF sur les étiquettes <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="workshop-theme-list" aria-label="Exemples de thèmes">
        <p className="eyebrow light"><span /> Des idées de thèmes</p>
        {themes.map((theme) => <div key={theme}>{theme}</div>)}
      </section>
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Choisir le format</p>
          <h2>Un atelier<br /><em>ou une conférence ?</em></h2>
        </div>
        <div>
          <p className="lead">L’atelier thématique dure une heure. Ce format laisse de la place aux échanges et aux exercices concrets, comme comparer deux emballages ou chercher ensemble des idées de repas végétariens pour la semaine.</p>
          <p>Pour une conférence, dites-moi quelle question rassemble votre public et combien de temps vous avez. Une rencontre entre parents autour des premiers repas de bébé et une discussion avec des adultes sur les courses du quotidien demandent des exemples différents.</p>
        </div>
      </section>
      <section className="content-section reason-grid" aria-label="Prendre contact au sujet d’un atelier">
        <article>
          <h3>Vous organisez la rencontre</h3>
          <p>Indiquez le lieu, le nombre approximatif de participants, leur âge et la période envisagée. Si vous avez déjà recueilli une ou deux questions du groupe, joignez-les à votre message. Cela m’aidera à vous proposer un sujet qui parle aux personnes présentes.</p>
        </article>
        <article>
          <h3>Vous aimeriez participer</h3>
          <p>Vous pouvez aussi m’écrire à titre individuel. Dites-moi quel atelier vous intéresse. Lorsqu’un créneau est programmé, je l’annonce sur le site et sur mes réseaux sociaux quelques semaines à l’avance.</p>
        </article>
      </section>
      <section className="contact page-contact">
        <div>
          <p className="eyebrow light"><span /> Organiser une intervention</p>
          <h2>De quoi aimeriez-vous<br /><em>parler ?</em></h2>
        </div>
        <div className="contact-panel">
          <p>Décrivez-moi votre idée en quelques mots. Nous pourrons préciser ensemble le format, les disponibilités et le tarif de l’intervention.</p>
          <a className="button button-coral" href="/me-contacter">Me parler de votre projet <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <nav className="content-section next-links" aria-label="Autres formats collectifs">
        <a href="/ateliers-cuisine-la-soulane">Cuisiner à la Soulane <span aria-hidden="true">→</span></a>
        <a href="/ateliers-dietetiques-vallee-aure">Tous les ateliers <span aria-hidden="true">→</span></a>
      </nav>
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Interventions et ateliers diététiques", description, path, "Vallée d’Aure")} />
      <JsonLd data={breadcrumbJsonLd("Interventions et ateliers", path)} />
    </main>
  );
}
