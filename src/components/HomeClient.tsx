"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import { resolvePublicAsset } from "@/config/site";
import {
  BUDGET_TIERS,
  CATEGORIES,
  GIFT_GUIDES,
  PRODUCTS,
  RECIPIENTS,
  getProductBySlug,
  type CategoryId,
  type RecipientId,
} from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";
import { CatalogProductCard, DealProductCard } from "./ProductCard";
import { QuickMatchRoulette } from "./QuickMatchRoulette";
import { AnalogResetBanner } from "./AnalogResetBanner";

const FEATURED_TRIPTYCH = [
  {
    guideSlug: "deconnexion-sans-ecran",
    image: { fr: "/editorial/detox.jpg", en: "/editorial/en/detox.jpg" },
    index: "N° 01",
    tag: { fr: "SLOW TECH & CHEVET", en: "SLOW TECH & BEDSIDE" },
    caption: {
      fr: "Remplacer le téléphone dans la chambre objet par objet.",
      en: "Replace the bedroom smartphone function by function.",
    },
    sceneProductSlugs: [
      "wooden-silent-analog-alarm-clock",
      "rechargeable-clip-book-reading-light",
      "milk-frother-handheld-usb",
      "nokia-2660-flip-dumbphone",
    ],
  },
  {
    guideSlug: "impression-3d-debutant",
    image: { fr: "/editorial/3dprint.jpg", en: "/editorial/en/3dprint.jpg" },
    index: "N° 02",
    tag: { fr: "ATELIER MAKER", en: "MAKER STUDIO" },
    caption: {
      fr: "Imprimer ses propres pièces déco mates et réparer la maison.",
      en: "Print matte ceramic-like objects and household repairs on day one.",
    },
    sceneProductSlugs: [
      "bambu-lab-a1-mini-3d-printer",
      "pla-matte-filament-pack-3d-print",
      "digital-caliper-stainless-150mm",
      "deburring-tool-3d-print-finishing-kit",
    ],
  },
  {
    guideSlug: "setup-ia-productivite",
    image: { fr: "/editorial/aidesk.jpg", en: "/editorial/en/aidesk.jpg" },
    index: "N° 03",
    tag: { fr: "BUREAU IA 2026", en: "2026 AI WORKSPACE" },
    caption: {
      fr: "Dictée vocale, raccourcis physiques et lumière chaude sans reflet.",
      en: "Voice prompting, tactile macros, and glare-free warm lighting.",
    },
    sceneProductSlugs: [
      "studio-usb-microphone-ai-voice",
      "programmable-macro-pad-ai-shortcuts",
      "mechanical-keyboard-wireless-75",
      "led-monitor-light-bar",
    ],
  },
] as const;

