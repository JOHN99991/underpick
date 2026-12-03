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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      <nav className="text-xs font-mono text-zinc-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#18181B]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#18181B]">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </span>
      </nav>

      {/* Editorial Header */}
      <header className="rounded-3xl border border-[#E5E0D8] bg-[#18181B] p-8 sm:p-10 text-white">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F59E0B]">
          {tierProducts.length} {dict.budgets.picksLabel}
        </p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-bold">
          {dict.nav.underPrefix} {formatMoney(tier, storefront)}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
          {meta.subtitle[locale]}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {BUDGET_TIERS.map((b) => (
            <Link
              key={b.tier}
              href={`/${locale}/under/${b.tier}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                b.tier === tier
                  ? "bg-[#D94E28] text-white"
                  : "border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
              }`}
            >
              ≤ {formatMoney(b.tier, storefront)}
            </Link>
          ))}
        </div>
      </header>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mr-1">
            {dict.filters.forWho}
          </span>
          <button
            type="button"
            onClick={() => setRecipient("all")}
            className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
              recipient === "all"
                ? "bg-[#18181B] text-white"
                : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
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
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  recipient === r.id
                    ? "bg-[#18181B] text-white"
                    : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
                }`}
              >
                {r.emoji} {r.label[locale]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#EFECE6] pt-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mr-1">
            {dict.filters.category}
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
              category === "all"
                ? "bg-[#D94E28] text-white"
                : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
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
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  category === c.id
                    ? "bg-[#D94E28] text-white"
                    : "bg-[#F7F5F0] text-zinc-700 hover:bg-[#EAE5DC]"
                }`}
              >
                {c.label[locale]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D6CFC2] bg-white p-10 text-center text-sm font-semibold text-zinc-600">
          {dict.finder.noResults}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
