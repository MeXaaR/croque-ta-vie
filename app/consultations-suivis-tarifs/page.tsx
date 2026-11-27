import "./pricing.css";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/consultations-suivis-tarifs";
const description = "Comparez les durées et tarifs des consultations diététiques en individuel ou en duo, du premier bilan au suivi. Découvrez aussi l’accompagnement 5 j/7.";
const individual = [
  ["Bilan nutritionnel", "1 h 30", "65 €"],
  ["Suivi long", "1 h", "45 €"],
  ["Suivi court", "30 min", "25 €"],
];
const duo = [
  ["Bilan en duo", "2 h", "100 €"],
  ["Suivi long en duo", "1 h", "60 €"],
  ["Suivi court en duo", "30 min", "35 €"],
];

export const dynamic = "force-static";
export const metadata = pageMetadata("Consultations et tarifs — Croque Ta Vie", description, path, "/images/consultations-tarifs.jpg");

function Pricing({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <article className="pricing-card">
      <h3>{title}</h3>
      {rows.map(([label, duration, price]) => (
        <div className="price-row" key={label}>
          <span><strong>{label}</strong><small>{duration}</small></span>
          <b>{price}</b>
        </div>
      ))}
    </article>
  );
}

export default function ConsultationsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Consultations et tarifs" title="Votre suivi," emphasis="à votre rythme."
        text="Un premier bilan pour faire connaissance, puis des rendez-vous de suivi pour avancer seul ou à deux."
        image="/images/consultations-tarifs.jpg" alt="Carnet et légumes sur une table face aux montagnes" compact />
      <Breadcrumbs current="Consultations et tarifs" />
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Les tarifs</p>
          <h2>En individuel<br /><em>ou en duo.</em></h2>
        </div>
        <div>
          <p className="lead">Les tarifs sont les mêmes au cabinet, à domicile et en visio.</p>
          <p>Pour une première consultation, choisissez un bilan. Pour les rendez-vous suivants, nous convenons d’un suivi court ou long selon ce que vous souhaitez aborder.</p>
        </div>
      </section>
      <section className="pricing-section" aria-label="Tarifs et durées">
        <Pricing title="Consultations individuelles" rows={individual} />
        <Pricing title="Consultations en duo" rows={duo} />
        <article className="pricing-card pricing-highlight">
          <span className="card-kicker">Entre les consultations</span>
          <h3>Accompagnement 5 j/7</h3>
          <strong>160 € <small>/ mois</small></strong>
          <p>Je relis votre carnet alimentaire, réponds à vos questions et fais le point avec vous chaque semaine dans ALIVIO.</p>
          <a className="text-link" href="/suivi-dietetique-alivio">Découvrir l’accompagnement 5 j/7 <span aria-hidden="true">→</span></a>
        </article>
      </section>
      <section className="content-section reason-grid" aria-label="Le contenu des rendez-vous">
        <article>
          <h3>Le premier bilan</h3>
          <p>Nous parlons de votre santé, de vos habitudes et de ce que vous voulez changer. Nous fixons ensemble des objectifs et je vous remets des fiches adaptées aux sujets abordés.</p>
          <p>En présentiel, je peux aussi vous proposer une mesure de votre composition corporelle.</p>
          <a className="text-link" href="/impedancemetre-ebiody">Découvrir l’impédancemètre <span aria-hidden="true">→</span></a>
        </article>
        <article>
          <h3>Les consultations de suivi</h3>
          <p>Qu’avez-vous pu essayer depuis notre dernier rendez-vous ? Nous reprenons vos questions, vos progrès et les difficultés rencontrées pour choisir la suite ensemble.</p>
          <p>Vous pouvez retrouver vos fiches, vos objectifs et des recettes dans l’application patient.</p>
          <a className="text-link" href="/application-alivio">Découvrir l’application ALIVIO <span aria-hidden="true">→</span></a>
        </article>
      </section>
      <p className="payment-note">L’accompagnement 5 j/7 est réglé lors de la consultation qui le précède. Certaines mutuelles remboursent les consultations diététiques. Pensez à vérifier les modalités de votre contrat.</p>
      <nav className="content-section next-links" aria-label="Choisir le lieu du rendez-vous">
        <a href="/consultation-dietetique-domicile-vallee-aure#cabinet">Au cabinet à Arreau <span aria-hidden="true">→</span></a>
        <a href="/consultation-dietetique-domicile-vallee-aure#domicile">À domicile <span aria-hidden="true">→</span></a>
        <a href="/consultation-dietetique-visio">En visio <span aria-hidden="true">→</span></a>
      </nav>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Consultations et suivis diététiques", description, path, ["Arreau", "Vallée d’Aure", "France"])} />
      <JsonLd data={breadcrumbJsonLd("Consultations et tarifs", path)} />
    </main>
  );
}
