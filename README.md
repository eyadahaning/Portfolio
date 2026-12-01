# Portfolio d’Eya Dahan : Beyond the Code

Portfolio bilingue (FR/EN), thèmes clair et sombre. Next.js (App Router), React, TypeScript.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # vérification TypeScript
npm run lint
npm run build
```

## Modifier le contenu

Tout le texte est dans `src/data/content.ts` (chaque texte est `[français, anglais]`).
Ne rien y écrire qui ne soit pas vrai : pas de résultats ni de responsabilités inventés.

- Photo : ajouter `public/eya.jpg` puis mettre `photo: '/eya.jpg'` dans `SITE`.
- CV : `public/Eya-Dahan-CV.pdf` (remplacer le fichier pour le mettre à jour).
- GitHub / LinkedIn : `SITE` dans `src/data/content.ts`.

## Structure

```
src/app/          layout (polices, SEO) et page
src/components/   Portfolio (état), Header, Sections
src/data/         content.ts : tout le contenu
public/           photo et CV
```

## Git

```bash
git init -b main
git add .
git commit -m "feat: portfolio initial"
git remote add origin git@github.com:<ton-compte>/portfolio-eya.git
git push -u origin main
```

## Déployer

Importer le dépôt sur [Vercel](https://vercel.com/new) : aucune configuration nécessaire.

## À venir

Études de cas détaillées, assistant « Ask Eya » (base de connaissances vérifiée), Tailwind et Framer Motion si utiles.
