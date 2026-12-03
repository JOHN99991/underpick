"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/config/affiliates";
import {
  RECIPIENTS,
  getGuideProducts,
  type GiftGuide,
  type RecipientId,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { CatalogProductCard } from "./ProductCard";

export function GuideDetailClient({
  locale,
  guide,
}: {
  locale: Locale;
  guide: GiftGuide;
}) {
  const dict = DICTIONARIES[locale];
  const [recipient, setRecipient] = useState<RecipientId | "all">("all");

  const products = useMemo(() => getGuideProducts(guide), [guide]);

  const filtered = useMemo(() => {
    if (recipient === "all") return products;
    return products.filter((p) => p.recipients.includes(recipient));
  }, [products, recipient]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <nav className="text-xs font-bold text-slate-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-slate-900">
          {dict.brandName}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/guides`} className="hover:text-slate-900">
          {dict.nav.guides}
        </Link>
        <span>/</span>
        <span className="text-slate-900 truncate">{guide.title[locale]}</span>
      </nav>

      <header
        className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${guide.accentBg} p-7 sm:p-10`}
      >
        <div className="text-4xl">{guide.emoji}</div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
          {guide.title[locale]}
        </h1>
        <p className="mt-2 text-base font-semibold text-slate-700">
          {guide.subtitle[locale]}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          {guide.intro[locale]}
        </p>
      </header>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mr-1">
          {dict.filters.forWho}
        </span>
        <button
          type="button"
          onClick={() => setRecipient("all")}
          className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
            recipient === "all"
              ? "bg-slate-900 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          {dict.filters.all} ({products.length})
        </button>
        {RECIPIENTS.map((r) => {
          const count = products.filter((p) => p.recipients.includes(r.id)).length;
          if (count === 0) return null;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setRecipient(r.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                recipient === r.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {r.emoji} {r.label[locale]} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <CatalogProductCard key={p.slug} product={p} locale={locale} />
        ))}
      </div>
    </div>
  );
}
