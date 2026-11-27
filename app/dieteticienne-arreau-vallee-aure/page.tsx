import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { PageHero } from "../_components/PageHero";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, organizationJsonLd, pageMetadata } from "../_data/site";

const path = "/dieteticienne-arreau-vallee-aure";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "Diététicienne à Arreau et en Vallée d’Aure — Anna Lorand",
  "Découvrez Anna Lorand, diététicienne nutritionniste à la Maison de santé d’Arreau.",
  path,
  "/anna-cheval.jpg",
);

export default function AnnaPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Qui suis-je ? · Anna Lorand"
        title="Ancrée ici."
        emphasis="Ouverte au vivant."
        text="Une diététicienne de la vallée, passionnée de mouvement, de montagne et d’alimentation."
        image="/anna-cheval.jpg"
        alt="Anna à cheval dans la Vallée d’Aure"
        tone="sky"
      />
      <Breadcrumbs current="Qui suis-je ?" />

      <section className="content-section intro-grid">
        <div>
          <p className="eyebrow"><span /> Ma vision</p>
          <h2>Une approche solide.<br /><em>Pas rigide.</em></h2>
        </div>
        <div>
          <p className="lead">Je suis Anna Lorand, diététicienne nutritionniste, titulaire du BTS diététique.</p>
          <p>Je vous accompagne sans régime strict et sans diaboliser les aliments. Aucun aliment n’est interdit, sauf exception liée à votre santé : ce sont les quantités, les fréquences et l’équilibre d’ensemble qui comptent.</p>
          <p>Manger devrait rester un plaisir, pas devenir une contrainte. Le bien-être mental compte autant que la santé physique, la balance n’est pas la seule façon de mesurer les progrès et compter chaque calorie n’est pas systématiquement nécessaire.</p>
          <p>Mon rôle est de vous écouter, de prendre en compte vos besoins et vos contraintes, puis de vous aider à enrichir vos connaissances pour devenir progressivement autonome.</p>
        </div>
      </section>

      <section className="about anna-story">
        <div className="about-copy">
          <p className="eyebrow"><span /> En dehors du cabinet</p>
          <h2>Hyperactive,<br />touche-à-tout,<br /><em>amoureuse du vivant.</em></h2>
          <p>Native de la vallée, j’aime la montagne. Je la parcours à pied et à cheval, je la survole en parapente, je la grimpe en escalade et je la découvre aussi en spéléologie.</p>
          <p>À la maison, il y a des chats, des chiens, des lapins, des chevaux, des ânes et des oiseaux. La nature et le mouvement font partie de ma vie autant que le plaisir de bien manger.</p>
          <a className="button button-light" href="https://www.instagram.com/annaladiet" target="_blank" rel="noreferrer">Suivre @annaladiet <span aria-hidden="true">↗</span></a>
        </div>
        <div className="about-gallery">
          <figure className="photo photo-main"><img src="/anna-escalade.jpg" alt="Anna en pleine ascension sur une paroi rocheuse" loading="lazy" /></figure>
          <figure className="photo photo-small"><img src="/anna-randonnee.jpg" alt="Anna en randonnée dans les Hautes-Pyrénées" loading="lazy" /></figure>
          <figure className="photo photo-wide"><img src="/anna-cheval.jpg" alt="Anna à cheval en montagne" loading="lazy" /></figure>
        </div>
      </section>

      <section className="content-section intro-grid">
        <div><p className="eyebrow"><span /> Mon parcours</p><h2>De Toulouse<br /><em>à Arreau.</em></h2></div>
        <div>
          <p>J’ai suivi trois années de formation à l’EDNH de Toulouse, entre cours et stages, jusqu’à l’obtention d’un bachelor de nutritionniste, chargé de projet en nutrition. En parallèle, j’ai obtenu le BTS diététique, le diplôme qui m’a permis de devenir diététicienne.</p>
          <p>Après six mois aux Thermes de Capvern-les-Bains, d’abord comme stagiaire puis comme diététicienne, j’ai choisi de m’installer dans ma vallée, à la Maison de santé d’Arreau. Je poursuis ma formation autour de l’alimentation du sportif et de la nutrition végétale.</p>
          <a className="text-link" href="/approche-pluridisciplinaire">Mon travail à la Maison de santé <span>→</span></a>
        </div>
      </section>

      <ContactCta />
      <SiteFooter />
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={breadcrumbJsonLd("Qui suis-je ?", path)} />
    </main>
  );
}
