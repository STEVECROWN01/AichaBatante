import Image from "next/image";
import { site } from "@/content/site";
import type { ImageAsset } from "@/content/images";
import { cn } from "@/lib/utils";

/** Photographie responsive (remplit son conteneur positionné en relatif). */
export function Photo({
  image,
  sizes,
  priority = false,
  className,
  position = "center",
  quality = 72,
}: {
  image: ImageAsset;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
  quality?: number;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={cn("object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}

/** Monogramme de marque, utilisé en attendant une photographie authentique validée. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-full border border-champagne-500/60 bg-navy-900 text-champagne-300 shadow-[0_0_0_6px_rgb(198_162_92/0.08)]",
        className,
      )}
    >
      <span className="whitespace-nowrap font-display leading-none">
        A<span className="italic">ï</span>
      </span>
    </span>
  );
}

/**
 * Emplacement du portrait d'Aïcha la Battante.
 * Affiche la photographie authentique dès qu'elle est renseignée dans content/site.ts ;
 * sinon, un visuel de marque propre et clairement remplaçable.
 */
export function PortraitSlot({
  variant = "panel",
  className,
  sizes = "(min-width: 1024px) 420px, 100vw",
}: {
  variant?: "avatar" | "panel";
  className?: string;
  sizes?: string;
}) {
  if (site.portrait.src) {
    return (
      <>
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          fill
          sizes={sizes}
          className={cn("object-cover object-top", className)}
        />
        {/* Traitement éditorial : harmonise la photographie avec la palette bleu nuit / champagne. */}
        <div aria-hidden="true" className="absolute inset-0 bg-navy-900 mix-blend-color" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
      </>
    );
  }

  if (variant === "avatar") {
    return <Monogram className={cn("h-full w-full border-ivory-50/40", className)} />;
  }

  return (
    <div className={cn("bg-noise absolute inset-0 grid place-items-center bg-navy-900 text-center", className)}>
      <div className="flex flex-col items-center gap-4 px-6">
        <Monogram className="h-24 w-24 text-4xl" />
        <p className="font-display text-3xl leading-none text-ivory-50 sm:text-4xl">{site.name}</p>
        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-400/90">{site.baseline}</p>
      </div>
    </div>
  );
}
