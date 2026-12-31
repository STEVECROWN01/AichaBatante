#!/usr/bin/env node
/**
 * Télécharge les photographies de véhicules (Wikimedia Commons, CC BY-SA 4.0) dans
 * `public/images/vehicles/` afin de les servir depuis votre propre domaine.
 *
 * Par défaut, ces images sont chargées directement depuis Wikimedia Commons.
 * Les héberger soi-même rend le site indépendant des limites de débit de leur CDN :
 * exécutez `npm run images:fetch` puis commitez le dossier `public/images/`.
 *
 * Les crédits (auteur, licence, source) restent déclarés dans src/content/images.ts.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = join(ROOT, "public", "images", "vehicles");
const UA = "AichaLaBattanteSite/1.0 (https://github.com/STEVECROWN01/AichaBatante; self-hosting of CC BY-SA images)";

const FILES = {
  "jetour-x70-plus.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/2020_Chery_Jetour_X70_Plus_%28front%29.jpg/1280px-2020_Chery_Jetour_X70_Plus_%28front%29.jpg",
  "changan-cs55-plus.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Changan_CS55_Plus_001.jpg/1280px-Changan_CS55_Plus_001.jpg",
  "byd-atto-3.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2023_BYD_Atto_3_5-door_wagon.jpg/1280px-2023_BYD_Atto_3_5-door_wagon.jpg",
};

mkdirSync(TARGET, { recursive: true });

for (const [name, url] of Object.entries(FILES)) {
  const destination = join(TARGET, name);
  if (existsSync(destination)) {
    console.log(`• ${name} : déjà présent`);
    continue;
  }
  const response = await fetch(url, { headers: { "User-Agent": UA } });
  if (!response.ok) {
    throw new Error(`Impossible de télécharger ${name} (HTTP ${response.status}). Réessayez plus tard.`);
  }
  writeFileSync(destination, Buffer.from(await response.arrayBuffer()));
  console.log(`✓ ${name} téléchargé`);
}
