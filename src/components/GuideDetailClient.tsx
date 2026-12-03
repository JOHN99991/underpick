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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-[30px] space-y-10">
      <nav className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#000000]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/guides`} className="hover:text-[#000000]">
          {dict.nav.guides}
        </Link>
        <span>/</span>
        <span className="text-[#000000] truncate">{guide.title[locale]}</span>
      </nav>

      <header className="border border-[#000000] bg-[#F3F3F3] p-[30px] sm:p-[48px]">
        <div className="text-3xl">{guide.emoji}</div>
        <h1 className="mt-4 text-[30px] sm:text-[40px] leading-[1.15] font-normal uppercase text-[#000000]">
          {guide.title[locale]}
        </h1>
        <p className="mt-3 text-[18px] text-[#1D1D1B]">{guide.subtitle[locale]}</p>
        <p className="mt-3 max-w-3xl text-[15px] leading-[22px] text-[#6C6C6C]">
          {guide.intro[locale]}
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border border-[#000000] bg-[#FFFFFF] p-4">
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

      {guide.faqs?.[locale] && guide.faqs[locale].length > 0 && (
        <section className="border border-[#000000] bg-[#FFFFFF] p-[30px] space-y-6">
          <h2 className="text-[20px] font-normal uppercase text-[#000000]">
            {locale === "fr" ? "QUESTIONS FRÉQUENTES" : "FREQUENTLY ASKED QUESTIONS"}
          </h2>
          <div className="divide-y divide-[#000000] border-t border-[#000000]">
            {guide.faqs[locale].map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="text-[16px] font-normal text-[#000000]">{faq.question}</h3>
                <p className="mt-2 text-[14px] leading-[22px] text-[#6C6C6C]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
