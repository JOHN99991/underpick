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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 space-y-10">
      <nav className="text-[13px] font-semibold text-[#666666] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#204E4A]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#204E4A]">{dict.nav.deals}</span>
      </nav>

      <header className="rounded-[40px] bg-[#204E4A] p-8 sm:p-12 text-[#FFFFFF]">
        <span className="inline-block rounded-full bg-[#E1E53F] px-4 py-1 text-[12px] font-bold uppercase tracking-[1px] text-[#204E4A]">
          {locale === "fr" ? "BAISSES DE PRIX" : "TOP MARKDOWNS"}
        </span>
        <h1 className="mt-4 text-[34px] sm:text-[46px] leading-[1.15] font-medium">
          {dict.dealsPage.title}
        </h1>
        <p className="mt-3 text-[17px] text-[#B3C3C1] max-w-2xl">
          {dict.dealsPage.subtitle}
        </p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[25px] bg-[#FFFFFF] p-5 shadow-finder-glow border border-[#E4E8E6]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMaxBudget("all")}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${
              maxBudget === "all"
                ? "bg-[#E1E53F] text-[#204E4A]"
                : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
            }`}
          >
            {dict.filters.all}
          </button>
          {BUDGET_TIERS.slice(0, 4).map((b) => (
            <button
              key={b.tier}
              type="button"
              onClick={() => setMaxBudget(b.tier)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${
                maxBudget === b.tier
                  ? "bg-[#E1E53F] text-[#204E4A]"
                  : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[12px] font-semibold uppercase tracking-[1px] text-[#666666]">
            {dict.filters.sortBy}
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full bg-[#F2F3F4] px-4 py-2 text-[13px] font-semibold text-[#204E4A] focus:outline-none cursor-pointer"
          >
            <option value="discount">{dict.filters.sortDiscount}</option>
            <option value="best">{dict.filters.sortBest}</option>
            <option value="lowest">{dict.filters.sortLowest}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {deals.map((p) => (
          <DealProductCard key={p.slug} product={p} locale={locale} />
        ))}
      </div>
    </div>
  );
}
