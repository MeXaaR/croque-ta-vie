import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/suivi-dietetique-alivio";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "Suivi diététique quotidien ALIVIO — 160 €/mois",
  "Découvrez le suivi ALIVIO avec Anna Lorand : carnet alimentaire, échanges 5j/7, documents, recettes, suivi des progrès et bilan hebdomadaire.",
  path,
  "/anna-parapente.jpg",
);

const features = [
  "Nouvelles recettes toutes les semaines",
  "Carnet alimentaire vérifié avec suggestions si nécessaire",
  "Suivi des mensurations : poids, masses graisseuse et musculaire…",
  "Plan alimentaire ajusté",
  "Je suis joignable 5j/7",
  "Bilan hebdomadaire",
];

export default function AlivioPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Suivi quotidien ALIVIO"
        title="Accompagné·e."
        emphasis="Même entre deux RDV."
        text="Un carnet, des échanges et des repères concrets dans votre poche, pour 160 € par mois."
        image="/anna-parapente.jpg"
        alt="Anna en parapente au-dessus des montagnes"
        tone="coral"
      />
      <Breadcrumbs current="Suivi ALIVIO" />

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Un suivi entre les consultations</p>
          <h2>Votre quotidien.<br /><em>Au cœur du suivi.</em></h2>
        </div>
        <div>
          <p className="lead">ALIVIO relie les consultations à ce qui se passe vraiment entre deux rendez-vous.</p>
          <p>Vous pouvez y noter vos repas, vos ressentis et vos observations, retrouver les conseils que je vous transmets et me poser vos questions. Ces informations donnent une base concrète pour comprendre vos habitudes et ajuster l’accompagnement.</p>
        </div>
      </section>

      <section className="content-section split-cards">
        <article>
          <span>01</span>
          <h3>Un carnet alimentaire détaillé</h3>
          <p>Notez ce que vous mangez ou ajoutez des photos. Vous pouvez aussi renseigner votre faim, votre satiété, votre activité sportive, la quantité d’eau bue et les éventuelles douleurs ressenties dans la journée.</p>
          <p>Je vérifie ce carnet et peux y apporter des suggestions lorsque cela est nécessaire.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Une messagerie pour vos questions</h3>
          <p>Une difficulté, une interrogation ou une situation à partager ? La messagerie permet de me contacter même en dehors des consultations.</p>
          <p>Je reste joignable 5j/7 afin de vous accompagner pendant le suivi.</p>
        </article>
      </section>

      <section className="feature-list">
        {features.map((feature, index) => (
          <div key={feature}>
            <span>0{index + 1}</span>
            <p>{feature}</p>
          </div>
        ))}
      </section>

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Des supports réunis</p>
          <h2>Documents, recettes.<br /><em>Objectifs et progrès.</em></h2>
        </div>
        <div>
          <p className="lead">L’application rassemble les éléments utiles au suivi au même endroit.</p>
          <p>Vous y retrouvez les fiches résumant les sujets abordés en consultation, les menus et les documents que je partage. Vous pouvez également transmettre des documents utiles, comme des comptes rendus médicaux ou des prises de sang.</p>
          <p>Une rubrique dédiée permet de garder vos objectifs en vue. Les statistiques et progrès montrent l’évolution de vos mensurations ainsi que la fréquence des symptômes renseignés.</p>
        </div>
      </section>

      <section className="process-section">
        <article>
          <span>01</span>
          <h3>Au fil des jours</h3>
          <p>Vous complétez votre carnet avec vos repas, photos, ressentis et observations. Vous consultez aussi les recettes salées et sucrées ajoutées progressivement pour les différents repas de la journée.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Pendant la semaine</h3>
          <p>Je vérifie le carnet, réponds à vos questions via la messagerie 5j/7 et apporte des suggestions si nécessaire. Le plan alimentaire peut être ajusté selon le suivi.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Chaque semaine</h3>
          <p>Un bilan hebdomadaire permet de faire le point. Les mensurations, statistiques, objectifs et difficultés renseignées offrent des repères pour suivre l’évolution.</p>
        </article>
      </section>

      <section className="content-section split-cards">
        <article>
          <span>Pour qui ?</span>
          <h3>Quand un rendez-vous ne suffit pas à tout raconter</h3>
          <p>Ce suivi peut vous convenir si vous souhaitez observer plus finement votre quotidien, poser vos questions lorsqu’elles se présentent et conserver vos repères entre deux consultations.</p>
          <p>Le carnet, les objectifs et les échanges me donnent des informations concrètes pour personnaliser l’accompagnement.</p>
        </article>
        <article>
          <span>Le tarif</span>
          <h3>160 € par mois</h3>
          <p>Ce montant couvre l’accompagnement quotidien avec ALIVIO : les recettes hebdomadaires, la vérification du carnet, le suivi des mensurations, l’ajustement du plan alimentaire, la disponibilité 5j/7 et le bilan hebdomadaire.</p>
          <p><strong>Le suivi ALIVIO est à régler lors de la consultation qui le précède.</strong></p>
        </article>
      </section>

      <section className="content-section app-download">
        <div>
          <p className="eyebrow"><span /> L’application patient</p>
          <h2>Tout au<br /><em>même endroit.</em></h2>
        </div>
        <div className="next-links">
          <a href="https://apps.apple.com/fr/app/alivio/id1502455021" target="_blank" rel="noreferrer">Télécharger sur iPhone <span>↗</span></a>
          <a href="https://play.google.com/store/apps/details?id=fr.alivio.app&hl=fr" target="_blank" rel="noreferrer">Télécharger sur Android <span>↗</span></a>
          <a href="/consultations-suivis-tarifs">Comparer les formules <span>→</span></a>
        </div>
      </section>

      <ContactCta />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Suivi diététique quotidien ALIVIO", "Accompagnement mensuel avec carnet alimentaire, messagerie 5j/7, recettes, suivi des progrès et bilan hebdomadaire.", path, "France")} />
      <JsonLd data={breadcrumbJsonLd("Suivi ALIVIO", path)} />
    </main>
  );
}
