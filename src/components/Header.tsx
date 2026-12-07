"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, Package, X } from "lucide-react";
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
import { BrandLogoMark } from "./BrandLogo";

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
    <header className="sticky top-0 z-40 border-b border-[#E5DFD3] bg-[#F6F3EC]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Wordmark */}
        <Link href={`/${locale}`} className="flex items-center gap-2.5 group">
          <BrandLogoMark className="h-8 w-8 shrink-0 transition-transform group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-editorial text-[22px] font-bold tracking-tight text-[#1C1B19]">
              UnderPick<span className="text-[#C65D3B]">.</span>
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-[#6E6A63]">
              Slow Tech · 3D · Maker
            </span>
          </div>
        </Link>

        {/* Center Editorial Niche Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#1C1B19]/80"
        >
          <Link href={`/${locale}/guides/dumbphones-slow-tech`} className="hover:text-[#C65D3B] transition-colors">
            {locale === "fr" ? "Dumbphones & Détox" : "Dumbphones & Detox"}
          </Link>
          <Link href={`/${locale}/guides/impression-3d-debutant`} className="hover:text-[#C65D3B] transition-colors">
            {locale === "fr" ? "Impression 3D" : "3D Printing"}
          </Link>
          <Link href={`/${locale}/guides/setup-ia-productivite`} className="hover:text-[#C65D3B] transition-colors">
            {locale === "fr" ? "Setup IA" : "AI Desk"}
          </Link>
          <Link href={`/${locale}/guides/photo-argentique-instantane`} className="hover:text-[#C65D3B] transition-colors">
            {locale === "fr" ? "Argentique" : "Analog & Film"}
          </Link>
          <Link href={`/${locale}/guides`} className="hover:text-[#C65D3B] transition-colors">
            {locale === "fr" ? "Tous les dossiers" : "All Dossiers"}
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* FR / EN */}
          <div
            className="inline-flex items-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <Link
              href={switchLocaleHref("fr")}
              onClick={() => handleLanguageChange("fr")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "fr"
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "text-[#6E6A63] hover:text-[#1C1B19]"
              }`}
            >
              FR
            </Link>
            <Link
              href={switchLocaleHref("en")}
              onClick={() => handleLanguageChange("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#1C1B19] text-[#FFFFFF]"
                  : "text-[#6E6A63] hover:text-[#1C1B19]"
              }`}
            >
              EN
            </Link>
          </div>

          {/* Storefront */}
          <div className="relative hidden sm:flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#6E6A63]" />
            <select
              aria-label={dict.nav.langAndStore}
              value={storefrontCode}
              onChange={(e) => setStorefrontCode(e.target.value as StorefrontCode)}
              className="appearance-none rounded-full border border-[#DDD6C7] bg-[#FFFFFF] pl-7 pr-5 py-1.5 text-[11px] font-semibold text-[#1C1B19] focus:outline-none cursor-pointer"
            >
              {(Object.keys(STOREFRONTS) as StorefrontCode[]).map((code) => (
                <option key={code} value={code}>
                  {code} · {STOREFRONTS[code].symbol}
                </option>
              ))}
            </select>
          </div>

          {/* Selection / Kit Drawer */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1B19] px-4 py-2 text-[12px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors cursor-pointer"
          >
            <Package className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{locale === "fr" ? "Ma Sélection" : "My Kit"}</span>
            <span className="rounded-full bg-white/15 px-1.5 py-0.2 text-[10px]">
              {items.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden rounded-full border border-[#DDD6C7] bg-[#FFFFFF] p-2 text-[#1C1B19]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5DFD3] bg-[#F6F3EC] px-5 py-5 lg:hidden space-y-4">
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <Link
              href={`/${locale}/guides/dumbphones-slow-tech`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-[#1C1B19] px-3.5 py-1.5 text-white"
            >
              {locale === "fr" ? "📵 Dumbphones & Détox" : "📵 Dumbphones & Detox"}
            </Link>
            <Link
              href={`/${locale}/guides/impression-3d-debutant`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-white border border-[#E5DFD3] px-3.5 py-1.5 text-[#1C1B19]"
            >
              {locale === "fr" ? "🖨️ Impression 3D" : "🖨️ 3D Printing"}
            </Link>
            <Link
              href={`/${locale}/guides/setup-ia-productivite`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-white border border-[#E5DFD3] px-3.5 py-1.5 text-[#1C1B19]"
            >
              {locale === "fr" ? "🤖 Setup IA" : "🤖 AI Desk"}
            </Link>
            <Link
              href={`/${locale}/guides/photo-argentique-instantane`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-white border border-[#E5DFD3] px-3.5 py-1.5 text-[#1C1B19]"
            >
              {locale === "fr" ? "🎞️ Argentique" : "🎞️ Analog & Film"}
            </Link>
            <Link
              href={`/${locale}/guides`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full bg-white border border-[#E5DFD3] px-3.5 py-1.5 text-[#1C1B19]"
            >
              {locale === "fr" ? "Tous les dossiers" : "All Dossiers"}
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-[#E5DFD3] pt-3">
            {BUDGET_TIERS.map((b) => (
              <Link
                key={b.tier}
                href={`/${locale}/under/${b.tier}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full border border-[#DDD6C7] bg-white px-3 py-1 text-xs font-medium text-[#1C1B19]"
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
