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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 space-y-10">
      <nav className="text-[13px] font-semibold text-[#666666] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#204E4A]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#204E4A]">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </span>
      </nav>

      {/* Framed Butcher Green Header */}
      <header className="rounded-[40px] bg-[#204E4A] p-8 sm:p-12 text-[#FFFFFF]">
        <span className="inline-block rounded-full bg-[#E1E53F] px-4 py-1 text-[12px] font-bold uppercase tracking-[1px] text-[#204E4A]">
          {tierProducts.length} {dict.budgets.picksLabel}
        </span>
        <h1 className="mt-4 text-[34px] sm:text-[46px] leading-[1.15] font-medium">
          {dict.nav.underPrefix}{" "}
          <strong className="font-bold text-[#E1E53F]">
            {formatMoney(tier, storefront)}
          </strong>
        </h1>
        <p className="mt-3 text-[17px] text-[#B3C3C1] max-w-2xl">
          {meta.subtitle[locale]}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {BUDGET_TIERS.map((b) => (
            <Link
              key={b.tier}
              href={`/${locale}/under/${b.tier}`}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${
                b.tier === tier
                  ? "bg-[#E1E53F] text-[#204E4A]"
                  : "bg-white/10 text-[#FFFFFF] hover:bg-white/20"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </Link>
          ))}
        </div>
      </header>

      {/* Filter Bar */}
      <div className="rounded-[25px] bg-[#FFFFFF] p-5 shadow-finder-glow border border-[#E4E8E6] space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[1px] text-[#666666] mr-2">
            {dict.filters.forWho}
          </span>
          <button
            type="button"
            onClick={() => setRecipient("all")}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
              recipient === "all"
                ? "bg-[#E1E53F] text-[#204E4A]"
                : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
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
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
                  recipient === r.id
                    ? "bg-[#E1E53F] text-[#204E4A]"
                    : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
                }`}
              >
                {r.emoji} {r.label[locale]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#E4E8E6] pt-4">
          <span className="text-[12px] font-semibold uppercase tracking-[1px] text-[#666666] mr-2">
            {dict.filters.category}
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
              category === "all"
                ? "bg-[#204E4A] text-[#FFFFFF]"
                : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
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
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
                  category === c.id
                    ? "bg-[#204E4A] text-[#FFFFFF]"
                    : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
                }`}
              >
                {c.emoji} {c.label[locale]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[30px] bg-[#F4F1EB] p-12 text-center text-[17px] font-medium text-[#204E4A]">
          {dict.finder.noResults}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <CatalogProductCard key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
