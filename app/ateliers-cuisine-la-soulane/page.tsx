import { Breadcrumbs } from "../_components/Breadcrumbs";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "../_data/site";

const path = "/ateliers-cuisine-la-soulane";
const description = "Cuisiner avec Anna Lorand à la Soulane, à Jézeau en vallée d’Aure. Découvrez une idée à essayer chez vous, l’accès au lieu et comment participer à un atelier.";

export const dynamic = "force-static";
export const metadata = pageMetadata("Ateliers cuisine à la Soulane — Croque Ta Vie", description, path, "/images/ateliers-dietetiques.jpg");

export default function SoulanePage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Ateliers cuisine" title="En cuisine," emphasis="à la Soulane."
        text="À Jézeau, en vallée d’Aure, on se retrouve autour d’une recette pour parler de ce qu’on mange et de ce qu’on aime cuisiner."
        image="/images/ateliers-dietetiques.jpg" alt="Ingrédients et ustensiles disposés sur une table" tone="coral" compact />
      <Breadcrumbs current="Ateliers cuisine à la Soulane" path={path} />
      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Une idée à essayer chez vous</p>
          <h2>Un repas dans<br /><em>une casserole.</em></h2>
        </div>
        <div>
          <p className="lead">Il vous reste deux carottes, du riz et des pois chiches ? Voilà déjà de quoi imaginer le dîner. C’est le principe du « one pot », un plat où tout cuit dans le même récipient.</p>
          <p>Dans ma fiche, je propose plusieurs façons de le composer. On choisit ses légumes, son féculent, puis on joue avec ce qu’on a sous la main. Du thym et de l’ail donneront un plat bien différent du même mélange relevé au gingembre.</p>
          <a className="text-link" href="/ressources/one-pot-1.jpg">Ouvrir ma fiche illustrée « Le one pot » <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="content-section reason-grid" aria-label="Préparer un atelier cuisine">
        <article>
          <h3>Quelle recette vous intéresse ?</h3>
          <p>Peut-être cherchez-vous une idée pour cuisiner les légumes que vous achetez chaque semaine. Ou une version végétarienne d’un plat que tout le monde aime à la maison. Vous pouvez me suggérer une recette, même si vous n’avez encore jamais osé la préparer.</p>
        </article>
        <article>
          <h3>Avant de vous inscrire</h3>
          <p>Demandez-moi quel plat est prévu et ce qu’il faut apporter. Si un ingrédient vous pose problème ou si vous aimeriez venir avec un enfant, précisez-le dans votre message. Nous verrons ensemble si l’atelier vous convient.</p>
        </article>
      </section>
      <section className="local-band">
        <div>
          <p className="eyebrow"><span /> Venir à Jézeau</p>
          <h2>Où se trouve<br /><em>la Soulane ?</em></h2>
          <p>Cette ancienne colonie de vacances accueille aujourd’hui un lieu associatif où l’on travaille, crée et partage des repas. Son café-restaurant s’appelle la Cantoche.</p>
          <a className="text-link" href="https://lasoulane.com/">Découvrir le lieu et la Cantoche <span aria-hidden="true">↗</span></a>
        </div>
        <div className="schedule-card">
          <strong>1, impasse de la Couménie<br />65240 Jézeau</strong>
          <p>Depuis Arreau, suivez la direction de Jézeau. À l’entrée du village, tournez à gauche juste après le pont sur le ruisseau de Lastie.</p>
          <a className="text-link" href="https://lasoulane.com/infospratiques/">Voir les accès sur le site de la Soulane <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="contact page-contact">
        <div>
          <p className="eyebrow light"><span /> Participer</p>
          <h2>Le prochain<br /><em>atelier cuisine.</em></h2>
        </div>
        <div className="contact-panel">
          <p>Pour connaître la prochaine date et le tarif, contactez-moi en précisant « atelier cuisine à la Soulane ». Vous pouvez aussi me dire quel plat vous aimeriez apprendre à préparer.</p>
          <a className="button button-coral" href="/me-contacter">Me contacter pour la Soulane <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <nav className="content-section next-links" aria-label="Autres formats collectifs">
        <a href="/interventions-et-ateliers">Découvrir les ateliers thématiques <span aria-hidden="true">→</span></a>
        <a href="/ateliers-dietetiques-vallee-aure">Tous les ateliers <span aria-hidden="true">→</span></a>
      </nav>
      <SiteFooter />
      <JsonLd data={serviceJsonLd("Ateliers cuisine à la Soulane", description, path, "Vallée d’Aure")} />
      <JsonLd data={breadcrumbJsonLd("Ateliers cuisine à la Soulane", path)} />
    </main>
  );
}
