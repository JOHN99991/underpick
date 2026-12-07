"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Share2 } from "lucide-react";
import type { Locale } from "@/config/affiliates";
import { SITE_CONFIG, resolvePublicAsset } from "@/config/site";
import {
  RECIPIENTS,
  getGuideProducts,
  type GiftGuide,
  type RecipientId,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { CatalogProductCard } from "./ProductCard";
import { AnalogResetBanner } from "./AnalogResetBanner";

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
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 space-y-10">
      <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#1C1B19]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/guides`} className="hover:text-[#1C1B19]">
          {dict.nav.guides}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19] truncate">{guide.title[locale]}</span>
      </nav>

      {/* Editorial Dossier Header with Studio Cover */}
      <header className="rounded-3xl border border-[#E5DFD3] bg-[#FFFFFF] overflow-hidden grid lg:grid-cols-12">
        <div
          className={`p-8 sm:p-12 flex flex-col justify-center ${
            guide.coverImage ? "lg:col-span-7" : "lg:col-span-12"
          }`}
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
            <span>{guide.emoji}</span>
            <span>{guide.eyebrow?.[locale] ?? dict.nav.guides}</span>
          </div>

          <h1 className="mt-3 font-editorial text-[30px] sm:text-[42px] leading-[1.15] font-bold text-[#1C1B19]">
            {guide.title[locale]}
          </h1>
          <p className="mt-3 text-[17px] font-medium text-[#1C1B19]/85">
            {guide.subtitle[locale]}
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-[#6E6A63]">
            {guide.intro[locale]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyGuide}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6C7] bg-[#F6F3EC] px-4 py-2 text-[12.5px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#C65D3B]" /> : <Share2 className="h-3.5 w-3.5" />}
              <span>
                {copied
                  ? dict.productPage.copied
                  : locale === "fr"
                  ? "Copier le lien du dossier"
                  : "Copy dossier link"}
              </span>
            </button>
            <a
              href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/${locale}/guides/${guide.slug}/`
              )}&description=${encodeURIComponent(guide.title[locale])}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1B19] px-4 py-2 text-[12.5px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
            >
              <span>📌 {locale === "fr" ? "Épingler sur Pinterest" : "Pin on Pinterest"}</span>
            </a>
          </div>
        </div>

        {guide.coverImage && (
          <div className="lg:col-span-5 min-h-[300px] lg:min-h-[420px] bg-[#EDE8DD] border-t lg:border-t-0 lg:border-l border-[#E5DFD3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolvePublicAsset(guide.coverImage)}
              alt={guide.title[locale]}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </header>

      {/* Featured Workbook on Digital Detox / Dumbphone Dossiers */}
      {(guide.slug === "deconnexion-sans-ecran" ||
        guide.slug === "dumbphones-slow-tech" ||
        guide.slug === "mieux-dormir-sleepmaxxing") && (
        <div className="-mx-5 sm:-mx-8">
          <AnalogResetBanner locale={locale} />
        </div>
      )}

      {/* Profile Filter */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-4">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6A63] mr-2">
          {dict.filters.forWho}
        </span>
        <button
          type="button"
          onClick={() => setRecipient("all")}
          className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer transition-colors ${
            recipient === "all"
              ? "bg-[#1C1B19] text-[#FFFFFF]"
              : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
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
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer transition-colors ${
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

      {/* Objects Grid */}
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

      {guide.faqs?.[locale] && guide.faqs[locale].length > 0 && (
        <section className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD]/70 p-8 sm:p-10 space-y-6">
          <h2 className="font-editorial text-[26px] font-bold text-[#1C1B19]">
            {locale === "fr" ? "Questions fréquentes" : "Frequently Asked Questions"}
          </h2>
          <div className="divide-y divide-[#D8D0C1]">
            {guide.faqs[locale].map((faq) => (
              <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                <h3 className="font-editorial text-[18px] font-semibold text-[#1C1B19]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#6E6A63]">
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
