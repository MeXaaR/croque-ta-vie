---
work_id: "seo-homepage-and-site-foundations"
research_status: "complete"
language: "fr"
source_revision: "git:c78f354 + worktree utilisateur existant"
researched_at: "2026-08-16"
---

# Discovery — Refonte de l’accueil et fondations SEO

## Résumé exécutif

Le site actuel reprend correctement l’essentiel du document d’Anna, mais il concentre tout sur une seule page longue. Le carrousel place trois titres `h1` dans le HTML, les cinq fiches ressources sont superposées et les fondations SEO techniques sont incomplètes. L’accueil doit devenir une synthèse stable, claire et orientée prise de rendez-vous. Des pages dédiées peuvent ensuite développer les prestations et les zones d’intervention sans publier de recettes ni transformer Anna en média de conseils gratuits.

La fiche de la Maison de santé est retenue comme source de vérité pour les informations pratiques : cabinet de 12 h à 20 h les lundi, mercredi et vendredi ; domicile dans un rayon de 30 km autour d’Arreau du lundi au vendredi ; visio via Google Meet ; disponibilité ALIVIO 5j/7. Les écarts actuels doivent être corrigés localement. Le certificat HTTPS et les anciens domaines restent hors périmètre, conformément à la décision de François.

## Sources et révisions

| ID | Source | Révision / date | Usage |
|---|---|---|---|
| `SRC-001` | Demande de François | 16 août 2026 | portée, décisions et exclusions |
| `SRC-002` | `/Users/francois/Downloads/Modif site internet Annaladiet.docx` | fichier fourni | texte et demandes d’Anna |
| `SRC-003` | `sources/anna-ladiet/*.pdf` | fichiers locaux | ressources pédagogiques et contenu visuel |
| `SRC-004` | dépôt `site-croque-ta-vie` | `c78f354` + modifications utilisateur préexistantes | état fonctionnel et technique |
| `SRC-005` | fiche publique Maison de santé des 3 Vallées | consultée le 16 août 2026 | informations pratiques de référence |

## État actuel vérifié

### Produit et contenu

- `app/page.tsx` est une page client unique comprenant l’accueil, la présentation, les consultations, les ressources, les disponibilités, les ateliers et le contact.
- Le carrousel rend trois diapositives contenant chacune un `h1`, même si une seule est visuellement active.
- Les cinq ressources sont rendues en pile dans `app/globals.css` ; le décalage vertical masque une grande partie des quatre dernières.
- L’accueil possède une identité chaleureuse, sportive et locale déjà pertinente. Le besoin est une clarification de hiérarchie, pas une rupture de marque.
- Le site affirme un retour des ateliers « fin 2026 », information non confirmée dans les sources de référence.

### SEO technique

- Le site public ne fournit actuellement ni `robots.txt` ni `sitemap.xml` valides.
- `app/layout.tsx` fournit un titre et une description génériques, mais pas de canonique, Open Graph, Twitter Cards ni données structurées.
- L’architecture à page unique limite les intentions de recherche ciblées et le maillage interne.
- Le déploiement est un export statique sur GitHub Pages ; les nouvelles routes et les fichiers SEO doivent rester compatibles avec cette contrainte.

### Performance des images

- Les principales images de contenu représentent environ 5 MiB avant optimisation.
- Plusieurs photos sont en JPEG de 1 650 à 2 200 px et la carotte principale est un PNG d’environ 1,28 Mo.
- Les cinq fiches sont des JPEG de 910 × 1 210 px. Elles doivent rester lisibles comme aperçus, mais ne nécessitent pas leur poids actuel dans une galerie de vignettes.
- `magick` et `cwebp` sont disponibles localement pour produire des variantes WebP adaptées.

### Vérification et dette existante

- Le build de production passe avant intervention.
- Les tests présents ciblent encore un ancien aperçu de démarrage et ne couvrent pas le contenu actuel. Ils devront être remplacés ou adaptés au périmètre livré.
- Le worktree contient déjà des modifications utilisateur dans `app/globals.css`, `app/layout.tsx` et trois icônes non suivies. Elles doivent être préservées et intégrées, sans écrasement.

## Écarts de contenu à corriger

| Sujet | Site actuel | Maison de santé | Décision proposée |
|---|---|---|---|
| Cabinet | 13 h–20 h | 12 h–20 h | utiliser 12 h–20 h |
| Domicile | 35 km, formulation partielle | 30 km, lundi–vendredi | utiliser 30 km et lundi–vendredi |
| Visio | France, lundi–vendredi | Google Meet, lundi–vendredi | conserver France et ajouter Google Meet |
| ALIVIO | 6j/7 | 5j/7 | utiliser 5j/7 |
| Identité | Anna Lorand | une ligne « Anne Lorand », image et lien « Anna » | conserver Anna ; signaler la coquille externe |
| Ancien lien | absent | `annaladiet.fr` | aucune action locale ; domaine non maîtrisé |

