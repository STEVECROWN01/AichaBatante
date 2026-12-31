import { existsSync } from "node:fs";
import { join } from "node:path";
import { images, type ImageAsset, type ImageKey } from "@/content/images";

/**
 * Résolution côté serveur (compilation) : lorsqu'une copie locale existe dans
 * `public/images/` (voir `npm run images:fetch`), elle est servie depuis le
 * domaine du site plutôt que depuis le CDN d'origine.
 */
const LOCAL_COPIES: Partial<Record<ImageKey, string>> = {
  jetourX70Plus: "images/vehicles/jetour-x70-plus.jpg",
  changanCs55Plus: "images/vehicles/changan-cs55-plus.jpg",
  bydAtto3: "images/vehicles/byd-atto-3.jpg",
};

export function resolveImage(key: ImageKey): ImageAsset {
  const asset: ImageAsset = images[key];
  const local = LOCAL_COPIES[key];
  if (local && existsSync(join(process.cwd(), "public", local))) {
    return { ...asset, src: `/${local}` };
  }
  return asset;
}
