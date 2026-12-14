"use client";

import { techStackIcons, type TechIconItem } from "../lib/tech-stack";
import { useLanguage } from "./language-provider";

const topRow = techStackIcons.slice(0, 15);
const bottomRow = techStackIcons.slice(15);

export function TechMarquee() {
  const { language } = useLanguage();

  const label =
    language === "id"
      ? "Teknologi produksi yang dikuasai talenta kami"
      : "Production stack our talents ship with daily";

  return (
    <section
      aria-label={label}
      className="border-y border-slate-200/80 bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          {label}
        </p>
      </div>

      <div className="tech-marquee relative mx-auto mt-5 max-w-6xl space-y-2.5 overflow-hidden py-1 sm:mt-6 sm:space-y-3">
        {/* Clean edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-white via-white/90 to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-white via-white/90 to-transparent sm:w-24"
        />

        <MarqueeRow items={topRow} />
        <MarqueeRow items={bottomRow} reverse />
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: readonly TechIconItem[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`tech-marquee-track gap-2.5 sm:gap-3 ${
        reverse ? "tech-marquee-track-reverse" : ""
      }`}
    >
      {doubled.map((tech, index) => (
        <div
          aria-label={tech.name}
          className="group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-xs sm:h-12 sm:w-12"
          key={`${tech.name}-${index}`}
          title={tech.name}
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
            fill={tech.hex}
            viewBox="0 0 24 24"
          >
            <path d={tech.path} />
          </svg>
          <span className="pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );
}
