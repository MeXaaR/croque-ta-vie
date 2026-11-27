import { Breadcrumbs } from "../_components/Breadcrumbs";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/ateliers-dietetiques-vallee-aure";
const description = "Découvrez les ateliers cuisine à la Soulane et les interventions diététiques en groupe avec Anna Lorand en vallée d’Aure.";

export const dynamic = "force-static";
export const metadata = pageMetadata("Ateliers diététiques en vallée d’Aure — Croque Ta Vie", description, path, "/images/ateliers-dietetiques.jpg");

export default function WorkshopsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Ateliers en vallée d’Aure" title="Apprendre ensemble." emphasis="Agir pour soi."
        text="Envie de mieux manger et d’en parler en groupe ? On peut se retrouver autour d’une recette ou explorer un sujet qui vous tient à cœur."
        image="/images/ateliers-dietetiques.jpg" alt="Table préparée pour un atelier autour de l’alimentation" tone="butter" compact />
      <Breadcrumbs current="Ateliers" />
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Les formats collectifs</p>
          <h2>Quel atelier<br /><em>vous intéresse ?</em></h2>
        </div>
        <p className="lead">En cuisine, on apprend en faisant. En atelier thématique, on part d’une question que plusieurs personnes se posent.</p>
      </section>
      <section className="content-section reason-grid" aria-label="Choisir un atelier">
        <article>
          <h3>Ateliers cuisine à la Soulane</h3>
          <p>Vous aimeriez cuisiner avec d’autres personnes et échanger sur les repas de tous les jours ? Retrouvez-moi à la Soulane.</p>
          <a className="text-link" href="/ateliers-cuisine-la-soulane">Découvrir les ateliers cuisine <span aria-hidden="true">→</span></a>
        </article>
        <article>
          <h3>Interventions et ateliers</h3>
          <p>Étiquettes, repas végétariens, diversification avec bébé… Retrouvez les thèmes possibles ou proposez un sujet pour votre groupe.</p>
          <a className="text-link" href="/interventions-et-ateliers">Voir les thèmes et les interventions <span aria-hidden="true">→</span></a>
        </article>
      </section>
      <section className="return-banner">
        <span>Reprise prévue des ateliers</span><strong>fin 2026</strong>
        <p>Les créneaux sont annoncés quelques semaines à l’avance sur le site et sur mes réseaux sociaux. Vous pouvez déjà <a className="text-link" href="/me-contacter">me signaler votre intérêt</a>.</p>
      </section>
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Ateliers diététiques en vallée d’Aure", description, path, "Vallée d’Aure")} />
      <JsonLd data={breadcrumbJsonLd("Ateliers", path)} />
    </main>
  );
}
