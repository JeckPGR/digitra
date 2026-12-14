"use client";

import { Check } from "lucide-react";
import { whatsappLink } from "../lib/site";
import { useLanguage } from "./language-provider";
import { WhatsAppCta } from "./whatsapp-cta";

export function DesignPackageCards() {
  const { copy, language } = useLanguage();
  const { bestValueLabel, feeds, sections, tierCtaPrefix } =
    copy.designPackageCards;

  return (
    <div className="space-y-14">
      {sections.map((section) => (
        <section className="space-y-6" key={section.title}>
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {section.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
                {section.title}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              {section.description}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {section.tiers.map((tier) => {
              const isFeatured = "featured" in tier && tier.featured;

              return (
                <article
                  className={`flex h-full flex-col rounded-2xl border bg-white p-6 transition ${
                    isFeatured
                      ? "border-accent shadow-card ring-1 ring-accent/15"
                      : "border-slate-200 shadow-xs hover:border-slate-300"
                  }`}
                  key={tier.name}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {tier.name}
                    </p>
                    {isFeatured ? (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {bestValueLabel}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                    {tier.price}
                  </p>
                  <p className="mt-2 border-b border-slate-100 pb-4 text-sm leading-6 text-slate-600">
                    {tier.note}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {tier.features.map((feature) => (
                      <li
                        className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                        key={feature}
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <WhatsAppCta
                    className="mt-6 h-11 w-full px-4 text-sm"
                    href={whatsappLink(`${section.topic} ${tier.name}`, language)}
                    tone={isFeatured ? "primary" : "outline"}
                  >
                    {tierCtaPrefix} {tier.name}
                  </WhatsAppCta>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {feeds.eyebrow}
            </p>
            <h3 className="mt-2.5 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
              {feeds.title}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              {feeds.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {feeds.highlights.map((item) => (
                <span
                  className="rounded-full border border-slate-200 bg-surface-subtle px-3 py-1 text-xs font-medium text-slate-700"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <WhatsAppCta
              className="h-11 px-5"
              href={whatsappLink(feeds.topic, language)}
              tone="primary"
            >
              {feeds.cta}
            </WhatsAppCta>
          </div>
        </div>
      </article>
    </div>
  );
}
