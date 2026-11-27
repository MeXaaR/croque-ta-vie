import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata } from "../_data/site";
import "./ebiody.css";

const path = "/impedancemetre-ebiody";
const manufacturerUrl = "https://www.ebiody.com/produits/biody-xpert-3-impedancemetre-professionnel/";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "L’impédancemètre EBiody en consultation — Croque Ta Vie",
  "À Arreau ou à domicile, découvrez comment se déroule une mesure avec un impédancemètre EBiody et comment lire l’évolution de la composition corporelle.",
  path,
  "/images/ebiody-xpert-zm3.webp",
);

export default function BodyCompositionPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-compact page-hero-butter measure-hero">
        <div className="page-hero-copy">
          <p className="eyebrow light"><span /> L’impédancemètre EBiody</p>
          <h1>Au-delà<br /><em>du poids.</em></h1>
          <p>Au cabinet ou à domicile, je peux vous proposer une mesure de composition corporelle. Elle aide à comprendre ce qui évolue entre deux rendez-vous.</p>
        </div>
        <figure>
          <img src="/images/ebiody-xpert-zm3.webp" alt="Impédancemètre portatif blanc, avec sa poignée et ses deux électrodes à l’extrémité" width="821" height="226" />
          <figcaption>BIODY XPERT ZM 3, exemple de modèle de la gamme. <a href={manufacturerUrl}>Photo eBIODY</a></figcaption>
        </figure>
      </section>
      <Breadcrumbs current="L’impédancemètre" path={path} />
      <section className="content-section intro-grid">
        <h2>Que mesure<br /><em>l’appareil ?</em></h2>
        <div>
          <p className="lead">Deux personnes du même poids peuvent avoir une composition corporelle différente.</p>
          <p>L’impédancemètre fait passer un courant de très faible intensité et mesure la résistance qu’il rencontre. À partir de cette mesure, le logiciel estime notamment la quantité d’eau, la masse musculaire et la masse grasse. Nous lisons ces estimations ensemble.</p>
        </div>
      </section>
      <section className="content-section split-cards measure-visit" aria-label="La mesure en consultation">
        <article>
          <h3>Comment ça se passe ?</h3>
          <p>Nous commençons par discuter de vos objectifs. Si la mesure vous intéresse, je vous montre comment placer la main et le pied au contact des électrodes. L’appareil enregistre la mesure, puis nous regardons le résultat.</p>
        </article>
        <article>
          <h3>Avant la mesure</h3>
          <p>Si vous êtes enceinte ou si vous portez un dispositif médical électronique, comme un stimulateur cardiaque, dites-le-moi avant toute mesure. Vous pouvez aussi choisir de faire le bilan uniquement à partir de vos habitudes et de vos ressentis.</p>
        </article>
      </section>
      <section className="content-section measure-example">
        <div className="measure-example-copy">
          <div>
            <p className="eyebrow"><span /> Lire les résultats</p>
            <h2>Comparer deux<br /><em>rendez-vous.</em></h2>
          </div>
          <div>
            <p className="lead">En gris, le poids. En bleu, l’eau corporelle. En jaune, la masse grasse estimée.</p>
            <p>Dans cet exemple, les deux derniers points montrent que le poids augmente légèrement et que la quantité d’eau estimée reste stable. On peut lire chaque courbe séparément, puis en parler en regard de votre activité et de vos habitudes.</p>
          </div>
        </div>
        <figure>
          <a href="/images/ebiody-exemple-evolution.webp" aria-label="Agrandir l’exemple de courbes d’évolution du fabricant">
            <img src="/images/ebiody-exemple-evolution.webp" alt="Exemple BiodyManager. Entre les deux dernières mesures, le poids passe de 108 à 109 kg et l’eau corporelle reste à 53,59 litres." width="1200" height="500" loading="lazy" />
          </a>
          <figcaption>Exemple d’historique publié par le fabricant. <a href="/images/ebiody-exemple-evolution.webp">Agrandir les courbes</a> · <a href={manufacturerUrl}>Source eBIODY</a></figcaption>
        </figure>
      </section>
      <section className="measure-band">
        <h2>Au cabinet.<br /><em>À domicile.</em></h2>
        <div>
          <p>La mesure se fait en ma présence. En visio, nous suivons vos habitudes, vos ressentis et vos objectifs à partir de nos échanges et de votre carnet alimentaire.</p>
          <a className="text-link" href="/consultation-dietetique-domicile-vallee-aure">Voir les consultations en présentiel <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("L’impédancemètre", path)} />
    </main>
  );
}
