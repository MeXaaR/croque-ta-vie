import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/consultation-dietetique-domicile-vallee-aure";

export const dynamic = "force-static";
export const metadata = pageMetadata(
  "Consultation diététique à domicile en Vallée d’Aure",
  "Anna Lorand se déplace à domicile en priorité lorsque vous ne pouvez pas vous déplacer, du lundi au vendredi autour d’Arreau.",
  path,
  "/images/consultation-domicile.jpg",
);

export default function HomeVisitPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Consultation à domicile"
        title="Je viens"
        emphasis="jusqu’à vous."
        text="Une consultation chez vous lorsque vous ne pouvez pas vous déplacer, du lundi au vendredi."
        image="/images/consultation-domicile.jpg"
        alt="Table de cuisine chaleureuse avec fruits et légumes face aux montagnes"
        tone="sky"
      />
      <Breadcrumbs current="Consultation à domicile" />

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Vallée d’Aure</p>
          <h2>Chez vous.<br /><em>Quand vous déplacer n’est pas possible.</em></h2>
        </div>
        <div>
          <p className="lead">La consultation à domicile est réservée en priorité aux personnes qui ne peuvent pas se déplacer.</p>
          <p>J’interviens habituellement dans un rayon maximal de 30 km autour d’Arreau, du lundi au vendredi. Le rendez-vous permet de bénéficier du même temps d’écoute, des mêmes objectifs personnalisés et des mêmes supports qu’au cabinet, directement chez vous.</p>
          <p>Lors de votre demande, précisez votre adresse et votre situation afin que je puisse vérifier si le déplacement est possible et vous proposer un créneau adapté.</p>
        </div>
      </section>

      <section className="reason-grid content-section">
        <article>
          <span>01</span>
          <h3>Si vous ne pouvez pas vous déplacer</h3>
          <p>Ce format s’adresse en priorité aux personnes pour lesquelles venir au cabinet n’est pas possible. La consultation se déroule alors à domicile, dans un cadre familier, avec un accompagnement construit autour de vos besoins et de votre quotidien.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Parfois jusqu’à Lannemezan</h3>
          <p>Je peux exceptionnellement organiser des rendez-vous à domicile dans le secteur de Lannemezan lorsque je peux regrouper plusieurs clients au cours d’une même journée. Cette possibilité dépend donc de l’organisation des déplacements et doit être confirmée avec moi.</p>
        </article>
      </section>

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Comment ça se passe ?</p>
          <h2>Une organisation claire.<br /><em>Un suivi personnalisé.</em></h2>
        </div>
        <div>
          <p className="lead">Tout commence par une demande précisant votre lieu de résidence et votre impossibilité de vous déplacer.</p>
          <p>Une fois le déplacement confirmé, la consultation suit le même principe qu’au cabinet : faire le point sur votre situation, comprendre vos habitudes et définir ensemble des objectifs adaptés. Les repères et documents utiles restent ensuite accessibles dans ALIVIO.</p>
        </div>
      </section>

      <section className="process-section">
        <article>
          <span>01</span>
          <h3>Faites votre demande</h3>
          <p>Indiquez votre adresse, votre situation et vos disponibilités du lundi au vendredi.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Confirmez le déplacement</h3>
          <p>Je vérifie votre localisation et l’organisation de ma tournée avant de confirmer le rendez-vous à domicile.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Poursuivez votre suivi</h3>
          <p>Après l’échange, retrouvez vos objectifs, vos documents et les éléments utiles à votre accompagnement dans ALIVIO.</p>
        </article>
      </section>

      <section className="feature-list">
        <div><span>01</span><p>En priorité si vous ne pouvez pas vous déplacer</p></div>
        <div><span>02</span><p>Dans un rayon de 30 km autour d’Arreau</p></div>
        <div><span>03</span><p>Du lundi au vendredi</p></div>
        <div><span>04</span><p>Secteur de Lannemezan selon regroupement des rendez-vous</p></div>
      </section>

      <section className="content-section next-links">
        <a href="/consultations-suivis-tarifs">Voir les tarifs <span>→</span></a>
        <a href="/consultation-dietetique-visio">Découvrir la consultation en visio <span>→</span></a>
        <a href="/pourquoi-consulter-dieteticienne">Pourquoi consulter ? <span>→</span></a>
      </section>
      <ContactCta title="Besoin d’une consultation à domicile ?" />
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Consultation diététique à domicile", "Consultation diététique à domicile en priorité pour les personnes qui ne peuvent pas se déplacer, dans un rayon de 30 km autour d’Arreau.", path, ["Arreau", "Vallée d’Aure", "Lannemezan"])} />
      <JsonLd data={breadcrumbJsonLd("Consultation à domicile", path)} />
    </main>
  );
}
