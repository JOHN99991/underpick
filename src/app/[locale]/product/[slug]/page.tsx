import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { SITE_CONFIG } from "@/config/site";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { SUPPORTED_LOCALES, isValidLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    PRODUCTS.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.title[locale]} | UnderPick`,
    description: product.pitch[locale],
    alternates: {
      canonical: `/${locale}/product/${slug}`,
      languages: {
        fr: `/fr/product/${slug}`,
        en: `/en/product/${slug}`,
      },
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title[locale],
    description: product.pitch[locale],
    url: `${base}/${locale}/product/${product.slug}`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      bestRating: 5,
      ratingCount: 250,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: locale === "fr" ? "EUR" : "USD",
      price: locale === "fr" ? product.prices.EUR : product.prices.USD,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient locale={locale} product={product} />
    </>
  );
}
