"use client";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  Database,
  FileCheck2,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaPanel } from "./components/cta-panel";
import { HeroWorkflowPreview } from "./components/hero-workflow-preview";
import { useLanguage } from "./components/language-provider";
import { ProductImageModal } from "./components/product-image-modal";
import { ScrollReveal } from "./components/scroll-reveal";
import { SmoothFaq } from "./components/smooth-faq";
import { TechMarquee } from "./components/tech-marquee";
import { WhatsAppCta, WhatsAppIcon } from "./components/whatsapp-cta";
import { whatsappLink } from "./lib/site";

const realShowcases = [
  {
    title: "Shoetra Laundry POS & 8-Stage Tracker",
    category: "GAS High-Security",
    metric: "Kasir + Tracking Link",
    image: "/GAS/BusinessShoeLaundry.png",
  },
  {
    title: "RestoTrack F&B COGS & Inventory",
    category: "AI-Oriented Ops",
    metric: "Hitung HPP Otomatis",
    image: "/GAS/BusinessFnB-V2.png",
  },
  {
    title: "TaniPremium.id Company Profile",
    category: "Fast-Track Web",
    metric: "Rilis 4 Hari",
    image: "/lancom/TaniPremium.Landing.png",
  },
  {
    title: "Paja Barbershop Booking System",
    category: "Fast-Track App",
    metric: "Booking Real-Time",
    image: "/lancom/PajaBarbershop-BookingApp.png",
  },
  {
    title: "Fashion Retail POS & Variant Stock",
    category: "GAS High-Security",
    metric: "Multi-Role RBAC",
    image: "/GAS/BusinessFashion-V2.png",
  },
  {
    title: "Charcoal Pro Export Web",
    category: "Fast-Track Web",
    metric: "SEO & Konversi",
    image: "/lancom/CharcoalPro-CompanyProfile.png",
  },
] as const;

const gasSecurityIcons = [Database, ShieldCheck, FileCheck2, KeyRound] as const;

