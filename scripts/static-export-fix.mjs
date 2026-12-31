#!/usr/bin/env node
/**
 * Complète l'export statique de Next.js (`out/`).
 *
 * Next.js génère une page `x.html` par route, sans `x/index.html`. Certains
 * hébergements statiques répondent donc 404 à `/x/` (barre finale) alors que `/x`
 * fonctionne. Ce script copie chaque page dans `x/index.html` pour que les deux
 * adresses répondent 200. `index.html` et `404.html` sont laissés tels quels.
 *
 * Usage : node scripts/static-export-fix.mjs [dossier]   (dossier par défaut : out)
 */
import { copyFile, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const dir = process.argv[2] ?? "out";
// `index.html` et `404.html` sont déjà à leur place ; `_not-found` est une route interne de Next.js.
const SKIP = new Set(["index.html", "404.html", "_not-found.html"]);

const entries = await readdir(dir, { withFileTypes: true });
const pages = entries
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html") && !SKIP.has(entry.name))
  .map((entry) => entry.name.slice(0, -".html".length));

for (const page of pages) {
  const folder = join(dir, page);
  await mkdir(folder, { recursive: true });
  await copyFile(join(dir, `${page}.html`), join(folder, "index.html"));
  console.log(`static-export-fix : ${page}/index.html`);
}
console.log(`static-export-fix : ${pages.length} page(s) complétée(s) dans ${dir}/.`);
