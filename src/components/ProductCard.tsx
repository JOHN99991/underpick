"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, Plus } from "lucide-react";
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
    <article className="group flex flex-col justify-between rounded-[30px] bg-[#F2F3F4] p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
      {/* Top Badges */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[12px] font-semibold uppercase tracking-[1px] text-[#204E4A]/70">
          {categoryMeta?.label[locale]}
        </span>
        <div className="flex items-center gap-1.5">
          {product.dealPercent && (
            <span className="rounded-full bg-[#E1E53F] px-3 py-0.5 text-[12px] font-bold text-[#204E4A]">
              -{product.dealPercent}%
            </span>
          )}
          <span className="rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[12px] font-semibold text-[#204E4A]">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Product Visual */}
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block h-44 w-full overflow-hidden rounded-[22px]"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
        />
      </Link>

      {/* Title & Paprika Price (VOLDOG signature: #204E4A title + #C1452E price directly below) */}
      <div className="mt-5 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="text-[20px] leading-[26px] font-medium text-[#204E4A] group-hover:opacity-80 transition-opacity line-clamp-2">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          {storefront.showLiveDealPrices ? (
            <>
              <span className="text-[16px] font-semibold text-[#C1452E]">
                ~{formatMoney(displayPrice, storefront)}
              </span>
              <button
                type="button"
                onClick={() => setShowDisclaimer((s) => !s)}
                className="text-[#666666] hover:text-[#204E4A] cursor-pointer"
                aria-label={dict.card.detailsBtn}
                title={dict.card.priceDisclaimer}
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span className="text-[15px] font-medium text-[#C1452E]">
              {dict.card.underCap} {formatMoney(product.budgetTier, storefront)}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-[15px] leading-[23px] font-normal text-[#666666] line-clamp-2">
          {product.pitch[locale]}
        </p>

        {showDisclaimer && (
          <p className="mt-3 rounded-2xl bg-[#FFFFFF] p-3 text-[12px] leading-snug text-[#666666]">
            {dict.card.priceDisclaimer}
          </p>
        )}

        {/* Pill Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`inline-flex h-[46px] items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-medium transition-colors cursor-pointer ${
              inBox
                ? "bg-[#204E4A] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
            }`}
          >
            {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{locale === "fr" ? "Coffret" : "Box"}</span>
          </button>

          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="inline-flex h-[46px] flex-1 items-center justify-between rounded-full bg-[#E1E53F] pl-5 pr-1.5 text-[15px] font-medium text-[#204E4A] shadow-pill-halo hover:brightness-95 transition-all"
          >
            <span>Amazon</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#204E4A]">
              <ArrowRight className="h-4 w-4" />
            </span>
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
    <article className="group flex flex-col justify-between rounded-[30px] bg-[#F2F3F4] p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="relative">
        <Link
          href={`/${locale}/product/${product.slug}`}
          className="block h-36 rounded-[20px] overflow-hidden"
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
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#E1E53F] px-3 py-0.5 text-[12px] font-bold text-[#204E4A]">
            -{product.dealPercent}%
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="text-[17px] leading-[22px] font-medium text-[#204E4A] line-clamp-2 group-hover:opacity-80">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[16px] font-semibold text-[#C1452E]">
            {formatMoney(price, storefront)}
          </span>
          {listPrice && (
            <span className="text-[13px] text-[#666666] line-through">
              {formatMoney(listPrice, storefront)}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`h-[42px] w-[42px] shrink-0 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
              inBox
                ? "bg-[#204E4A] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
            }`}
            aria-label="Toggle gift box"
          >
            {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="inline-flex h-[42px] flex-1 items-center justify-between rounded-full bg-[#E1E53F] pl-4 pr-1.5 text-[13px] font-medium text-[#204E4A] hover:brightness-95"
          >
            <span>{locale === "fr" ? "Voir l'offre" : "View deal"}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF]">
              <ArrowRight className="h-3.5 w-3.5 text-[#204E4A]" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
