import { AlivioLogo } from "../_components/AlivioLogo";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactCta } from "../_components/ContactCta";
import { JsonLd } from "../_components/JsonLd";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { breadcrumbJsonLd, pageMetadata } from "../_data/site";
import "./outils.css";

const path = "/mes-outils-de-travail";

export const dynamic = "force-static";

export const metadata = pageMetadata(
  "Mes outils de travail — Anna Lorand à Arreau",
  "Les outils d’Anna pour accompagner votre suivi diététique : l’application ALIVIO, l’impédancemètre EBiody, la Maison de santé d’Arreau et ses fiches pratiques.",
  path,
  "/ressources/assiette-equilibree-1.jpg",
);

const tools = [
  {
    title: <>L’application <AlivioLogo /></>,
    text: "Vous avez oublié une idée de repas évoquée ensemble ? Vos fiches, vos recettes et nos échanges vous attendent dans l’application.",
    href: "/application-alivio",
    link: "Voir comment fonctionne l’application",
  },
  {
    title: "L’impédancemètre EBiody",
    text: "Au cabinet ou à domicile, on peut suivre l’évolution de votre composition corporelle. Je vous explique ce qu’on mesure et comment lire les résultats ensemble.",
    href: "/impedancemetre-ebiody",
    link: "Comprendre la mesure",
  },
  {
    title: "Une approche pluridisciplinaire",
    text: "À la Maison de santé d’Arreau, je tiens compte des autres soins que vous recevez et des recommandations que vous apportez en consultation.",
    href: "/approche-pluridisciplinaire",
    link: "Découvrir mon approche",
  },
];

export default function ToolsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-compact tools-index-hero">
        <div className="page-hero-copy">
          <p className="eyebrow light"><span /> Mes outils de travail</p>
          <h1>Des repères<br /><em>à garder.</em></h1>
          <p>Composer votre assiette, retrouver une recette ou suivre vos progrès. Voici ce que j’utilise pour vous accompagner.</p>
        </div>
        <figure className="tools-index-sheets" aria-label="Deux fiches pratiques créées par Anna">
          <img className="tools-index-back-sheet" src="/ressources/one-pot-1.jpg" alt="Fiche pour préparer un one pot" />
          <img className="tools-index-front-sheet" src="/ressources/assiette-equilibree-1.jpg" alt="Fiche pour composer une assiette équilibrée" />
        </figure>
      </section>
      <Breadcrumbs current="Mes outils de travail" path={path} />
      <section className="content-section tools-index-list" aria-label="Mes outils et mon approche">
        {tools.map((tool) => (
          <article className={tool.href === "/application-alivio" ? "tools-app-row" : undefined} key={tool.href}>
            <h2>{tool.title}</h2>
            <div>
              <p>{tool.text}</p>
              <a className="text-link" href={tool.href}>{tool.link} <span aria-hidden="true">→</span></a>
            </div>
          </article>
        ))}
      </section>
      <section className="content-section tools-example">
        <div className="tools-example-copy">
          <p className="eyebrow"><span /> Mes fiches pratiques</p>
          <h2>Des repères<br /><em>pour les courses.</em></h2>
          <p>Devant le rayon des fromages, que regarder sur l’étiquette ? Sur ma fiche, un camembert, un emmental et un fromage frais sont regroupés par famille. On peut les comparer sur la même base de 100 g, puis reparler de la portion que vous servez réellement à table.</p>
          <p>En consultation, on part de vos questions pour choisir le bon support. Si vous manquez d’idées pour le dîner, on peut plutôt utiliser la fiche sur l’assiette équilibrée et partir d’un repas que vous préparez déjà.</p>
          <p>Vous retrouvez ensuite les fiches choisies ensemble dans l’application, au moment des courses ou devant vos placards.</p>
        </div>
        <figure>
          <img src="/ressources/fromages-1.jpg" alt="Fiche d’Anna qui présente les fromages par famille, illustrée de portions de fromage" loading="lazy" />
          <figcaption>Les fromages, une des fiches que je partage en consultation.</figcaption>
        </figure>
      </section>
      <ContactCta brandLogo />
      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd("Mes outils de travail", path)} />
    </main>
  );
}
