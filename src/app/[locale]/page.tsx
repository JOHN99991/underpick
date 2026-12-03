import { notFound } from "next/navigation";
import { HomeClient } from "@/components/HomeClient";
import { isValidLocale } from "@/lib/i18n";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return <HomeClient locale={locale} />;
}
