"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Info, Plus } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import { CATEGORIES, type Product } from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";
import { ProductArtwork } from "./ProductArtwork";

export function CatalogProductCard({
  product,
  locale,
  indexNumber,
}: {
  product: Product;
  locale: Locale;
  indexNumber?: string;
}) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const { toggleItem, hasItem } = useGiftBox();
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const inBox = hasItem(product.slug);
  const categoryMeta = CATEGORIES.find((c) => c.id === product.category);
  const displayPrice = product.prices[storefront.currency];
  const amazonUrl = buildAmazonAffiliateUrl({
    storefront,
    asins: product.asins,
    searchQuery: product.searchQuery,
  });

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8BFB0] hover:shadow-[0_14px_34px_rgba(28,27,25,0.06)]">
      {/* Top Editorial Index & Rating */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2 min-w-0">
          {indexNumber && (
            <span className="font-mono text-[11px] font-semibold text-[#C65D3B]">
              {indexNumber}
            </span>
          )}
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A63] truncate">
            {categoryMeta?.label[locale]}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {product.dealPercent && (
            <span className="rounded-full bg-[#C65D3B]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C65D3B]">
              -{product.dealPercent}%
            </span>
          )}
          <span className="rounded-full bg-[#F6F3EC] border border-[#E5DFD3] px-2.5 py-0.5 font-mono text-[11px] text-[#1C1B19]">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Studio Visual */}
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block h-48 w-full overflow-hidden rounded-xl border border-[#EFECE4]"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
        />
      </Link>

      {/* Editorial Body */}
      <div className="mt-4 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="font-editorial text-[19px] leading-[1.3] font-semibold text-[#1C1B19] group-hover:text-[#C65D3B] transition-colors line-clamp-2">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          {storefront.showLiveDealPrices ? (
            <>
              <span className="font-mono text-[15px] font-semibold text-[#C65D3B]">
                ~{formatMoney(displayPrice, storefront)}
              </span>
              {product.listPrices && (
                <span className="font-mono text-[12px] text-[#6E6A63] line-through">
                  {formatMoney(product.listPrices[storefront.currency], storefront)}
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowDisclaimer((s) => !s)}
                className="text-[#6E6A63] hover:text-[#1C1B19] cursor-pointer"
                aria-label={dict.card.detailsBtn}
                title={dict.card.priceDisclaimer}
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span className="font-mono text-[14px] font-medium text-[#C65D3B]">
              {dict.card.underCap} {formatMoney(product.budgetTier, storefront)}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6E6A63] line-clamp-2">
          {product.pitch[locale]}
        </p>

        {showDisclaimer && (
          <p className="mt-3 rounded-xl bg-[#F6F3EC] border border-[#E5DFD3] p-3 text-[11px] leading-relaxed text-[#6E6A63]">
            {dict.card.priceDisclaimer}
          </p>
        )}

        {/* Tactile Studio Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`inline-flex h-[42px] items-center justify-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              inBox
                ? "border-[#1C1B19] bg-[#EDE8DD] text-[#1C1B19]"
                : "border-[#E5DFD3] bg-[#F6F3EC] text-[#1C1B19] hover:border-[#1C1B19]"
            }`}
          >
            {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            <span>{locale === "fr" ? "Sélection" : "Kit"}</span>
          </button>

          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="inline-flex h-[42px] flex-1 items-center justify-between rounded-full bg-[#1C1B19] pl-4 pr-3 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
          >
            <span>{locale === "fr" ? "Voir sur Amazon" : "View on Amazon"}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function DealProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const { storefront } = useStorefront();
  const { toggleItem, hasItem } = useGiftBox();
  const inBox = hasItem(product.slug);

  const price = product.prices[storefront.currency];
  const listPrice = product.listPrices?.[storefront.currency];
  const amazonUrl = buildAmazonAffiliateUrl({
    storefront,
    asins: product.asins,
    searchQuery: product.searchQuery,
  });

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8BFB0]">
      <div className="relative">
        <Link
          href={`/${locale}/product/${product.slug}`}
          className="block h-36 rounded-xl overflow-hidden border border-[#EFECE4]"
        >
          <ProductArtwork
            category={product.category}
            emoji={product.badgeEmoji}
            title={product.title[locale]}
            imageUrl={product.imageUrl}
            size="sm"
          />
        </Link>
        {product.dealPercent && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#C65D3B] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FFFFFF]">
            -{product.dealPercent}%
          </span>
        )}
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="font-editorial text-[16px] leading-[1.35] font-semibold text-[#1C1B19] line-clamp-2 group-hover:text-[#C65D3B] transition-colors">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-[15px] font-semibold text-[#C65D3B]">
            ~{formatMoney(price, storefront)}
          </span>
          {listPrice && (
            <span className="font-mono text-[12px] text-[#6E6A63] line-through">
              {formatMoney(listPrice, storefront)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`h-[38px] w-[38px] shrink-0 flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
              inBox
                ? "border-[#1C1B19] bg-[#EDE8DD] text-[#1C1B19]"
                : "border-[#E5DFD3] bg-[#F6F3EC] text-[#1C1B19] hover:border-[#1C1B19]"
            }`}
            aria-label="Toggle selection"
          >
            {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="inline-flex h-[38px] flex-1 items-center justify-between rounded-full bg-[#1C1B19] px-3.5 text-[12px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
          >
            <span>{locale === "fr" ? "Offre Amazon" : "Amazon Deal"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
