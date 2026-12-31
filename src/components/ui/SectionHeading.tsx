import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/** Petit libellé en capitales espacées, précédé d'un trait champagne. */
export function Eyebrow({ children, tone = "light", className, line = true }: { children: ReactNode; tone?: Tone; className?: string; line?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em]",
        tone === "light" ? "text-champagne-600" : "text-champagne-400",
        className,
      )}
    >
      {line ? <span aria-hidden="true" className="h-px w-8 bg-current opacity-80" /> : null}
      <span>{children}</span>
    </span>
  );
}

type HeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: Tone;
  level?: 1 | 2 | 3;
  className?: string;
  titleClassName?: string;
  id?: string;
};

/** En-tête de section : sur-titre, titre, chapô. `level` contrôle le niveau de titre (Hn). */
export function SectionHeading({ eyebrow, title, lead, align = "left", tone = "light", level = 2, className, titleClassName, id }: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  const alignClass = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";
  const titleSize = level === 1 ? "text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem]" : level === 2 ? "text-[2.1rem] leading-[1.1] sm:text-[2.75rem] lg:text-[3.25rem]" : "text-3xl leading-tight sm:text-4xl";

  return (
    <div className={cn("flex flex-col gap-4", alignClass, align === "center" ? "items-center" : "items-start", className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={cn(titleSize, tone === "light" ? "text-navy-900" : "text-ivory-50", titleClassName)}>
        {title}
      </Tag>
      {lead ? (
        <p className={cn("max-w-2xl text-[17px] leading-relaxed", tone === "light" ? "text-anthracite-500" : "text-ivory-200/75")}>{lead}</p>
      ) : null}
    </div>
  );
}