Le téléphone et l’e-mail professionnels sont publics sur la fiche Maison de santé mais absents du nouveau site. Leur ajout renforcerait le SEO local et la confiance, sous réserve d’un accord explicite de publication.

## Architecture recommandée

### Accueil

- Un seul héros stable avec un seul `h1` : métier + lieu + bénéfice concret.
- Deux appels à l’action : prendre rendez-vous et découvrir les consultations.
- Un résumé court des trois modalités : cabinet, domicile et visio.
- Des preuves de confiance : diplôme, approche, accompagnement ALIVIO et ancrage local.
- Des cartes synthétiques qui renvoient vers les pages dédiées.
- Une galerie claire des cinq ressources, toutes visibles comme aperçus, sans articles-recettes associés.

### Pages SEO à produire dans ce lot

1. `/consultations-dietetiques` — bilan, suivi, publics et déroulé.
2. `/dieteticienne-arreau-vallee-aure` — présentation d’Anna, approche et ancrage local.
3. `/consultation-dietetique-domicile-vallee-aure` — rayon de 30 km et fonctionnement.
4. `/consultation-dietetique-visio` — accompagnement en France via Google Meet.
5. `/suivi-dietetique-alivio` — journal de bord et accompagnement 5j/7.
6. `/ateliers-dietetiques-vallee-aure` — formats et publics, sans date de reprise non confirmée.
7. `/impedancemetre-ebiody` — mesure, cadre d’utilisation et prudence sur les promesses.

La page tarifs est différée jusqu’à réception des documents d’Anna. Une section « Conseils » ou des articles-recettes sont différés : ils ne sont pas nécessaires pour obtenir une architecture SEO solide et risquent de diluer la valeur de l’accompagnement.

## Fondations SEO recommandées

- métadonnées uniques par page ; canonique absolue ; Open Graph et Twitter Cards ;
- `robots.txt` et `sitemap.xml` compatibles export statique ;
- données structurées `Person`, `LocalBusiness`/service professionnel, `WebSite` et fil d’Ariane selon les pages ;
- navigation et maillage interne explicites entre accueil, prestations, modalités et prise de rendez-vous ;
- un seul `h1` par page, hiérarchie de titres cohérente et textes alternatifs descriptifs ;
- coordonnées et informations locales cohérentes partout si leur publication est validée ;
- aucun conseil médical généralisé, aucune promesse de résultat et aucune page artificiellement pauvre.

## Risques et garde-fous

- **Contenu santé :** rester factuel, décrire les services et éviter les allégations médicales non sourcées.
- **Cannibalisation :** donner à chaque page une intention distincte et éviter de répéter intégralement les mêmes paragraphes.
- **Valeur commerciale :** montrer la méthode et les supports sans publier les recettes complètes ni l’intégralité des fiches en texte indexable.
- **Cohérence locale :** utiliser la fiche Maison comme référence pratique, tout en signalant ses propres coquilles.
- **Performance :** conserver les originaux si utiles, générer des fichiers WebP dimensionnés par usage et vérifier visuellement les recadrages.
- **Déploiement :** ne pas toucher au certificat, aux domaines non maîtrisés, au commit, au push ni à la publication.

## Décisions déjà prises

- Certificat HTTPS : attente GitHub, hors périmètre.
- Ancien domaine : inaccessible et non détenu, hors périmètre.
- Source pratique : informations de la Maison de santé à respecter.
- Fiches conseils : toutes visibles, sans construire pour l’instant un blog de recettes.
- Tarifs : page différée jusqu’aux documents d’Anna.
- Rapport : livrable Markdown court, préparé par l’agent demandé, sans envoi externe.

## Questions ouvertes matérielles

1. Anas gère-t-il la fiche de la Maison de santé ou le nouveau site Croque Ta Vie ? La cible détermine les corrections à lui demander.
2. Faut-il publier sur Croque Ta Vie le téléphone `06 79 09 49 00` et l’e-mail professionnel déjà publics sur la fiche Maison ?

## Recommandation de passage en shaping

La recherche est suffisamment complète pour cadrer la solution. Les deux questions ouvertes modifient le rapport et le bloc contact, mais n’empêchent pas de proposer l’architecture et les critères d’acceptation. Le work item peut passer de `researching` à `shaping` après confirmation de ces choix.
