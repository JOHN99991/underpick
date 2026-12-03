"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, Globe, Menu, Shuffle, X } from "lucide-react";
import {
  DEFAULT_STOREFRONT_BY_LOCALE,
  STOREFRONTS,
  formatMoney,
  type Locale,
  type StorefrontCode,
} from "@/config/affiliates";
import { BUDGET_TIERS } from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";

export function Header({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const pathname = usePathname();
  const { storefront, storefrontCode, setStorefrontCode } = useStorefront();
  const { items, setIsOpen } = useGiftBox();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const switchLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments[1] === "fr" || segments[1] === "en") {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname}`;
  };

  const handleLanguageChange = (targetLocale: Locale) => {
    const currentDefault = DEFAULT_STOREFRONT_BY_LOCALE[locale];
    if (storefrontCode === currentDefault) {
      setStorefrontCode(DEFAULT_STOREFRONT_BY_LOCALE[targetLocale]);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D8] bg-[#F7F5F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Editorial Serif Wordmark */}
        <Link href={`/${locale}`} className="flex items-baseline gap-2 group">
          <span className="font-editorial text-2xl font-bold tracking-tight text-[#18181B]">
            UnderPick<span className="text-[#D94E28]">.</span>
          </span>
          <span className="hidden lg:inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400">
            {locale === "fr" ? "Concept Store Malin" : "Curated Finds"}
          </span>
        </Link>

        {/* Center Minimal Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide text-zinc-600"
        >
          <Link
            href={`/${locale}#budget-studio`}
            className="hover:text-[#18181B] transition-colors"
          >
            {locale === "fr" ? "Studio Budget" : "Budget Studio"}
          </Link>
          <Link
            href={`/${locale}#roulette`}
            className="inline-flex items-center gap-1 hover:text-[#D94E28] transition-colors"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>{locale === "fr" ? "Duel Express" : "Quick Match"}</span>
          </Link>
          <Link
            href={`/${locale}/deals`}
            className="hover:text-[#18181B] transition-colors"
          >
            {dict.nav.deals}
          </Link>
          <Link
            href={`/${locale}/guides`}
            className="hover:text-[#18181B] transition-colors"
          >
            {dict.nav.guides}
          </Link>
          <Link
            href={`/${locale}/under/25`}
            className="hover:text-[#18181B] transition-colors"
          >
            ≤ {formatMoney(25, storefront)}
          </Link>
        </nav>

        {/* Right Controls: Language, Storefront, Gift Box Drawer */}
        <div className="flex items-center gap-2">
          {/* FR / EN Toggle */}
          <div
            className="inline-flex items-center rounded-full border border-[#DDD6C9] bg-white p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Language switcher"
          >
            <Link
              href={switchLocaleHref("fr")}
              onClick={() => handleLanguageChange("fr")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "fr"
                  ? "bg-[#18181B] text-white"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              FR
            </Link>
            <Link
              href={switchLocaleHref("en")}
              onClick={() => handleLanguageChange("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#18181B] text-white"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              EN
            </Link>
          </div>

          {/* Storefront Selector */}
          <div className="relative hidden sm:flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-400" />
            <select
              aria-label={dict.nav.langAndStore}
              value={storefrontCode}
              onChange={(e) => setStorefrontCode(e.target.value as StorefrontCode)}
              className="appearance-none rounded-full border border-[#DDD6C9] bg-white pl-7 pr-6 py-1.5 text-[11px] font-bold text-zinc-700 hover:border-zinc-400 focus:outline-none cursor-pointer"
            >
              {(Object.keys(STOREFRONTS) as StorefrontCode[]).map((code) => (
                <option key={code} value={code}>
                  {code} · {STOREFRONTS[code].symbol}
                </option>
              ))}
            </select>
          </div>

          {/* Gift Box Builder Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#D94E28] transition-colors cursor-pointer"
          >
            <Gift className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {locale === "fr" ? "Coffret" : "Gift Box"}
            </span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white/20 px-1 text-[10px] font-extrabold">
              {items.length}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full border border-[#DDD6C9] bg-white p-2 text-zinc-700 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E0D8] bg-white px-4 py-4 md:hidden space-y-4">
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/${locale}#budget-studio`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#18181B] px-3.5 py-1.5 text-xs font-bold text-white"
            >
              {locale === "fr" ? "Studio Budget" : "Budget Studio"}
            </Link>
            <Link
              href={`/${locale}#roulette`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F7F5F0] border border-[#E5E0D8] px-3.5 py-1.5 text-xs font-bold text-zinc-800"
            >
              {locale === "fr" ? "Duel Express" : "Quick Match"}
            </Link>
            <Link
              href={`/${locale}/deals`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F7F5F0] border border-[#E5E0D8] px-3.5 py-1.5 text-xs font-bold text-zinc-800"
            >
              {dict.nav.deals}
            </Link>
            <Link
              href={`/${locale}/guides`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F7F5F0] border border-[#E5E0D8] px-3.5 py-1.5 text-xs font-bold text-zinc-800"
            >
              {dict.nav.guides}
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E0D8]">
            {BUDGET_TIERS.map((b) => (
              <Link
                key={b.tier}
                href={`/${locale}/under/${b.tier}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full border border-[#E5E0D8] px-3 py-1 text-xs font-semibold text-zinc-700"
              >
                ≤ {formatMoney(b.tier, storefront)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
