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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-14">
      <nav className="text-xs font-mono text-zinc-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#18181B]">
          {dict.productPage.backHome}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/under/${product.budgetTier}`} className="hover:text-[#18181B]">
          ≤ {formatMoney(product.budgetTier, storefront)}
        </Link>
        <span>/</span>
        <span className="text-[#18181B] truncate">{product.title[locale]}</span>
      </nav>

      {/* Main 2-Column Editorial Product View */}
      <div className="grid gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 rounded-3xl border border-[#E5E0D8] bg-white overflow-hidden h-80 sm:h-[420px]">
          <ProductArtwork
            category={product.category}
            emoji={product.badgeEmoji}
            title={product.title[locale]}
            imageUrl={product.imageUrl}
            size="lg"
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
            <span>{categoryMeta?.label[locale]}</span>
            <span>•</span>
            <span>≤ {formatMoney(product.budgetTier, storefront)}</span>
            <span>•</span>
            <span className="text-[#18181B] font-bold">{product.reviewsLabel}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-tight">
            {product.title[locale]}
          </h1>
          <p className="text-base font-semibold text-[#D94E28]">{product.tagline[locale]}</p>
          <p className="text-base leading-relaxed text-zinc-600">{product.pitch[locale]}</p>

          <div className="flex flex-wrap gap-2">
            {product.recipients.map((recId) => {
              const rec = RECIPIENTS.find((r) => r.id === recId);
              if (!rec) return null;
              return (
                <span
                  key={recId}
                  className="rounded-full border border-[#DDD6C9] bg-white px-3 py-1 text-xs font-semibold text-zinc-700"
                >
                  {rec.emoji} {rec.label[locale]}
                </span>
              );
            })}
          </div>

          {/* Editorial Notes */}
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-5">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {dict.productPage.whyPicked}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {product.whyWePicked[locale].map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-zinc-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3F5E3B] mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase & Gift Box Card */}
          <div className="rounded-2xl border border-[#18181B] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {storefront.domain}
                </span>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="font-editorial text-3xl font-bold text-[#18181B]">
                    ~{formatMoney(product.prices[storefront.currency], storefront)}
                  </span>
                  {product.listPrices && (
                    <span className="text-sm text-zinc-400 line-through">
                      {formatMoney(product.listPrices[storefront.currency], storefront)}
                    </span>
                  )}
                  {product.dealPercent && (
                    <span className="rounded-full bg-[#D94E28] px-2.5 py-0.5 text-xs font-mono font-bold text-white">
                      -{product.dealPercent}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleItem(product.slug)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-3 text-xs font-bold transition-colors cursor-pointer ${
                    inBox
                      ? "border-[#3F5E3B] bg-[#3F5E3B] text-white"
                      : "border-[#18181B] bg-[#F7F5F0] text-[#18181B] hover:bg-[#EAE5DC]"
                  }`}
                >
                  {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>
                    {inBox
                      ? locale === "fr"
                        ? "Dans mon coffret"
                        : "In Gift Box"
                      : locale === "fr"
                      ? "Ajouter au coffret"
                      : "Add to Gift Box"}
                  </span>
                </button>

                <a
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D94E28] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C0411E] transition-colors"
                >
                  <span>{dict.productPage.checkAmazon}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-zinc-500 border-t border-[#EFECE6] pt-3">
              <Info className="h-4 w-4 shrink-0 text-zinc-400 mt-0.5" />
              <p className="leading-relaxed">
                {dict.productPage.amazonNotice} {dict.card.priceDisclaimer}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-zinc-500">
              {dict.productPage.shareTitle}:
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6C9] bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700 hover:border-[#18181B] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#3F5E3B]" /> : <Share2 className="h-3.5 w-3.5" />}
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E60023]/30 bg-[#E60023]/5 px-3.5 py-1.5 text-xs font-bold text-[#E60023] hover:bg-[#E60023] hover:text-white transition-colors"
            >
              <span>📌 {locale === "fr" ? "Épingler sur Pinterest" : "Pin on Pinterest"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bundle Suggestions */}
      {bundleProducts.length > 0 && (
        <section className="rounded-3xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-bold text-[#18181B]">
            {dict.productPage.bundleTitle}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 mb-6">{dict.productPage.bundleSubtitle}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
        <section>
          <h2 className="font-editorial text-2xl font-bold text-[#18181B] mb-4">
            {dict.productPage.inGuides}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${locale}/guides/${g.slug}`}
                className="rounded-2xl border border-[#E5E0D8] bg-white p-5 hover:border-[#18181B] transition-colors"
              >
                <span className="text-2xl">{g.emoji}</span>
                <h3 className="mt-2 font-editorial text-base font-bold text-[#18181B]">
                  {g.title[locale]}
                </h3>
                <p className="mt-1 text-xs text-zinc-600">{g.subtitle[locale]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="font-editorial text-2xl font-bold text-[#18181B] mb-4">
            {dict.productPage.relatedTitle}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
