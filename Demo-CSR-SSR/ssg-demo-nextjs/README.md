# NexShop — SSG Demo (Next.js 16)

- Génération statique au build (`generateStaticParams` et `generateMetadata`) pour les **10 fiches produits** et les **6 profils utilisateurs**.
- Données importées directement depuis `src/lib/` (aucun appel API au runtime).
- Sous Next.js 16 (Cache Components activé), `new Date()` est encapsulé dans une fonction marquée `"use cache"` afin de figer l'horodatage du build.

## Commande
npm run build && npm start

## Scores Lighthouse
- Performance : 
- Accessibility : 
- Best Practices : 
- SEO :