"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-[#000000] bg-[#FFFFFF]">
      <div className="mx-auto flex h-[58px] max-w-[1440px] items-center justify-between px-5 sm:px-[30px]">
        {/* Left: Wordmark + Primary Nav */}
        <div className="flex items-center gap-8">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 text-[16px] font-normal uppercase text-[#000000]"
          >
            <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#FB2C36]" />
            <span>UNDERPICK</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 text-[14px] font-normal uppercase text-[#1D1D1B]"
          >
            <Link href={`/${locale}#budget-studio`} className="hover:text-[#6C6C6C] transition-colors">
              {locale === "fr" ? "BUDGET" : "BUDGET"}
            </Link>
            <Link href={`/${locale}/deals`} className="hover:text-[#6C6C6C] transition-colors">
              {dict.nav.deals}
            </Link>
            <Link href={`/${locale}/guides`} className="hover:text-[#6C6C6C] transition-colors">
              {dict.nav.guides}
            </Link>
            <Link href={`/${locale}#roulette`} className="hover:text-[#6C6C6C] transition-colors">
              {locale === "fr" ? "SÉLECTION EXPRESS" : "QUICK MATCH"}
            </Link>
          </nav>
        </div>

        {/* Right: Language, Storefront, Gift Box */}
        <div className="flex items-center gap-4 text-[14px] font-normal uppercase text-[#1D1D1B]">
          {/* FR / EN */}
          <div className="inline-flex items-center border border-[#000000]" role="group" aria-label="Language switcher">
            <Link
              href={switchLocaleHref("fr")}
              onClick={() => handleLanguageChange("fr")}
              className={`px-2.5 py-1 text-[12px] transition-colors ${
                locale === "fr"
                  ? "bg-[#1D1D1B] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
              }`}
            >
              FR
            </Link>
            <Link
              href={switchLocaleHref("en")}
              onClick={() => handleLanguageChange("en")}
              className={`px-2.5 py-1 text-[12px] border-l border-[#000000] transition-colors ${
                locale === "en"
                  ? "bg-[#1D1D1B] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#000000] hover:bg-[#F3F3F3]"
              }`}
            >
              EN
            </Link>
          </div>

          {/* Amazon Storefront */}
          <select
            aria-label={dict.nav.langAndStore}
            value={storefrontCode}
            onChange={(e) => setStorefrontCode(e.target.value as StorefrontCode)}
            className="hidden sm:block border-b border-[#1D1D1B] bg-transparent py-1 pr-2 text-[12px] font-normal uppercase text-[#000000] focus:outline-none cursor-pointer"
          >
            {(Object.keys(STOREFRONTS) as StorefrontCode[]).map((code) => (
              <option key={code} value={code}>
                {code} ({STOREFRONTS[code].symbol})
              </option>
            ))}
          </select>

          {/* Gift Box Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="border border-[#000000] bg-[#1D1D1B] px-3.5 py-1.5 text-[12px] font-medium uppercase text-[#FFFFFF] hover:bg-[#000000] transition-colors cursor-pointer"
          >
            {locale === "fr" ? "COFFRET" : "BOX"} ({items.length})
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden border border-[#000000] p-1.5 text-[#000000]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#000000] bg-[#FFFFFF] px-5 py-5 md:hidden space-y-4 text-[14px] uppercase">
          <div className="flex flex-col gap-3">
            <Link href={`/${locale}#budget-studio`} onClick={() => setMobileMenuOpen(false)}>
              {locale === "fr" ? "STUDIO BUDGET" : "BUDGET STUDIO"}
            </Link>
            <Link href={`/${locale}/deals`} onClick={() => setMobileMenuOpen(false)}>
              {dict.nav.deals}
            </Link>
            <Link href={`/${locale}/guides`} onClick={() => setMobileMenuOpen(false)}>
              {dict.nav.guides}
            </Link>
            <Link href={`/${locale}#roulette`} onClick={() => setMobileMenuOpen(false)}>
              {locale === "fr" ? "SÉLECTION EXPRESS" : "QUICK MATCH"}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-[#000000] pt-4">
            {BUDGET_TIERS.map((b) => (
              <Link
                key={b.tier}
                href={`/${locale}/under/${b.tier}`}
                onClick={() => setMobileMenuOpen(false)}
                className="border border-[#000000] px-3 py-1 text-[12px]"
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
