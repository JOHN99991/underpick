"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Info, Plus, Share2 } from "lucide-react";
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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 space-y-16">
      <nav className="text-[13px] font-semibold text-[#666666] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#204E4A]">
          {dict.productPage.backHome}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/under/${product.budgetTier}`} className="hover:text-[#204E4A]">
          ≤ {formatMoney(product.budgetTier, storefront)}
        </Link>
        <span>/</span>
        <span className="text-[#204E4A] truncate">{product.title[locale]}</span>
      </nav>

      {/* Main Split */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 h-80 sm:h-[440px] rounded-[36px] overflow-hidden bg-[#F2F3F4]">
          <ProductArtwork
            category={product.category}
            emoji={product.badgeEmoji}
            title={product.title[locale]}
            imageUrl={product.imageUrl}
            size="lg"
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[1px] text-[#204E4A]/70">
            <span>{categoryMeta?.label[locale]}</span>
            <span>•</span>
            <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
            <span>•</span>
            <span className="rounded-full bg-[#E1E53F] px-3 py-0.5 text-[#204E4A]">
              {product.reviewsLabel}
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold text-[#204E4A]">
            {product.title[locale]}
          </h1>
          <p className="text-[18px] font-medium text-[#C1452E]">{product.tagline[locale]}</p>
          <p className="text-[16px] leading-relaxed text-[#666666]">{product.pitch[locale]}</p>

          <div className="flex flex-wrap gap-2">
            {product.recipients.map((recId) => {
              const rec = RECIPIENTS.find((r) => r.id === recId);
              if (!rec) return null;
              return (
                <span
                  key={recId}
                  className="rounded-full bg-[#F4F1EB] px-4 py-1.5 text-[13px] font-semibold text-[#204E4A]"
                >
                  {rec.emoji} {rec.label[locale]}
                </span>
              );
            })}
          </div>

          {/* Why We Picked */}
          <div className="rounded-[28px] bg-[#F4F1EB] p-6 space-y-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-[1px] text-[#204E4A]">
              {dict.productPage.whyPicked}
            </h2>
            <ul className="space-y-2.5 text-[15px] text-[#204E4A]">
              {product.whyWePicked[locale].map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#204E4A] mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase Box */}
          <div className="rounded-[30px] bg-[#FFFFFF] p-6 shadow-finder-glow border border-[#E4E8E6] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[1px] text-[#666666]">
                  {storefront.domain}
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-[32px] font-bold text-[#C1452E]">
                    ~{formatMoney(product.prices[storefront.currency], storefront)}
                  </span>
                  {product.listPrices && (
                    <span className="text-[16px] text-[#666666] line-through">
                      {formatMoney(product.listPrices[storefront.currency], storefront)}
                    </span>
                  )}
                  {product.dealPercent && (
                    <span className="rounded-full bg-[#E1E53F] px-3 py-0.5 text-[12px] font-bold text-[#204E4A]">
                      -{product.dealPercent}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleItem(product.slug)}
                  className={`h-[54px] inline-flex items-center gap-2 rounded-full px-6 text-[15px] font-semibold cursor-pointer ${
                    inBox
                      ? "bg-[#204E4A] text-[#FFFFFF]"
                      : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>
                    {inBox
                      ? locale === "fr"
                        ? "Dans le coffret"
                        : "In Box"
                      : locale === "fr"
                      ? "Ajouter au coffret"
                      : "Add to Box"}
                  </span>
                </button>

                <a
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="h-[54px] inline-flex items-center gap-4 rounded-full bg-[#E1E53F] pl-7 pr-2 text-[16px] font-semibold text-[#204E4A] shadow-pill-halo hover:brightness-95 transition-all"
                >
                  <span>{dict.productPage.checkAmazon}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]">
                    <ArrowRight className="h-5 w-5 text-[#204E4A]" />
                  </span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[12px] text-[#666666] border-t border-[#E4E8E6] pt-4">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {dict.productPage.amazonNotice} {dict.card.priceDisclaimer}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F3F4] px-4 py-2 text-[13px] font-semibold text-[#204E4A] hover:bg-[#E4E8E6] cursor-pointer"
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
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EB] px-4 py-2 text-[13px] font-semibold text-[#204E4A] hover:bg-[#E1E53F]"
              >
                <span>📌 {locale === "fr" ? "Épingler sur Pinterest" : "Pin on Pinterest"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bundle Suggestions */}
      {bundleProducts.length > 0 && (
        <section className="rounded-[40px] bg-[#F4F1EB] p-8 sm:p-10 space-y-6">
          <div>
            <h2 className="text-[28px] font-semibold text-[#204E4A]">
              {dict.productPage.bundleTitle}
            </h2>
            <p className="mt-1 text-[15px] text-[#666666]">{dict.productPage.bundleSubtitle}</p>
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
          <h2 className="text-[28px] font-semibold text-[#204E4A]">
            {dict.productPage.inGuides}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${locale}/guides/${g.slug}`}
                className="rounded-[28px] bg-[#F4F1EB] p-6 hover:-translate-y-1 transition-transform"
              >
                <span className="text-2xl">{g.emoji}</span>
                <h3 className="mt-3 text-[18px] font-semibold text-[#204E4A]">
                  {g.title[locale]}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#666666]">{g.subtitle[locale]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-[28px] font-semibold text-[#204E4A]">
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
