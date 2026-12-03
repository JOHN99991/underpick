"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { formatMoney, type Locale } from "@/config/affiliates";
import { BUDGET_TIERS, PRODUCTS, type BudgetTier } from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { DealProductCard } from "./ProductCard";

type SortMode = "best" | "discount" | "lowest";

export function DealsPageClient({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();

  const [maxBudget, setMaxBudget] = useState<BudgetTier | "all">("all");
  const [sortMode, setSortMode] = useState<SortMode>("discount");

  const deals = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.isDeal).filter((p) =>
      maxBudget === "all" ? true : p.budgetTier <= maxBudget
    );

    if (sortMode === "discount") {
      return [...base].sort((a, b) => (b.dealPercent ?? 0) - (a.dealPercent ?? 0));
    }
    if (sortMode === "lowest") {
      return [...base].sort(
        (a, b) => a.prices[storefront.currency] - b.prices[storefront.currency]
      );
    }
    return [...base].sort((a, b) => b.rating - a.rating);
  }, [maxBudget, sortMode, storefront.currency]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-[30px] space-y-10">
      <nav className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#000000]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#000000]">{dict.nav.deals}</span>
      </nav>

      <header className="border border-[#000000] bg-[#1D1D1B] p-[30px] sm:p-[48px] text-[#FFFFFF]">
        <p className="text-[12px] uppercase text-[#D9D9D9] flex items-center gap-2">
          <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
          <span>{locale === "fr" ? "BAISSES DE PRIX REPÉRÉES" : "CURATED MARKDOWNS"}</span>
        </p>
        <h1 className="mt-3 text-[32px] sm:text-[42px] leading-[1.12] font-normal uppercase">
          {dict.dealsPage.title}
        </h1>
        <p className="mt-3 text-[16px] text-[#D9D9D9] max-w-2xl">
          {dict.dealsPage.subtitle}
        </p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#000000] bg-[#FFFFFF] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMaxBudget("all")}
            className={`border border-[#000000] px-3.5 py-1.5 text-[12px] uppercase cursor-pointer ${
              maxBudget === "all"
                ? "bg-[#1D1D1B] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
            }`}
          >
            {dict.filters.all}
          </button>
          {BUDGET_TIERS.slice(0, 4).map((b) => (
            <button
              key={b.tier}
              type="button"
              onClick={() => setMaxBudget(b.tier)}
              className={`border border-[#000000] px-3.5 py-1.5 text-[12px] uppercase cursor-pointer ${
                maxBudget === b.tier
                  ? "bg-[#1D1D1B] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[12px] uppercase text-[#6C6C6C]">
            {dict.filters.sortBy}
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="border-b border-[#1D1D1B] bg-transparent py-1 pr-2 text-[12px] uppercase text-[#000000] focus:outline-none cursor-pointer"
          >
            <option value="discount">{dict.filters.sortDiscount}</option>
            <option value="best">{dict.filters.sortBest}</option>
            <option value="lowest">{dict.filters.sortLowest}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-[#000000] border border-[#000000]">
        {deals.map((p) => (
          <DealProductCard key={p.slug} product={p} locale={locale} />
        ))}
      </div>
    </div>
  );
}
