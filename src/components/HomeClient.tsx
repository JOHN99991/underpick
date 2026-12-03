"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Gift,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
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

  // Interactive Budget Studio state
  const [maxBudget, setMaxBudget] = useState<number>(50);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [selectedRecipient, setSelectedRecipient] = useState<RecipientId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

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
    <div className="space-y-16 pb-12">
      {/* 1. ORIGINAL EDITORIAL SPLIT HERO + LIVE BUDGET SLIDER */}
      <section
        id="budget-studio"
        className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12"
      >
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Column: Editorial Headline + Tactile Budget Slider */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#E5E0D8] bg-white p-7 sm:p-10 shadow-[0_18px_40px_-28px_rgba(24,24,27,0.2)]">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                <span className="inline-block h-2 w-2 rounded-full bg-[#D94E28]" />
                <span>
                  {locale === "fr"
                    ? `SÉLECTION INDÉPENDANTE · ${storefront.domain.toUpperCase()}`
                    : `INDEPENDENT CURATION · ${storefront.domain.toUpperCase()}`}
                </span>
              </div>

              <h1 className="mt-4 font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-[1.08]">
                {locale === "fr" ? (
                  <>
                    L&apos;art d&apos;offrir{" "}
                    <span className="italic text-[#D94E28]">juste</span>, au prix exact.
                  </>
                ) : (
                  <>
                    Curated Amazon objects,{" "}
                    <span className="italic text-[#D94E28]">tailored</span> to your budget.
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-600">
                {locale === "fr"
                  ? "Ajustez votre plafond ci-dessous : le catalogue, la pépite vedette et votre coffret cadeau se mettent à jour en direct."
                  : "Slide to set your exact spending cap—our curated shelf, featured spotlight, and custom Gift Box update live."}
              </p>
            </div>

            {/* Interactive Budget Slider Panel */}
            <div className="mt-8 rounded-2xl border border-[#E5E0D8] bg-[#F7F5F0] p-5 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#D94E28]" />
                  <span>
                    {locale === "fr" ? "Votre budget maximum" : "Your max budget"}
                  </span>
                </div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#18181B] leading-none">
                  {formatMoney(maxBudget, storefront)}
                </div>
              </div>

              <input
                type="range"
                min={15}
                max={150}
                step={5}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                aria-label="Maximum budget slider"
                className="editorial-slider w-full"
              />

              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>{formatMoney(15, storefront)}</span>
                <span>{formatMoney(50, storefront)}</span>
                <span>{formatMoney(100, storefront)}</span>
                <span>{formatMoney(150, storefront)}</span>
              </div>

              {/* Quick Category Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E5E0D8]">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === "all"
                      ? "bg-[#18181B] text-white"
                      : "bg-white border border-[#DDD6C9] text-zinc-700 hover:border-zinc-500"
                  }`}
                >
                  {dict.categories.all}
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === c.id
                        ? "bg-[#18181B] text-white"
                        : "bg-white border border-[#DDD6C9] text-zinc-700 hover:border-zinc-500"
                    }`}
                  >
                    {c.label[locale]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Dynamic Spotlight Object (Updates with Slider!) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#18181B] p-6 sm:p-8 text-white">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400">
              <span>
                {locale === "fr"
                  ? `PÉPITE #1 SOUS ${formatMoney(maxBudget, storefront)}`
                  : `#1 PICK UNDER ${formatMoney(maxBudget, storefront)}`}
              </span>
              <span className="text-[#F59E0B] font-bold">
                ★ {spotlightProduct.rating.toFixed(1)}
              </span>
            </div>

            <Link
              href={`/${locale}/product/${spotlightProduct.slug}`}
              className="my-5 block h-56 rounded-2xl overflow-hidden border border-zinc-800 group"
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

            <div className="space-y-3">
              <Link href={`/${locale}/product/${spotlightProduct.slug}`}>
                <h2 className="font-editorial text-2xl font-bold leading-snug text-white hover:text-[#F59E0B] transition-colors">
                  {spotlightProduct.title[locale]}
                </h2>
              </Link>
              <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2">
                {spotlightProduct.pitch[locale]}
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800">
                <span className="font-editorial text-2xl font-bold text-white">
                  ~{formatMoney(spotlightProduct.prices[storefront.currency], storefront)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleItem(spotlightProduct.slug)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      spotlightInBox
                        ? "border-[#3F5E3B] bg-[#3F5E3B] text-white"
                        : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500"
                    }`}
                  >
                    {spotlightInBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    <span>{locale === "fr" ? "Coffret" : "Box"}</span>
                  </button>
                  <a
                    href={spotlightAmazonUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="inline-flex items-center gap-1 rounded-full bg-[#D94E28] px-4 py-2 text-xs font-bold text-white hover:bg-[#C0411E] transition-colors"
                  >
                    <span>Amazon</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE FILTERED CONCEPT-STORE SHELF */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5E0D8] pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {locale === "fr"
                ? `${filteredProducts.length} OBJETS SÉLECTIONNÉS · ≤ ${formatMoney(maxBudget, storefront)}`
                : `${filteredProducts.length} CURATED OBJECTS · ≤ ${formatMoney(maxBudget, storefront)}`}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-bold text-[#18181B]">
              {locale === "fr" ? "La sélection en direct" : "Live Curated Shelf"}
            </h2>
          </div>

          {/* Recipient filter + Instant Search */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === "fr" ? "Filtrer par mot-clé..." : "Filter by keyword..."}
                className="w-48 sm:w-56 rounded-full border border-[#DDD6C9] bg-white pl-8 pr-3.5 py-1.5 text-xs text-[#18181B] placeholder-zinc-400 focus:border-[#18181B] focus:outline-none"
              />
            </div>

            <select
              aria-label={dict.filters.forWho}
              value={selectedRecipient}
              onChange={(e) => setSelectedRecipient(e.target.value as RecipientId | "all")}
              className="rounded-full border border-[#DDD6C9] bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 focus:outline-none cursor-pointer"
            >
              <option value="all">
                {locale === "fr" ? "Tous les destinataires" : "All recipients"}
              </option>
              {RECIPIENTS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.emoji} {r.label[locale]}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#18181B] bg-white px-3.5 py-1.5 text-xs font-bold text-[#18181B] hover:bg-[#18181B] hover:text-white transition-colors cursor-pointer"
            >
              <Gift className="h-3.5 w-3.5" />
              <span>
                {locale === "fr" ? `Mon coffret (${items.length})` : `My Box (${items.length})`}
              </span>
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#D6CFC2] bg-white p-12 text-center space-y-3">
            <p className="font-editorial text-xl font-bold text-[#18181B]">
              {dict.finder.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setMaxBudget(150);
                setSelectedCategory("all");
                setSelectedRecipient("all");
                setSearchQuery("");
              }}
              className="rounded-full bg-[#18181B] px-5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              {dict.finder.reset}
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* 3. QUICK MATCH ROULETTE (ORIGINAL FEATURE) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <QuickMatchRoulette locale={locale} />
      </div>

      {/* 4. EDITORIAL DEALS ROW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between border-b border-[#E5E0D8] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D94E28]">
              {locale === "fr" ? "BAISSES DE PRIX REPÉRÉES" : "NOTABLE PRICE DROPS"}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-bold text-[#18181B]">
              {dict.dealsStrip.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/deals`}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#18181B] hover:text-[#D94E28]"
          >
            <span>{dict.dealsStrip.seeAll}</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {topDeals.map((deal) => (
            <DealProductCard key={deal.slug} product={deal} locale={locale} />
          ))}
        </div>
      </section>

      {/* 5. MAGAZINE BENTO GUIDES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between border-b border-[#E5E0D8] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {locale === "fr" ? "DOSSIERS & INSPIRATIONS" : "EDITORIAL DOSSIERS"}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-bold text-[#18181B]">
              {dict.guidesPage.title}
            </h2>
          </div>
          <Link
            href={`/${locale}/guides`}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#18181B] hover:text-[#D94E28]"
          >
            <span>{dict.budgets.seeAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {GIFT_GUIDES.map((g, idx) => (
            <Link
              key={g.slug}
              href={`/${locale}/guides/${g.slug}`}
              className={`group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-white p-6 transition-all hover:border-[#18181B] ${
                idx === 0 ? "md:col-span-2 bg-[#EFECE6]/70" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>DOSSIER 0{idx + 1}</span>
                  <span className="text-2xl">{g.emoji}</span>
                </div>
                <h3 className="mt-4 font-editorial text-xl font-bold text-[#18181B] group-hover:text-[#D94E28] transition-colors">
                  {g.title[locale]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {g.subtitle[locale]}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#18181B]">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. MINIMALIST NEWSLETTER BAND */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#E5E0D8] bg-white p-8 sm:p-12 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3F5E3B] font-bold">
              {locale === "fr" ? "LA LETTRE DU LUNDI" : "THE MONDAY DISPATCH"}
            </span>
            <h2 className="font-editorial text-3xl font-bold text-[#18181B]">
              {locale === "fr"
                ? "5 pépites Amazon bien pensées, zéro bruit."
                : "5 smart Amazon finds, zero clutter."}
            </h2>
            <p className="text-sm text-zinc-600">
              {locale === "fr"
                ? "Recevez chaque lundi nos nouvelles trouvailles + notre checklist cadeaux à imprimer."
                : "Get our weekly curated picks plus our printable gift-budget checklist every Monday."}
            </p>
          </div>
          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-2xl border border-[#3F5E3B]/30 bg-[#ECF3E8] p-4 text-xs font-bold text-[#3F5E3B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{dict.hero.newsletterSuccess}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsletterEmail.trim()) return;
                  setSubscribed(true);
                  setNewsletterEmail("");
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={dict.hero.newsletterPlaceholder}
                  className="flex-1 rounded-full border border-[#DDD6C9] bg-[#F7F5F0] px-4 py-3 text-sm text-[#18181B] placeholder-zinc-400 focus:border-[#18181B] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#18181B] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#D94E28] transition-colors cursor-pointer"
                >
                  {dict.hero.newsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
