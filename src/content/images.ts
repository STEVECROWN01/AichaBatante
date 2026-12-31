/**
 * Registre des images du site, avec source et licence de chaque photographie.
 *
 * Toutes les images sont des photographies réelles (aucun rendu 3D ni image générée).
 * Le détail des licences figure dans docs/IMAGES.md et dans la page « Mentions légales ».
 * Les images sont redimensionnées par leur CDN d'origine via src/lib/image-loader.ts.
 */
import { site } from "@/content/site";

export type ImageCredit = {
  author: string;
  source: "Unsplash" | "Wikimedia Commons";
  license: string;
  /** Page source de la photographie. */
  url: string;
  /** Description du sujet photographié (utilisée pour les crédits). */
  subject?: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  /** Dimensions d'origine (ratio conservé par le CDN). */
  width: number;
  height: number;
  credit?: ImageCredit;
};

const u = (id: string) => `https://images.unsplash.com/${id}`;
const wikiThumb = (path: string, name: string, width: 1280 | 1920 = 1280) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${width}px-${name}`;

export const images = {
  /** Hero — maison contemporaine avec piscine au crépuscule. */
  hero: {
    src: u("photo-1613490493576-7fde63acd811"),
    alt: "Maison contemporaine blanche éclairée au crépuscule, avec piscine et allée menant à l'entrée",
    width: 2000,
    height: 1344,
    credit: {
      author: "Avi Werde",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/white-and-brown-concrete-building-hHz4yrvxwlA",
      subject: "Maison contemporaine avec piscine",
    },
  } satisfies ImageAsset,

  /** A Immobilier — image principale, villa moderne de jour. */
  immobilierMain: {
    src: u("photo-1600596542815-ffad4c1539a9"),
    alt: "Villa moderne blanche avec piscine à débordement sous un ciel dégagé",
    width: 2000,
    height: 1313,
    credit: {
      author: "Frames For Your Heart",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/white-concrete-building-under-blue-sky-during-daytime-mR1CIDduGLc",
      subject: "Villa moderne avec piscine",
    },
  } satisfies ImageAsset,

  /** Résidences meublées — salon lumineux. */
  residenceLiving: {
    src: u("photo-1605774337664-7a846e9cdf17"),
    alt: "Salon lumineux et meublé, canapé vert olive et table basse en bois devant une baie vitrée",
    width: 1600,
    height: 1200,
    credit: {
      author: "Katja Rooke",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/gray-2-seat-sofa-near-brown-wooden-coffee-table-77JACslA8G0",
      subject: "Salon meublé lumineux",
    },
  } satisfies ImageAsset,

  /** Résidences meublées — chambre moderne. */
  residenceBedroom: {
    src: u("photo-1595526051245-4506e0005bd0"),
    alt: "Chambre moderne à la literie claire et au mobilier épuré",
    width: 1600,
    height: 1075,
    credit: {
      author: "Lotus Design N Print",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/white-bed-linen-on-bed-7jlVQPX8PLE",
      subject: "Chambre moderne",
    },
  } satisfies ImageAsset,

  /** Immobilier — maison contemporaine avec jardin (contexte africain). */
  residenceBuilding: {
    src: u("photo-1782939355849-4a748ada9c84"),
    alt: "Maison contemporaine aux murs ocre, avec véranda et jardin verdoyant",
    width: 1600,
    height: 1067,
    credit: {
      author: "AZIZ KOURI",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/spacious-house-with-a-vibrant-green-lawn-CzWpHIxs91s",
      subject: "Maison contemporaine avec jardin",
    },
  } satisfies ImageAsset,

  /** Automobile — image principale, SUV électrique BYD dans un cadre naturel. */
  autoMain: {
    src: u("photo-1780690165069-32978b08e556"),
    alt: "SUV électrique blanc de marque BYD garé sur un chemin de terre bordé d'arbres",
    width: 2000,
    height: 1375,
    credit: {
      author: "Ido l",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/a-white-electric-suv-parked-outdoors-on-a-dirt-road-vOGJzTIKtXM",
      subject: "SUV BYD",
    },
  } satisfies ImageAsset,

  /** Automobile — visuel secondaire, berline BYD. */
  autoSecondary: {
    src: u("photo-1727098353953-929512ce7b90"),
    alt: "Berline BYD champagne garée dans un parking, prise de vue frontale",
    width: 1600,
    height: 1274,
    credit: {
      author: "Farrel Atharic",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/a-white-sports-car-parked-in-a-parking-lot-JrUB91JQCb4",
      subject: "Berline BYD",
    },
  } satisfies ImageAsset,

  /** Section de conversion finale — villa avec piscine de nuit (fond discret). */
  ctaVilla: {
    src: u("photo-1416331108676-a22ccb276e35"),
    alt: "Villa avec piscine éclairée de nuit, entourée d'arbres",
    width: 2000,
    height: 1344,
    credit: {
      author: "Vita Vilcina",
      source: "Unsplash",
      license: "Unsplash License",
      url: "https://unsplash.com/photos/white-concrete-house-surrounded-by-trees-KtOid0FLjqU",
      subject: "Villa avec piscine de nuit",
    },
  } satisfies ImageAsset,

  /** Jetour X70 Plus — photographie réelle du modèle (Wikimedia Commons, CC BY-SA 4.0). */
  jetourX70Plus: {
    src: wikiThumb("d/dd", "2020_Chery_Jetour_X70_Plus_%28front%29.jpg"),
    alt: "Jetour X70 Plus gris, vue de trois-quarts avant, stationné sur un parking",
    width: 1280,
    height: 853,
    credit: {
      author: "User3204",
      source: "Wikimedia Commons",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:2020_Chery_Jetour_X70_Plus_(front).jpg",
      subject: "Jetour X70 Plus",
    },
  } satisfies ImageAsset,

  /** Changan CS55 Plus — photographie réelle du modèle (Wikimedia Commons, CC BY-SA 4.0). */
  changanCs55Plus: {
    src: wikiThumb("c/c6", "Changan_CS55_Plus_001.jpg"),
    alt: "Changan CS55 Plus blanc, vue de trois-quarts avant",
    width: 1280,
    height: 960,
    credit: {
      author: "Jengtingchen",
      source: "Wikimedia Commons",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Changan_CS55_Plus_001.jpg",
      subject: "Changan CS55 Plus",
    },
  } satisfies ImageAsset,

  /** BYD Atto 3 — photographie réelle du modèle (Wikimedia Commons, CC BY-SA 4.0). */
  bydAtto3: {
    src: wikiThumb("e/e5", "2023_BYD_Atto_3_5-door_wagon.jpg"),
    alt: "BYD Atto 3 blanc, vue de trois-quarts avant",
    width: 1280,
    height: 1034,
    credit: {
      author: "Vogue2Voke",
      source: "Wikimedia Commons",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:2023_BYD_Atto_3_5-door_wagon.jpg",
      subject: "BYD Atto 3",
    },
  } satisfies ImageAsset,
} as const;

export type ImageKey = keyof typeof images;

/** Liste unique de toutes les photographies utilisées, pour la page de crédits. */
export const allImageCredits: ImageAsset[] = [
  ...Object.values(images),
  ...(site.portrait.credit
    ? ([{ src: site.portrait.src, alt: site.portrait.alt, width: 1600, height: 2000, credit: site.portrait.credit }] as ImageAsset[])
    : []),
];
