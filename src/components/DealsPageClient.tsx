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
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 space-y-10">
      <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#1C1B19]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19]">{dict.nav.deals}</span>
      </nav>

      <header className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD] p-8 sm:p-12">
        <span className="inline-block rounded-full border border-[#D4CCB9] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
          {locale === "fr" ? "BAISSES DE PRIX VÉRIFIÉES" : "VERIFIED MARKDOWNS"}
        </span>
        <h1 className="mt-4 font-editorial text-[34px] sm:text-[46px] leading-[1.12] font-bold text-[#1C1B19]">
          {dict.dealsPage.title}
        </h1>
        <p className="mt-3 text-[16px] text-[#6E6A63] max-w-2xl">
          {dict.dealsPage.subtitle}
        </p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMaxBudget("all")}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
              maxBudget === "all"
                ? "bg-[#1C1B19] text-[#FFFFFF]"
                : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
            }`}
          >
            {dict.filters.all}
          </button>
          {BUDGET_TIERS.map((b) => (
            <button
              key={b.tier}
              type="button"
              onClick={() => setMaxBudget(b.tier)}
              className={`rounded-full px-4 py-1.5 font-mono text-[12px] font-semibold cursor-pointer ${
                maxBudget === b.tier
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6A63]">
            {dict.filters.sortBy}
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full border border-[#E5DFD3] bg-[#F6F3EC] px-4 py-1.5 text-[12.5px] font-semibold text-[#1C1B19] focus:outline-none cursor-pointer"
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
