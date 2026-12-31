"use client";

import { Building2, Car, Handshake, X } from "lucide-react";
import { m } from "motion/react";
import { useEffect, useId, useRef, useState, type ComponentType, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { buildRequestMessage, waLink, type RequestDomain, type RequestDraft, requestOptions } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const domainIcons: Record<RequestDomain, ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  immobilier: Building2,
  automobile: Car,
  collaboration: Handshake,
};

const FOCUSABLE = [
  "a[href]", "button:not([disabled])", "input:not([disabled])", "select:not([disabled])",
  "textarea:not([disabled])", '[tabindex]:not([tabindex="-1"])',
].join(",");

type Props = { initialDomain: RequestDomain; onClose: () => void };

/**
 * Formulaire « Faire une demande ».
 * Aucune donnée n'est envoyée ni stockée par le site : le message est composé localement,
 * puis ouvert dans WhatsApp où l'utilisateur décide librement de l'envoyer.
 */
export function RequestDialog({ initialDomain, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const [draft, setDraft] = useState<RequestDraft>({ domain: initialDomain, choice: "", name: "", contact: "", message: "" });

  // Verrouillage du défilement, restauration du focus, fermeture par Échap.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 60);

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  // Piège de focus à l'intérieur du panneau.
  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null,
    );
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const options = requestOptions[draft.domain];
  const message = buildRequestMessage(draft);
  const href = waLink(message);

  const selectDomain = (domain: RequestDomain) => setDraft((d) => ({ ...d, domain, choice: "" }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Le bouton d'envoi est un lien vers WhatsApp : rien à soumettre au serveur.
    event.preventDefault();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <m.button
        type="button"
        aria-label="Fermer le formulaire de demande"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 cursor-default bg-navy-950/70 backdrop-blur-sm"
      />
      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onKeyDown={trapFocus}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-ivory-50 p-6 shadow-lift sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-anthracite-500 transition hover:bg-navy-900/5 hover:text-navy-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-champagne-600">Faire une demande</p>
        <h2 id={titleId} className="mt-2 text-3xl leading-tight text-navy-900 sm:text-4xl">
          {options.title}
        </h2>
        <p id={descId} className="mt-3 max-w-xl text-[15px] leading-relaxed text-anthracite-500">
          {options.description}
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <fieldset>
            <legend className="text-[13px] font-semibold text-navy-900">Votre demande concerne</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Domaine de la demande">
              {(Object.keys(requestOptions) as RequestDomain[]).map((domain) => {
                const Icon = domainIcons[domain];
                const active = draft.domain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => selectDomain(domain)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition-colors duration-200",
                      active
                        ? "border-navy-900 bg-navy-900 text-ivory-50"
                        : "border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/40",
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-champagne-500" aria-hidden="true" />
                    <span>{requestOptions[domain].label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {options.choices?.length ? (
            <label className="block">
              <span className="text-[13px] font-semibold text-navy-900">{options.choiceLabel}</span>
              <select
                value={draft.choice}
                onChange={(e) => setDraft((d) => ({ ...d, choice: e.target.value }))}
                className="mt-2 w-full appearance-none rounded-xl border border-navy-900/15 bg-white bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%2200%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23343b47%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_1rem_center] bg-no-repeat px-4 py-3 pr-10 text-[15px] text-navy-900 outline-none transition focus:border-champagne-500 focus:ring-2 focus:ring-champagne-500/40"
              >
                <option value="">Sélectionner…</option>
                {options.choices.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.value}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[13px] font-semibold text-navy-900">
                Votre nom <span className="font-normal text-anthracite-500">(facultatif)</span>
              </span>
              <input
                type="text"
                autoComplete="name"
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                placeholder="Prénom et nom"
                className="mt-2 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-[15px] text-navy-900 placeholder:text-anthracite-400 outline-none transition focus:border-champagne-500 focus:ring-2 focus:ring-champagne-500/40"
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-navy-900">
                WhatsApp <span className="font-normal text-anthracite-500">(facultatif)</span>
              </span>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={draft.contact}
                onChange={(e) => setDraft((d) => ({ ...d, contact: e.target.value }))}
                placeholder="+226 …"
                className="mt-2 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-[15px] text-navy-900 placeholder:text-anthracite-400 outline-none transition focus:border-champagne-500 focus:ring-2 focus:ring-champagne-500/40"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-[13px] font-semibold text-navy-900">Votre message</span>
            <textarea
              rows={4}
              value={draft.message}
              onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
              placeholder={options.placeholder}
              className="mt-2 w-full resize-none rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-[15px] leading-relaxed text-navy-900 placeholder:text-anthracite-400 outline-none transition focus:border-champagne-500 focus:ring-2 focus:ring-champagne-500/40"
            />
          </label>

          <div className="flex flex-col gap-3 border-t border-navy-900/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-anthracite-500">
              Votre message s&apos;ouvre dans WhatsApp ({site.whatsapp.display}). Vous restez libre de l&apos;envoyer.
              Aucune donnée n&apos;est enregistrée sur ce site.
            </p>
            <Button
              href={href}
              external
              variant="whatsapp"
              size="lg"
              className="shrink-0 sm:whitespace-nowrap"
              icon={<WhatsAppIcon className="h-5 w-5" />}
              onClick={onClose}
            >
              Envoyer sur WhatsApp
            </Button>
          </div>
        </form>
      </m.div>
    </div>
  );
}
