import { AlivioLogo } from "./_components/AlivioLogo";
import "./home-refresh.css";
import { ContactCta } from "./_components/ContactCta";
import { JsonLd } from "./_components/JsonLd";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { bookingUrl, organizationJsonLd, pageMetadata, websiteJsonLd } from "./_data/site";

export const metadata = pageMetadata("Croque Ta Vie, avec Anna — Diététicienne nutritionniste à Arreau", "Anna Lorand vous accompagne au cabinet d’Arreau, à domicile et en visio pour trouver un équilibre alimentaire durable.", "/", "/anna-randonnee.jpg");

const vision = [
  "Pas de régime strict, mais un rééquilibrage alimentaire",
  "Aucun aliment interdit, sauf nécessité médicale",
  "La fréquence à laquelle on mange un aliment compte aussi",
  "Le bien-être mental compte autant que la santé physique",
  "La balance n’est pas la seule mesure de vos progrès",
  "Bouger reste un vrai atout pour atteindre vos objectifs",
];

export default function Home() {
  return (
    <main className="home-page">
      <SiteHeader />

      <section className="hero hero-static" id="accueil" aria-label="Présentation de Croque Ta Vie avec Anna">
        <div className="hero-slide is-active">
          <img src="/anna-randonnee.jpg" alt="Anna en randonnée dans les Hautes-Pyrénées" style={{ objectPosition: "center 62%" }} />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light"><span />Anna Lorand · Arreau · Vallée d’Aure</p>
            <h1>Diététicienne<br /><em>nutritionniste</em></h1>
            <p className="hero-text">Consultations au cabinet d’Arreau, à domicile jusqu’à 30 km et en visio partout en France.</p>
            <div className="hero-actions">
              <a className="button button-coral home-booking" href={bookingUrl} target="_blank" rel="noreferrer">
                Prendre rendez-vous
                <span aria-hidden="true">↗</span>
              </a>
              <a className="ghost-link" href="#suivis">Découvrir les accompagnements <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </section>

      <ul className="ticker home-values" aria-label="Valeurs de l’accompagnement">
        {["Bienveillance", "Plaisir", "Mouvement", "Autonomie", "Équilibre"].map(value => (
          <li key={value}>{value}</li>
        ))}
      </ul>

      <section className="welcome section-narrow home-welcome" id="anna">
        <div className="home-welcome-copy">
          <p className="eyebrow"><span /> Bienvenue</p>
          <h2>L’alimentation,<br /><em>un vrai atout.</em></h2>
          <p className="lead">Je suis Anna Lorand, diététicienne nutritionniste.</p>
          <p>Je vous accompagne pour trouver un équilibre qui vous convient et garder le plaisir de manger.</p>
          <a className="text-link" href="/dieteticienne-arreau-vallee-aure">Qui suis-je ? <span aria-hidden="true">→</span></a>
        </div>
        <figure className="welcome-portrait">
          <img src="/images/anna-burger.webp" width="570" height="1013" loading="lazy" alt="Anna s’apprête à croquer dans un burger." />
        </figure>
      </section>

      <section className="vision" id="vision">
        <div className="vision-title">
          <p className="eyebrow light"><span /> Ma vision de la diététique</p>
          <h2>Une approche solide.<br /><em>Pas rigide.</em></h2>
          <div className="burger-note">
            <strong>Le burger ne fait pas grossir.</strong>
            <span>Les légumes ne font pas maigrir non plus.</span>
          </div>
          <p className="quantity-note">Tout est une question de quantité.</p>
        </div>
        <div className="vision-list">
          {vision.map((item, index) => (
            <div className="vision-item" key={item}><span>0{index + 1}</span><p>{item}</p></div>
          ))}
        </div>
      </section>

      <section className="role section-narrow">
        <div>
          <p className="eyebrow"><span /> Mon rôle</p>
          <h2>Vous écouter.<br /><em>Vous rendre autonome.</em></h2>
        </div>
        <div className="role-copy">
          <p className="lead">L’alimentation nous concerne tous.</p>
          <p>Quel que soit votre âge, vos contraintes ou votre problématique, je prends en considération vos besoins.</p>
          <p>L’objectif est de vous donner des repères et de vous soutenir jusqu’à ce que vous puissiez faire vos propres choix.</p>
          <a className="text-link" href="/pourquoi-consulter-dieteticienne">Savoir pourquoi consulter <span>→</span></a>
        </div>
      </section>

      <section className="resources section-narrow" id="ressources">
        <div className="resource-stack" aria-label="Aperçu de cinq fiches pratiques créées par Anna">
          <figure className="resource-card"><img src="/ressources/assiette-equilibree-1.jpg" alt="Fiche pratique : composer un repas équilibré" /></figure>
          <figure className="resource-card"><img src="/ressources/charcuterie-1.jpg" alt="Fiche pratique : repères nutritionnels sur la charcuterie" /></figure>
          <figure className="resource-card"><img src="/ressources/fromages-1.jpg" alt="Fiche pratique : repères nutritionnels sur les fromages" /></figure>
          <figure className="resource-card"><img src="/ressources/one-pot-1.jpg" alt="Fiche pratique : préparer un repas complet en one pot" /></figure>
          <figure className="resource-card"><img src="/ressources/oeufs-1.jpg" alt="Fiche pratique : comprendre et choisir les œufs" /></figure>
        </div>
        <div className="resource-copy">
          <p className="eyebrow"><span /> Des supports faits maison</p>
          <h2>Comprendre mieux.<br /><em>Choisir librement.</em></h2>
          <p className="lead">Des repères simples à garder sous la main.</p>
          <p>Au fil de votre accompagnement, je vous remets des fiches visuelles conçues pour transformer les conseils de la consultation en gestes concrets au quotidien.</p>
          <ul className="resource-topics">
            <li>Composer une assiette équilibrée</li>
            <li>Comparer les aliments sans les diaboliser</li>
            <li>Trouver des idées de repas simples</li>
            <li>Comprendre portions et informations nutritionnelles</li>
          </ul>
          <p className="resource-note">Vous retrouvez dans ALIVIO les fiches que nous avons choisies ensemble.</p>
          <a className="text-link" href="/mes-outils-de-travail">Découvrir mes outils de travail <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="followups" id="suivis">
        <div className="followups-head">
          <p className="eyebrow"><span /> Les accompagnements</p>
          <h2>Votre objectif.<br /><em>Votre rythme.</em></h2>
          <p>Un rendez-vous pour faire le point, un soutien entre deux séances ou un atelier pour apprendre en groupe.</p>
        </div>
        <div className="followup-grid">
          <article>
            <span className="card-kicker">Bilan et consultations</span>
            <h3>Individuel ou en duo</h3>
            <p>Au cabinet, chez vous ou en visio, nous faisons le point sur vos habitudes et choisissons ensemble ce que vous aimeriez changer.</p>
            <a className="text-link" href="/consultations-suivis-tarifs">Voir les formats et tarifs <span aria-hidden="true">→</span></a>
          </article>
          <article>
            <span className="card-kicker">Entre les rendez-vous</span>
            <h3>Suivi quotidien</h3>
            <p>Vous tenez votre carnet alimentaire dans ALIVIO. Je vous accompagne cinq jours sur sept, avec un bilan chaque semaine.</p>
            <a className="text-link" href="/suivi-dietetique-alivio">Découvrir le suivi 5 j/7 <span aria-hidden="true">→</span></a>
          </article>
          <article id="ateliers">
            <span className="card-kicker">En groupe</span>
            <h3>Atelier de groupe</h3>
            <p>Envie de mieux manger ? Venez cuisiner à la Soulane ou échanger autour d’un thème qui vous intéresse.</p>
            <a className="text-link" href="/ateliers-dietetiques-vallee-aure">Découvrir les ateliers <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </section>

      <section id="outils-de-travail" className="section-narrow home-tools" aria-labelledby="home-tools-title">
        <h2 id="home-tools-title">Mes outils <em>de travail.</em></h2>
        <div className="home-tools-grid">
          <article className="home-tool home-tool-alivio">
            <h3><AlivioLogo /></h3>
            <p>Votre carnet, nos échanges et vos fiches pratiques réunis dans une application.</p>
            <a className="text-link" href="/application-alivio">Découvrir l’application <span aria-hidden="true">→</span></a>
            <div className="app-links" aria-label="Télécharger l’application patient ALIVIO">
              <a href="https://apps.apple.com/fr/app/alivio/id1502455021" target="_blank" rel="noreferrer">Télécharger sur iPhone <span aria-hidden="true">↗</span></a>
              <a href="https://play.google.com/store/apps/details?id=fr.alivio.app&hl=fr" target="_blank" rel="noreferrer">Télécharger sur Android <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="home-tool home-tool-ebiody">
            <h3>EBiody</h3>
            <p>Lors d’un rendez-vous en présentiel, l’impédancemètre nous aide à suivre l’évolution de votre composition corporelle.</p>
            <a className="text-link" href="/impedancemetre-ebiody">Comment se passe la mesure ? <span aria-hidden="true">→</span></a>
          </article>
          <article className="home-tool home-tool-team">
            <h3>Une approche pluridisciplinaire</h3>
            <p>Je consulte à la Maison de santé d’Arreau, où travaillent des professionnels de plusieurs disciplines.</p>
            <a className="text-link" href="/approche-pluridisciplinaire">Découvrir cette approche <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </section>

      <section className="availability section-narrow">
        <div className="availability-title"><p className="eyebrow"><span /> Disponibilités</p><h2>Trois façons<br /><em>de se rencontrer.</em></h2></div>
        <div className="schedule">
          <div><span className="place cabinet">Cabinet</span><strong>Arreau</strong><p>Lundi, mercredi, vendredi<br />12 h — 20 h</p><a className="text-link" href="/consultation-dietetique-domicile-vallee-aure#cabinet">Voir le cabinet <span>→</span></a></div>
          <div><span className="place home">À domicile</span><strong>30 km autour d’Arreau</strong><p>Du lundi au vendredi<br />selon les créneaux disponibles</p><a className="text-link" href="/consultation-dietetique-domicile-vallee-aure#domicile">Voir les modalités <span>→</span></a></div>
          <div><span className="place visio">En visio</span><strong>Partout en France</strong><p>Google Meet · lundi au vendredi<br />selon les créneaux disponibles</p><a className="text-link" href="/consultation-dietetique-visio">Voir la visio <span>→</span></a></div>
        </div>
        <div className="refund-note">Certaines mutuelles remboursent les consultations diététiques. Pensez à vérifier les modalités de votre contrat.</div>
      </section>

      <ContactCta /><SiteFooter /><JsonLd data={organizationJsonLd} /><JsonLd data={websiteJsonLd} />
    </main>
  );
}
