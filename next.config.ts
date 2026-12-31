import type { NextConfig } from "next";

const isStaticExport = process.env.BUILD_STATIC === "1";

const nextConfig: NextConfig = {
  /**
   * Le site est entièrement statique (aucune donnée dynamique).
   * - Mode par défaut : pages pré-rendues, prêt pour Vercel (`next start` en local).
   * - BUILD_STATIC=1 : export statique pur dans `out/`, hébergeable partout.
   * Les fonctionnalités « Cache Components / Partial Prefetching » du scaffold officiel
   * ont été retirées : elles n'apportent rien à un site 100 % statique et imposent
   * des contraintes inutiles sur les routes de métadonnées.
   */
  ...(isStaticExport ? { output: "export" as const } : {}),

  /**
   * Les images sont redimensionnées et servies en formats modernes (AVIF/WebP)
   * directement par leur CDN d'origine (Unsplash, Wikimedia Commons) via un chargeur
   * personnalisé : aucun serveur d'optimisation n'est requis, le site reste statique.
   */
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
