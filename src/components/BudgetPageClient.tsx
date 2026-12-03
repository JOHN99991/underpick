"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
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

export function BudgetPageClient({
  locale,
  tier,
}: {
  locale: Locale;
  tier: BudgetTier;
}) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();

  const [recipient, setRecipient] = useState<RecipientId | "all">("all");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const meta = BUDGET_TIERS.find((b) => b.tier === tier) ?? BUDGET_TIERS[1];

  const tierProducts = useMemo(
    () => PRODUCTS.filter((p) => p.budgetTier === tier),
    [tier]
  );

  const filtered = useMemo(() => {
    return tierProducts.filter((p) => {
      if (recipient !== "all" && !p.recipients.includes(recipient)) return false;
      if (category !== "all" && p.category !== category) return false;
      return true;
    });
  }, [tierProducts, recipient, category]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-[30px] space-y-10">
      <nav className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#000000]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#000000]">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </span>
      </nav>

      {/* Architectural Packaging Gray Header */}
      <header className="border border-[#000000] bg-[#D9D9D9] p-[30px] sm:p-[48px]">
        <p className="text-[12px] uppercase text-[#000000]">
          {tierProducts.length} {dict.budgets.picksLabel}
        </p>
        <h1 className="mt-2 text-[32px] sm:text-[42px] leading-[1.12] font-normal uppercase text-[#000000]">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </h1>
        <p className="mt-3 text-[16px] text-[#1D1D1B] max-w-2xl">
          {meta.subtitle[locale]}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {BUDGET_TIERS.map((b) => (
            <Link
              key={b.tier}
              href={`/${locale}/under/${b.tier}`}
              className={`border border-[#000000] px-4 py-2 text-[12px] font-medium uppercase transition-colors ${
                b.tier === tier
                  ? "bg-[#1D1D1B] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </Link>
          ))}
        </div>
      </header>

      {/* Sharp Filter Strip */}
      <div className="border border-[#000000] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] uppercase text-[#6C6C6C] mr-2">
            {dict.filters.forWho}
          </span>
          <button
            type="button"
            onClick={() => setRecipient("all")}
            className={`border border-[#000000] px-3 py-1 text-[12px] uppercase cursor-pointer ${
              recipient === "all"
                ? "bg-[#1D1D1B] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
            }`}
          >
            {dict.filters.all} ({tierProducts.length})
          </button>
          {RECIPIENTS.map((r) => {
            const count = tierProducts.filter((p) => p.recipients.includes(r.id)).length;
            if (count === 0) return null;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRecipient(r.id)}
                className={`border border-[#000000] px-3 py-1 text-[12px] uppercase cursor-pointer ${
                  recipient === r.id
                    ? "bg-[#1D1D1B] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                }`}
              >
                {r.label[locale]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#000000] pt-4">
          <span className="text-[12px] uppercase text-[#6C6C6C] mr-2">
            {dict.filters.category}
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`border border-[#000000] px-3 py-1 text-[12px] uppercase cursor-pointer ${
              category === "all"
                ? "bg-[#1D1D1B] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
            }`}
          >
            {dict.filters.all}
          </button>
          {CATEGORIES.map((c) => {
            const count = tierProducts.filter((p) => p.category === c.id).length;
            if (count === 0) return null;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`border border-[#000000] px-3 py-1 text-[12px] uppercase cursor-pointer ${
                  category === c.id
                    ? "bg-[#1D1D1B] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                }`}
              >
                {c.label[locale]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#000000] bg-[#F3F3F3] p-12 text-center text-[16px] text-[#000000]">
          {dict.finder.noResults}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
          {filtered.map((p, idx) => (
            <CatalogProductCard
              key={p.slug}
              product={p}
              locale={locale}
              indexNumber={String(idx + 1).padStart(2, "0")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
