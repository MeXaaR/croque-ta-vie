import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata } from "../_data/site";

const path = "/pourquoi-consulter-dieteticienne";

export const dynamic = "force-static";
export const metadata = pageMetadata(
  "Pourquoi consulter une diététicienne ? — Croque Ta Vie",
  "Publics, besoins et déroulé d’un accompagnement diététique avec Anna Lorand.",
  path,
  "/anna-escalade.jpg",
);

export default function WhyPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Pourquoi consulter ?"
        title="Votre situation."
        emphasis="Vos repères."
        text="De la petite enfance au grand âge, un accompagnement se construit autour de votre quotidien."
        image="/anna-escalade.jpg"
        alt="Anna pratique l’escalade dans les Hautes-Pyrénées"
        tone="coral"
        topTwoThirds
        position="center top"
      />
      <Breadcrumbs current="Pourquoi consulter" />

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Pour qui ?</p>
          <h2>À chaque âge,<br /><em>ses besoins.</em></h2>
        </div>
        <div>
          <p className="lead">L’alimentation nous concerne tous, mais les besoins évoluent avec l’âge, le rythme de vie et les périodes traversées.</p>
          <p>Je prends le temps d’écouter vos habitudes, vos contraintes et vos préférences pour construire un accompagnement adapté à votre quotidien.</p>
        </div>
      </section>

      <section className="reason-grid content-section">
        <article>
          <span>01</span>
          <h3>Nourrissons et enfants</h3>
          <p>Accompagner les premières étapes de l’alimentation et aider la famille à trouver des repères adaptés à l’âge de l’enfant.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Adolescents et adultes</h3>
          <p>Faire le point sur les habitudes, le rythme des repas et les contraintes du quotidien, sans imposer un modèle alimentaire rigide.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Grossesse et allaitement</h3>
          <p>Adapter les repères alimentaires à cette période particulière, en tenant compte des besoins, du confort et des recommandations du suivi médical.</p>
        </article>
        <article>
          <span>04</span>
          <h3>Sportifs et personnes âgées</h3>
          <p>Vérifier que les apports correspondent à l’activité, à la récupération ou à l’évolution des besoins au fil de l’âge.</p>
        </article>
      </section>

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Pour quels besoins ?</p>
          <h2>Un objectif clair.<br /><em>Une méthode réaliste.</em></h2>
        </div>
        <div>
          <p className="lead">Consulter ne se résume pas à perdre du poids.</p>
          <p>Un suivi peut aussi servir à mieux comprendre son alimentation, à l’adapter à une situation précise et à devenir progressivement autonome.</p>
        </div>
      </section>

      <section className="reason-grid content-section">
        <article>
          <span>01</span>
          <h3>Gestion du poids</h3>
          <p>Comprendre ce qui influence votre équilibre et construire des habitudes réalistes, sans régime strict ni aliment interdit hors nécessité médicale.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Besoins adaptés</h3>
          <p>Faire évoluer l’alimentation lorsqu’une pathologie, un trouble, une allergie ou une contrainte le nécessite, en complément du suivi médical.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Performance sportive</h3>
          <p>Organiser les repas et les apports autour des entraînements afin de mieux soutenir l’effort, la récupération et les objectifs sportifs.</p>
        </article>
        <article>
          <span>04</span>
          <h3>Faire le point</h3>
          <p>Vérifier que les besoins alimentaires sont couverts, mieux décoder ses sensations et acquérir des repères applicables au quotidien.</p>
        </article>
      </section>

      <section className="measure-band">
        <div>
          <p className="eyebrow light"><span /> Des outils, pas des verdicts</p>
          <h2>Mesurer.<br /><em>Comprendre.</em></h2>
        </div>
        <div>
          <p>Je peux relever des mesures et utiliser l’impédancemètre pour observer la composition corporelle. Ces repères servent à définir et ajuster des objectifs ; ils ne constituent ni un diagnostic ni une garantie de résultat.</p>
          <p>Des fiches et supports pratiques vous aident ensuite à appliquer les conseils au quotidien.</p>
        </div>
      </section>

      <section className="content-section next-links">
        <a href="/consultations-suivis-tarifs">Comparer les consultations <span>→</span></a>
        <a href="/suivi-dietetique-alivio">Découvrir ALIVIO <span>→</span></a>
        <a href="/consultation-dietetique-visio">Choisir la visio <span>→</span></a>
      </section>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("Pourquoi consulter", path)} />
    </main>
  );
}