export function HomeClient() {
  const { copy, language } = useLanguage();
  const { home, faqs } = copy;
  const { hero, comparison, pillars, gasSecurity, workflow, heroStats } = home;

  return (
    <main className="flex-1 bg-surface text-foreground">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(37,99,235,0.065),transparent)] px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* Cluely-style crisp pill badge */}
            <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-xs">
              <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-white">
                AI-Native
              </span>
              <span>{hero.badge}</span>
            </div>

            <h1 className="hero-enter hero-enter-delay-1 mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
              {hero.titleStart}{" "}
              <span className="text-slate-500">{hero.titleMuted}</span>{" "}
              {hero.titleEnd}
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-enter-delay-2 mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                className="btn-primary-blue inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-7 text-sm font-semibold sm:w-auto"
                href={whatsappLink(home.topics.getStarted, language)}
                rel="noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{hero.primaryCta}</span>
              </a>
              <Link
                className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
                href="#layanan"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-slate-500" />
              </Link>
            </div>

            {/* Clean Trust Proof Line */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-0.5 text-amber-500">
                <Star className="h-3.5 w-3.5 fill-current" />
                <Star className="h-3.5 w-3.5 fill-current" />
                <Star className="h-3.5 w-3.5 fill-current" />
                <Star className="h-3.5 w-3.5 fill-current" />
                <Star className="h-3.5 w-3.5 fill-current" />
              </span>
              <span>{hero.trustLine}</span>
            </div>
          </div>

          {/* Interactive Product / Workflow Preview Window */}
          <HeroWorkflowPreview />
        </div>
      </section>

      {/* 2. TECH STACK ICON-ONLY INFINITE MARQUEE */}
      <TechMarquee />

      {/* 3. COMPARISON / WHY US */}
      <section
        className="bg-surface-subtle px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
        id="keunggulan"
      >
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {comparison.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {comparison.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {comparison.description}
            </p>
          </ScrollReveal>

          {/* Clean Comparison Matrix (Desktop Table + Mobile Stacked Cards) */}
          <ScrollReveal delayMs={80}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {/* Desktop Header */}
            <div className="hidden grid-cols-[0.8fr_1.1fr_1.1fr] border-b border-slate-200 bg-surface-subtle text-xs font-semibold uppercase tracking-[0.12em] md:grid">
              <div className="px-6 py-4 text-slate-500">
                {language === "id" ? "Aspek Eksekusi" : "Execution Aspect"}
              </div>
              <div className="border-l border-slate-200 px-6 py-4 text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <span>{comparison.traditionalTitle}</span>
                </span>
              </div>
              <div className="border-l border-accent-border bg-accent-soft/60 px-6 py-4 text-accent">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{comparison.digitraTitle}</span>
                </span>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-200/80">
              {comparison.rows.map((row) => (
                <div
                  className="grid gap-3 p-5 md:grid-cols-[0.8fr_1.1fr_1.1fr] md:gap-0 md:p-0"
                  key={row.metric}
                >
                  <div className="flex items-center font-semibold text-slate-900 md:px-6 md:py-5 md:text-sm">
                    {row.metric}
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600 md:rounded-none md:border-l md:border-slate-200 md:bg-transparent md:px-6 md:py-5 md:text-sm">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                      <X className="h-3 w-3" />
                    </span>
                    <div>
                      <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-slate-400 md:hidden">
                        {comparison.traditionalTitle}
                      </span>
                      <span>{row.traditional}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-accent-border bg-accent-soft/45 p-3 text-xs font-medium leading-5 text-slate-900 md:rounded-none md:border-0 md:border-l md:border-accent-border md:bg-accent-soft/30 md:px-6 md:py-5 md:text-sm">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <div>
                      <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-accent md:hidden">
                        {comparison.digitraTitle}
                      </span>
                      <span>{row.digitra}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </div>
          </ScrollReveal>

          {/* Crisp 4-Stat Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((stat, idx) => (
              <ScrollReveal delayMs={idx * 60} key={stat.label}>
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-xs sm:px-5">
                  <p className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3 PILAR LAYANAN UTAMA (CLUELY BENTO + SHOWCASE) */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="layanan">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {pillars.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {pillars.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {pillars.description}
            </p>
          </ScrollReveal>

          {/* Cluely-style Featured Blue Card + Clean Split Cards */}
          <ScrollReveal delayMs={80}>
            <div className="mt-11 grid gap-5 lg:grid-cols-12">
            {/* Featured Pillar 01 — Signature Royal Blue Card */}
            <article className="card-cluely-blue flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  {pillars.featured.tag}
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {pillars.featured.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-blue-50">
                  {pillars.featured.description}
                </p>

                {/* Embedded Mini Talent Roster UI inside Blue Card */}
                <div className="mt-6 rounded-xl border border-white/20 bg-slate-950/20 p-4 backdrop-blur-xs">
                  <div className="flex items-center justify-between text-[11px] font-medium text-blue-100">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5" />
                      AI-Augmented Squad
                    </span>
                    <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                      Human QA Verified
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {pillars.featured.bullets.map((bullet) => (
                      <li
                        className="flex items-start gap-2 text-xs leading-5 text-white/95"
                        key={bullet}
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-200" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <a
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-accent shadow-xs transition hover:bg-blue-50"
                  href={whatsappLink(pillars.featured.title, language)}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>{pillars.featured.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>

            {/* Right Column: Pillar 02 (Fast-Track) & Pillar 03 (Embedded AI Specialist) */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {pillars.cards.map((card, index) => (
                <article
                  className="card-cluely flex flex-col justify-between rounded-2xl bg-surface-subtle p-6 sm:p-7"
                  key={card.title}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                        {index === 0 ? (
                          <Zap className="h-3.5 w-3.5 text-accent" />
                        ) : (
                          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                        )}
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold leading-snug text-slate-950 sm:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {card.description}
                    </p>

                    <div className="mt-5 rounded-xl border border-slate-200/90 bg-white p-4">
                      <ul className="space-y-2.5">
                        {card.examples.map((ex) => (
                          <li
                            className="flex items-start gap-2.5 text-xs leading-5 text-slate-700"
                            key={ex}
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Link
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                      href={card.href}
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            </div>
          </ScrollReveal>

          {/* Real Deliverable Proof Grid (Cluely-style crisp white cards with green verified badge) */}
          <div className="mt-16">
            <ScrollReveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">
                  {pillars.showcaseTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  {pillars.showcaseSubtitle}
                </p>
              </div>
              <Link
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong"
                href="/services"
              >
                <span>{home.serviceSection.exploreCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {realShowcases.map((item, idx) => (
                <ScrollReveal delayMs={(idx % 3) * 70} key={item.title}>
                  <article className="card-cluely group h-full overflow-hidden rounded-2xl">
                  <ProductImageModal
                    alt={item.title}
                    className="relative block w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left"
                    src={item.image}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-surface-subtle">
                      <Image
                        alt={item.title}
                        className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        src={item.image}
                      />
                    </div>
                  </ProductImageModal>

                  <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.category}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      {item.metric}
                    </span>
                  </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. GAS VERSI KEAMANAN TINGKAT TINGGI */}
      <section
        className="border-y border-slate-200/80 bg-surface-subtle px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        id="gas-security"
      >
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-white px-3 py-1 text-xs font-semibold text-accent shadow-xs">
                <Lock className="h-3.5 w-3.5" />
                {gasSecurity.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
                {gasSecurity.title}
              </h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {gasSecurity.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <WhatsAppCta
                  href={whatsappLink(copy.whatsapp.customGas, language)}
                  tone="primary"
                >
                  {gasSecurity.ctaPrimary}
                </WhatsAppCta>
                <Link
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
                  href="/services/gas"
                >
                  <span>{gasSecurity.ctaSecondary}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 4 High-Security GAS Architecture Pillars */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gasSecurity.pillars.map((item, idx) => {
              const Icon = gasSecurityIcons[idx] ?? ShieldCheck;
              return (
                <ScrollReveal delayMs={idx * 65} key={item.title}>
                  <article className="card-cluely flex h-full flex-col rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold leading-snug text-slate-950 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CARA KERJA (HUMAN-IN-THE-LOOP WORKFLOW) */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="cara-kerja">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {workflow.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {workflow.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {workflow.description}
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.steps.map((item, idx) => (
              <ScrollReveal delayMs={idx * 70} key={item.step}>
                <article className="card-cluely flex h-full flex-col rounded-2xl bg-surface-subtle p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent">
                    STEP {item.step}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="border-y border-slate-200/80 bg-surface-subtle px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {home.testimonials.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {home.testimonials.title}
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {home.testimonials.items.map((testimonial, idx) => (
              <ScrollReveal delayMs={idx * 70} key={testimonial.name}>
                <figure className="card-cluely flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex gap-0.5 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </div>
                  <blockquote className="mt-4 text-sm leading-7 text-slate-700">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold text-slate-950">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {home.faq.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
            {home.faq.title}
          </h2>
          <SmoothFaq items={faqs} />
          <div className="mt-8">
            <WhatsAppCta
              href={whatsappLink(home.topics.faq, language)}
              tone="outline"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
              <span>{home.faq.cta}</span>
            </WhatsAppCta>
          </div>
        </ScrollReveal>
      </section>

      {/* 9. FINAL CTA */}
      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <ScrollReveal>
          <CtaPanel
          action={
            <a
              className="btn-primary-blue inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold"
              href={whatsappLink(home.topics.closing, language)}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{home.closing.cta}</span>
            </a>
          }
          secondaryAction={
            <Link
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
              href="/contact"
            >
              {home.closing.secondaryCta}
            </Link>
          }
          description={home.closing.description}
          eyebrow={home.closing.eyebrow}
          title={home.closing.title}
          />
        </ScrollReveal>
      </section>
    </main>
  );
}
