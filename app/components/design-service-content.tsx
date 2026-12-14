"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { whatsappLink } from "../lib/site";
import { CtaPanel } from "./cta-panel";
import { DesignPackageCards } from "./design-package-cards";
import { useLanguage } from "./language-provider";
import { WhatsAppCta } from "./whatsapp-cta";

export function DesignServiceContent() {
  const { copy, language } = useLanguage();
  const { designFaqs, servicesPage } = copy;
  const service = servicesPage.design;
  const detail = service.detail;

  const labels =
    language === "id"
      ? {
          back: "Kembali ke Layanan",
          overview: "Ringkasan layanan",
          packageTitle: "Paket desain Digitra",
          packageEyebrow: "Harga & Layanan",
          ctaEyebrow: "Brand Visual",
          ctaTitle: "Butuh desain yang terlihat profesional dan siap dipakai?",
          ctaDescription:
            "Kirim kebutuhan desain logo, brosur, poster, atau feeds Instagram Anda. Digitra bantu pilih paket yang paling efisien untuk target bisnis dan budget.",
          cta: "Konsultasi Desain via WhatsApp",
        }
      : {
          back: "Back to Services",
          overview: "Service overview",
          packageTitle: "Digitra design packages",
          packageEyebrow: "Pricing & Services",
          ctaEyebrow: "Brand Visual",
          ctaTitle: "Need professional designs that are ready to use?",
          ctaDescription:
            "Send your logo, brochure, poster, or Instagram feed design needs. Digitra will help recommend the most efficient package for your business goals and budget.",
          cta: "Consult Design via WhatsApp",
        };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: designFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="flex-1 bg-surface text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {service.eyebrow}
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
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {labels.packageEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {labels.packageTitle}
            </h2>
          </div>

          <div className="mt-10">
            <DesignPackageCards />
          </div>
        </div>
      </section>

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
