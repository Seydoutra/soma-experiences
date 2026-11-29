# SŌMA Experiences

Site vitrine bilingue (FR / EN) de **SŌMA Experiences**, maison créative et agence événementielle basée à Conakry, fondée par Catherine Soumah.

## Stack

- [Next.js](https://nextjs.org) (App Router, export statique) + React + TypeScript
- [Motion](https://motion.dev) pour les animations, [Lenis](https://lenis.darkroom.engineering) pour le défilement fluide
- CSS sur mesure (`app/globals.css`), polices Manrope et Instrument Serif
- Hébergement Vercel (deux projets reliés à ce dépôt)

## Structure

```
app/                 layout, routes statiques FR/EN, sitemap, robots
lib/site.ts          marque servie (SŌMA ou VIBES) et adresses publiques
components/
  soma-site.tsx      routeur client (langue, page, détail)
  soma/data.ts       contenus bilingues, univers, projets, événement, liens
  soma/motion.tsx    primitives d'animation (révélations, marquee, compteur…)
  soma/chrome.tsx    en-tête, menu mobile, pied de page, boutons
  soma/home.tsx      sections de la page d'accueil
  soma/pages.tsx     pages intérieures (à propos, services, univers, contact…)
  soma/event.tsx     événement à venir : compte à rebours, billetterie
public/images/       visuels
```

## Développement

```bash
npm install
npm run dev
```

Le prochain événement (date, lien de billetterie) se met à jour dans `components/soma/data.ts` (`EVENT`). Les blocs événement disparaissent automatiquement une fois la date passée.

## Publication

Le même code est publié sur Vercel sous deux adresses, chacune étant un projet Vercel relié à ce dépôt :

| Projet Vercel | Adresse | Variable d'environnement |
| --- | --- | --- |
| `soma-experiences` | https://soma-experiences.vercel.app | aucune |
| `vibes-by-soma` | https://vibes-by-soma.vercel.app (ouvre directement VIBES) | `NEXT_PUBLIC_SITE=vibes` |

Chaque push sur `main` met les deux adresses à jour. Chaque pull request reçoit une adresse d'aperçu.

Si Vercel attribue une autre adresse (nom déjà pris), renseigner `NEXT_PUBLIC_SITE_URL` dans le projet concerné, et `NEXT_PUBLIC_SOMA_URL` dans le projet VIBES pour le lien vers SŌMA. Sans ces variables, l'adresse de production fournie par Vercel est utilisée.
