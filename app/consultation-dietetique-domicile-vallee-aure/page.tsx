import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { address, bookingUrl, breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/consultation-dietetique-domicile-vallee-aure";
const description = "Consultations diététiques au cabinet d’Arreau et à domicile dans un rayon de 30 km. Retrouvez les horaires, les conditions de déplacement et les tarifs.";

export const dynamic = "force-static";
export const metadata = pageMetadata("Consultations au cabinet à Arreau et à domicile — Croque Ta Vie", description, path, "/images/consultation-domicile.jpg");

export default function InPersonPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Consultations en vallée d’Aure" title="Au cabinet" emphasis="ou chez vous."
        text="Je vous accueille à la Maison de santé d’Arreau. Si vous déplacer est difficile, nous pouvons envisager un rendez-vous à votre domicile."
        image="/images/consultation-domicile.jpg" alt="Table de cuisine avec fruits et légumes face aux montagnes" tone="sky" compact />
      <Breadcrumbs current="Au cabinet et à domicile" path={path} />
      <section id="cabinet" className="local-band">
        <div>
          <p className="eyebrow"><span /> Au cabinet</p>
          <h2>Maison de santé<br /><em>d’Arreau.</em></h2>
        </div>
        <div className="schedule-card">
          <strong>{address}</strong>
          <p>Je vous reçois sur rendez-vous les lundis, mercredis et vendredis de 12 h à 20 h.</p>
          <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Réserver au cabinet <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section id="domicile" className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> À domicile</p>
          <h2>Autour<br /><em>d’Arreau.</em></h2>
        </div>
        <div>
          <p className="lead">Les visites à domicile s’adressent en priorité aux personnes qui ne peuvent pas se déplacer. J’interviens du lundi au vendredi, dans un rayon de 30 km autour d’Arreau.</p>
          <p>Je peux exceptionnellement aller jusqu’à Lannemezan lorsque plusieurs rendez-vous peuvent être regroupés sur une journée. Indiquez-moi votre commune et vos disponibilités pour que je puisse vous confirmer le déplacement.</p>
          <a className="text-link" href="/me-contacter">Demander une visite à domicile <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="measure-band">
        <div>
          <p className="eyebrow light"><span /> Le rendez-vous en présentiel</p>
          <h2>Un premier bilan.<br /><em>Puis un suivi.</em></h2>
        </div>
        <div>
          <p>Au cabinet comme chez vous, le bilan commence par un échange sur vos habitudes, vos besoins et vos objectifs. Vous pouvez aussi choisir une mesure avec l’impédancemètre EBiody.</p>
          <p>Nous décidons ensemble des premières pistes à essayer. Aux rendez-vous suivants, nous reprenons ce qui a bien marché et ce qui mérite d’être ajusté.</p>
          <a className="text-link" href="/impedancemetre-ebiody">Comprendre la mesure EBiody <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <nav className="content-section next-links" aria-label="Préparer sa consultation">
        <a href="/consultations-suivis-tarifs">Comparer les durées et les tarifs <span aria-hidden="true">→</span></a>
        <a href="/consultation-dietetique-visio">Consulter en visio <span aria-hidden="true">→</span></a>
      </nav>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Consultations diététiques au cabinet et à domicile", description, path, ["Arreau", "Vallée d’Aure", "Lannemezan"])} />
      <JsonLd data={breadcrumbJsonLd("Au cabinet et à domicile", path)} />
    </main>
  );
}
