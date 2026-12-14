"use client";

import { Check } from "lucide-react";
import { useMemo, useState } from "react";
import { whatsappLink } from "../lib/site";
import { useLanguage } from "./language-provider";
import { WhatsAppCta } from "./whatsapp-cta";

type Package = {
  name: string;
  price: string;
  label: string;
  featured?: boolean;
  features: readonly string[];
};

type PackageTabsProps = {
  landingPackages: readonly Package[];
  companyProfilePackages: readonly Package[];
};

type ActiveTab = "landing" | "company";

export function PackageTabs({
  companyProfilePackages,
  landingPackages,
}: PackageTabsProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("landing");
  const { copy, language } = useLanguage();
  const tabs = useMemo(
    () => [
      {
        key: "landing" as const,
        ...copy.packageTabs.landing,
      },
      {
        key: "company" as const,
        ...copy.packageTabs.company,
      },
    ],
    [copy.packageTabs],
  );
  const active = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];
  const packages = useMemo(
    () => (activeTab === "landing" ? landingPackages : companyProfilePackages),
    [activeTab, companyProfilePackages, landingPackages],
  );

  return (
    <div className="mt-10">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-surface-subtle p-4 sm:p-5 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h3 className="text-lg font-semibold text-slate-950 sm:text-xl">
            {active.label}
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {active.description}
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-2 rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold sm:text-sm">
          {tabs.map((tab) => (
            <button
              className={`whitespace-nowrap rounded-lg px-4 py-2 transition ${
                activeTab === tab.key
                  ? "bg-accent text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2" key={activeTab}>
        {packages.map((item) => (
          <article
            className={`flex h-full min-w-0 flex-col rounded-2xl border bg-white p-6 transition sm:p-8 ${
              item.featured
                ? "border-accent shadow-card ring-1 ring-accent/15"
                : "border-slate-200 shadow-xs hover:border-slate-300"
            }`}
            key={`${active.label}-${item.name}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  item.featured
                    ? "bg-accent text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {item.label}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {item.features.length}{" "}
                {language === "id" ? "poin cakupan" : "deliverables"}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-5">
              <h4 className="text-2xl font-semibold text-slate-950">
                {item.name}
              </h4>
              <p className="whitespace-nowrap text-3xl font-semibold tracking-tight text-slate-950">
                {item.price}
              </p>
            </div>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-6 text-slate-700">
              {item.features.map((feature) => (
                <li className="flex items-start gap-2.5" key={feature}>
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <WhatsAppCta
              className="mt-7 h-11 w-full px-5"
              href={whatsappLink(`${active.label} ${item.name}`, language)}
              tone={item.featured ? "primary" : "outline"}
            >
              {copy.whatsapp.askPackage}
            </WhatsAppCta>
          </article>
        ))}
      </div>
    </div>
  );
}
