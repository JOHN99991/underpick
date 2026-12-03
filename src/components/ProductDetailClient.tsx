"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Info, Plus, Share2 } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import { SITE_CONFIG } from "@/config/site";
import {
  CATEGORIES,
  PRODUCTS,
  RECIPIENTS,
  getGuidesForProduct,
  type Product,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";
import { ProductArtwork } from "./ProductArtwork";
import { CatalogProductCard } from "./ProductCard";

export function ProductDetailClient({
  locale,
  product,
}: {
  locale: Locale;
  product: Product;
}) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const { toggleItem, hasItem } = useGiftBox();
  const [copied, setCopied] = useState(false);

  const inBox = hasItem(product.slug);
  const categoryMeta = CATEGORIES.find((c) => c.id === product.category);
  const guides = getGuidesForProduct(product);

  const bundleProducts = (product.bundleSlugs ?? [])
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const relatedProducts = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);

  const amazonUrl = buildAmazonAffiliateUrl({
    storefront,
    asins: product.asins,
    searchQuery: product.searchQuery,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-[30px] space-y-16">
      <nav className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#000000]">
          {dict.productPage.backHome}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/under/${product.budgetTier}`} className="hover:text-[#000000]">
          ≤ {formatMoney(product.budgetTier, storefront)}
        </Link>
        <span>/</span>
        <span className="text-[#000000] truncate">{product.title[locale]}</span>
      </nav>

      {/* Main 50/50 Ruled Editorial Split */}
      <div className="grid lg:grid-cols-12 border border-[#000000] bg-[#FFFFFF]">
        <div className="lg:col-span-6 min-h-[360px] sm:min-h-[480px] border-b lg:border-b-0 lg:border-r border-[#000000]">
          <ProductArtwork
            category={product.category}
            emoji={product.badgeEmoji}
            title={product.title[locale]}
            imageUrl={product.imageUrl}
            size="lg"
          />
        </div>

        <div className="lg:col-span-6 p-[30px] sm:p-[48px] flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase text-[#6C6C6C]">
              <span>{categoryMeta?.label[locale]}</span>
              <span>/</span>
              <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
              <span>/</span>
              <span className="text-[#000000]">{product.reviewsLabel}</span>
            </div>

            <h1 className="text-[30px] sm:text-[36px] leading-[1.15] font-normal text-[#000000]">
              {product.title[locale]}
            </h1>
            <p className="text-[16px] text-[#000000]">{product.tagline[locale]}</p>
            <p className="text-[15px] leading-[24px] text-[#6C6C6C]">{product.pitch[locale]}</p>

            {/* Recipients */}
            <div className="flex flex-wrap gap-2">
              {product.recipients.map((recId) => {
                const rec = RECIPIENTS.find((r) => r.id === recId);
                if (!rec) return null;
                return (
                  <span
                    key={recId}
                    className="border border-[#000000] bg-[#F3F3F3] px-3 py-1 text-[11px] uppercase text-[#000000]"
                  >
                    {rec.label[locale]}
                  </span>
                );
              })}
            </div>

            {/* Why we picked it */}
            <div className="border-t border-[#000000] pt-5">
              <h2 className="text-[12px] uppercase text-[#6C6C6C]">
                {dict.productPage.whyPicked}
              </h2>
              <ul className="mt-3 space-y-2 text-[14px] text-[#000000]">
                {product.whyWePicked[locale].map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5">
                    <span>—</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Purchase Box */}
          <div className="border-t border-[#000000] pt-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="text-[12px] uppercase text-[#6C6C6C]">
                  {storefront.domain}
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-[30px] font-normal text-[#000000]">
                    ~{formatMoney(product.prices[storefront.currency], storefront)}
                  </span>
                  {product.listPrices && (
                    <span className="text-[16px] text-[#6C6C6C] line-through">
                      {formatMoney(product.listPrices[storefront.currency], storefront)}
                    </span>
                  )}
                  {product.dealPercent && (
                    <span className="inline-flex items-center gap-1.5 border border-[#000000] px-2 py-0.5 text-[11px] uppercase text-[#000000]">
                      <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
                      -{product.dealPercent}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleItem(product.slug)}
                  className={`h-[50px] inline-flex items-center gap-1.5 border border-[#000000] px-5 text-[12px] font-medium uppercase cursor-pointer ${
                    inBox
                      ? "bg-[#1D1D1B] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                  }`}
                >
                  {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>
                    {inBox
                      ? locale === "fr"
                        ? "DANS LE COFFRET"
                        : "IN BOX"
                      : locale === "fr"
                      ? "AJOUTER AU COFFRET"
                      : "ADD TO BOX"}
                  </span>
                </button>

                <a
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="h-[50px] inline-flex items-center justify-center gap-1.5 bg-[#1D1D1B] px-6 text-[13px] font-normal uppercase text-[#FFFFFF] hover:bg-[#000000] transition-colors"
                >
                  <span>{dict.productPage.checkAmazon}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[12px] text-[#6C6C6C]">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <p className="leading-[18px]">
                {dict.productPage.amazonNotice} {dict.card.priceDisclaimer}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#000000]/15 text-[12px] uppercase">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border border-[#000000] px-3 py-1.5 text-[#000000] hover:bg-[#F3F3F3] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                <span>{copied ? dict.productPage.copied : dict.productPage.copyLink}</span>
              </button>
              <a
                href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                  `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/${locale}/product/${product.slug}`
                )}&description=${encodeURIComponent(
                  `${product.title[locale]} — ${product.tagline[locale]}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#000000] px-3 py-1.5 text-[#000000] hover:bg-[#F3F3F3]"
              >
                <span>{locale === "fr" ? "ÉPINGLER PINTEREST" : "PIN ON PINTEREST"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bundle Suggestions */}
      {bundleProducts.length > 0 && (
        <section className="space-y-5">
          <div className="border-b border-[#000000] pb-4">
            <h2 className="text-[24px] font-normal uppercase text-[#000000]">
              {dict.productPage.bundleTitle}
            </h2>
            <p className="mt-1 text-[14px] text-[#6C6C6C]">{dict.productPage.bundleSubtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
            {bundleProducts.map((bp, i) => (
              <CatalogProductCard
                key={bp.slug}
                product={bp}
                locale={locale}
                indexNumber={String(i + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </section>
      )}

      {/* Guides */}
      {guides.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-[24px] font-normal uppercase text-[#000000] border-b border-[#000000] pb-4">
            {dict.productPage.inGuides}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${locale}/guides/${g.slug}`}
                className="bg-[#FFFFFF] p-[24px] hover:bg-[#F3F3F3] transition-colors"
              >
                <span className="text-xl">{g.emoji}</span>
                <h3 className="mt-3 text-[18px] font-normal text-[#000000]">
                  {g.title[locale]}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#6C6C6C]">{g.subtitle[locale]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-[24px] font-normal uppercase text-[#000000] border-b border-[#000000] pb-4">
            {dict.productPage.relatedTitle}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
            {relatedProducts.map((rp, i) => (
              <CatalogProductCard
                key={rp.slug}
                product={rp}
                locale={locale}
                indexNumber={String(i + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
