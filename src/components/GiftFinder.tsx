"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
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
  const [selectedBudget, setSelectedBudget] = useState<BudgetTier | "all">(100);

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
      className="scroll-mt-24 rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD]/70 p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
            {dict.finder.eyebrow}
          </span>
          <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-[#1C1B19]">
            {dict.finder.title}
          </h2>
          <p className="mt-1 text-sm text-[#6E6A63]">{dict.finder.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#1C1B19] hover:border-[#1C1B19] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {dict.finder.reset}
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-[#E5DFD3]">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6E6A63]">
            {dict.finder.stepRecipient}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRecipient("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedRecipient === "all"
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "bg-[#F6F3EC] text-[#1C1B19]"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {RECIPIENTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRecipient(r.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  selectedRecipient === r.id
                    ? "bg-[#1C1B19] text-[#FFFFFF]"
                    : "bg-[#F6F3EC] text-[#1C1B19]"
                }`}
              >
                {r.emoji} {r.label[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-[#E5DFD3]">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6E6A63]">
            {dict.finder.stepCategory}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "bg-[#F6F3EC] text-[#1C1B19]"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  selectedCategory === c.id
                    ? "bg-[#1C1B19] text-[#FFFFFF]"
                    : "bg-[#F6F3EC] text-[#1C1B19]"
                }`}
              >
                {c.emoji} {c.label[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-[#E5DFD3]">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6E6A63]">
            {dict.finder.stepBudget}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedBudget("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedBudget === "all"
                  ? "bg-[#C65D3B] text-[#FFFFFF]"
                  : "bg-[#F6F3EC] text-[#1C1B19]"
              }`}
            >
              {dict.finder.anyOption}
            </button>
            {BUDGET_TIERS.map((b) => (
              <button
                key={b.tier}
                type="button"
                onClick={() => setSelectedBudget(b.tier)}
                className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                  selectedBudget === b.tier
                    ? "bg-[#C65D3B] text-[#FFFFFF]"
                    : "bg-[#F6F3EC] text-[#1C1B19]"
                }`}
              >
                ≤ {formatMoney(b.tier, storefront)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((product) => (
            <CatalogProductCard key={product.slug} product={product} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
