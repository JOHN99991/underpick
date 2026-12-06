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
    () => PRODUCTS.filter((p) => p.budgetTier <= tier),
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
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 space-y-10">
      <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#1C1B19]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19]">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </span>
      </nav>

      {/* Editorial Budget Header */}
      <header className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD] p-8 sm:p-12">
        <span className="inline-block rounded-full border border-[#D4CCB9] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
          {tierProducts.length} {dict.budgets.picksLabel}
        </span>
        <h1 className="mt-4 font-editorial text-[34px] sm:text-[46px] leading-[1.12] font-bold text-[#1C1B19]">
          {dict.nav.underPrefix}{" "}
          <span className="italic font-normal text-[#C65D3B]">
            {formatMoney(tier, storefront)}
          </span>
        </h1>
        <p className="mt-3 text-[16px] text-[#6E6A63] max-w-2xl">
          {meta.subtitle[locale]}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {BUDGET_TIERS.map((b) => (
            <Link
              key={b.tier}
              href={`/${locale}/under/${b.tier}`}
              className={`rounded-full px-4 py-2 font-mono text-[12px] font-semibold transition-colors ${
                b.tier === tier
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#1C1B19] border border-[#DDD6C7] hover:border-[#1C1B19]"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </Link>
          ))}
        </div>
      </header>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6A63] mr-2">
            {dict.filters.forWho}
          </span>
          <button
            type="button"
            onClick={() => setRecipient("all")}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
              recipient === "all"
                ? "bg-[#1C1B19] text-[#FFFFFF]"
                : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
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
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
                  recipient === r.id
                    ? "bg-[#1C1B19] text-[#FFFFFF]"
                    : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
                }`}
              >
                {r.emoji} {r.label[locale]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#EFECE4] pt-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6A63] mr-2">
            {dict.filters.category}
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
              category === "all"
                ? "bg-[#C65D3B] text-[#FFFFFF]"
                : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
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
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer ${
                  category === c.id
                    ? "bg-[#C65D3B] text-[#FFFFFF]"
                    : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
                }`}
              >
                {c.emoji} {c.label[locale]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E5DFD3] bg-[#EDE8DD]/60 p-12 text-center font-editorial text-[19px] text-[#1C1B19]">
          {dict.finder.noResults}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => (
            <CatalogProductCard
              key={p.slug}
              product={p}
              locale={locale}
              indexNumber={`N°${String(idx + 1).padStart(2, "0")}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
