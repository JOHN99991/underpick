import { notFound } from "next/navigation";
import { DealsPageClient } from "@/components/DealsPageClient";
import { isValidLocale } from "@/lib/i18n";

export default async function DealsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return <DealsPageClient locale={locale} />;
}
