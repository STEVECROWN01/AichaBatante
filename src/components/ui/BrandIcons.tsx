import type { SVGProps } from "react";
import { siFacebook, siTiktok, siWhatsapp } from "simple-icons";

type IconProps = SVGProps<SVGSVGElement>;

/** Icônes décoratives de marques (Simple Icons, licence CC0) — le libellé accessible est porté par le lien parent. */
function BrandIcon({ path, className, ...rest }: IconProps & { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className} {...rest}>
      <path d={path} />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return <BrandIcon path={siWhatsapp.path} {...props} />;
}

export function TikTokIcon(props: IconProps) {
  return <BrandIcon path={siTiktok.path} {...props} />;
}

export function FacebookIcon(props: IconProps) {
  return <BrandIcon path={siFacebook.path} {...props} />;
}
