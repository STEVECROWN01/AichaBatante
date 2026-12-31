"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { id: string; question: string; answer: string };

/** Accordéon accessible (bouton + région, état aria-expanded, animation de hauteur). */
export function Accordion({ items, defaultOpenId }: { items: AccordionItem[]; defaultOpenId?: string }) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <h3 className="font-sans">
              <button
                type="button"
                id={`${item.id}-trigger`}
                aria-expanded={open}
                aria-controls={`${item.id}-panel`}
                onClick={() => setOpenId((current) => (current === item.id ? null : item.id))}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left transition-colors hover:text-navy-900 sm:py-6"
              >
                <span className={cn("text-[17px] font-semibold leading-snug transition-colors sm:text-[19px]", open ? "text-navy-900" : "text-navy-900/85")}>
                  {item.question}
                </span>
                <span
                  className={cn(
                    "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    open ? "rotate-180 border-navy-900 bg-navy-900 text-ivory-50" : "border-navy-900/20 text-navy-900 group-hover:border-navy-900/60",
                  )}
                  aria-hidden="true"
                >
                  {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <AccordionPanel id={item.id} open={open}>
              <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-anthracite-500">{item.answer}</p>
            </AccordionPanel>
          </div>
        );
      })}
    </div>
  );
}

function AccordionPanel({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <m.div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-trigger`}
          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          {children}
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
