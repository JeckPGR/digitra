"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type SmoothFaqProps = {
  items: readonly FaqItem[];
};

export function SmoothFaq({ items }: SmoothFaqProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <div className="mt-8 grid gap-3 text-left">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <article
            className={`rounded-xl border transition-colors ${
              isOpen
                ? "border-accent-border bg-white shadow-xs"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
            key={faq.question}
          >
            <button
              aria-controls={`${baseId}-${answerId}`}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 sm:px-6 sm:py-5 sm:text-base"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              <span>{faq.question}</span>
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-all duration-200 ${
                  isOpen
                    ? "rotate-45 border-accent-border bg-accent-soft text-accent"
                    : "border-slate-200 bg-surface-subtle text-slate-500"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div
              className={`faq-panel grid ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              id={`${baseId}-${answerId}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:px-6 sm:pb-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
