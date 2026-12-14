"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { languages, type Language } from "../lib/site";
import { useLanguage } from "./language-provider";

type LanguageSwitcherProps = {
  compact?: boolean;
};

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const activeLanguage =
    languages.find((item) => item.code === language) ?? languages[0];

  function chooseLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setOpen(false);
  }

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget as Node | null)
        ) {
          setOpen(false);
        }
      }}
    >
      <button
        aria-expanded={open}
        aria-label="Ganti bahasa"
        className={`inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 ${
          compact ? "px-2.5" : "px-3"
        }`}
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <FlagIcon code={activeLanguage.code} />
        <span>{activeLanguage.shortLabel}</span>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
      </button>

      {open ? (
        <div className="absolute right-0 top-11 z-50 w-36 space-y-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-popover">
          {languages.map((item) => (
            <button
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                language === item.code
                  ? "bg-accent-soft font-semibold text-accent"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
              key={item.code}
              onClick={() => chooseLanguage(item.code)}
              type="button"
            >
              <FlagIcon code={item.code} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function FlagIcon({ code }: { code: Language }) {
  if (code === "id") {
    return (
      <svg
        aria-hidden="true"
        className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-slate-200"
        viewBox="0 0 20 14"
      >
        <rect width="20" height="7" fill="#DC2626" />
        <rect y="7" width="20" height="7" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-slate-200"
      viewBox="0 0 20 14"
    >
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.6" />
      <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
    </svg>
  );
}
