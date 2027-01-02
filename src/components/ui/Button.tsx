import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "champagne" | "ink" | "outline-light" | "outline-dark" | "whatsapp" | "ghost-light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 font-semibold tracking-[0.01em] text-center leading-tight sm:whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  /** Bleu nuit sur fond clair */
  primary: "rounded-full bg-navy-900 text-ivory-50 shadow-card hover:bg-navy-800 hover:-translate-y-0.5 hover:shadow-lift",
  /** Champagne sur fond sombre */
  champagne: "rounded-full bg-champagne-400 text-navy-950 shadow-glow hover:bg-champagne-300 hover:-translate-y-0.5",
  /** Encre : rectangle bleu nuit aux angles doux, pour la scène éditoriale du hero */
  ink: "rounded-[6px] bg-navy-950 text-ivory-50 hover:bg-navy-800 hover:-translate-y-0.5",
  "outline-light": "rounded-full border border-ivory-50/30 text-ivory-50 hover:border-ivory-50/70 hover:bg-ivory-50/10",
  "outline-dark": "rounded-full border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-ivory-50",
  /** Accent WhatsApp — réservé aux appels à l'action vers WhatsApp */
  whatsapp: "rounded-full bg-accent-500 text-white shadow-card hover:bg-accent-600 hover:-translate-y-0.5 hover:shadow-lift",
  "ghost-light": "text-ivory-50/85 hover:text-ivory-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[14px]",
  md: "min-h-12 px-6 py-2 text-[15px]",
  lg: "min-h-14 px-6 py-3 text-[16px] sm:px-8",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  /** Icône affichée à gauche du libellé. */
  icon?: ReactNode;
  /** Icône affichée à droite du libellé. */
  trailing?: ReactNode;
};

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

type NativeButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: AnchorProps | NativeButtonProps) {
  const { variant = "primary", size = "md", className, children, icon, trailing } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon ? <span className="shrink-0 [&>svg]:h-[1.15em] [&>svg]:w-[1.15em]">{icon}</span> : null}
      <span>{children}</span>
      {trailing ? (
        <span className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 [&>svg]:h-[1.05em] [&>svg]:w-[1.05em]">{trailing}</span>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external, onClick, ariaLabel } = props as AnchorProps;
    const externalAttrs = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes} {...externalAttrs}>
        {content}
      </Link>
    );
  }

  const rest = { ...(props as NativeButtonProps) } as Record<string, unknown>;
  for (const key of ["variant", "size", "className", "children", "icon", "trailing"]) delete rest[key];

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
