import { ContactCta } from "./_components/ContactCta";
import { JsonLd } from "./_components/JsonLd";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { bookingUrl, organizationJsonLd, pageMetadata, websiteJsonLd } from "./_data/site";

export const metadata = pageMetadata("Croque Ta Vie, avec Anna — Diététicienne nutritionniste à Arreau", "Anna Lorand vous accompagne au cabinet d’Arreau, à domicile et en visio pour trouver un équilibre alimentaire durable.", "/", "/anna-randonnee.jpg");

const vision = [
  "Pas de régime strict, mais un rééquilibrage alimentaire",
  "Aucun aliment interdit, sauf nécessité médicale",
  "Tout est une question de quantités et de fréquences",
  "Le bien-être mental compte autant que la santé physique",
  "La balance n’est pas la seule mesure de vos progrès",
  "Bouger reste un vrai atout pour atteindre vos objectifs",
];

export default function Home() {
  return (
    <main>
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
              <a className="button button-coral" href={bookingUrl} target="_blank" rel="noreferrer">Réserver une consultation <span>↗</span></a>
              <a className="ghost-link" href="/consultations-suivis-tarifs">Voir les consultations <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Valeurs de l’accompagnement">
        <div>BIENVEILLANCE <span>✦</span> PLAISIR <span>✦</span> MOUVEMENT <span>✦</span> AUTONOMIE <span>✦</span> ÉQUILIBRE</div>
      </div>

      <section className="welcome section-narrow">
        <p className="eyebrow"><span /> Bienvenue</p>
        <div className="welcome-grid">
          <h2>L’alimentation,<br /><em>un vrai atout.</em></h2>
          <div>
            <p className="lead">Je suis Anna Lorand, diététicienne nutritionniste.</p>
            <p>Ici, vous allez découvrir comment l’alimentation peut améliorer votre santé physique et votre bien-être mental. Je vous accompagne pour trouver votre équilibre de vie idéal, sans sacrifier le plaisir de manger.</p>
          </div>
        </div>
      </section>

      <section className="vision" id="vision">
        <div className="vision-title">
          <p className="eyebrow light"><span /> Ma vision de la diététique</p>
          <h2>Une approche solide.<br /><em>Pas rigide.</em></h2>
          <div className="burger-note">
            <strong>Le burger ne fait pas grossir.</strong>
            <span>Les légumes ne font pas maigrir non plus.</span>
          </div>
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
          <p>Quel que soit votre âge, vos contraintes ou votre problématique, je prends en considération vos besoins. L’objectif : enrichir vos connaissances, vous soutenir et vous rendre progressivement autonome.</p>
            <p>Entre les rendez-vous, je reste disponible via la messagerie ALIVIO. Vous y retrouvez aussi des documents pratiques, vos objectifs et des recettes saines et gourmandes.</p>
          <a className="text-link" href="/pourquoi-consulter-dieteticienne">Savoir pourquoi consulter <span>→</span></a>
        </div>
      </section>

      <section className="about" id="anna">
        <div className="about-copy">
          <p className="eyebrow light"><span /> Qui suis-je vraiment ?</p>
          <h2>Hyperactive,<br />touche-à-tout,<br /><em>amoureuse du vivant.</em></h2>
          <p>Amatrice de sport en plein air et de sensations fortes, j’ai vite compris que, pour obtenir un corps solide et en bonne santé, il fallait lui apporter un carburant de qualité.</p>
          <p>Native de la vallée, j’aime la montagne : je la parcours à pied et à cheval, je la survole en parapente et je la grimpe en escalade. Je partage aussi mon quotidien avec toute une tribu d’animaux.</p>
          <a className="button button-light" href="https://www.instagram.com/annaladiet" target="_blank" rel="noreferrer">Suivre @annaladiet <span>↗</span></a>
        </div>
        <div className="about-gallery">
          <figure className="photo photo-main"><img src="/anna-escalade.jpg" alt="Anna pratique l’escalade en extérieur" /></figure>
          <figure className="photo photo-small"><img src="/anna-randonnee.jpg" alt="Anna en randonnée dans les Hautes-Pyrénées" /></figure>
          <figure className="photo photo-wide"><img src="/anna-cheval.jpg" alt="Anna à cheval dans la vallée" /></figure>
          <div className="carrot-card"><img src="/croque-ta-vie-carotte.png" alt="La carotte mascotte de Croque Ta Vie" /><span>Croquez la vie !</span></div>
        </div>
      </section>

      <section className="strengths section-narrow">
        <p className="eyebrow"><span /> Mes atouts</p>
        <div className="strength-grid">
          <article><span>01</span><h3>Un suivi personnalisé 5j/7</h3><p>Vous n’êtes pas seul entre deux consultations.</p></article>
          <article><span>02</span><h3>L’application ALIVIO</h3><p>Messagerie, carnet alimentaire, recettes, documents et suivi des progrès.</p></article>
          <article><span>03</span><h3>Un impédancemètre professionnel</h3><p>Une lecture précise de votre composition corporelle, sans se limiter au poids.</p></article>
        </div>
      </section>

      <section className="followups" id="suivis">
        <div className="followups-head">
          <p className="eyebrow light"><span /> Les suivis diététiques</p>
          <h2>Votre objectif.<br /><em>Votre rythme.</em></h2>
          <p>Je vous accompagne avec bonne humeur et bienveillance, en présentiel ou à distance.</p>
        </div>
        <div className="followup-grid">
          <article>
            <span className="card-kicker">Premier rendez-vous · environ 1 h 30</span>
            <h3>Le bilan nutritionnel</h3>
            <p>Mode de vie, habitudes, santé, mesures et objectifs : nous posons ensemble les bases d’un suivi entièrement personnalisé.</p>
            <a className="text-link" href="/consultations-suivis-tarifs">Voir les tarifs <span>→</span></a>
          </article>
          <article>
            <span className="card-kicker">Rendez-vous suivants · 1 h ou 30 min</span>
            <h3>Les consultations de suivi</h3>
            <p>Nous faisons le point sur vos progrès et difficultés, puis ajustons vos objectifs pour continuer à avancer durablement.</p>
            <a className="text-link" href="/consultations-suivis-tarifs">Comparer les formats <span>→</span></a>
          </article>
          <article>
            <span className="card-kicker">Cabinet & domicile</span>
            <h3>La mesure EBiody</h3>
            <p>Masse graisseuse, musculaire, hydrique et osseuse : une mesure professionnelle pour suivre ce que la balance seule ne montre pas.</p>
            <a className="text-link" href="/pourquoi-consulter-dieteticienne">Pourquoi consulter ? <span>→</span></a>
          </article>
        </div>
      </section>

      <section className="tools section-narrow">
        <article className="tool-card alivio">
          <div><p className="eyebrow light"><span /> Votre suivi dans la poche</p><h2>ALIVIO</h2></div>
          <p>Complétez votre carnet alimentaire, échangez avec moi, retrouvez recettes, documents, objectifs et statistiques au même endroit.</p>
          <div className="app-links" aria-label="Télécharger l’application patient ALIVIO">
            <a href="https://apps.apple.com/fr/app/alivio/id1502455021" target="_blank" rel="noreferrer">Télécharger sur iPhone <span>↗</span></a>
            <a href="https://play.google.com/store/apps/details?id=fr.alivio.app&hl=fr" target="_blank" rel="noreferrer">Télécharger sur Android <span>↗</span></a>
          </div>
          <a href="/suivi-dietetique-alivio">Découvrir le suivi ALIVIO <span>→</span></a>
        </article>
        <article className="tool-card ebiody">
          <div><p className="eyebrow"><span /> Mesurer autrement</p><h2>EBiody</h2></div>
          <p>L’impédancemètre mesure précisément les principaux composants du corps et permet de suivre votre évolution au-delà du simple chiffre affiché sur une balance.</p>
          <span className="mini-note">Disponible pour les consultations en présentiel</span>
        </article>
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
          <p className="resource-note">Ces supports sont adaptés aux besoins abordés pendant votre suivi et restent disponibles dans ALIVIO.</p>
        </div>
      </section>

      <section className="availability section-narrow">
        <div className="availability-title"><p className="eyebrow"><span /> Disponibilités</p><h2>Trois façons<br /><em>de se rencontrer.</em></h2></div>
        <div className="schedule">
          <div><span className="place cabinet">Cabinet</span><strong>Arreau</strong><p>Lundi, mercredi, vendredi<br />12 h — 20 h</p><a className="text-link" href="/dieteticienne-arreau-vallee-aure">Découvrir <span>→</span></a></div>
          <div><span className="place home">À domicile</span><strong>30 km autour d’Arreau</strong><p>Du lundi au vendredi<br />selon les créneaux disponibles</p><a className="text-link" href="/consultation-dietetique-domicile-vallee-aure">Découvrir <span>→</span></a></div>
          <div><span className="place visio">En visio</span><strong>Partout en France</strong><p>Google Meet · lundi au vendredi<br />selon les créneaux disponibles</p><a className="text-link" href="/consultation-dietetique-visio">Découvrir <span>→</span></a></div>
        </div>
        <div className="refund-note">Certaines mutuelles remboursent les consultations diététiques. Pensez à vérifier les modalités de votre contrat.</div>
      </section>

      <section className="workshops" id="ateliers">
        <div className="workshop-copy">
          <p className="eyebrow light"><span /> Ateliers diététiques en vallée d’Aure</p>
          <h2>Apprendre ensemble.<br /><em>Agir pour soi.</em></h2>
          <p>Des ateliers d’une heure pour apprendre, échanger et découvrir de nouvelles approches avec des personnes qui partagent les mêmes problématiques.</p>
          <a className="button button-light" href="/ateliers-dietetiques-vallee-aure">Découvrir les ateliers <span>→</span></a>
          <p className="workshop-return">Les ateliers reviennent fin de l’année 2026.</p>
        </div>
        <ul>
          <li>Déchiffrer les étiquettes alimentaires</li>
          <li>Alléger ou enrichir ses plats du quotidien</li>
          <li>Alimentation végétarienne et allergies</li>
          <li>Microbiote et alimentation anti-inflammatoire</li>
          <li>Diversification alimentaire avec bébé</li>
        </ul>
      </section>

      <ContactCta /><SiteFooter /><JsonLd data={organizationJsonLd} /><JsonLd data={websiteJsonLd} />
    </main>
  );
}
