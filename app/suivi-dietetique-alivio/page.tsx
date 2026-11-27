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
  "Accompagnement diététique 5 j/7 — 160 € par mois",
  "Anna Lorand vous accompagne entre les consultations : carnet alimentaire, échanges cinq jours sur sept, ajustements et bilan chaque semaine. 160 € par mois.",
  path,
  "/anna-parapente.jpg",
);

export default function OngoingSupportPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Accompagnement 5 j/7"
        title="Entre deux"
        emphasis="rendez-vous."
        text="Vous aimeriez pouvoir reparler d’un repas ou d’une difficulté dans la semaine ? Je propose un suivi diététique cinq jours sur sept, à 160 € par mois."
        image="/anna-parapente.jpg"
        alt="Anna en parapente au-dessus des montagnes"
        tone="coral"
        compact
      />
      <Breadcrumbs current="Accompagnement 5 j/7" path={path} />
      <section className="content-section intro-grid">
        <h2>À quoi ressemble<br /><em>une semaine ?</em></h2>
        <div>
          <p className="lead">C’est vous qui tenez le carnet. De mon côté, je le lis et je vous accompagne à partir de ce que vous y notez.</p>
          <p>Vous pouvez par exemple ajouter la photo d’un repas au travail, noter une fringale ou me poser une question sur une recette. Ces échanges se passent dans l’application ALIVIO.</p>
        </div>
      </section>
      <section className="process-section" aria-label="L’accompagnement au fil de la semaine">
        <article>
          <h3>Au fil des repas</h3>
          <p>Je regarde votre carnet et je vous fais des suggestions quand c’est utile. On peut ainsi revenir sur une difficulté pendant que vous l’avez encore en tête.</p>
        </article>
        <article>
          <h3>Cinq jours sur sept</h3>
          <p>Je suis joignable par la messagerie. En fonction de nos échanges et de votre évolution, j’ajuste votre plan alimentaire et je suis vos mensurations.</p>
        </article>
        <article>
          <h3>Chaque semaine</h3>
          <p>Nous faisons un bilan de vos progrès et de vos objectifs. Je partage aussi de nouvelles recettes à essayer selon vos envies.</p>
        </article>
      </section>
      <section className="measure-band">
        <div>
          <p className="eyebrow light"><span /> Le tarif du suivi</p>
          <h2>160 €<br /><em>par mois.</em></h2>
        </div>
        <div>
          <p>Ce tarif couvre mon accompagnement entre les rendez-vous et le bilan hebdomadaire. Le suivi se règle lors de la consultation qui le précède.</p>
          <a className="text-link" href="/consultations-suivis-tarifs">Voir les consultations et leurs tarifs <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="content-section intro-grid">
        <h2>L’application<br /><em>du suivi.</em></h2>
        <div>
          <p>Votre carnet, la messagerie et les fiches que je vous remets sont réunis dans ALIVIO. Vous pouvez découvrir son fonctionnement et la télécharger sur votre téléphone.</p>
          <a className="text-link" href="/application-alivio">Découvrir l’application ALIVIO <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Accompagnement diététique 5 j/7", "Suivi mensuel avec Anna Lorand, échanges dans ALIVIO et bilan hebdomadaire.", path, "France")} />
      <JsonLd data={breadcrumbJsonLd("Accompagnement 5 j/7", path)} />
    </main>
  );
}
