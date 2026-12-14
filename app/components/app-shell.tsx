"use client";

import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { siteConfig, whatsappLink } from "../lib/site";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "./language-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { copy, language } = useLanguage();
  const { navLinks, site, whatsapp } = copy;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const primaryConsultHref = whatsappLink(whatsapp.defaultTopic, language);

  const serviceDropdownItems =
    language === "id"
      ? [
          {
            title: "AI-Augmented IT Outsourcing",
            desc: "Talenta IT & kreator AI terkurasi senior engineer",
            href: "/services#outsourcing",
            icon: Users,
          },
          {
            title: "Fast-Track Website & App",
            desc: "Landing page, company profile & web app 3–7 hari",
            href: "/services/company-profile-landing-page",
            icon: Globe,
          },
          {
            title: "Spesialis AI & GAS Security",
            desc: "Penempatan spesialis paham AI untuk efisiensi & solusi AI-oriented + GAS aman",
            href: "/services/gas",
            icon: ShieldCheck,
          },
          {
            title: "Brand Design & AI Creative",
            desc: "Logo, materi promo, dan feeds media sosial",
            href: "/services/designs",
            icon: Palette,
          },
        ]
      : [
          {
            title: "AI-Augmented IT Outsourcing",
            desc: "Curated IT talent & AI creators backed by senior QA",
            href: "/services#outsourcing",
            icon: Users,
          },
          {
            title: "Fast-Track Website & App",
            desc: "Landing pages, company profiles & web apps in days",
            href: "/services/company-profile-landing-page",
            icon: Globe,
          },
          {
            title: "AI Efficiency & GAS Security",
            desc: "Embedded AI specialist for efficiency & High-Security GAS",
            href: "/services/gas",
            icon: ShieldCheck,
          },
          {
            title: "Brand Design & AI Creative",
            desc: "Logos, promo materials & social media feeds",
            href: "/services/designs",
            icon: Palette,
          },
        ];

  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      {/* Desktop & Mobile Clean Cluely-style Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            aria-label="Digitra home"
            className="flex shrink-0 items-center"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            <DigitraLogo
              className="h-7 w-auto sm:h-8"
              height={32}
              width={120}
              priority
            />
          </Link>

          {/* Center Navigation (Desktop) with Layanan Dropdown */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const isServices = link.href === "/services";
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    (isServices &&
                      pathname.startsWith("/services") &&
                      pathname !== "/services/gas");

              if (isServices) {
                return (
                  <div
                    className="relative"
                    key={link.href}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setDesktopServicesOpen(false);
                      }
                    }}
                    onMouseEnter={() => setDesktopServicesOpen(true)}
                    onMouseLeave={() => setDesktopServicesOpen(false)}
                  >
                    <button
                      aria-expanded={desktopServicesOpen}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-accent-soft font-semibold text-accent"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                      }`}
                      onClick={() => setDesktopServicesOpen((prev) => !prev)}
                      type="button"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          desktopServicesOpen ? "rotate-180 text-accent" : "text-slate-400"
                        }`}
                      />
                    </button>

                    {desktopServicesOpen ? (
                      <div className="absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-popover">
                          <div className="space-y-1">
                            {serviceDropdownItems.map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-surface-subtle"
                                  href={item.href}
                                  key={item.title}
                                  onClick={() => setDesktopServicesOpen(false)}
                                >
                                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-slate-950">
                                      {item.title}
                                    </p>
                                    <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                                      {item.desc}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 border-t border-slate-100 pt-2">
                            <Link
                              className="flex items-center justify-between rounded-xl bg-surface-subtle px-3 py-2 text-xs font-semibold text-accent transition hover:bg-accent-soft"
                              href="/services"
                              onClick={() => setDesktopServicesOpen(false)}
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <Sparkles className="h-3.5 w-3.5" />
                                {language === "id"
                                  ? "Lihat Semua Layanan & Harga"
                                  : "View All Services & Pricing"}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-accent-soft font-semibold text-accent"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions (Desktop) */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSwitcher compact />
            <a
              className="btn-primary-blue inline-flex h-9.5 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold"
              href={primaryConsultHref}
              rel="noreferrer"
              target="_blank"
            >
              <span>{site.navCta}</span>
            </a>
          </div>

          {/* Right Actions (Mobile — Cluely-style minimal 2-line button) */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher compact />
            <button
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50"
              onClick={() => setMobileMenuOpen((open) => !open)}
              type="button"
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span
                  className={`block h-0.5 w-full rounded-full bg-slate-900 transition-transform duration-200 ${
                    mobileMenuOpen ? "translate-y-1 rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full rounded-full bg-slate-900 transition-transform duration-200 ${
                    mobileMenuOpen ? "-translate-y-1 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-soft lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isServices = link.href === "/services";
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      (isServices &&
                        pathname.startsWith("/services") &&
                        pathname !== "/services/gas");

                if (isServices) {
                  return (
                    <div key={link.href}>
                      <button
                        aria-expanded={mobileServicesOpen}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                          active
                            ? "bg-accent-soft font-semibold text-accent"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                        onClick={() => setMobileServicesOpen((o) => !o)}
                        type="button"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-accent" : "opacity-50"
                          }`}
                        />
                      </button>

                      {mobileServicesOpen ? (
                        <div className="mt-1 space-y-1 pl-3">
                          {serviceDropdownItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-surface-subtle hover:text-slate-950"
                                href={item.href}
                                key={item.title}
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <Icon className="h-3.5 w-3.5 shrink-0 text-accent" />
                                <span>{item.title}</span>
                              </Link>
                            );
                          })}
                          <Link
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-accent hover:bg-accent-soft/60"
                            href="/services"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span>
                              {language === "id"
                                ? "Semua Layanan & Harga"
                                : "All Services & Pricing"}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-accent-soft font-semibold text-accent"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                    href={link.href}
                    key={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <a
                className="btn-primary-blue flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold"
                href={primaryConsultHref}
                onClick={() => setMobileMenuOpen(false)}
                rel="noreferrer"
                target="_blank"
              >
                {site.navCta}
              </a>
            </div>
          </div>
        ) : null}
      </header>

      {children}

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-surface-subtle text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.35fr_0.75fr_0.9fr]">
            <div>
              <DigitraLogo className="h-8 w-auto" height={34} width={128} />
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
                {site.footerSummary}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{site.availabilityBadge}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {site.menuTitle}
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-sm">
                {navLinks.map((link) => (
                  <Link
                    className="footer-menu-link font-medium transition"
                    href={link.href}
                    key={link.href}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  className="footer-menu-link font-medium transition"
                  href="/services/company-profile-landing-page"
                >
                  Website & Landing Page
                </Link>
                <Link
                  className="footer-menu-link font-medium transition"
                  href="/services/designs"
                >
                  Brand Design & Feeds
                </Link>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {site.contactTitle}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {site.contactDescription}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  className="btn-primary-blue inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold"
                  href={whatsappLink(whatsapp.newBriefTopic, language)}
                  rel="noreferrer"
                  target="_blank"
                >
                  {site.contactCta}
                </a>
                <a
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  href={`mailto:${siteConfig.email}`}
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              &copy; {siteConfig.founded}–2026 {siteConfig.name}. {site.copyright}
            </p>
            <p>AI-Augmented Workflow · Human-in-the-Loop Curated</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function DigitraLogo({
  className,
  height,
  priority = false,
  width,
}: {
  className: string;
  height: number;
  priority?: boolean;
  width: number;
}) {
  return (
    <Image
      alt="Digitra"
      className={`${className} object-contain`}
      height={height}
      priority={priority}
      src="/digitra-transparent.png"
      width={width}
    />
  );
}
