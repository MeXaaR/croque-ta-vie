import { Breadcrumbs } from "../_components/Breadcrumbs";
import { JsonLd } from "../_components/JsonLd";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { address, bookingUrl, breadcrumbJsonLd, email, pageMetadata, phoneDisplay, phoneHref } from "../_data/site";

const path = "/me-contacter";
export const dynamic = "force-static";
export const metadata = pageMetadata(
  "Me contacter et prendre rendez-vous à Arreau — Anna Lorand",
  "Réservez votre consultation diététique avec Anna Lorand ou contactez-la par téléphone ou par e-mail pour un rendez-vous, un atelier ou une intervention.",
  path, "/images/anna-portrait.webp",
);

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="contact-intro">
        <div className="contact-intro-copy">
          <p className="eyebrow"><span /> Me contacter</p>
          <h1>On prend<br /><em>rendez-vous ?</em></h1>
          <p>Vous pouvez choisir votre créneau sur ALIVIO. Pour une question, une demande à domicile ou un atelier, écrivez-moi ou appelez-moi directement.</p>
          <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Réserver sur ALIVIO <span aria-hidden="true">↗</span></a>
          <div className="contact-alternatives">
            <a href={phoneHref}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <figure className="contact-portrait">
          <img src="/images/anna-portrait.webp" alt="Anna Lorand en plein air" width="432" height="431" />
          <figcaption>Anna Lorand <span>Diététicienne à Arreau</span></figcaption>
        </figure>
      </section>
      <Breadcrumbs current="Me contacter" />
      <section className="availability section-narrow">
        <div className="availability-title">
          <p className="eyebrow"><span /> En pratique</p>
          <h2>Où me<br /><em>retrouver ?</em></h2>
        </div>
        <div className="schedule">
          <div><span className="place cabinet">Au cabinet</span><strong>Maison de santé d’Arreau</strong>
            <p>{address}<br />Lundi, mercredi et vendredi, de 12 h à 20 h.</p>
            <a className="text-link" href="/consultation-dietetique-domicile-vallee-aure#cabinet">Venir au cabinet <span>→</span></a></div>
          <div><span className="place home">À domicile</span><strong>Autour d’Arreau</strong>
            <p>Contactez-moi pour vérifier ensemble si je peux me déplacer chez vous.</p>
            <a className="text-link" href="/consultation-dietetique-domicile-vallee-aure#domicile">Voir les conditions <span>→</span></a></div>
          <div><span className="place visio">En visio</span><strong>Partout en France</strong>
            <p>Du lundi au vendredi, via Google Meet.</p>
            <a className="text-link" href="/consultation-dietetique-visio">Préparer la visio <span>→</span></a></div>
        </div>
      </section>
      <section className="content-section contact-questions" aria-labelledby="contact-questions">
        <div>
          <p className="eyebrow"><span /> Avant de réserver</p>
          <h2 id="contact-questions">Quel rendez-vous<br /><em>choisir ?</em></h2>
        </div>
        <div className="contact-answers">
          <h3>On se rencontre pour la première fois ?</h3>
          <p>Choisissez un bilan nutritionnel. Prévoyez 1 h 30 si vous venez seul, ou 2 h si vous venez en duo. Au cabinet comme en visio, on prend le temps de parler de vos habitudes et de ce qui vous amène.</p>
          <a className="text-link" href="/consultations-suivis-tarifs">Consulter les tarifs <span aria-hidden="true">→</span></a>
          <h3>On s’est déjà vus ?</h3>
          <p>Le suivi court dure 30 minutes, le suivi long une heure. Si vous hésitez, dites-moi simplement quels sujets vous souhaitez reprendre ensemble. Je pourrai vous orienter vers le créneau adapté.</p>
          <h3>Votre demande concerne un groupe ?</h3>
          <p>Pour une intervention, indiquez-moi le lieu, le nombre approximatif de participants et le sujet que vous aimeriez aborder. Pour un atelier cuisine à la Soulane, un message pour connaître la prochaine date suffit.</p>
          <a className="text-link" href={`mailto:${email}?subject=Renseignement%20sur%20un%20atelier`}>M’écrire pour un atelier <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("Me contacter", path)} />
    </main>
  );
}
