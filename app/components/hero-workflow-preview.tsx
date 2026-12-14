"use client";

import { ArrowRight, CheckCircle2, Lock, Sparkles, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./language-provider";
import { HeroScrollFrame } from "./scroll-reveal";

type PreviewTabId = "fast-track" | "ai-ops" | "ai-talent";

export function HeroWorkflowPreview() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<PreviewTabId>("ai-ops");

  const tabs =
    language === "id"
      ? [
          {
            id: "ai-ops" as const,
            label: "AI Ops & GAS",
            title: "Shoetra POS & 8-Stage Operational Dashboard",
            summary:
              "Solusi AI-oriented untuk kasir, WhatsApp, & HPP langsung di Google Workspace klien dengan RBAC + audit log.",
            badge: "Rilis 5–10 Hari",
            qaTag: "Zero 3rd-Party Server",
            href: "/services/gas",
            cta: "Detail GAS Security",
            image: "/GAS/BusinessShoeLaundry.png",
            imageAlt: "Dashboard operasional Shoetra Laundry dibangun oleh Digitra",
          },
          {
            id: "fast-track" as const,
            label: "Web & App",
            title: "TaniPremium.id Conversion Website",
            summary:
              "Desain kustom cepat dengan Next.js, copywriting tajam, dan source code penuh milik Anda.",
            badge: "Rilis 4 Hari",
            qaTag: "Skor Performa 99/100",
            href: "/services/company-profile-landing-page",
            cta: "Lihat Paket Web",
            image: "/lancom/TaniPremium.Landing.png",
            imageAlt: "Preview website TaniPremium.id dibangun oleh Digitra",
          },
          {
            id: "ai-talent" as const,
            label: "AI Talent",
            title: "Paja Barbershop Real-Time Booking System",
            summary:
              "Dikerjakan talenta AI-augmented dengan review & audit keamanan langsung oleh senior engineer.",
            badge: "2–3x Lebih Cepat",
            qaTag: "Human-in-the-Loop QA",
            href: "/services#outsourcing",
            cta: "Request Talenta",
            image: "/lancom/PajaBarbershop-BookingApp.png",
            imageAlt: "Aplikasi booking Paja Barbershop karya tim Digitra",
          },
        ]
      : [
          {
            id: "ai-ops" as const,
            label: "AI Ops & GAS",
            title: "Shoetra POS & 8-Stage Operational Dashboard",
            summary:
              "AI-oriented POS, WhatsApp alerts, and COGS inside client Google Workspace with RBAC & audit logs.",
            badge: "5–10 Day Launch",
            qaTag: "Zero 3rd-Party Server",
            href: "/services/gas",
            cta: "GAS Security Details",
            image: "/GAS/BusinessShoeLaundry.png",
            imageAlt: "Shoetra Laundry operational dashboard built by Digitra",
          },
          {
            id: "fast-track" as const,
            label: "Web & App",
            title: "TaniPremium.id Conversion Website",
            summary:
              "Custom Next.js build, sharp business copywriting, and 100% source code ownership.",
            badge: "4-Day Launch",
            qaTag: "99/100 Performance",
            href: "/services/company-profile-landing-page",
            cta: "View Web Packages",
            image: "/lancom/TaniPremium.Landing.png",
            imageAlt: "TaniPremium.id website built by Digitra",
          },
          {
            id: "ai-talent" as const,
            label: "AI Talent",
            title: "Paja Barbershop Real-Time Booking System",
            summary:
              "Shipped by AI-augmented talent with architecture & security audit by senior engineers.",
            badge: "2–3x Faster",
            qaTag: "Human-in-the-Loop QA",
            href: "/services#outsourcing",
            cta: "Request Talent",
            image: "/lancom/PajaBarbershop-BookingApp.png",
            imageAlt: "Paja Barbershop booking app built by Digitra",
          },
        ];

  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <HeroScrollFrame className="mx-auto mt-10 max-w-4xl sm:mt-12">
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-soft">
        {/* Clean Single-Line Window Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 bg-surface-subtle px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="ml-2 hidden font-mono text-[11px] text-slate-400 sm:inline">
              digitra.site/workspace
            </span>
          </div>

          {/* Compact Single-Line Pills (never wraps awkwardly on mobile) */}
          <div
            aria-label="Preview mode"
            className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
            role="tablist"
          >
            {tabs.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  aria-selected={isSelected}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
                    isSelected
                      ? "bg-accent text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  type="button"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Showcase Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 sm:aspect-[16/9]">
          <Image
            alt={current.imageAlt}
            className="object-cover object-center"
            fill
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            src={current.image}
          />
        </div>

        {/* Concise Caption & Status Bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-200/80 bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4">
          <div className="min-w-0 text-left">
            <p className="truncate text-sm font-semibold text-slate-950">
              {current.title}
            </p>
            <p className="mt-0.5 text-xs leading-5 text-slate-500">
              {current.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent">
              {activeTab === "ai-ops" ? (
                <Lock className="h-3 w-3" />
              ) : activeTab === "fast-track" ? (
                <Zap className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              {current.badge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              {current.qaTag}
            </span>
            <Link
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-accent"
              href={current.href}
            >
              <span>{current.cta}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </HeroScrollFrame>
  );
}
