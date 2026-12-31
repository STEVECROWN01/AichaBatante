"use client";

import type { ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { useRequest } from "@/components/providers/RequestProvider";
import type { RequestDomain } from "@/lib/whatsapp";

/** Bouton ouvrant le formulaire de demande pour un domaine donné. */
export function RequestButton({
  domain,
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
}: {
  domain: RequestDomain;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const { openRequest } = useRequest();
  return (
    <Button variant={variant} size={size} icon={icon} className={className} onClick={() => openRequest(domain)}>
      {children}
    </Button>
  );
}
