"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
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

function CarrotSpark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className="inline-block ml-2 -mt-2 text-[#EC7357]"
      aria-hidden="true"
    >
      <path
        d="M14 3V9M14 19V25M3 14H9M19 14H25M6.5 6.5L10.5 10.5M17.5 17.5L21.5 21.5M21.5 6.5L17.5 10.5M10.5 17.5L6.5 21.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
      {/* 1. VOLDOG FRAMED HERO PANEL (35px white frame, generous radius, Butcher Green stage + Lime Zest pill) */}
      <section className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-10">
        <div className="rounded-[44px] sm:rounded-[64px] bg-[#204E4A] p-8 sm:p-14 text-[#FFFFFF] grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-[#E1E53F]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {locale === "fr"
                  ? `Sélection Amazon · ${storefront.domain}`
                  : `Curated Amazon Finds · ${storefront.domain}`}
              </span>
            </span>

            <h1 className="text-[36px] sm:text-[52px] leading-[1.15] font-medium">
              {locale === "fr" ? (
                <>
                  Des idées cadeaux <strong className="font-bold text-[#E1E53F]">qui font mouche</strong>, sans dépasser votre budget.
                </>
              ) : (
                <>
                  Smart Amazon gifts <strong className="font-bold text-[#E1E53F]">people keep</strong>, sorted by your exact budget.
                </>
              )}
            </h1>

            <p className="max-w-xl text-[18px] leading-[28px] text-[#B3C3C1]">
              {locale === "fr"
                ? "Tech, café, maison cosy, jeux sans écran et animaux : glissez le curseur de budget et composez votre coffret cadeau en 30 secondes."
                : "Desk tech, coffee gear, cozy home, screen-free kids & pets: dial in your budget and build a custom gift box in 30 seconds."}
            </p>

            {/* Primary Lime Zest Arrow Pill + Paper Overlay Pill */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/${locale}#budget-studio`}
                className="inline-flex h-[58px] items-center gap-4 rounded-full bg-[#E1E53F] pl-7 pr-2 text-[17px] font-semibold text-[#204E4A] shadow-pill-halo hover:brightness-95 transition-all"
              >
                <span>
                  {locale === "fr" ? "Explorer par budget" : "Explore by budget"}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#204E4A]">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex h-[58px] items-center gap-3 rounded-full bg-[#FFFFFF]/95 pl-6 pr-2 text-[16px] font-semibold text-[#204E4A] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>
                  {locale === "fr" ? `Mon coffret (${items.length})` : `My Gift Box (${items.length})`}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E1E53F] text-[#204E4A]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Right: Live Featured Object Card */}
          <div className="lg:col-span-5 rounded-[34px] bg-[#FFFFFF] p-6 sm:p-7 text-[#204E4A]">
            <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[1px] text-[#204E4A]/70 mb-3">
              <span>
                {locale === "fr"
                  ? `Pépite #1 ≤ ${formatMoney(maxBudget, storefront)}`
                  : `#1 Pick ≤ ${formatMoney(maxBudget, storefront)}`}
              </span>
              <span className="rounded-full bg-[#E1E53F] px-3 py-0.5 text-[#204E4A]">
                ★ {spotlightProduct.rating.toFixed(1)}
              </span>
            </div>

            <Link
              href={`/${locale}/product/${spotlightProduct.slug}`}
              className="block h-52 rounded-[24px] overflow-hidden group"
            >
              <ProductArtwork
                category={spotlightProduct.category}
                emoji={spotlightProduct.badgeEmoji}
                title={spotlightProduct.title[locale]}
                imageUrl={spotlightProduct.imageUrl}
                size="lg"
              />
            </Link>

            <div className="mt-4 space-y-2">
              <Link href={`/${locale}/product/${spotlightProduct.slug}`}>
                <h2 className="text-[20px] leading-[26px] font-semibold text-[#204E4A] hover:opacity-80 line-clamp-1">
                  {spotlightProduct.title[locale]}
                </h2>
              </Link>
              <p className="text-[17px] font-bold text-[#C1452E]">
                ~{formatMoney(spotlightProduct.prices[storefront.currency], storefront)}
              </p>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleItem(spotlightProduct.slug)}
                  className={`h-[44px] inline-flex items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold cursor-pointer ${
                    spotlightInBox
                      ? "bg-[#204E4A] text-[#FFFFFF]"
                      : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {spotlightInBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>{locale === "fr" ? "Coffret" : "Box"}</span>
                </button>
                <a
                  href={spotlightAmazonUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="h-[44px] flex-1 inline-flex items-center justify-between rounded-full bg-[#E1E53F] pl-5 pr-1.5 text-[14px] font-semibold text-[#204E4A]"
                >
                  <span>Amazon</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]">
                    <ArrowRight className="h-4 w-4 text-[#204E4A]" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FINDER BAR (VOLDOG signature 25px-radius white floating bar + Lime Zest toggle) */}
      <section id="budget-studio" className="scroll-mt-24 mx-auto max-w-[1440px] px-5 sm:px-10 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-[32px] sm:text-[38px] leading-[1.3] font-medium text-[#204E4A]">
            {locale === "fr" ? (
              <>
                Trouvez la <strong className="font-bold">bonne pépite</strong> pour votre budget
              </>
            ) : (
              <>
                Find the <strong className="font-bold">right gift</strong> for your exact budget
              </>
            )}
            <CarrotSpark />
          </h2>
          <p className="mt-2 text-[17px] text-[#666666]">
            {filteredProducts.length}{" "}
            {locale === "fr" ? "produits sélectionnés sous" : "curated picks under"}{" "}
            <span className="font-semibold text-[#C1452E]">
              {formatMoney(maxBudget, storefront)}
            </span>
          </p>
        </div>

        {/* Floating Finder Bar */}
        <div className="rounded-[25px] bg-[#FFFFFF] p-5 sm:p-6 shadow-finder-glow border border-[#E4E8E6] space-y-5">
          <div className="grid gap-5 md:grid-cols-12 items-center">
            {/* Budget Slider */}
            <div className="md:col-span-5 space-y-2 md:pr-5 md:border-r md:border-[#E4E8E6]">
              <div className="flex items-center justify-between text-[14px] font-semibold text-[#204E4A]">
                <span>{locale === "fr" ? "Budget maximum" : "Max budget"}</span>
                <span className="text-[20px] font-bold text-[#C1452E]">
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
                className="voldog-slider w-full"
              />
            </div>

            {/* Recipient Select */}
            <div className="md:col-span-3 md:pr-5 md:border-r md:border-[#E4E8E6]">
              <label className="block text-[12px] font-semibold uppercase tracking-[1px] text-[#666666] mb-1">
                {locale === "fr" ? "Pour qui ?" : "Recipient"}
              </label>
              <select
                value={selectedRecipient}
                onChange={(e) => setSelectedRecipient(e.target.value as RecipientId | "all")}
                className="w-full bg-transparent text-[16px] font-semibold text-[#204E4A] focus:outline-none cursor-pointer"
              >
                <option value="all">{locale === "fr" ? "Tout le monde" : "Everyone"}</option>
                {RECIPIENTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.emoji} {r.label[locale]}
                  </option>
                ))}
              </select>
            </div>

            {/* Keyword Input */}
            <div className="md:col-span-4">
              <label className="block text-[12px] font-semibold uppercase tracking-[1px] text-[#666666] mb-1">
                {locale === "fr" ? "Mot-clé" : "Keyword"}
              </label>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === "fr" ? "Café, bureau, LEGO..." : "Coffee, desk, LEGO..."}
                className="w-full rounded-full bg-[#F2F3F4] px-4 py-2 text-[15px] text-[#204E4A] placeholder-[#666666] focus:outline-none focus:ring-2 focus:ring-[#E1E53F]"
              />
            </div>
          </div>

          {/* VOLDOG Pill Toggle Tray for Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-[#E4E8E6]">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-5 py-2 text-[14px] font-semibold uppercase tracking-[0.5px] transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#E1E53F] text-[#204E4A] shadow-pill-halo"
                  : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
              }`}
            >
              {dict.categories.all}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold uppercase tracking-[0.5px] transition-all cursor-pointer ${
                  selectedCategory === c.id
                    ? "bg-[#E1E53F] text-[#204E4A] shadow-pill-halo"
                    : "bg-[#F2F3F4] text-[#204E4A] hover:bg-[#E4E8E6]"
                }`}
              >
                {c.emoji} {c.label[locale]}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Cloud Gray Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[30px] bg-[#F4F1EB] p-12 text-center space-y-4">
            <p className="text-[18px] font-medium text-[#204E4A]">{dict.finder.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setMaxBudget(300);
                setSelectedCategory("all");
                setSelectedRecipient("all");
                setSearchQuery("");
              }}
              className="rounded-full bg-[#E1E53F] px-6 py-3 text-[14px] font-semibold text-[#204E4A] cursor-pointer"
            >
              {dict.finder.reset}
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.slice(0, 9).map((product) => (
              <CatalogProductCard key={product.slug} product={product} locale={locale} />
            ))}
          </div>
        )}
      </section>

      {/* 3. LIME ZEST SLOGAN RIBBON (VOLDOG signature band) */}
      <section className="bg-[#E1E53F] py-5 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[15px] font-bold uppercase tracking-[1px] text-[#204E4A]">
          <span>✦ {locale === "fr" ? "CLASSÉ PAR BUDGET" : "SORTED BY BUDGET"}</span>
          <span>✦ {locale === "fr" ? "LIENS DIRECTS AMAZON" : "DIRECT AMAZON LINKS"}</span>
          <span>✦ {locale === "fr" ? "COFFRET MULTI-CADEAUX" : "CUSTOM GIFT BOX"}</span>
          <span>✦ {locale === "fr" ? "ZÉRO SURCOÛT" : "ZERO EXTRA COST"}</span>
        </div>
      </section>

      {/* 3B. CONVERSION TRUST & QUICK BUDGET JUMP STRIP */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              emoji: "🎯",
              title: locale === "fr" ? "Triés par vrai budget" : "Sorted by real budget",
              desc:
                locale === "fr"
                  ? "Choisissez votre plafond exact (15 €, 25 €, 50 €…) sans perdre 2 heures sur Amazon."
                  : "Start from your exact cap ($15, $25, $50…) without endless Amazon scrolling.",
            },
            {
              emoji: "⭐",
              title: locale === "fr" ? "Bestsellers vérifiés" : "Vetted bestsellers",
              desc:
                locale === "fr"
                  ? "Uniquement des produits notés 4,5★+ et plébiscités par des milliers d'acheteurs."
                  : "Only 4.5★+ top-rated picks backed by thousands of verified reviews.",
            },
            {
              emoji: "🎁",
              title: locale === "fr" ? "Coffret sur mesure" : "Custom Gift Box",
              desc:
                locale === "fr"
                  ? "Combinez 2 ou 3 petites idées dans le tiroir Coffret en suivant votre total en direct."
                  : "Combine 2–3 small finds in the Gift Box drawer with a live budget meter.",
            },
            {
              emoji: "🔒",
              title: locale === "fr" ? "Achat direct Amazon" : "Direct Amazon checkout",
              desc:
                locale === "fr"
                  ? "Livraison Prime, retours faciles et prix identique — sans aucun frais supplémentaire."
                  : "Prime shipping, easy returns, and the exact same Amazon price.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] bg-[#F4F1EB] p-6 space-y-2.5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-xl">
                {item.emoji}
              </span>
              <h3 className="text-[17px] font-semibold text-[#204E4A]">{item.title}</h3>
              <p className="text-[14px] leading-relaxed text-[#666666]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. QUICK MATCH ROULETTE */}
      <QuickMatchRoulette locale={locale} />

      {/* 5. OAT CANVAS BAND: DEALS & GUIDES */}
      <section className="bg-[#F4F1EB] py-20 rounded-[48px] mx-2 sm:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-20">
          {/* Deals */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-[32px] sm:text-[38px] leading-[1.25] font-medium text-[#204E4A]">
                  {locale === "fr" ? (
                    <>
                      Les <strong className="font-bold">bons plans</strong> du moment
                    </>
                  ) : (
                    <>
                      Today&apos;s <strong className="font-bold">top deals</strong>
                    </>
                  )}
                  <CarrotSpark />
                </h2>
              </div>
              <Link
                href={`/${locale}/deals`}
                className="inline-flex h-[48px] items-center gap-3 self-start rounded-full bg-[#FFFFFF] pl-5 pr-1.5 text-[14px] font-semibold text-[#204E4A] shadow-pill-halo hover:bg-[#E1E53F] transition-colors"
              >
                <span>{dict.dealsStrip.seeAll}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E1E53F]">
                  <ArrowRight className="h-4 w-4 text-[#204E4A]" />
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {topDeals.map((deal) => (
                <DealProductCard key={deal.slug} product={deal} locale={locale} />
              ))}
            </div>
          </div>

          {/* Guides */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-[32px] sm:text-[38px] leading-[1.25] font-medium text-[#204E4A]">
                {locale === "fr" ? (
                  <>
                    Nos <strong className="font-bold">guides cadeaux</strong> par occasion
                  </>
                ) : (
                  <>
                    Curated <strong className="font-bold">gift guides</strong> by occasion
                  </>
                )}
              </h2>
              <Link
                href={`/${locale}/guides`}
                className="inline-flex h-[48px] items-center gap-3 self-start rounded-full bg-[#FFFFFF] pl-5 pr-1.5 text-[14px] font-semibold text-[#204E4A] shadow-pill-halo hover:bg-[#E1E53F] transition-colors"
              >
                <span>{dict.budgets.seeAll}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E1E53F]">
                  <ArrowRight className="h-4 w-4 text-[#204E4A]" />
                </span>
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ...GIFT_GUIDES.filter((g) =>
                  [
                    "dumbphones-slow-tech",
                    "impression-3d-debutant",
                    "setup-ia-productivite",
                    "photo-argentique-instantane",
                    "mieux-dormir-sleepmaxxing",
                    "edc-reparation-diy",
                  ].includes(g.slug)
                ),
                ...GIFT_GUIDES.slice(0, 3),
              ]
                .slice(0, 9)
                .map((g) => (
                  <Link
                    key={g.slug}
                    href={`/${locale}/guides/${g.slug}`}
                    className="group flex flex-col justify-between rounded-[29px] bg-[#FFFFFF] p-7 border border-[#204E4A]/10 hover:-translate-y-1 transition-transform"
                  >
                    <div>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F1EB] text-2xl">
                        {g.emoji}
                      </span>
                      <h3 className="mt-4 text-[20px] leading-[26px] font-semibold text-[#204E4A] group-hover:text-[#C1452E] transition-colors">
                        {g.title[locale]}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#666666]">
                        {g.subtitle[locale]}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#204E4A]">
                      <span>{dict.guidesPage.readGuide}</span>
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
