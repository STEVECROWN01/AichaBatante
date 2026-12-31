# Photographies — sources, auteurs et licences

Toutes les images du site sont des **photographies réelles** (aucun rendu 3D, aucune image générée).
Chaque entrée correspond à une clé de `src/content/images.ts`. Le registre est également affiché dans
la page « Mentions légales » du site.

## Immobilier et ambiances — Unsplash License

Licence Unsplash : utilisation gratuite, y compris commerciale, sans attribution obligatoire
(https://unsplash.com/license). Les photographes sont crédités par souci de transparence.

| Clé | Sujet | Photographe | Source |
| --- | --- | --- | --- |
| `hero` | Maison contemporaine avec piscine au crépuscule | Avi Werde | https://unsplash.com/photos/white-and-brown-concrete-building-hHz4yrvxwlA |
| `immobilierMain` | Villa moderne blanche avec piscine | Frames For Your Heart | https://unsplash.com/photos/white-concrete-building-under-blue-sky-during-daytime-mR1CIDduGLc |
| `residenceLiving` | Salon meublé lumineux | Katja Rooke | https://unsplash.com/photos/gray-2-seat-sofa-near-brown-wooden-coffee-table-77JACslA8G0 |
| `residenceBedroom` | Chambre moderne | Lotus Design N Print | https://unsplash.com/photos/white-bed-linen-on-bed-7jlVQPX8PLE |
| `residenceBuilding` | Maison contemporaine avec jardin (contexte africain) | AZIZ KOURI | https://unsplash.com/photos/spacious-house-with-a-vibrant-green-lawn-CzWpHIxs91s |
| `portrait` (section Univers personnel) | Portrait éditorial — femme élégante, visage dissimulé (visuel d'illustration, pas une photographie d'Aïcha la Battante) | Oladimeji Odunsi | https://unsplash.com/photos/woman-wearing-diamond-earrings-Yi4Zs64l0tE |
| `autoMain` | SUV électrique BYD | Ido l | https://unsplash.com/photos/a-white-electric-suv-parked-outdoors-on-a-dirt-road-vOGJzTIKtXM |
| `autoSecondary` | Berline BYD (garage) | Farrel Atharic | https://unsplash.com/photos/a-white-sports-car-parked-in-a-parking-lot-JrUB91JQCb4 |
| `ctaVilla` | Villa avec piscine de nuit | Vita Vilcina | https://unsplash.com/photos/white-concrete-house-surrounded-by-trees-KtOid0FLjqU |

Les images immobilières sont **illustratives** : elles ne représentent pas des biens disponibles.
Les disponibilités sont communiquées sur demande (mention affichée sous la section A Immobilier).

## Véhicules — Wikimedia Commons, CC BY-SA 4.0

Ces photographies montrent réellement les modèles cités. Elles servent à illustrer les marques
proposées ; aucun véhicule n'est présenté comme disponible en stock (mention affichée dans la section).

| Clé | Modèle | Auteur | Licence | Source |
| --- | --- | --- | --- | --- |
| `jetourX70Plus` | Jetour X70 Plus | User3204 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:2020_Chery_Jetour_X70_Plus_(front).jpg |
| `changanCs55Plus` | Changan CS55 Plus | Jengtingchen | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Changan_CS55_Plus_001.jpg |
| `bydAtto3` | BYD Atto 3 | Vogue2Voke | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:2023_BYD_Atto_3_5-door_wagon.jpg |

Conditions de la licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) :
attribution de l'auteur, mention de la licence et du lien source, indication des modifications
(recadrage / redimensionnement). Les images recadrées restent partagées sous la même licence.

### Auto-hébergement

Par défaut, ces fichiers sont chargés depuis `upload.wikimedia.org` (largeurs de vignettes
autorisées : 250, 330, 500, 960, 1280, 1920, 3840 px). Pour les servir depuis le domaine du site :

```bash
npm run images:fetch   # télécharge les versions 1280 px dans public/images/vehicles/
```

Les copies locales sont alors utilisées automatiquement (`src/lib/local-images.ts`).

## Icônes

- Icônes d'interface : [Lucide](https://lucide.dev) (licence ISC).
- Icônes de marques WhatsApp, TikTok, Facebook : [Simple Icons](https://simpleicons.org) (licence CC0).
