"use client";

import { AnimatePresence } from "motion/react";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { RequestDomain } from "@/lib/whatsapp";
import { RequestDialog } from "@/components/request/RequestDialog";

type RequestContextValue = {
  /** Ouvre le formulaire de demande, éventuellement pré-rempli avec un domaine. */
  openRequest: (domain?: RequestDomain) => void;
};

const RequestContext = createContext<RequestContextValue | null>(null);

export function useRequest(): RequestContextValue {
  const ctx = useContext(RequestContext);
  if (!ctx) throw new Error("useRequest doit être utilisé dans <RequestProvider>.");
  return ctx;
}

export function RequestProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ isOpen: boolean; domain: RequestDomain }>({
    isOpen: false,
    domain: "immobilier",
  });

  const openRequest = useCallback((domain: RequestDomain = "immobilier") => {
    setState({ isOpen: true, domain });
  }, []);
  const closeRequest = useCallback(() => setState((s) => ({ ...s, isOpen: false })), []);

  const value = useMemo(() => ({ openRequest }), [openRequest]);

  return (
    <RequestContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {state.isOpen ? <RequestDialog key="request-dialog" initialDomain={state.domain} onClose={closeRequest} /> : null}
      </AnimatePresence>
    </RequestContext.Provider>
  );
}
