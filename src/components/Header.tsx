"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogoMark } from "./BrandLogo";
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
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4E8E6]">
      <div className="mx-auto flex h-[80px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10">
        {/* Left Nav Links (Uppercase +1px tracking per VOLDOG spec) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-semibold uppercase tracking-[1px] text-[#204E4A]"
        >
          <Link href={`/${locale}#budget-studio`} className="hover:opacity-70 transition-opacity">
            {locale === "fr" ? "BUDGET" : "BUDGET"}
          </Link>
          <Link href={`/${locale}/deals`} className="hover:opacity-70 transition-opacity">
            {dict.nav.deals}
          </Link>
          <Link href={`/${locale}/guides`} className="hover:opacity-70 transition-opacity">
            {dict.nav.guides}
          </Link>
          <Link href={`/${locale}#roulette`} className="hover:opacity-70 transition-opacity">
            {locale === "fr" ? "SURPRISE" : "MATCH"}
          </Link>
        </nav>

        {/* Centered Wordmark + Geometric Monogram */}
        <Link
          href={`/${locale}`}
          className="text-[24px] font-bold tracking-tight text-[#204E4A] flex items-center gap-2.5"
        >
          <BrandLogoMark className="h-9 w-9 shrink-0" />
          <span>UnderPick</span>
        </Link>

        {/* Right Controls: FR/EN + Storefront + Lime Zest Pill CTA */}
        <div className="flex items-center gap-2.5">
          {/* FR / EN Pill Tray */}
          <div
            className="inline-flex items-center rounded-full bg-[#F2F3F4] p-1 text-[12px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <Link
              href={switchLocaleHref("fr")}
              onClick={() => handleLanguageChange("fr")}
              className={`rounded-full px-3 py-1 transition-colors ${
                locale === "fr"
                  ? "bg-[#E1E53F] text-[#204E4A]"
                  : "text-[#204E4A]/70 hover:text-[#204E4A]"
              }`}
            >
              FR
            </Link>
            <Link
              href={switchLocaleHref("en")}
              onClick={() => handleLanguageChange("en")}
              className={`rounded-full px-3 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#E1E53F] text-[#204E4A]"
                  : "text-[#204E4A]/70 hover:text-[#204E4A]"
              }`}
            >
              EN
            </Link>
          </div>

          {/* Storefront */}
          <select
            aria-label={dict.nav.langAndStore}
            value={storefrontCode}
            onChange={(e) => setStorefrontCode(e.target.value as StorefrontCode)}
            className="hidden sm:block rounded-full bg-[#F2F3F4] px-3.5 py-2 text-[12px] font-semibold uppercase text-[#204E4A] focus:outline-none cursor-pointer"
          >
            {(Object.keys(STOREFRONTS) as StorefrontCode[]).map((code) => (
              <option key={code} value={code}>
                {code} · {STOREFRONTS[code].symbol}
              </option>
            ))}
          </select>

          {/* Lime Zest Pill CTA with white arrow disc */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#E1E53F] pl-4 pr-1.5 py-1.5 text-[14px] font-semibold text-[#204E4A] shadow-pill-halo hover:brightness-95 transition-all cursor-pointer"
          >
            <span>
              {locale === "fr" ? "Coffret" : "Box"} ({items.length})
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF] text-[#204E4A]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Round Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F3F4] text-[#204E4A]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4E8E6] bg-[#FFFFFF] px-5 py-5 lg:hidden space-y-4">
          <div className="flex flex-wrap gap-2 text-[14px] font-semibold uppercase tracking-[1px] text-[#204E4A]">
            <Link
              href={`/${locale}#budget-studio`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#E1E53F] px-4 py-2"
            >
              {locale === "fr" ? "Budget" : "Budget"}
            </Link>
            <Link
              href={`/${locale}/deals`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F2F3F4] px-4 py-2"
            >
              {dict.nav.deals}
            </Link>
            <Link
              href={`/${locale}/guides`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F2F3F4] px-4 py-2"
            >
              {dict.nav.guides}
            </Link>
            <Link
              href={`/${locale}#roulette`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#F2F3F4] px-4 py-2"
            >
              {locale === "fr" ? "Surprise" : "Match"}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E4E8E6]">
            {BUDGET_TIERS.map((b) => (
              <Link
                key={b.tier}
                href={`/${locale}/under/${b.tier}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full bg-[#F4F1EB] px-3.5 py-1.5 text-xs font-semibold text-[#204E4A]"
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
