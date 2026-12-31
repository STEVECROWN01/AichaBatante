import type { ReactNode } from "react";
import { allImageCredits } from "@/content/images";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function LegalHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="pb-10 pt-32 sm:pt-40">
      <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-600">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-[2.3rem] leading-[1.08] text-navy-900 sm:text-[3rem]">{title}</h1>
      {lead ? <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-anthracite-500">{lead}</p> : null}
    </header>
  );
}

export function LegalSection({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border-t border-navy-900/10 py-8", className)}>
      <h2 className="text-[22px] text-navy-900">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-anthracite-700">{children}</div>
    </section>
  );
}

export function LegalFooter() {
  return (
    <p className="border-t border-navy-900/10 py-10 text-[13px] text-anthracite-500">
      {site.name} — {site.baseline} Contact : {site.whatsapp.display}
    </p>
  );
}

/** Liste des photographies du site avec auteur, licence et source. */
export function PhotoCredits() {
  return (
    <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10 text-[14px]">
      {allImageCredits.map((image, index) => (
        <li key={`${image.credit?.url}-${index}`} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span className="text-navy-900">{image.credit?.subject ?? image.alt}</span>
          {image.credit ? (
            <span className="text-anthracite-500">
              © {image.credit.author} —{" "}
              <a href={image.credit.url} target="_blank" rel="noopener noreferrer" className="underline decoration-navy-900/20 underline-offset-4 hover:text-navy-900">
                {image.credit.source}
              </a>{" "}
              ({image.credit.license})
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
