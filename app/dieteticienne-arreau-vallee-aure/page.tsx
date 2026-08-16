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
        eyebrow="Anna Lorand · Vallée d’Aure"
        title="Ancrée ici."
        emphasis="Ouverte au vivant."
        text="Une diététicienne de la vallée, passionnée de mouvement, de montagne et d’alimentation."
        image="/anna-cheval.jpg"
        alt="Anna à cheval dans la Vallée d’Aure"
        tone="sky"
      />
      <Breadcrumbs current="Anna à Arreau" />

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

      <section className="content-section split-cards">
        <article>
          <span>01</span>
          <h3>De la formation au cabinet</h3>
          <p>Attirée depuis toujours par la santé et le bien-être, j’ai suivi trois années de formation à l’EDNH de Toulouse, entre cours et stages, jusqu’à l’obtention d’un bachelor de nutritionniste, chargé de projet en nutrition.</p>
          <p>En parallèle, j’ai travaillé pour obtenir le BTS diététique, le diplôme qui m’a permis de devenir diététicienne. Je poursuis ma formation autour de l’alimentation du sportif et de la nutrition végétale.</p>
          <p>Après six mois aux Thermes de Capvern-les-Bains, d’abord comme stagiaire puis comme diététicienne, j’ai choisi de m’installer dans ma vallée, à la Maison de santé d’Arreau.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Qui suis-je vraiment ?</h3>
          <p>Native de la vallée et de nature hyperactive, je suis une amoureuse de la nature, des animaux et des sports de plein air.</p>
          <p>Je parcours la montagne à pied et à cheval, je la survole en parapente, je la grimpe en escalade et je la redécouvre en spéléologie.</p>
          <p>Chats, chiens, lapins, chevaux, ânes et oiseaux ont aussi rejoint ma tribu au fil du temps. Ce lien quotidien au vivant et au mouvement nourrit ma manière d’accompagner : avec curiosité, énergie et bonne humeur.</p>
        </article>
      </section>

      <section className="local-band">
        <div>
          <p className="eyebrow light"><span /> Au cabinet</p>
          <h2>Maison de santé<br /><em>d’Arreau.</em></h2>
        </div>
        <div className="schedule-card">
          <strong>7 avenue de la Gare<br />65240 Arreau</strong>
          <p>Lundi, mercredi et vendredi<br />12 h — 20 h</p>
          <p>Les consultations sont également possibles à domicile autour d’Arreau et en visio partout en France.</p>
          <a className="button" href="/consultations-suivis-tarifs">Voir les consultations <span>→</span></a>
        </div>
      </section>

      <section className="content-section next-links">
        <a href="/consultation-dietetique-domicile-vallee-aure">Consultation à domicile <span>→</span></a>
        <a href="/consultation-dietetique-visio">Consultation en visio <span>→</span></a>
      </section>
      <ContactCta />
      <SiteFooter />
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={breadcrumbJsonLd("Anna à Arreau", path)} />
    </main>
  );
}
