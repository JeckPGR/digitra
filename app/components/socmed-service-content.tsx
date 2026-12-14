"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "../lib/site";
import { useLanguage } from "./language-provider";
import { ProductImageModal } from "./product-image-modal";
import { WhatsAppCta } from "./whatsapp-cta";

const designShowcases = [
  { title: "Brosur", image: "/Design/Brosur.jpeg" },
  { title: "JWS Graphic", image: "/Design/DesignGrafis-JWS.jpeg" },
  { title: "StudioIn Graphic", image: "/Design/DesignGrafis-StudioIn.jpeg" },
  { title: "Bakery Logo", image: "/Design/Logo-Bakery.jpeg" },
  { title: "Fresh Laundry Logo", image: "/Design/Logo-FreshLaundry.jpeg" },
  { title: "Jokiwithsora Logo", image: "/Design/Logo-Jokiwithsora.jpeg" },
  { title: "Kelra Logo", image: "/Design/Logo-Kelra.jpeg" },
  { title: "MakPhung Logo", image: "/Design/Logo-MakPhung.jpeg" },
  { title: "Studio Logo", image: "/Design/Logo-Studio.jpeg" },
  { title: "Teras Graha Logo", image: "/Design/Logo-TerasGraha.jpeg" },
] as const;

export function SocmedServiceContent() {
  const { language } = useLanguage();

  const labels =
    language === "id"
      ? {
          back: "Kembali ke Layanan",
          eyebrow: "Social Media & Creative Studio",
          title:
            "Feed design, logo, dan materi promosi yang membuat brand tampil lebih kredibel.",
          description:
            "Digitra membantu bisnis menyiapkan visual brand yang konsisten untuk kebutuhan media sosial, identitas usaha, dan materi kampanye iklan.",
          primaryCta: "Diskusi Paket Design",
          secondaryCta: "Lihat Alur",
          overviewLabel: "Detail layanan",
          detailTitle:
            "Paket visual brand untuk feed, logo, dan brosur yang siap dipakai.",
          detailDescription:
            "Mencakup desain feed media sosial, logo usaha, dan materi promosi yang disesuaikan dengan karakter brand serta target kampanye Anda.",
          showcaseEyebrow: "Design Showcase",
          showcaseTitle: "Contoh visual dari portfolio design Digitra.",
          processEyebrow: "Workflow Khusus",
          processTitle:
            "Dari brief bisnis ke visual brand yang siap digunakan.",
          closingTitle: "Siap bikin visual brand lebih rapi?",
          closingDescription:
            "Kirim kebutuhan feed, logo, atau brosur Anda. Digitra bantu susun arah desain yang cocok untuk brand, campaign, dan budget.",
          closingCta: "Mulai via WhatsApp",
          steps: [
            "Mapping karakter brand, target audiens, dan kebutuhan visual.",
            "Pembuatan mood direction, konsep desain, dan komponen visual.",
            "Produksi feed design, logo, atau brosur sesuai scope yang disepakati.",
          ],
          deliverables: ["Feed design", "Logo", "Brosur"],
        }
      : {
          back: "Back to Services",
          eyebrow: "Social Media & Creative Studio",
          title:
            "Feed design, logos, and promo assets that make your brand look sharper.",
          description:
            "Digitra prepares cohesive brand visuals for social media, business identity, and campaign materials.",
          primaryCta: "Discuss Design Package",
          secondaryCta: "See Workflow",
          overviewLabel: "Service detail",
          detailTitle:
            "Brand visuals for feeds, logos, and brochures ready to deploy.",
          detailDescription:
            "Covers social media feed design, business logos, and promotional materials tailored to your brand character and audience.",
          showcaseEyebrow: "Design Showcase",
          showcaseTitle: "Visual examples from Digitra's design portfolio.",
          processEyebrow: "Special Workflow",
          processTitle: "From business brief to ready-to-use brand visuals.",
          closingTitle: "Ready to polish your brand visuals?",
          closingDescription:
            "Send your feed, logo, or brochure needs. Digitra will shape a design direction that fits your brand and budget.",
          closingCta: "Start on WhatsApp",
          steps: [
            "Map brand character, target audience, and visual needs.",
            "Create mood direction, design concepts, and visual components.",
            "Produce feed design, logo, or brochure assets based on scope.",
          ],
          deliverables: ["Feed design", "Logo", "Brochure"],
        };

  const carouselItems = [...designShowcases, ...designShowcases];

  return (
    <main className="flex-1 overflow-hidden bg-surface text-foreground">
      <section className="border-b border-slate-200/80 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(37,99,235,0.06),transparent)] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <Link
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              href="/services"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{labels.back}</span>
            </Link>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {labels.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
              {labels.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              {labels.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppCta href={whatsappLink("paket design visual", language)}>
                {labels.primaryCta}
              </WhatsAppCta>
              <a
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                href="#workflow"
              >
                {labels.secondaryCta}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {labels.overviewLabel}
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
              {labels.detailTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {labels.detailDescription}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {labels.deliverables.map((item) => (
                <div
                  className="rounded-xl border border-slate-200 bg-surface-subtle px-3 py-3 text-center"
                  key={item}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {labels.showcaseEyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
            {labels.showcaseTitle}
          </h2>
        </div>

        <div className="mt-9 space-y-4">
          <div className="socmed-carousel overflow-hidden">
            <div className="socmed-carousel-track flex w-max gap-4 px-4 sm:px-6 lg:px-8">
              {carouselItems.map((item, index) => (
                <ShowcaseImage item={item} key={`${item.image}-${index}`} />
              ))}
            </div>
          </div>
          <div className="socmed-carousel overflow-hidden">
            <div
              className="socmed-carousel-track flex w-max gap-4 px-4 sm:px-6 lg:px-8"
              data-direction="reverse"
            >
              {carouselItems.map((item, index) => (
                <ShowcaseImage
                  item={item}
                  key={`${item.image}-reverse-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8" id="workflow">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {labels.processEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              {labels.processTitle}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {labels.steps.map((step, index) => (
              <article
                className="card-cluely rounded-2xl bg-surface-subtle p-6"
                key={step}
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent font-mono text-xs font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-sm leading-6 text-slate-700">{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-surface-subtle p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
                {labels.closingTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                {labels.closingDescription}
              </p>
            </div>
            <WhatsAppCta href={whatsappLink("paket design visual", language)}>
              {labels.closingCta}
            </WhatsAppCta>
          </div>
        </div>
      </section>
    </main>
  );
}

function ShowcaseImage({
  item,
}: {
  item: (typeof designShowcases)[number];
}) {
  return (
    <article className="group w-[170px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:w-[210px]">
      <ProductImageModal
        alt={`${item.title} showcase`}
        className="relative block w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left"
        src={item.image}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
          <Image
            alt={`${item.title} showcase`}
            className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
            fill
            sizes="(min-width: 1024px) 210px, 170px"
            src={item.image}
          />
        </div>
      </ProductImageModal>
    </article>
  );
}
