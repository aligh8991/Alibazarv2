"use client";
import { useState } from "react";

export interface QAItem {
  q: string;
  a: string;
}

export function FAQAccordion({ items }: { items: QAItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-2xl bg-white border border-brand-gold/20 overflow-hidden transition"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 p-5 text-start hover:bg-brand-creamDark/30 transition"
            >
              <span className="font-medium text-brand-green text-sm sm:text-base">
                {item.q}
              </span>
              <span
                className={`shrink-0 w-7 h-7 grid place-items-center rounded-full bg-brand-creamDark text-brand-green text-lg leading-none transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm text-ink-700 leading-7 border-t border-brand-gold/10 pt-4">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}