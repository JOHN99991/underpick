import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideDetailClient } from "@/components/GuideDetailClient";
import { GIFT_GUIDES } from "@/data/catalog";
import { SUPPORTED_LOCALES, isValidLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    GIFT_GUIDES.map((g) => ({ locale, slug: g.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const guide = GIFT_GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: `${guide.title[locale]} | UnderPick`,
    description: guide.subtitle[locale],
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const guide = GIFT_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const faqs = guide.faqs?.[locale];
  const faqJsonLd =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <GuideDetailClient locale={locale} guide={guide} />
    </>
  );
}
