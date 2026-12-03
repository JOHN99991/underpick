"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import {
  CATEGORIES,
  GIFT_GUIDES,
  PRODUCTS,
  RECIPIENTS,
  type CategoryId,
  type RecipientId,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";
import { CatalogProductCard, DealProductCard } from "./ProductCard";
import { ProductArtwork } from "./ProductArtwork";
import { QuickMatchRoulette } from "./QuickMatchRoulette";

export function HomeClient({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const { toggleItem, hasItem, setIsOpen, items } = useGiftBox();

  const [maxBudget, setMaxBudget] = useState<number>(50);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [selectedRecipient, setSelectedRecipient] = useState<RecipientId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (p.prices[storefront.currency] > maxBudget) return false;
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedRecipient !== "all" && !p.recipients.includes(selectedRecipient)) {
        return false;
      }
      if (q.length >= 2) {
        const hay = `${p.title[locale]} ${p.tagline[locale]} ${p.pitch[locale]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.rating - a.rating);
  }, [maxBudget, selectedCategory, selectedRecipient, searchQuery, storefront.currency, locale]);

  const spotlightProduct = filteredProducts[0] ?? PRODUCTS[0];
  const spotlightInBox = hasItem(spotlightProduct.slug);
  const spotlightAmazonUrl = buildAmazonAffiliateUrl({
    storefront,
    asins: spotlightProduct.asins,
    searchQuery: spotlightProduct.searchQuery,
  });

  const topDeals = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isDeal)
        .sort((a, b) => (b.dealPercent ?? 0) - (a.dealPercent ?? 0))
        .slice(0, 4),
    []
  );

  return (
    <div className="space-y-24">
      {/* 1. ARCHITECTURAL SPLIT HERO STAGE (#D9D9D9 Packaging Gray + #FFFFFF Manifesto & Budget Control) */}
      <section id="budget-studio" className="border-b border-[#000000]">
        <div className="mx-auto max-w-[1440px] grid lg:grid-cols-12">
          {/* Left: Manifesto & Live Budget Control */}
          <div className="lg:col-span-6 p-[30px] sm:p-[48px] lg:p-[64px] flex flex-col justify-between bg-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#000000]">
            <div>
              <p className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
                <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
                <span>
                  {locale === "fr"
                    ? `CATALOGUE CURATÉ · ${storefront.domain.toUpperCase()}`
                    : `CURATED ATLAS · ${storefront.domain.toUpperCase()}`}
                </span>
              </p>

              <h1 className="mt-6 text-[32px] sm:text-[42px] leading-[1.12] font-normal uppercase text-[#000000]">
                {locale === "fr"
                  ? "OBJETS UTILES & IDÉES CADEAUX, CLASSÉS AU BUDGET EXACT."
                  : "USEFUL OBJECTS & GIFT FINDS, RULED BY EXACT BUDGET."}
              </h1>

              <p className="mt-5 max-w-lg text-[16px] leading-[24px] text-[#6C6C6C]">
                {locale === "fr"
                  ? "Réglez votre plafond ci-dessous : l'objet vedette et la grille du catalogue s'adaptent instantanément."
                  : "Set your exact budget cap below: the featured object and ruled catalog grid update in real time."}
              </p>
            </div>

            {/* Sharp Budget Slider Control */}
            <div className="mt-10 border-t border-[#000000] pt-6 space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] uppercase text-[#6C6C6C]">
                  {locale === "fr" ? "BUDGET MAXIMUM" : "MAXIMUM BUDGET"}
                </span>
                <span className="text-[30px] leading-[36px] font-normal text-[#000000]">
                  {formatMoney(maxBudget, storefront)}
                </span>
              </div>

              <input
                type="range"
                min={15}
                max={150}
                step={5}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                aria-label="Maximum budget slider"
                className="atlas-slider w-full"
              />

              <div className="flex items-center justify-between text-[12px] text-[#6C6C6C]">
                <span>{formatMoney(15, storefront)}</span>
                <span>{formatMoney(50, storefront)}</span>
                <span>{formatMoney(100, storefront)}</span>
                <span>{formatMoney(150, storefront)}</span>
              </div>

              {/* Category Tabs (Sharp 1px) */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`border border-[#000000] px-3 py-1.5 text-[12px] font-medium uppercase transition-colors cursor-pointer ${
                    selectedCategory === "all"
                      ? "bg-[#1D1D1B] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                  }`}
                >
                  {dict.categories.all}
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.id)}
                    className={`border border-[#000000] px-3 py-1.5 text-[12px] font-medium uppercase transition-colors cursor-pointer ${
                      selectedCategory === c.id
                        ? "bg-[#1D1D1B] text-[#FFFFFF]"
                        : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                    }`}
                  >
                    {c.label[locale]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Packaging Gray (#D9D9D9) Product Stage */}
          <div className="lg:col-span-6 bg-[#D9D9D9] p-[30px] sm:p-[48px] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[12px] uppercase text-[#000000]">
              <span>
                {locale === "fr"
                  ? `OBJET N°01 · ≤ ${formatMoney(maxBudget, storefront)}`
                  : `OBJECT NO. 01 · ≤ ${formatMoney(maxBudget, storefront)}`}
              </span>
              <span>★ {spotlightProduct.rating.toFixed(1)}</span>
            </div>

            <Link
              href={`/${locale}/product/${spotlightProduct.slug}`}
              className="my-6 block aspect-[4/3] w-full border border-[#000000] bg-[#F3F3F3] group"
            >
              <ProductArtwork
                category={spotlightProduct.category}
                emoji={spotlightProduct.badgeEmoji}
                title={spotlightProduct.title[locale]}
                imageUrl={spotlightProduct.imageUrl}
                size="lg"
                indexNumber="01"
              />
            </Link>

            <div className="border border-[#000000] bg-[#FFFFFF] p-6 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <Link href={`/${locale}/product/${spotlightProduct.slug}`}>
                  <h2 className="text-[20px] leading-[26px] font-normal text-[#000000] hover:text-[#6C6C6C]">
                    {spotlightProduct.title[locale]}
                  </h2>
                </Link>
                <span className="shrink-0 text-[18px] font-normal text-[#000000]">
                  ~{formatMoney(spotlightProduct.prices[storefront.currency], storefront)}
                </span>
              </div>

              <p className="text-[14px] leading-[20px] text-[#6C6C6C] line-clamp-2">
                {spotlightProduct.pitch[locale]}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleItem(spotlightProduct.slug)}
                  className={`h-[44px] inline-flex items-center gap-1.5 border border-[#000000] px-4 text-[12px] font-medium uppercase cursor-pointer ${
                    spotlightInBox
                      ? "bg-[#1D1D1B] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
                  }`}
                >
                  {spotlightInBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  <span>{locale === "fr" ? "AJOUTER AU COFFRET" : "ADD TO BOX"}</span>
                </button>
                <a
                  href={spotlightAmazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="h-[44px] inline-flex items-center gap-1 bg-[#1D1D1B] px-5 text-[12px] font-normal uppercase text-[#FFFFFF] hover:bg-[#000000]"
                >
                  <span>{locale === "fr" ? "VOIR SUR AMAZON" : "VIEW ON AMAZON"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RULED HAIRLINE PRODUCT ATLAS GRID */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-[30px] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#000000] pb-5">
          <div>
            <p className="text-[12px] uppercase text-[#6C6C6C]">
              {filteredProducts.length}{" "}
              {locale === "fr" ? "OBJETS DISPONIBLES" : "OBJECTS AVAILABLE"} · ≤{" "}
              {formatMoney(maxBudget, storefront)}
            </p>
            <h2 className="mt-1 text-[24px] leading-[32px] font-normal uppercase text-[#000000]">
              {locale === "fr" ? "SÉLECTION DU CATALOGUE" : "CATALOG SELECTION"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={locale === "fr" ? "Rechercher un objet..." : "Search objects..."}
              className="w-52 border-b border-[#1D1D1B] bg-transparent px-2 py-1.5 text-[14px] text-[#000000] placeholder-[#6C6C6C] focus:outline-none"
            />

            <select
              aria-label={dict.filters.forWho}
              value={selectedRecipient}
              onChange={(e) => setSelectedRecipient(e.target.value as RecipientId | "all")}
              className="border-b border-[#1D1D1B] bg-transparent py-1.5 pr-2 text-[12px] uppercase text-[#000000] focus:outline-none cursor-pointer"
            >
              <option value="all">
                {locale === "fr" ? "POUR : TOUS" : "FOR: ALL"}
              </option>
              {RECIPIENTS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label[locale].toUpperCase()}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="border border-[#000000] px-4 py-1.5 text-[12px] font-medium uppercase text-[#000000] hover:bg-[#F3F3F3] cursor-pointer"
            >
              {locale === "fr" ? `MON COFFRET (${items.length})` : `MY BOX (${items.length})`}
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="border border-[#000000] bg-[#F3F3F3] p-12 text-center space-y-4">
            <p className="text-[18px] text-[#000000]">{dict.finder.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setMaxBudget(150);
                setSelectedCategory("all");
                setSelectedRecipient("all");
                setSearchQuery("");
              }}
              className="h-[40px] bg-[#1D1D1B] px-6 text-[12px] uppercase text-[#FFFFFF] cursor-pointer"
            >
              {dict.finder.reset}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
            {filteredProducts.slice(0, 9).map((product, i) => (
              <CatalogProductCard
                key={product.slug}
                product={product}
                locale={locale}
                indexNumber={String(i + 1).padStart(2, "0")}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. QUICK MATCH INDEX (DARK CARBON BAND) */}
      <QuickMatchRoulette locale={locale} />

      {/* 4. DEALS RULED ROW */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-[30px] space-y-6">
        <div className="flex items-end justify-between border-b border-[#000000] pb-4">
          <div>
            <p className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
              <span>{locale === "fr" ? "BAISSES DE PRIX" : "PRICE DROPS"}</span>
            </p>
            <h2 className="mt-1 text-[24px] leading-[32px] font-normal uppercase text-[#000000]">
              {dict.dealsStrip.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/deals`}
            className="text-[14px] font-medium uppercase text-[#000000] hover:text-[#6C6C6C]"
          >
            {dict.dealsStrip.seeAll}
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#000000] border border-[#000000]">
          {topDeals.map((deal) => (
            <DealProductCard key={deal.slug} product={deal} locale={locale} />
          ))}
        </div>
      </section>

      {/* 5. ADJOINING BORDERED GUIDES ATLAS (STEREOSCOPE INFO GRID) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-[30px] space-y-6">
        <div className="flex items-end justify-between border-b border-[#000000] pb-4">
          <div>
            <p className="text-[12px] uppercase text-[#6C6C6C]">
              {locale === "fr" ? "INDEX DES GUIDES" : "CURATED GUIDES INDEX"}
            </p>
            <h2 className="mt-1 text-[24px] leading-[32px] font-normal uppercase text-[#000000]">
              {dict.guidesPage.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/guides`}
            className="text-[14px] font-medium uppercase text-[#000000] hover:text-[#6C6C6C]"
          >
            {dict.budgets.seeAll} →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
          {GIFT_GUIDES.slice(0, 6).map((g, idx) => (
            <Link
              key={g.slug}
              href={`/${locale}/guides/${g.slug}`}
              className="group flex flex-col justify-between bg-[#FFFFFF] p-[30px] hover:bg-[#F3F3F3] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[12px] uppercase text-[#6C6C6C]">
                  <span>INDEX 0{idx + 1}</span>
                  <span>{g.emoji}</span>
                </div>
                <h3 className="mt-5 text-[20px] leading-[26px] font-normal text-[#000000]">
                  {g.title[locale]}
                </h3>
                <p className="mt-2 text-[14px] leading-[20px] text-[#6C6C6C]">
                  {g.subtitle[locale]}
                </p>
              </div>
              <span className="mt-6 text-[12px] font-medium uppercase text-[#000000] underline underline-offset-4">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
