import { notFound } from "next/navigation";
import { BudgetPageClient } from "@/components/BudgetPageClient";
import { BUDGET_TIERS, type BudgetTier } from "@/data/catalog";
import { SUPPORTED_LOCALES, isValidLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    BUDGET_TIERS.map((b) => ({ locale, tier: String(b.tier) }))
  );
}

export default async function BudgetTierPage({
  params,
}: {
  params: Promise<{ locale: string; tier: string }>;
}) {
  const { locale, tier } = await params;
  if (!isValidLocale(locale)) notFound();

  const numericTier = Number(tier) as BudgetTier;
  if (!BUDGET_TIERS.some((b) => b.tier === numericTier)) {
    notFound();
  }

  return <BudgetPageClient locale={locale} tier={numericTier} />;
}
