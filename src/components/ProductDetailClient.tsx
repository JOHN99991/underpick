"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, Info, Plus, Share2 } from "lucide-react";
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
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 space-y-16">
      <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#1C1B19]">
          {dict.productPage.backHome}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/under/${product.budgetTier}`} className="hover:text-[#1C1B19]">
          ≤ {formatMoney(product.budgetTier, storefront)}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19] truncate">{product.title[locale]}</span>
      </nav>

      {/* Main Split */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 h-80 sm:h-[460px] rounded-3xl overflow-hidden border border-[#E5DFD3] bg-[#FFFFFF]">
          <ProductArtwork
            category={product.category}
            emoji={product.badgeEmoji}
            title={product.title[locale]}
            imageUrl={product.imageUrl}
            size="lg"
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63]">
            <span>{categoryMeta?.label[locale]}</span>
            <span>·</span>
            <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
            <span>·</span>
            <span className="rounded-full bg-[#EDE8DD] px-2.5 py-0.5 font-semibold text-[#1C1B19]">
              {product.reviewsLabel}
            </span>
          </div>

          <h1 className="font-editorial text-[30px] sm:text-[42px] leading-[1.14] font-bold text-[#1C1B19]">
            {product.title[locale]}
          </h1>
          <p className="text-[17px] font-medium text-[#C65D3B]">{product.tagline[locale]}</p>
          <p className="text-[15.5px] leading-[1.7] text-[#6E6A63]">{product.pitch[locale]}</p>

          <div className="flex flex-wrap gap-2">
            {product.recipients.map((recId) => {
              const rec = RECIPIENTS.find((r) => r.id === recId);
              if (!rec) return null;
              return (
                <span
                  key={recId}
                  className="rounded-full border border-[#E5DFD3] bg-[#FFFFFF] px-3.5 py-1 text-[12px] font-semibold text-[#1C1B19]"
                >
                  {rec.emoji} {rec.label[locale]}
                </span>
              );
            })}
          </div>

          {/* Why We Picked */}
          <div className="rounded-2xl border border-[#E5DFD3] bg-[#EDE8DD]/70 p-6 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1B19]">
              {dict.productPage.whyPicked}
            </h2>
            <ul className="space-y-2.5 text-[14.5px] text-[#1C1B19]">
              {product.whyWePicked[locale].map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C65D3B] mt-1" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase Box */}
          <div className="rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63]">
                  {storefront.domain}
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-mono text-[30px] font-bold text-[#C65D3B]">
                    ~{formatMoney(product.prices[storefront.currency], storefront)}
                  </span>
                  {product.listPrices && (
                    <span className="font-mono text-[15px] text-[#6E6A63] line-through">
                      {formatMoney(product.listPrices[storefront.currency], storefront)}
                    </span>
                  )}
                  {product.dealPercent && (
                    <span className="rounded-full bg-[#C65D3B]/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#C65D3B]">
                      -{product.dealPercent}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleItem(product.slug)}
                  className={`h-[48px] inline-flex items-center gap-2 rounded-full border px-5 text-[13.5px] font-semibold cursor-pointer transition-colors ${
                    inBox
                      ? "border-[#1C1B19] bg-[#EDE8DD] text-[#1C1B19]"
                      : "border-[#DDD6C7] bg-[#F6F3EC] text-[#1C1B19] hover:border-[#1C1B19]"
                  }`}
                >
                  {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>
                    {inBox
                      ? locale === "fr"
                        ? "Dans ma sélection"
                        : "In Kit"
                      : locale === "fr"
                      ? "Ajouter à ma sélection"
                      : "Add to Kit"}
                  </span>
                </button>

                <a
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="h-[48px] inline-flex items-center gap-3 rounded-full bg-[#1C1B19] px-6 text-[14px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
                >
                  <span>{dict.productPage.checkAmazon}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11.5px] text-[#6E6A63] border-t border-[#EFECE4] pt-4">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {dict.productPage.amazonNotice} {dict.card.priceDisclaimer}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-[#F6F3EC] px-4 py-1.5 text-[12px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#C65D3B]" /> : <Share2 className="h-3.5 w-3.5" />}
                <span>{copied ? dict.productPage.copied : dict.productPage.copyLink}</span>
              </button>
              <a
                href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                  `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/${locale}/product/${product.slug}/`
                )}&description=${encodeURIComponent(
                  `${product.title[locale]} — ${product.tagline[locale]}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-[#FFFFFF] px-4 py-1.5 text-[12px] font-semibold text-[#1C1B19] hover:border-[#1C1B19]"
              >
                <span>📌 {locale === "fr" ? "Épingler sur Pinterest" : "Pin on Pinterest"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bundle Suggestions */}
      {bundleProducts.length > 0 && (
        <section className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD]/65 p-8 sm:p-10 space-y-6">
          <div>
            <h2 className="font-editorial text-[26px] font-bold text-[#1C1B19]">
              {dict.productPage.bundleTitle}
            </h2>
            <p className="mt-1 text-[14.5px] text-[#6E6A63]">{dict.productPage.bundleSubtitle}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bundleProducts.map((bp) => (
              <CatalogProductCard key={bp.slug} product={bp} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* Guides */}
      {guides.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-editorial text-[26px] font-bold text-[#1C1B19]">
            {dict.productPage.inGuides}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${locale}/guides/${g.slug}`}
                className="rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-6 hover:border-[#C8BFB0] hover:-translate-y-0.5 transition-all"
              >
                <span className="text-2xl">{g.emoji}</span>
                <h3 className="mt-3 font-editorial text-[19px] font-semibold text-[#1C1B19]">
                  {g.title[locale]}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6E6A63]">{g.subtitle[locale]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-editorial text-[26px] font-bold text-[#1C1B19]">
            {dict.productPage.relatedTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rp) => (
              <CatalogProductCard key={rp.slug} product={rp} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
