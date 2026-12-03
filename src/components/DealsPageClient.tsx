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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      <nav className="text-xs font-mono text-zinc-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#18181B]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#18181B]">{dict.nav.deals}</span>
      </nav>

      <header className="rounded-3xl bg-[#18181B] p-8 sm:p-10 text-white">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D94E28]">
          {locale === "fr" ? "BAISSES DE PRIX REPÉRÉES" : "CURATED MARKDOWNS"}
        </p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-bold">
          {dict.dealsPage.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
          {dict.dealsPage.subtitle}
        </p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E5E0D8] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMaxBudget("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
              maxBudget === "all"
                ? "bg-[#18181B] text-white"
                : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
            }`}
          >
            {dict.filters.all}
          </button>
          {BUDGET_TIERS.slice(0, 4).map((b) => (
            <button
              key={b.tier}
              type="button"
              onClick={() => setMaxBudget(b.tier)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                maxBudget === b.tier
                  ? "bg-[#18181B] text-white"
                  : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase text-zinc-400">
            {dict.filters.sortBy}
          </span>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full border border-[#DDD6C9] bg-[#F7F5F0] px-3.5 py-1.5 text-xs font-bold text-[#18181B] focus:outline-none cursor-pointer"
          >
            <option value="discount">{dict.filters.sortDiscount}</option>
            <option value="best">{dict.filters.sortBest}</option>
            <option value="lowest">{dict.filters.sortLowest}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {deals.map((p) => (
          <DealProductCard key={p.slug} product={p} locale={locale} />
        ))}
      </div>
    </div>
  );
}
