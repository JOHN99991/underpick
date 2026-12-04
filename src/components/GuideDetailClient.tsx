"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Share2 } from "lucide-react";
import type { Locale } from "@/config/affiliates";
import { SITE_CONFIG } from "@/config/site";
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
  const [copied, setCopied] = useState(false);

  const products = useMemo(() => getGuideProducts(guide), [guide]);

  const filtered = useMemo(() => {
    if (recipient === "all") return products;
    return products.filter((p) => p.recipients.includes(recipient));
  }, [products, recipient]);

  const handleCopyGuide = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 space-y-10">
      <nav className="text-[13px] font-semibold text-[#666666] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#204E4A]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/guides`} className="hover:text-[#204E4A]">
          {dict.nav.guides}
        </Link>
        <span>/</span>
        <span className="text-[#204E4A] truncate">{guide.title[locale]}</span>
      </nav>

      <header className="rounded-[40px] bg-[#F4F1EB] p-8 sm:p-12">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#FFFFFF] text-3xl">
          {guide.emoji}
        </span>
        <h1 className="mt-4 text-[32px] sm:text-[42px] leading-[1.2] font-semibold text-[#204E4A]">
          {guide.title[locale]}
        </h1>
        <p className="mt-3 text-[18px] font-medium text-[#204E4A]/85">
          {guide.subtitle[locale]}
        </p>
        <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-[#666666]">
          {guide.intro[locale]}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyGuide}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-2 text-[13px] font-semibold text-[#204E4A] hover:bg-[#E1E53F] transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>
              {copied
                ? dict.productPage.copied
                : locale === "fr"
                ? "Partager ce guide"
                : "Share this guide"}
            </span>
          </button>
          <a
            href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
              `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/${locale}/guides/${guide.slug}/`
            )}&description=${encodeURIComponent(guide.title[locale])}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E1E53F] px-4 py-2 text-[13px] font-semibold text-[#204E4A] hover:brightness-95 transition-all"
          >
            <span>📌 {locale === "fr" ? "Épingler sur Pinterest" : "Pin on Pinterest"}</span>
          </a>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2 rounded-[25px] bg-[#FFFFFF] p-4 shadow-finder-glow border border-[#E4E8E6]">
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

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <CatalogProductCard key={p.slug} product={p} locale={locale} />
        ))}
      </div>

      {guide.faqs?.[locale] && guide.faqs[locale].length > 0 && (
        <section className="rounded-[34px] bg-[#F4F1EB] p-8 sm:p-10 space-y-6">
          <h2 className="text-[26px] font-semibold text-[#204E4A]">
            {locale === "fr" ? "Questions fréquentes" : "Frequently Asked Questions"}
          </h2>
          <div className="divide-y-2 divide-[#E4E8E6]">
            {guide.faqs[locale].map((faq) => (
              <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                <h3 className="text-[17px] font-semibold text-[#204E4A]">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#666666]">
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
