import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/consultation-dietetique-visio";
const description = "Consultez Anna Lorand en visio via Google Meet, du lundi au vendredi, partout en France. Le tarif du bilan et du suivi est le même qu’en présentiel.";

export const dynamic = "force-static";
export const metadata = pageMetadata("Consultation diététique en visio partout en France", description, path, "/images/consultation-visio.jpg");

export default function VisioPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Consultation en visio" title="La distance change." emphasis="Pas l’écoute."
        text="Nous échangeons via Google Meet, du lundi au vendredi, où que vous soyez en France."
        image="/images/consultation-visio.jpg" alt="Bureau avec ordinateur face aux montagnes" compact />
      <Breadcrumbs current="En visio" path={path} />
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Consulter à distance</p>
          <h2>Depuis<br /><em>chez vous.</em></h2>
        </div>
        <div>
          <p className="lead">Le bilan et les suivis se déroulent au même tarif qu’au cabinet ou à domicile.</p>
          <p>Vous habitez loin d’Arreau ou avez du mal à vous libérer pour un déplacement ? En visio aussi, nous prenons le temps de parler de vos habitudes, de vos besoins et de vos objectifs.</p>
          <a className="text-link" href="/consultations-suivis-tarifs">Voir les durées et les tarifs <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="process-section" aria-label="Les étapes du rendez-vous en visio">
        <article>
          <span>01</span><h3>Avant le rendez-vous</h3>
          <p>Prévoyez une connexion internet, un appareil équipé d’une caméra et un endroit calme. Si vous avez des documents utiles à l’échange, vous pouvez me les transmettre dans ALIVIO.</p>
        </article>
        <article>
          <span>02</span><h3>Pendant l’échange</h3>
          <p>Ouvrez le lien Google Meet reçu pour me rejoindre. Nous faisons le point et décidons ensemble de ce que vous pourrez essayer d’ici notre prochain rendez-vous.</p>
        </article>
        <article>
          <span>03</span><h3>Après la consultation</h3>
          <p>Vous retrouvez vos fiches, vos recettes et vos objectifs dans ALIVIO. En suivi, nous reprenons vos observations et les questions qui sont venues depuis le bilan.</p>
        </article>
      </section>
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Les repères du suivi</p>
          <h2>Vos habitudes,<br /><em>vos ressentis.</em></h2>
        </div>
        <div>
          <p className="lead">À distance, votre expérience au quotidien guide le suivi. Qu’est-ce qui est devenu plus simple ? Où avez-vous besoin d’un coup de main ?</p>
          <p>Si vous souhaitez une mesure avec l’impédancemètre EBiody, elle se fait en présentiel, au cabinet ou à domicile.</p>
          <a className="text-link" href="/consultation-dietetique-domicile-vallee-aure">Voir les possibilités en présentiel <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <ContactCta title="Envie de consulter en visio ?" />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Consultation diététique en visio", description, path, "France")} />
      <JsonLd data={breadcrumbJsonLd("En visio", path)} />
    </main>
  );
}
