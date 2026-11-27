# Croque Ta Vie

Site vitrine multipage d’Anna Lorand, diététicienne nutritionniste à Arreau.

## Développement

Prérequis : Node.js 22 ou plus récent.

```bash
npm install
npm run dev
```

## Vérification

```bash
npm test
npm run lint
```

`npm test` construit l’export statique puis contrôle les quinze pages publiques, leurs métadonnées, les informations pratiques, les fichiers d’indexation et les données structurées.

## Publication

Un push sur `main` déclenche le déploiement GitHub Pages défini dans `.github/workflows/deploy-pages.yml`.
