"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatMoney, type Locale } from "@/config/affiliates";
import { BUDGET_TIERS, GIFT_GUIDES } from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";
import { BrandLogoMark } from "./BrandLogo";

export function Footer({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-24 border-t border-[#E5DFD3] bg-[#1C1B19] text-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2.5">
              <BrandLogoMark className="h-8 w-8" />
              <span className="font-editorial text-2xl font-bold text-white">
                UnderPick<span className="text-[#C65D3B]">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A8A298]">
              {locale === "fr"
                ? "Objets durables, Slow Tech, Impression 3D, Argentique & Setup IA — sélectionnés sur Amazon et classés par budget."
                : "Intentional hardware, Slow Tech, 3D Printing, Film Cameras & AI Desk Tools — curated on Amazon by budget."}
            </p>
            <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-[11px] font-mono text-[#E6E0D4]">
              {storefront.domain}
            </span>
          </div>

          {/* Niches */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
              {locale === "fr" ? "Univers" : "Worlds"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6E0D4]/90">
              {GIFT_GUIDES.slice(0, 6).map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${locale}/guides/${g.slug}`}
                    className="hover:text-white transition-colors line-clamp-1"
                  >
                    {g.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Budgets */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
              {dict.footer.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6E0D4]/90">
              {BUDGET_TIERS.map((b) => (
                <li key={b.tier}>
                  <Link
                    href={`/${locale}/under/${b.tier}`}
                    className="hover:text-white transition-colors"
                  >
                    {dict.nav.underPrefix} {formatMoney(b.tier, storefront)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A298]">
              {locale === "fr" ? "La Lettre Objet" : "Object Dispatch"}
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#A8A298]">
              {locale === "fr"
                ? "Une sélection mensuelle d'objets slow tech, makers et découvertes durables."
                : "Monthly curated slow tech, 3D maker tools, and tactile gear."}
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 p-3 text-xs text-[#E6E0D4]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C65D3B]" />
                <span>{dict.hero.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.hero.newsletterPlaceholder}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-[#A8A298] focus:border-[#C65D3B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#C65D3B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#B24E2E] transition-colors cursor-pointer"
                >
                  {dict.hero.newsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#A8A298]">
          <p className="max-w-3xl leading-relaxed">{dict.footer.disclosure}</p>
          <div className="flex items-center gap-5 shrink-0">
            <Link href={`/${locale}/legal`} className="text-white hover:underline underline-offset-4">
              {locale === "fr" ? "Mentions légales" : "Legal & Disclosure"}
            </Link>
            <span>© {new Date().getFullYear()} UnderPick</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
