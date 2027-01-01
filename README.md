# Aïcha la Battante — Site officiel

Site vitrine premium, responsive et orienté conversion pour **Aïcha la Battante** :
immobilier (**A Immobilier** : location, résidences meublées) et **importation de véhicules**
(Jetour, Changan, BYD). Contact direct via WhatsApp.

## Stack

| Technologie | Rôle |
| --- | --- |
| [Next.js 16](https://nextjs.org) (App Router, Turbopack) | Rendu statique, SEO, routes |
| TypeScript | Typage strict de bout en bout |
| Tailwind CSS v4 | Design system (palette, typographie, espacements) |
| Motion (`motion/react`) | Apparitions au scroll, hero, accordéon, formulaire |
| Lucide Icons + Simple Icons | Icônes UI et icônes de marques |
| `next/image` + chargeur personnalisé | Images responsives servies en AVIF/WebP par les CDN |

Aucun formulaire serveur, aucun cookie, aucun traceur : le site est entièrement statique.

## Démarrage

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # compilation de production
npm run start      # sert la compilation
npm run check      # ESLint + vérification TypeScript
```

### Variables d'environnement

Copier `.env.example` vers `.env.local` puis renseigner :

| Variable | Obligatoire | Usage |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Mise en ligne | URL publique du site (canonical, Open Graph, sitemap, robots). Sans elle, aucune URL absolue n'est émise, sauf sur Vercel où l'adresse de production du projet est utilisée. |
| `BUILD_STATIC=1` | Optionnel | Produit un export statique dans `out/` (hébergement sans serveur Node). |

Déploiement en ligne : `npm run build:static`, puis `zcode-site deploy .zcode-site/stage`
(voir la skill site-deploy).

## Structure

```
src/
  app/                    Pages, SEO (sitemap, robots, manifest, image Open Graph), styles globaux
  components/
    layout/               En-tête, menu mobile, pied de page, raccourci WhatsApp
    sections/             Sections de la page d'accueil (hero, activités, à propos, FAQ…)
    request/              Formulaire « Faire une demande » (message WhatsApp prérempli)
    ui/                   Design system : Button, Reveal, Accordion, SectionHeading…
    providers/            Motion (LazyMotion) et contexte du formulaire de demande
  content/                Copywriting et configuration (source unique de vérité des textes)
  lib/                    WhatsApp, image-loader, métadonnées, utilitaires
docs/
  IMAGES.md               Registre des photographies, auteurs et licences
  COPYWRITING.md          Copywriting source et correspondance avec les composants
scripts/fetch-images.mjs       Téléchargement optionnel des photos de véhicules (auto-hébergement)
scripts/static-export-fix.mjs Complète l'export statique : un index.html par page
```

## Personnalisation

Tout le contenu éditorial vit dans `src/content/` — aucune modification de composant n'est nécessaire
pour ajuster un texte.

| Fichier | Contenu |
| --- | --- |
| `content/site.ts` | Identité, numéro WhatsApp, réseaux sociaux, portrait, année, URL |
| `content/images.ts` | Registre des images avec crédit et licence de chacune |
| `content/hero.ts` | Hero, introduction, bandeau de crédibilité |
| `content/activities.ts` | A Immobilier, importation de véhicules, marques |
| `content/about.ts` | Pourquoi nous contacter, processus, univers personnel |
| `content/sections.ts` | Témoignages, FAQ, appel à l'action final, pied de page |
| `lib/whatsapp.ts` | Messages WhatsApp préremplis et options du formulaire de demande |

### Réseaux sociaux et portrait

- Les liens TikTok et Facebook sont configurés dans `site.socials` (les deux comptes affichent le
  numéro WhatsApp de la marque). Laisser une chaîne vide pour désactiver un lien.
- `site.portrait.src` pointe par défaut vers un portrait éditorial libre de droits (visage dissimulé,
  afin de ne pas présenter une autre personne comme étant Aïcha la Battante). Dès qu'une photographie
  authentique est validée : la déposer dans `public/images/portrait.jpg` et renseigner
  `src: "/images/portrait.jpg"`.

### Preuves sociales et chiffres

- Le bandeau de crédibilité affiche les **chiffres publics des pages officielles** (abonnés et « j'aime »
  TikTok, abonnés Facebook), avec leur source et leur date de consultation (`credibilityCopy.stats`).
  Les mettre à jour quand ils évoluent. Aucun résultat commercial n'est affiché tant qu'il n'est pas
  confirmé par la marque.
- La section « Ils parlent d'Aïcha » reprend des **déclarations publiques réelles** (pages Facebook),
  vérifiées et liées à leur source (`testimonialsCopy.publicQuotes`).
- Les témoignages clients se rajoutent dans `testimonialsCopy.items`, uniquement avec l'accord des
  personnes concernées ; la mention légale correspondante s'affiche automatiquement.

### Mentions légales

Les pages `mentions-legales` et `confidentialite` sont rédigées (éditeur, directrice de la publication,
hébergeur, propriété intellectuelle, loi burkinabè n° 001-2021/AN sur les données personnelles).
L'hébergeur est renseigné dans `site.hosting` : l'ajuster si le site change de plateforme.

## Images et licences

Toutes les photographies sont réelles et documentées dans [docs/IMAGES.md](docs/IMAGES.md) ;
les crédits sont également listés dans la page « Mentions légales ».

- Les images Unsplash sont redimensionnées et servies en AVIF/WebP directement par leur CDN.
- Les photographies de véhicules (Wikimedia Commons, CC BY-SA 4.0) peuvent être auto-hébergées
  pour plus de fiabilité : `npm run images:fetch`, puis commiter `public/images/vehicles/`.

## Déploiement

**Vercel** : importer le dépôt avec le préréglage **Next.js** (Build Command `npm run build`,
dossier de sortie **vide** — ne pas indiquer `public/`, qui ne contient que des images), laisser
`BUILD_STATIC` non défini et déployer. Sans `NEXT_PUBLIC_SITE_URL`, l'adresse de production
fournie par Vercel est utilisée pour le canonical, Open Graph et le sitemap ; la définir dès
qu'un domaine personnalisé est rattaché. Les en-têtes de sécurité sont configurés dans
`vercel.json` ; l'affichage dans un cadre reste réservé à Vercel (`frame-ancestors`), afin que
l'aperçu intégré du tableau de bord fonctionne.

**Hébergement statique** (GitHub Pages, Netlify…) : `npm run build:static`, puis publier
le dossier `out/`. En plus de l'export, le script `scripts/static-export-fix.mjs` crée un
`index.html` dans le dossier de chaque page : `/mentions-legales/` répond alors comme
`/mentions-legales`.

## Contrôle qualité

- `npm run check` : lint et typage sans erreur ni avertissement.
- Vérifié sur 1920, 1440, 1280, 768, 390 et 360 px : aucun débordement horizontal, aucun texte coupé.
- Navigation clavier (lien d'évitement, focus visible, piège de focus du formulaire), respect de
  `prefers-reduced-motion`, contenu lisible sans JavaScript.
