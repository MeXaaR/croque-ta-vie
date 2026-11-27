import { AlivioLogo } from "../_components/AlivioLogo";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata } from "../_data/site";
import "./application.css";

const path = "/application-alivio";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "ALIVIO, votre application patient — Croque Ta Vie",
  "Découvrez le carnet alimentaire, la messagerie et les fiches partagées par Anna dans ALIVIO. Retrouvez les liens de téléchargement pour iPhone et Android.",
  path,
  "/images/alivio-patient-accueil.webp",
);

const screens = [
  {
    title: "Votre carnet alimentaire",
    description: "Prenez une photo de votre repas ou notez une sensation de faim, une activité, une émotion. Nous pourrons y revenir ensemble au prochain rendez-vous.",
    image: "carnet",
    alt: "Dans le carnet, un déjeuner photographié apparaît au-dessus des émotions et de la quantité d’eau notées dans la journée.",
  },
  {
    title: "Nos échanges et vos fiches",
    description: "Depuis votre espace de suivi, ouvrez la messagerie pour me poser une question. Vous y retrouvez aussi mes conseils, vos documents et les objectifs que nous avons choisis ensemble.",
    image: "suivi",
    alt: "L’écran de suivi réunit le prochain rendez-vous, la messagerie et les notes partagées.",
  },
  {
    title: "Des idées pour vos repas",
    description: "Quand les idées manquent, ouvrez l’onglet Recettes. Vous pouvez parcourir les plats et desserts partagés et retrouver celui que vous aimeriez préparer.",
    image: "recettes",
    alt: "L’onglet Recettes présente les plats et desserts sous forme de liste avec une photo pour chaque idée.",
  },
];

export default function PatientAppPage() {
  return (
    <main className="patient-app">
      <SiteHeader />
      <section className="patient-app-intro">
        <div className="patient-app-intro-copy">
          <p className="eyebrow"><span /> Mes outils de travail</p>
          <h1>Votre suivi<br /><span className="patient-app-name">avec <AlivioLogo /></span></h1>
          <p>Une question après la consultation ? Une recette à retrouver ou un repas à noter ? L’application vous permet de garder le fil entre deux rendez-vous.</p>
          <div className="patient-app-install">
            <a className="button" href="https://apps.apple.com/fr/app/alivio/id1502455021" target="_blank" rel="noreferrer">
              Télécharger sur iPhone <span aria-hidden="true">↗</span>
            </a>
            <a className="button" href="https://play.google.com/store/apps/details?id=fr.alivio.app&hl=fr" target="_blank" rel="noreferrer">
              Télécharger sur Android <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <figure className="patient-app-home-screen">
          <img src="/images/alivio-patient-accueil.webp" alt="L’accueil de l’application donne accès aux objectifs, au suivi et aux entrées du carnet." width="482" height="928" />
        </figure>
      </section>
      <Breadcrumbs current={<AlivioLogo />} path={path} />

      <section className="content-section patient-app-gallery" aria-labelledby="patient-screens">
        <h2 id="patient-screens">Dans votre <em>application.</em></h2>
        <div className="patient-app-screens">
          {screens.map(screen => (
            <figure className="patient-app-screen" key={screen.image}>
              <figcaption>
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </figcaption>
              <div className="patient-app-screen-image">
                <img src={`/images/alivio-patient-${screen.image}.webp`} alt={screen.alt} width="482" height="928" loading="lazy" />
              </div>
            </figure>
          ))}
        </div>
        <p className="patient-app-credit">
          Captures de démonstration issues du <a href="https://www.alivio.fr/medias">kit médias <AlivioLogo /></a>.
        </p>
      </section>

      <section className="content-section patient-app-start" aria-labelledby="patient-app-start">
        <h2 id="patient-app-start">Vos premiers <em>pas.</em></h2>
        <ol>
          <li>
            <h3>À la première connexion</h3>
            <p>Installez l’application sur votre téléphone et utilisez l’adresse e-mail que vous m’avez donnée pour retrouver votre suivi. Si vous avez besoin d’un coup de main, je peux vous envoyer les instructions par e-mail.</p>
          </li>
          <li>
            <h3>Au fil de la journée</h3>
            <p>Choisissez un moment dont vous aimeriez reparler. Par exemple, après un déjeuner pris sur le pouce, ajoutez la photo du repas et notez si vous aviez encore faim une heure plus tard.</p>
          </li>
          <li>
            <h3>Avant notre prochain rendez-vous</h3>
            <p>Relisez quelques entrées. Repérez un changement qui vous convient, un moment plus difficile ou une question à me poser. Nous pourrons partir de cet exemple en consultation.</p>
          </li>
        </ol>
      </section>

      <section className="measure-band">
        <h2>Un suivi<br /><em>5 jours sur 7.</em></h2>
        <div>
          <p>Si vous souhaitez un retour régulier sur votre carnet, je propose aussi un accompagnement mensuel. J’ajuste vos repères au fil de nos échanges et nous faisons le point chaque semaine.</p>
          <a className="text-link" href="/suivi-dietetique-alivio">Voir l’accompagnement et son tarif <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <ContactCta brandLogo />
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("ALIVIO", path)} />
    </main>
  );
}
