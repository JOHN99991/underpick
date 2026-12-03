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
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white overflow-hidden transition-all duration-300 hover:border-zinc-400/80 hover:shadow-[0_14px_34px_-18px_rgba(24,24,27,0.22)]">
      {/* Studio Artwork Header */}
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block h-48 w-full border-b border-[#EFECE6]"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
          indexNumber={indexNumber}
        />

        {/* Minimal Editorial Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {product.dealPercent && (
            <span className="rounded-full bg-[#D94E28] px-2.5 py-0.5 text-[10px] font-mono font-bold text-white">
              -{product.dealPercent}%
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-[#18181B] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase text-white">
              {dict.card.newBadge}
            </span>
          )}
        </div>

        <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-mono font-semibold text-zinc-700 border border-black/8">
          ★ {product.rating.toFixed(1)}
        </span>
      </Link>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-400">
          <span>{categoryMeta?.label[locale]}</span>
          <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
        </div>

        <Link href={`/${locale}/product/${product.slug}`} className="mt-2 block">
          <h3 className="font-editorial text-lg font-bold leading-snug text-[#18181B] group-hover:text-[#D94E28] transition-colors line-clamp-2">
            {product.title[locale]}
          </h3>
        </Link>

        <p className="mt-2 text-xs leading-relaxed text-zinc-600 line-clamp-2">
          {product.pitch[locale]}
        </p>

        {/* Price + Dual Action Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[#EFECE6] pt-3">
            <div className="flex items-center gap-1.5">
              {storefront.showLiveDealPrices ? (
                <>
                  <span className="text-base font-bold text-[#18181B]">
                    ~{formatMoney(displayPrice, storefront)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowDisclaimer((s) => !s)}
                    className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                    aria-label={dict.card.detailsBtn}
                    title={dict.card.priceDisclaimer}
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <span className="text-xs font-semibold text-zinc-600">
                  {dict.card.underCap} {formatMoney(product.budgetTier, storefront)}
                </span>
              )}
            </div>

            <Link
              href={`/${locale}/product/${product.slug}`}
              className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 hover:text-[#18181B]"
            >
              {dict.card.viewDetails}
            </Link>
          </div>

          {showDisclaimer && (
            <p className="mt-2 rounded-xl bg-[#F7F5F0] p-2.5 text-[11px] leading-snug text-zinc-500">
              {dict.card.priceDisclaimer}
            </p>
          )}

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleItem(product.slug)}
              className={`inline-flex items-center justify-center gap-1 rounded-full border px-3 py-2 text-[11px] font-bold transition-colors cursor-pointer ${
                inBox
                  ? "border-[#3F5E3B] bg-[#3F5E3B] text-white"
                  : "border-[#DDD6C9] bg-[#F7F5F0] text-zinc-800 hover:border-[#18181B]"
              }`}
              title={
                locale === "fr"
                  ? "Ajouter à votre coffret cadeau"
                  : "Add to your custom gift box"
              }
            >
              {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{locale === "fr" ? "Coffret" : "Box"}</span>
            </button>

            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[#18181B] px-3.5 py-2 text-[11px] font-bold text-white hover:bg-[#D94E28] transition-colors"
            >
              <span>Amazon</span>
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
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-4 transition-all hover:border-zinc-400">
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="relative block h-36 rounded-xl overflow-hidden"
      >
        <ProductArtwork
          category={product.category}
          emoji={product.badgeEmoji}
          title={product.title[locale]}
          imageUrl={product.imageUrl}
          size="sm"
        />
        {product.dealPercent && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#D94E28] px-2.5 py-0.5 text-[11px] font-mono font-bold text-white">
            -{product.dealPercent}%
          </span>
        )}
      </Link>

      <div className="mt-3.5 flex flex-1 flex-col">
        <Link href={`/${locale}/product/${product.slug}`}>
          <h3 className="font-editorial text-base font-bold leading-snug text-[#18181B] line-clamp-2 group-hover:text-[#D94E28] transition-colors">
            {product.title[locale]}
          </h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#18181B]">
            {formatMoney(price, storefront)}
          </span>
          {listPrice && (
            <span className="text-xs text-zinc-400 line-through">
              {formatMoney(listPrice, storefront)}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleItem(product.slug)}
            className={`rounded-full border p-2 text-xs font-bold transition-colors cursor-pointer ${
              inBox
                ? "border-[#3F5E3B] bg-[#3F5E3B] text-white"
                : "border-[#DDD6C9] bg-[#F7F5F0] text-zinc-800 hover:border-[#18181B]"
            }`}
            aria-label="Toggle gift box"
          >
            {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[#18181B] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#D94E28] transition-colors"
          >
            <span>{locale === "fr" ? "Voir l'offre" : "View deal"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
