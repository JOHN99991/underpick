import { notFound } from "next/navigation";
import { PinterestStudioClient } from "@/components/PinterestStudioClient";
import { isValidLocale } from "@/lib/i18n";

export default async function PinterestStudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return <PinterestStudioClient locale={locale} />;
}
