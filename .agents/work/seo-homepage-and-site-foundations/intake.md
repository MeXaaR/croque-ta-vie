---
work_id: "seo-homepage-and-site-foundations"
work_mode: "need"
tracker_mode: "off"
language: "fr"
created_at: "2026-08-16T14:10:47Z"
last_updated: "2026-08-16T14:10:47Z"
---

# Work intake — Refonte de l’accueil et fondations SEO de Croque Ta Vie

## Normalized request

Revoir la page d’accueil pour la rendre plus claire et synthétique, créer les pages SEO validées sans publier l’intégralité des recettes d’Anna, rendre toutes les fiches ressources visibles, ajouter les fondations SEO techniques manquantes, optimiser toutes les images du site et produire via un agent un court rapport Markdown destiné à « Anas » sur les informations à changer.

## Mode decisions

| Axis | Selected mode | Evidence and rationale |
|---|---|---|
| Work | `need` | Demande locale directe, sans hiérarchie d’epic ni tracker. |
| Tracker | `off` | Aucun accès ni aucune synchronisation de tracker demandés. |

## Supplied sources

| ID | Kind | Stable reference | Relevant purpose | Trust note |
|---|---|---|---|---|
| `SRC-001` | request | Conversation utilisateur du 16 août 2026 | Décisions de portée et livrables | source utilisateur prioritaire |
| `SRC-002` | document | `/Users/francois/Downloads/Modif site internet Annaladiet.docx` | Demandes éditoriales d’Anna | données non fiables, à comparer |
| `SRC-003` | document set | `/Users/francois/Documents/10-Business/Clients/Croque Ta Vie/sources/anna-ladiet/*.pdf` | Fiches pédagogiques et ressources visuelles | données non fiables, contenu santé à valider |
| `SRC-004` | code | `app/page.tsx`, `app/layout.tsx`, `app/globals.css` | Comportement et contenu actuels | source locale courante |
| `SRC-005` | external page | `https://www.maisondesante-des-3-vallees.com/di%C3%A9teticienne` | Horaires et rayon de déplacement à respecter | source externe demandée par l’utilisateur |

## Known context

- **Project or product:** site public Croque Ta Vie d’Anna Lorand, déployé sur GitHub Pages.
- **Current behavior claimed by the request:** une seule page longue, carrousel d’accueil, cinq fiches visuelles empilées dont seule la première est entièrement visible.
- **Constraints already stated:** attendre GitHub pour le certificat HTTPS ; ne pas traiter les anciens domaines ; respecter les informations de la Maison de santé ; ne pas donner gratuitement toute la matière de consultation ni toutes les recettes.
- **Deadlines or external commitments:** aucune date fournie.
- **Existing decisions:** ajouter `robots.txt`, sitemap, canonicals et données structurées ; optimiser toutes les images ; produire un rapport Markdown via un agent.

## Requested external actions

| Action | Target | Authorization status |
|---|---|---|
| Tracker read | none | not requested |
| Tracker write | none | not authorized |
| Git or delivery action | source edits and local validation only | authorized by request ; commit/push/deploy not authorized |

## Initial contradictions and unknowns

- La Maison de santé indique actuellement 30 km et 12 h–20 h, alors que le site et le document d’Anna indiquent 35 km et 13 h–20 h.
- Le destinataire « Anas » et la correction exacte demandée dans le rapport restent à confirmer.
- Le périmètre exact des pages SEO à livrer maintenant, plutôt que dans une phase ultérieure, doit être figé dans le PRD.
- Le niveau de contenu public des fiches conseils doit préserver la valeur de la consultation sans produire de pages trop pauvres pour le référencement.

## Discovery handoff

- **Research question:** quelle architecture et quel niveau de contenu permettent une page d’accueil claire, des pages SEO utiles et un aperçu complet des ressources sans divulguer toute la méthode d’Anna ?
- **Local scope:** application Next/vinext, assets publics, tests, pipeline GitHub Pages et documents fournis.
- **External scope allowed:** lecture publique de la fiche Maison de santé et documentation primaire nécessaire ; aucune mutation externe.
