import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { address, breadcrumbJsonLd, pageMetadata } from "../_data/site";
import "./maison-de-sante.css";

const path = "/approche-pluridisciplinaire";
const teamUrl = "https://www.maisondesante-des-3-vallees.com/services-2";
const dietitianUrl = "https://www.maisondesante-des-3-vallees.com/di%C3%A9teticienne";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "Une approche pluridisciplinaire à Arreau — Anna Lorand",
  "Retrouvez Anna Lorand à la Maison de santé des 3 Vallées à Arreau. Découvrez les professionnels présents et comment préparer votre consultation diététique.",
  path,
  "/images/maison-de-sante-arreau.webp",
);

export default function MultidisciplinaryPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-compact page-hero-sky health-centre-hero">
        <div className="page-hero-copy">
          <p className="eyebrow light"><span /> Une approche pluridisciplinaire</p>
          <h1>La Maison de santé<br /><em>d’Arreau.</em></h1>
          <p>Je vous reçois à la Maison de santé des 3 Vallées. Ici, la diététique côtoie la médecine générale, les soins infirmiers et la kinésithérapie.</p>
        </div>
        <figure>
          <img src="/images/maison-de-sante-arreau.webp" alt="Façade de la Maison de santé d’Arreau, avec l’entrée au centre du bâtiment" width="980" height="336" />
          <figcaption>Le site d’Arreau. <a href={teamUrl}>Photo de la Maison de santé des 3 Vallées</a></figcaption>
        </figure>
      </section>
      <Breadcrumbs current="Une approche pluridisciplinaire" path={path} />
      <section className="content-section intro-grid">
        <h2>Votre suivi a<br /><em>une histoire.</em></h2>
        <div>
          <p className="lead">Vous avez peut-être déjà parlé d’alimentation avec votre médecin, ou commencé à adapter vos repas chez vous.</p>
          <p>Nous reprenons ce qui vous a été conseillé et ce que vous avez pu essayer. Vos horaires, votre budget, votre appétit et les repas que vous partagez comptent autant pour trouver comment faire au quotidien.</p>
          <p>La Maison de santé réunit plusieurs professions sur les sites d’Arreau et de Sarrancolin. Son annuaire indique qui exerce à chaque adresse. <a className="text-link" href={teamUrl}>Voir l’équipe du site d’Arreau <span aria-hidden="true">↗</span></a></p>
        </div>
      </section>
      <section className="content-section split-cards health-centre-examples" aria-label="Deux exemples de questions à apporter en consultation">
        <article>
          <h3>« Mon médecin m’a conseillé de changer mes habitudes. »</h3>
          <p>Si vous avez une recommandation écrite ou un bilan que vous souhaitez me montrer, vous pouvez l’apporter. On part d’un repas que vous prenez souvent et on cherche ensemble comment l’adapter à ce conseil.</p>
        </article>
        <article>
          <h3>« J’accompagne un proche qui mange moins. »</h3>
          <p>Vous pouvez venir ensemble. Décrivez-moi une journée habituelle, ce qui lui fait encore envie et les moments où les repas sont difficiles. Cela nous donne des pistes concrètes à explorer.</p>
        </article>
      </section>
      <section className="local-band">
        <div>
          <p className="eyebrow"><span /> Le lieu de consultation</p>
          <h2>Se retrouver<br /><em>au cabinet.</em></h2>
        </div>
        <div className="schedule-card health-centre-address">
          <strong>Maison de santé d’Arreau</strong>
          <p>{address}<br />Lundi, mercredi et vendredi de 12 h à 20 h.</p>
          <a className="text-link" href="/consultation-dietetique-domicile-vallee-aure#cabinet">Consulter au cabinet <span aria-hidden="true">→</span></a>
          <a className="text-link" href={dietitianUrl}>Ma fiche sur le site de la Maison de santé <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("Une approche pluridisciplinaire", path)} />
    </main>
  );
}
