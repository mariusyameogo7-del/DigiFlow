# Site web Digiflow

Site d'une page de Digiflow, agence de communication digitale à Koudougou.
React, TypeScript et Vite. Aucun serveur, aucune base de données.

## Modifier le site

- Textes, services, équipe, questions, contacts et lien Instagram : `src/contenu.ts`
- Couleurs et mise en page : `src/index.css`
- Photos : `public/images/` ; vidéos et leurs images : `public/videos/`

## Lancer et construire

```bash
npm install
npm run dev      # pour travailler
npm run build    # crée le site prêt à publier dans dist/
```

## À la mise en ligne

Le contenu de `dist/` se publie chez n'importe quel hébergeur de sites statiques.
Dans `index.html`, remplacer `/partage.jpg` par l'adresse complète avec le nom de domaine.
