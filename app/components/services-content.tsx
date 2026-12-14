"use client";

import { ArrowRight, CheckCircle2, Lock, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "../lib/site";
import { CtaPanel } from "./cta-panel";
import { DesignPackageCards } from "./design-package-cards";
import { useLanguage } from "./language-provider";
import { PackageTabs } from "./package-tabs";
import { ProductImageModal } from "./product-image-modal";
import { ScrollReveal } from "./scroll-reveal";
import { WhatsAppCta } from "./whatsapp-cta";

const gasProductDetailHref = "https://sites.google.com/view/shoes-laundry/digitra";

export function ServicesContent() {
  const { copy, language } = useLanguage();
  const {
    companyProfilePackages,
    gasExamples,
    landingPackages,
    servicesPage,
    workflowSteps,
  } = copy;
  const learnMoreLabel =
    language === "id" ? "Pelajari Lebih Lanjut" : "Learn more";
  const productDetailLabel =
    language === "id" ? "Pelajari Detail" : "Learn Details";

  const quickNav =
    language === "id"
      ? [
          { label: "01 · AI IT Outsourcing", href: "#outsourcing" },
          { label: "02 · Spesialis AI & GAS", href: "#gas" },
          { label: "03 · Website & App", href: "#company-profile" },
          { label: "04 · Brand Design & Feeds", href: "#design" },
        ]
      : [
          { label: "01 · AI IT Outsourcing", href: "#outsourcing" },
          { label: "02 · AI Efficiency & GAS", href: "#gas" },
          { label: "03 · Website & App", href: "#company-profile" },
          { label: "04 · Brand Design & Feeds", href: "#design" },
        ];

  return (
    <main className="flex-1 bg-surface text-foreground">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(37,99,235,0.06),transparent)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {servicesPage.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
              {servicesPage.hero.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              {servicesPage.hero.description}
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
            {quickNav.map((nav) => (
              <a
                className="shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-accent-border hover:bg-accent-soft hover:text-accent sm:text-sm"
                href={nav.href}
                key={nav.href}
              >
                {nav.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / AI-Augmented IT Outsourcing */}
      <section
        className="scroll-mt-20 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        id="outsourcing"
      >
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="card-cluely-blue grid gap-8 rounded-2xl p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5" />
                {servicesPage.outsourcing.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {servicesPage.outsourcing.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
                {servicesPage.outsourcing.description}
              </p>
              <div className="mt-6">
                <a
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-accent shadow-xs transition hover:bg-blue-50"
                  href={whatsappLink(servicesPage.outsourcing.title, language)}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>{servicesPage.outsourcing.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/20 bg-slate-950/20 p-5 backdrop-blur-xs sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-100">
                {language === "id"
                  ? "Role Talenta Tersedia"
                  : "Available Talent Roles"}
              </p>
              <ul className="mt-4 space-y-3">
                {servicesPage.outsourcing.highlights.map((item) => (
                  <li
                    className="flex items-start gap-2.5 text-sm leading-6 text-white"
                    key={item}
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-200" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 02 / Embedded AI Specialist & High-Security GAS */}
      <section
        className="scroll-mt-20 border-y border-slate-200/80 bg-surface-subtle px-4 py-14 sm:px-6 sm:py-22 lg:px-8"
        id="gas"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-white px-3 py-1 text-xs font-semibold text-accent">
                <Lock className="h-3.5 w-3.5" />
                {servicesPage.gas.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {servicesPage.gas.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {servicesPage.gas.description}
              </p>
            </div>

            <Link
              className="btn-primary-blue inline-flex h-11 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-semibold"
              href="/services/gas"
            >
              {servicesPage.gas.learnMore}
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {gasExamples.map((item, idx) => (
              <ScrollReveal delayMs={idx * 70} key={item.title}>
                <article className="card-cluely group flex h-full flex-col overflow-hidden rounded-2xl">
                <ProductImageModal
                  alt={item.title}
                  className="relative block w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left"
                  src={item.image}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-white">
                    <Image
                      alt={item.title}
                      className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                      fill
                      sizes="(min-width: 1024px) 360px, 100vw"
                      src={item.image}
                    />
                  </div>
                </ProductImageModal>

                <div className="flex flex-1 flex-col p-5">
                  <span className="self-start rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {item.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <a
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-surface-subtle px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                      href={gasProductDetailHref}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {productDetailLabel}
                    </a>
                    <WhatsAppCta
                      className="h-10 px-3 text-xs"
                      href={whatsappLink(`custom ${item.title}`, language)}
                      tone="primary"
                    >
                      {item.button}
                    </WhatsAppCta>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Fast-Track Project Handling (Website) */}
      <section
        className="scroll-mt-20 bg-white px-4 py-14 sm:px-6 sm:py-22 lg:px-8"
        id="company-profile"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {servicesPage.website.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {servicesPage.website.title}
              </h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-slate-600">
                {servicesPage.website.description}
              </p>
              <Link
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong"
                href="/services/company-profile-landing-page"
              >
                <span>{servicesPage.website.learnMore}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <PackageTabs
            companyProfilePackages={companyProfilePackages}
            landingPackages={landingPackages}
          />
        </div>
      </section>

      {/* 04 / Brand Assets & Design */}
      <section
        className="scroll-mt-20 border-y border-slate-200/80 bg-surface-subtle px-4 py-14 sm:px-6 sm:py-22 lg:px-8"
        id="design"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {servicesPage.design.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {servicesPage.design.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {servicesPage.design.description}
              </p>
            </div>
            <Link
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50"
              href="/services/designs"
            >
              <span>{learnMoreLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <DesignPackageCards />
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-22 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {servicesPage.workflow.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {servicesPage.workflow.title}
            </h2>
          </div>
          <div className="grid gap-4">
            {workflowSteps.map((step, index) => (
              <ScrollReveal delayMs={index * 70} key={step.title}>
                <article className="card-cluely rounded-2xl bg-surface-subtle p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent font-mono text-xs font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-slate-950">
                        {step.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendation CTA */}
      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <CtaPanel
          action={
            <Link
              className="btn-primary-blue inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold"
              href="/contact"
            >
              {servicesPage.recommendation.cta}
            </Link>
          }
          description={servicesPage.recommendation.description}
          eyebrow={servicesPage.hero.eyebrow}
          title={servicesPage.recommendation.title}
        />
      </section>
    </main>
  );
}
