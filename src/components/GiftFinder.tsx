"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { formatMoney, type Locale } from "@/config/affiliates";
import {
  BUDGET_TIERS,
  CATEGORIES,
  PRODUCTS,
  RECIPIENTS,
  type BudgetTier,
  type CategoryId,
  type RecipientId,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { CatalogProductCard } from "./ProductCard";

export function GiftFinder({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();

  const [selectedRecipient, setSelectedRecipient] = useState<RecipientId | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [selectedBudget, setSelectedBudget] = useState<BudgetTier | "all">(50);

  const matches = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedRecipient !== "all" && !p.recipients.includes(selectedRecipient)) {
        return false;
      }
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (selectedBudget !== "all" && p.budgetTier > selectedBudget) {
        return false;
      }
      return true;
    }).slice(0, 6);
  }, [selectedRecipient, selectedCategory, selectedBudget]);

  const handleReset = () => {
    setSelectedRecipient("all");
    setSelectedCategory("all");
    setSelectedBudget("all");
  };

  return (
    <section
      id="gift-finder"
      className="scroll-mt-24 rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/70 p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-violet-700">
            <Sparkles className="h-3.5 w-3.5" />
            {dict.finder.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            {dict.finder.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{dict.finder.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {dict.finder.reset}
        </button>
      </div>

      {/* 3-Step Selector Pills */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Step 1: Recipient */}
        <div className="rounded-2xl bg-white p-4 border border-slate-200/80">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {dict.finder.stepRecipient}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRecipient("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedRecipient === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {RECIPIENTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRecipient(r.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  selectedRecipient === r.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {r.emoji} {r.label[locale]}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Category */}
        <div className="rounded-2xl bg-white p-4 border border-slate-200/80">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {dict.finder.stepCategory}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === c.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {c.emoji} {c.label[locale]}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Max Budget */}
        <div className="rounded-2xl bg-white p-4 border border-slate-200/80">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {dict.finder.stepBudget}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedBudget("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedBudget === "all"
                  ? "bg-rose-500 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {BUDGET_TIERS.map((b) => (
              <button
                key={b.tier}
                type="button"
                onClick={() => setSelectedBudget(b.tier)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  selectedBudget === b.tier
                    ? "bg-rose-500 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                ≤ {formatMoney(b.tier, storefront)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Matched Results */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            {dict.finder.resultsTitle} ({matches.length})
          </h3>
        </div>
        {matches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center text-sm font-semibold text-slate-600">
            {dict.finder.noResults}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((product) => (
              <CatalogProductCard key={product.slug} product={product} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
