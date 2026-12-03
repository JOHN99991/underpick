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
    <article className="group flex flex-col justify-between bg-[#FFFFFF]">
      {/* Square Gallery Mist Media Field */}
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block aspect-[4/3] w-full border-b border-[#000000]"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
          indexNumber={indexNumber}
        />

        {/* Top-left sharp status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {product.dealPercent && (
            <span className="border border-[#000000] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-normal uppercase text-[#000000]">
              -{product.dealPercent}%
            </span>
          )}
          {product.isNew && (
            <span className="inline-flex items-center gap-1.5 border border-[#000000] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-normal uppercase text-[#000000]">
              <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
              {dict.card.newBadge}
            </span>
          )}
        </div>

        <span className="absolute top-3 right-3 text-[12px] font-normal text-[#000000]">
          ★ {product.rating.toFixed(1)}
        </span>
      </Link>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-[24px]">
        <div className="flex items-center justify-between text-[12px] font-normal uppercase text-[#6C6C6C]">
          <span>{categoryMeta?.label[locale]}</span>
          <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
        </div>

        <Link href={`/${locale}/product/${product.slug}`} className="mt-2.5 block">
          <h3 className="text-[18px] leading-[24px] font-normal text-[#000000] group-hover:text-[#6C6C6C] transition-colors line-clamp-2">
            {product.title[locale]}
          </h3>
        </Link>

        <p className="mt-2 text-[14px] leading-[20px] font-normal text-[#6C6C6C] line-clamp-2">
          {product.pitch[locale]}
        </p>

        {/* Bottom Price & Sharp Controls */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-[#000000] pt-3">
            <div className="flex items-center gap-1.5">
              {storefront.showLiveDealPrices ? (
                <>
                  <span className="text-[16px] font-normal text-[#000000]">
                    ~{formatMoney(displayPrice, storefront)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowDisclaimer((s) => !s)}
                    className="text-[#6C6C6C] hover:text-[#000000] cursor-pointer"
                    aria-label={dict.card.detailsBtn}
                    title={dict.card.priceDisclaimer}
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <span className="text-[14px] text-[#6C6C6C]">
                  {dict.card.underCap} {formatMoney(product.budgetTier, storefront)}
                </span>
              )}
            </div>

            <Link
              href={`/${locale}/product/${product.slug}`}
              className="text-[12px] font-normal uppercase text-[#6C6C6C] hover:text-[#000000]"
            >
              {dict.card.viewDetails}
            </Link>
          </div>

          {showDisclaimer && (
            <p className="mt-2 border border-[#000000] bg-[#F3F3F3] p-2.5 text-[12px] leading-[16px] text-[#6C6C6C]">
              {dict.card.priceDisclaimer}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => toggleItem(product.slug)}
              className={`inline-flex h-[40px] items-center justify-center gap-1.5 border border-[#000000] px-3 text-[12px] font-medium uppercase transition-colors cursor-pointer ${
                inBox
                  ? "bg-[#1D1D1B] text-[#FFFFFF]"
                  : "bg-transparent text-[#000000] hover:bg-[#F3F3F3]"
              }`}
            >
              {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{locale === "fr" ? "COFFRET" : "BOX"}</span>
            </button>

            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="inline-flex h-[40px] items-center justify-center gap-1 bg-[#1D1D1B] px-3 text-[12px] font-normal uppercase text-[#FFFFFF] hover:bg-[#000000] transition-colors"
            >
              <span>AMAZON</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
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
    <article className="group flex flex-col justify-between bg-[#FFFFFF]">
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block aspect-square w-full border-b border-[#000000]"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
          size="sm"
        />
        {product.dealPercent && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 border border-[#000000] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-normal uppercase text-[#000000]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
            -{product.dealPercent}%
          </span>
        )}
      </Link>

      <div className="p-5 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="text-[16px] leading-[22px] font-normal text-[#000000] line-clamp-2 group-hover:text-[#6C6C6C] transition-colors">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-3 flex items-baseline gap-2.5">
          <span className="text-[16px] font-normal text-[#000000]">
            {formatMoney(price, storefront)}
          </span>
          {listPrice && (
            <span className="text-[13px] text-[#6C6C6C] line-through">
              {formatMoney(listPrice, storefront)}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`h-[40px] w-[40px] shrink-0 flex items-center justify-center border border-[#000000] transition-colors cursor-pointer ${
              inBox
                ? "bg-[#1D1D1B] text-[#FFFFFF]"
                : "bg-transparent text-[#000000] hover:bg-[#F3F3F3]"
            }`}
            aria-label="Toggle gift box"
          >
            {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="flex h-[40px] flex-1 items-center justify-center gap-1 bg-[#1D1D1B] px-3 text-[12px] font-normal uppercase text-[#FFFFFF] hover:bg-[#000000] transition-colors"
          >
            <span>{locale === "fr" ? "VOIR L'OFFRE" : "VIEW DEAL"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
