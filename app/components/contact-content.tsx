"use client";

import { Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "../lib/site";
import { useLanguage } from "./language-provider";
import { WhatsAppCta, WhatsAppIcon } from "./whatsapp-cta";

export function ContactContent() {
  const { copy, language } = useLanguage();
  const { contactPage, serviceHighlights, whatsapp } = copy;

  return (
    <main className="flex-1 bg-surface text-foreground">
      <section className="border-b border-slate-200/80 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(37,99,235,0.06),transparent)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {contactPage.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
              {contactPage.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              {contactPage.hero.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCta
                href={whatsappLink(contactPage.hero.topic, language)}
                tone="primary"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{contactPage.hero.primaryCta}</span>
              </WhatsAppCta>
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50"
                href={`mailto:${siteConfig.email}`}
              >
                <Mail className="h-4 w-4 text-slate-500" />
                <span>{contactPage.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            <p className="text-xl font-semibold text-slate-950">
              {contactPage.brief.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {contactPage.brief.description}
            </p>
            <div className="mt-5 grid gap-2.5 text-sm">
              {contactPage.brief.items.map((item, index) => (
                <div
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-surface-subtle p-3.5"
                  key={item}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent font-mono text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="text-xs leading-5 text-slate-700 sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {contactPage.topics.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {contactPage.topics.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {serviceHighlights.map((service) => (
              <a
                className="card-cluely flex h-full flex-col rounded-2xl p-6"
                href={whatsappLink(service.title, language)}
                key={service.title}
                rel="noreferrer"
                target="_blank"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {service.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {service.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
                  <span>{whatsapp.consultViaWhatsApp}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {contactPage.route.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {contactPage.route.title}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contactPage.route.cards.map((card) => (
              <ContactCard
                action={card.action}
                description={card.description}
                href={
                  card.title === "Email"
                    ? `mailto:${siteConfig.email}`
                    : whatsappLink(card.topic, language)
                }
                key={card.title}
                title={card.title}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactCard({
  action,
  description,
  href,
  title,
}: {
  action: string;
  description: string;
  href: string;
  title: string;
}) {
  return (
    <article className="card-cluely flex h-full flex-col rounded-2xl bg-surface-subtle p-6">
      <p className="text-xl font-semibold text-slate-950">{title}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
        {description}
      </p>
      {href.startsWith("https://wa.me") ? (
        <WhatsAppCta className="mt-5" href={href} tone="text">
          {action}
        </WhatsAppCta>
      ) : (
        <a
          className="mt-5 inline-flex text-sm font-semibold text-accent hover:text-accent-strong"
          href={href}
        >
          {action}
        </a>
      )}
    </article>
  );
}
