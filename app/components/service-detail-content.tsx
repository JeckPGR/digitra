"use client";

import { ArrowLeft, Database, FileCheck2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "../lib/site";
import { CtaPanel } from "./cta-panel";
import { useLanguage } from "./language-provider";
import { ProductImageModal } from "./product-image-modal";
import { ScrollReveal } from "./scroll-reveal";
import { WhatsAppCta } from "./whatsapp-cta";

const gasProductDetailHref = "https://sites.google.com/view/shoes-laundry/digitra";

type DetailKind = "gas" | "website";

type ServiceDetailContentProps = {
  kind: DetailKind;
};

const CATEGORY_COLORS: Record<string, { badge: string; bar: string }> = {
  Retail: {
    badge: "border-orange-200 bg-orange-50 text-orange-700",
    bar: "bg-orange-500",
  },
  Reseller: {
    badge: "border-violet-200 bg-violet-50 text-violet-700",
    bar: "bg-violet-500",
  },
  "F&B": {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    bar: "bg-emerald-500",
  },
  HR: {
    badge: "border-sky-200 bg-sky-50 text-sky-700",
    bar: "bg-sky-500",
  },
  Laundry: {
    badge: "border-teal-200 bg-teal-50 text-teal-700",
    bar: "bg-teal-500",
  },
  "Company Profile": {
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    bar: "bg-amber-500",
  },
  "Booking App": {
    badge: "border-cyan-200 bg-cyan-50 text-cyan-700",
    bar: "bg-cyan-500",
  },
  "Landing Page": {
    badge: "border-blue-200 bg-blue-50 text-blue-700",
    bar: "bg-blue-500",
  },
  default: {
    badge: "border-accent-border bg-accent-soft text-accent",
    bar: "bg-accent",
  },
};

function inferCategory(title: string): string {
  if (/company|profile|charcoal/i.test(title)) return "Company Profile";
  if (/booking|barber|paja/i.test(title)) return "Booking App";
  if (/landing|tani/i.test(title)) return "Landing Page";
  if (/fashion|retail|pos/i.test(title)) return "Retail";
  if (/laundry|shoe|sepatu/i.test(title)) return "Laundry";
  if (/reseller/i.test(title)) return "Reseller";
  if (/f&b|fnb|food|resto/i.test(title)) return "F&B";
  if (/job|hr|rekrut/i.test(title)) return "HR";
  return "default";
}

function getShowcaseCategory(item: Readonly<{ title: string; badge?: string }>) {
  return item.badge ?? inferCategory(item.title);
}

const gasSecurityIcons = [Database, ShieldCheck, FileCheck2, KeyRound] as const;

export function ServiceDetailContent({ kind }: ServiceDetailContentProps) {
  const { copy, language } = useLanguage();
  const { servicesPage } = copy;
  const isGas = kind === "gas";
  const service = isGas ? servicesPage.gas : servicesPage.website;
  const detail = service.detail;
  const showcaseItems = isGas ? copy.gasShowcases : copy.websiteShowcases;
  const gasBenefits = isGas ? copy.gasBenefits : [];
  const gasProblems = isGas ? copy.gasProblems : null;
  const gasAudience = isGas ? copy.gasAudience : null;
  const gasSecurity = isGas ? copy.home.gasSecurity : null;

  const labels =
    language === "id"
      ? {
          back: "Kembali ke Layanan",
          overview: "Ringkasan layanan",
          includes: "Portofolio Produksi",
          benefitsEyebrow: "Keunggulan Arsitektur GAS",
          benefitsTitle:
            "Sistem internal ringan tanpa sewa server, dengan kontrol keamanan ketat.",
          exampleTitle: isGas ? "Showcase aplikasi GAS" : "Showcase website",
          productIntro:
            "Produk generik siap pakai & custom di atas ekosistem Google Workspace:",
          askDetail: "Tanya Detail",
          productDetail: "Pelajari Detail",
          ctaEyebrow: "Custom System & AI Ops",
          ctaTitle: "Ingin sistem & solusi AI mengikuti alur bisnis Anda?",
          ctaDescription:
            "Kirim brief singkat, spesialis AI kami akan memetakan celah efisiensi dan membangun sistem siap pakai dalam hitungan hari.",
          cta: "Konsultasi via WhatsApp",
        }
      : {
          back: "Back to Services",
          overview: "Service overview",
          includes: "Production Portfolio",
          benefitsEyebrow: "GAS Architecture Benefits",
          benefitsTitle:
            "Lightweight internal systems with zero server bills and strict security guards.",
          exampleTitle: isGas ? "GAS app showcase" : "Website showcase",
          productIntro:
            "Ready-to-deploy generic systems & custom builds on Google Workspace:",
          askDetail: "Ask for details",
          productDetail: "Learn Details",
          ctaEyebrow: "Custom System & AI Ops",
          ctaTitle: "Want an AI-oriented system tailored to your business?",
          ctaDescription:
            "Send a short brief—our AI efficiency specialist will map bottlenecks and ship a production-ready build in days.",
          cta: "Consult via WhatsApp",
        };

  return (
    <main className="flex-1 bg-surface text-foreground">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(37,99,235,0.06),transparent)] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            href="/services"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{labels.back}</span>
          </Link>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {isGas ? <Lock className="h-3.5 w-3.5" /> : null}
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                {service.description}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {labels.overview}
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight text-slate-950">
                {detail.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {detail.description}
              </p>
              <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
                {detail.groups.slice(0, 2).map((group) => (
                  <div key={group.title}>
                    <p className="text-xs font-semibold text-slate-900">
                      {group.title}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-5 text-slate-600">
                      {group.items.map((it) => (
                        <li key={it}>• {it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Security GAS 4 Pillars */}
      {isGas && gasSecurity ? (
        <section className="bg-surface-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {gasSecurity.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {gasSecurity.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gasSecurity.pillars.map((item, idx) => {
                const Icon = gasSecurityIcons[idx] ?? ShieldCheck;
                return (
                  <ScrollReveal delayMs={idx * 65} key={item.title}>
                    <article className="card-cluely h-full rounded-2xl p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Problem Section */}
      {isGas && gasProblems ? (
        <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {gasProblems.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {gasProblems.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {gasProblems.description}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {gasProblems.items.map((problem, index) => (
                <article
                  className="card-cluely flex flex-col rounded-2xl bg-surface-subtle p-5 sm:p-6"
                  key={problem.title}
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-950">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {problem.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Audience */}
      {isGas && gasAudience ? (
        <section className="border-y border-slate-200/80 bg-surface-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {gasAudience.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {gasAudience.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {gasAudience.description}
              </p>
              <p className="mt-5 rounded-xl border border-accent-border bg-accent-soft/70 p-4 text-sm font-medium leading-6 text-slate-900">
                {gasAudience.note}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {gasAudience.items.map((item) => (
                <article
                  className="card-cluely rounded-2xl p-5"
                  key={item.title}
                >
                  <h3 className="text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* GAS Benefits */}
      {isGas ? (
        <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {labels.benefitsEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {labels.benefitsTitle}
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {gasBenefits.map((benefit, index) => (
                <article
                  className="card-cluely flex flex-col rounded-2xl bg-surface-subtle p-5 sm:p-6"
                  key={benefit.title}
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {benefit.subtitle}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Showcase */}
      <section className="border-t border-slate-200/80 bg-surface-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {labels.includes}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {labels.exampleTitle}
            </h2>
            {isGas ? (
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                {labels.productIntro}
              </p>
            ) : null}
          </div>

          <div
            className={`grid gap-5 ${
              isGas
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {showcaseItems.map((item) => {
              const cat = getShowcaseCategory(item);
              const colors = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.default;
              return (
                <article
                  key={item.title}
                  className="card-cluely group flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-slate-50">
                    {item.image ? (
                      <ProductImageModal
                        alt={`${item.title} showcase`}
                        className="absolute inset-0 block cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left"
                        src={item.image}
                      >
                        <Image
                          alt={`${item.title} showcase`}
                          className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                          fill
                          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                          src={item.image}
                        />
                      </ProductImageModal>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    {cat !== "default" ? (
                      <span
                        className={`mb-2.5 inline-block self-start rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${colors.badge}`}
                      >
                        {cat}
                      </span>
                    ) : null}
                    <p className="flex-1 text-sm font-semibold leading-snug text-slate-950">
                      {item.title}
                    </p>
                    {isGas ? (
                      <div className="mt-4 grid gap-2">
                        <a
                          className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-surface-subtle px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                          href={gasProductDetailHref}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {labels.productDetail}
                        </a>
                        <WhatsAppCta
                          className="h-9 px-3 text-xs"
                          href={whatsappLink(`custom ${item.title}`, language)}
                          tone="primary"
                        >
                          {labels.askDetail}
                        </WhatsAppCta>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <CtaPanel
          action={
            <WhatsAppCta href={whatsappLink(service.title, language)}>
              {labels.cta}
            </WhatsAppCta>
          }
          description={labels.ctaDescription}
          eyebrow={labels.ctaEyebrow}
          title={labels.ctaTitle}
        />
      </section>
    </main>
  );
}