export function HomeClient({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const { setIsOpen, items } = useGiftBox();

  const [maxBudget, setMaxBudget] = useState<number>(300);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [selectedRecipient, setSelectedRecipient] = useState<RecipientId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllCatalog, setShowAllCatalog] = useState(false);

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
    });
  }, [maxBudget, selectedCategory, selectedRecipient, searchQuery, storefront.currency, locale]);

  const visibleProducts = showAllCatalog
    ? filteredProducts
    : filteredProducts.slice(0, 12);

  const topDeals = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isDeal)
        .sort((a, b) => (b.dealPercent ?? 0) - (a.dealPercent ?? 0))
        .slice(0, 4),
    []
  );

  const featuredGuides = GIFT_GUIDES.slice(0, 9);

  return (
    <div className="space-y-24 pb-8">
      {/* 1. EDITORIAL MASTHEAD & STUDIO TRIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12 space-y-12">
        {/* Top Masthead */}
        <div className="grid lg:grid-cols-12 gap-8 items-end border-b border-[#E5DFD3] pb-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E6A63]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C65D3B]" />
              <span>
                {dict.hero.badge} · {storefront.domain}
              </span>
            </div>

            <h1 className="font-editorial text-[36px] sm:text-[54px] leading-[1.08] font-bold tracking-tight text-[#1C1B19]">
              {dict.hero.titleBefore}{" "}
              <span className="italic font-normal text-[#C65D3B]">
                {dict.hero.titleHighlight}
              </span>{" "}
              {dict.hero.titleAfter}
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-[15px] leading-[1.65] text-[#6E6A63]">
              {dict.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/${locale}#budget-studio`}
                className="inline-flex h-[44px] items-center gap-2.5 rounded-full bg-[#1C1B19] px-5 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
              >
                <span>{dict.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex h-[44px] items-center gap-2 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-4 text-[13px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] transition-colors cursor-pointer"
              >
                <span>
                  {locale === "fr"
                    ? `Ma Sélection (${items.length})`
                    : `My Kit (${items.length})`}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Kinfolk Studio Triptych with Direct Amazon Scene Objects */}
        <div className="grid gap-6 lg:grid-cols-3">
          {FEATURED_TRIPTYCH.map((panel) => {
            const sceneItems = panel.sceneProductSlugs
              .map((slug) => getProductBySlug(slug))
              .filter((p): p is NonNullable<ReturnType<typeof getProductBySlug>> => Boolean(p));

            return (
              <article
                key={panel.guideSlug}
                className="group flex flex-col rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-4 sm:p-5 transition-all duration-300 hover:border-[#C8BFB0] hover:shadow-[0_16px_40px_rgba(28,27,25,0.07)]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6A63] mb-3">
                  <span className="font-semibold text-[#C65D3B]">{panel.index}</span>
                  <span>{panel.tag[locale]}</span>
                </div>

                {/* Editorial 2:3 Studio Photograph */}
                <Link
                  href={`/${locale}/guides/${panel.guideSlug}`}
                  className="relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#EDE8DD]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolvePublicAsset(panel.image[locale])}
                    alt={panel.caption[locale]}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>

                {/* Caption + Direct Scene Object Links */}
                <div className="mt-4 flex flex-1 flex-col justify-between space-y-4">
                  <div>
                    <p className="text-[13.5px] leading-relaxed text-[#6E6A63]">
                      {panel.caption[locale]}
                    </p>

                    <p className="mt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C1B19]">
                      {locale === "fr"
                        ? "Objets correspondants sur Amazon :"
                        : "Matching objects on Amazon:"}
                    </p>

                    <ul className="mt-2 divide-y divide-[#EFECE4] border-t border-b border-[#EFECE4]">
                      {sceneItems.map((item) => {
                        const amazonUrl = buildAmazonAffiliateUrl({
                          storefront,
                          asins: item.asins,
                          searchQuery: item.searchQuery,
                        });
                        return (
                          <li
                            key={item.slug}
                            className="flex items-center justify-between gap-2 py-2 text-[12.5px]"
                          >
                            <Link
                              href={`/${locale}/product/${item.slug}`}
                              className="font-medium text-[#1C1B19] hover:text-[#C65D3B] truncate"
                            >
                              {item.title[locale]}
                            </Link>
                            <a
                              href={amazonUrl}
                              target="_blank"
                              rel="noopener noreferrer nofollow sponsored"
                              className="shrink-0 inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[#C65D3B] hover:text-[#1C1B19]"
                            >
                              <span>~{formatMoney(item.prices[storefront.currency], storefront)}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <Link
                    href={`/${locale}/guides/${panel.guideSlug}`}
                    className="inline-flex items-center justify-between rounded-xl bg-[#F6F3EC] px-4 py-2.5 text-[12.5px] font-semibold text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>
                      {locale === "fr" ? "Ouvrir le dossier complet" : "Open full dossier"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 1B. STUDIO EDITION WORKBOOK BANNER */}
      <AnalogResetBanner locale={locale} />

      {/* 2. INTERACTIVE STUDIO CATALOG & BUDGET FILTER */}
      <section
        id="budget-studio"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 sm:px-8 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              {locale === "fr" ? "INVENTAIRE COMPLET" : "CURATED ARCHIVE"}
            </span>
            <h2 className="mt-1 font-editorial text-[30px] sm:text-[38px] leading-[1.15] font-bold text-[#1C1B19]">
              {locale === "fr"
                ? "Explorer les objets par univers et par budget"
                : "Browse objects by studio world & budget"}
            </h2>
          </div>
          <p className="font-mono text-[12px] text-[#6E6A63]">
            <strong className="text-[#1C1B19]">{filteredProducts.length}</strong>{" "}
            {locale === "fr" ? "pièces sélectionnées ≤" : "vetted objects ≤"}{" "}
            <span className="font-semibold text-[#C65D3B]">
              {formatMoney(maxBudget, storefront)}
            </span>
          </p>
        </div>

        {/* Tactile Filter Console */}
        <div className="rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-5 sm:p-6 space-y-5">
          <div className="grid gap-5 md:grid-cols-12 items-center">
            {/* Budget Slider + Quick Caps */}
            <div className="md:col-span-5 space-y-2.5 md:pr-5 md:border-r md:border-[#EFECE4]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6A63]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C65D3B]" />
                  {locale === "fr" ? "Plafond de budget" : "Max budget"}
                </span>
                <span className="font-mono text-[18px] font-bold text-[#C65D3B]">
                  {formatMoney(maxBudget, storefront)}
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={300}
                step={5}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                aria-label="Maximum budget slider"
                className="studio-slider w-full"
              />
              <div className="flex flex-wrap gap-1 pt-0.5">
                {BUDGET_TIERS.map((b) => (
                  <button
                    key={b.tier}
                    type="button"
                    onClick={() => setMaxBudget(b.tier)}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                      maxBudget === b.tier
                        ? "bg-[#1C1B19] text-[#FFFFFF]"
                        : "bg-[#F6F3EC] text-[#6E6A63] hover:text-[#1C1B19]"
                    }`}
                  >
                    ≤{formatMoney(b.tier, storefront)}
                  </button>
                ))}
              </div>
            </div>

            {/* Profile Select */}
            <div className="md:col-span-3 md:pr-5 md:border-r md:border-[#EFECE4]">
              <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A63] mb-1.5">
                {dict.filters.forWho}
              </label>
              <select
                value={selectedRecipient}
                onChange={(e) => setSelectedRecipient(e.target.value as RecipientId | "all")}
                className="w-full rounded-xl border border-[#E5DFD3] bg-[#F6F3EC] px-3 py-2 text-[13px] font-semibold text-[#1C1B19] focus:outline-none cursor-pointer"
              >
                <option value="all">
                  {locale === "fr" ? "Tous les profils" : "All profiles"}
                </option>
                {RECIPIENTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.emoji} {r.label[locale]}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div className="md:col-span-4">
              <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A63] mb-1.5">
                {locale === "fr" ? "Recherche directe" : "Direct search"}
              </label>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.search.placeholder}
                className="w-full rounded-xl border border-[#E5DFD3] bg-[#F6F3EC] px-3.5 py-2 text-[13px] text-[#1C1B19] placeholder-[#8C867C] focus:border-[#1C1B19] focus:outline-none"
              />
            </div>
          </div>

          {/* 6 Editorial Worlds Pill Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#EFECE4]">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
              }`}
            >
              {dict.categories.all} ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((c) => {
              const count = PRODUCTS.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id)}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    selectedCategory === c.id
                      ? "bg-[#1C1B19] text-[#FFFFFF]"
                      : "bg-[#F6F3EC] text-[#1C1B19] border border-[#E5DFD3] hover:border-[#1C1B19]"
                  }`}
                >
                  <span>
                    {c.emoji} {c.label[locale]}
                  </span>{" "}
                  <span className="opacity-65 font-mono text-[11px]">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DFD3] bg-[#EDE8DD]/60 p-12 text-center space-y-4">
            <p className="font-editorial text-[20px] text-[#1C1B19]">{dict.finder.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setMaxBudget(300);
                setSelectedCategory("all");
                setSelectedRecipient("all");
                setSearchQuery("");
              }}
              className="rounded-full bg-[#1C1B19] px-6 py-2.5 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors cursor-pointer"
            >
              {dict.finder.reset}
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product, idx) => (
                <CatalogProductCard
                  key={product.slug}
                  product={product}
                  locale={locale}
                  indexNumber={`N°${String(idx + 1).padStart(2, "0")}`}
                />
              ))}
            </div>

            {filteredProducts.length > 12 && (
              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllCatalog((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1B19] bg-[#FFFFFF] px-7 py-3 text-[13px] font-semibold text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <span>
                    {showAllCatalog
                      ? locale === "fr"
                        ? "Réduire l'affichage"
                        : "Show fewer objects"
                      : locale === "fr"
                      ? `Afficher les ${filteredProducts.length} objets du catalogue`
                      : `Show all ${filteredProducts.length} objects`}
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* 3. EDITORIAL RIBBON */}
      <section className="border-y border-[#E5DFD3] bg-[#EDE8DD] py-4">
        <div className="mx-auto max-w-7xl px-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1B19]">
          <span>{locale === "fr" ? "SLOW TECH & DUMBPHONES" : "SLOW TECH & DUMBPHONES"}</span>
          <span className="text-[#C65D3B]">·</span>
          <span>{locale === "fr" ? "IMPRESSION 3D DÉBUTANT" : "BEGINNER 3D PRINTING"}</span>
          <span className="text-[#C65D3B]">·</span>
          <span>{locale === "fr" ? "OUTILS IA & BUREAU" : "AI DESK HARDWARE"}</span>
          <span className="text-[#C65D3B]">·</span>
          <span>{locale === "fr" ? "ARGENTIQUE & VINYLE" : "35MM FILM & VINYL"}</span>
          <span className="text-[#C65D3B]">·</span>
          <span>{locale === "fr" ? "ACHAT DIRECT AMAZON" : "DIRECT AMAZON LINKS"}</span>
        </div>
      </section>

      {/* 4. ALL EDITORIAL DOSSIERS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              {locale === "fr" ? "CAHIERS THÉMATIQUES" : "THEMATIC DOSSIERS"}
            </span>
            <h2 className="mt-1 font-editorial text-[30px] sm:text-[38px] leading-[1.15] font-bold text-[#1C1B19]">
              {dict.guidesPage.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/guides`}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-5 py-2.5 text-[13px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] transition-colors self-start"
          >
            <span>{dict.budgets.seeAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/${locale}/guides/${g.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] overflow-hidden hover:border-[#C8BFB0] hover:-translate-y-0.5 transition-all"
            >
              <div>
                {g.coverImage && (
                  <div className="h-48 w-full overflow-hidden bg-[#EDE8DD] border-b border-[#EFECE4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolvePublicAsset(g.coverImage)}
                      alt={g.title[locale]}
                      className="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#C65D3B]">
                    <span>{g.emoji}</span>
                    <span>{g.eyebrow?.[locale] ?? dict.nav.guides}</span>
                  </div>
                  <h3 className="mt-2.5 font-editorial text-[20px] leading-[1.3] font-semibold text-[#1C1B19] group-hover:text-[#C65D3B] transition-colors">
                    {g.title[locale]}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6E6A63]">
                    {g.subtitle[locale]}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1C1B19] group-hover:text-[#C65D3B]">
                  <span>{dict.guidesPage.readGuide}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. OBJECT DISCOVERY ARCHIVE */}
      <QuickMatchRoulette locale={locale} />

      {/* 6. CURRENT AMAZON MARKDOWNS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#E5DFD3] pt-16">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              {dict.dealsStrip.eyebrow}
            </span>
            <h2 className="mt-1 font-editorial text-[28px] sm:text-[34px] leading-[1.2] font-bold text-[#1C1B19]">
              {dict.dealsStrip.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/deals`}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-5 py-2.5 text-[13px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] transition-colors self-start"
          >
            <span>{dict.dealsStrip.seeAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {topDeals.map((deal) => (
            <DealProductCard key={deal.slug} product={deal} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
