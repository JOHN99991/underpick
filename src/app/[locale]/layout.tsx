import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { GiftBoxDrawer } from "@/components/GiftBoxDrawer";
import { GiftBoxProvider } from "@/components/GiftBoxProvider";
import { Header } from "@/components/Header";
import { StorefrontProvider } from "@/components/StorefrontProvider";
import { SITE_CONFIG } from "@/config/site";
import { DICTIONARIES, SUPPORTED_LOCALES, isValidLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = DICTIONARIES[locale];
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    metadataBase: new URL(base),
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        en: "/en",
      },
    },
    openGraph: {
      title: dict.metaTitle,
      description: dict.metaDescription,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      siteName: SITE_CONFIG.brandName,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <StorefrontProvider locale={locale}>
      <GiftBoxProvider>
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <GiftBoxDrawer locale={locale} />
      </GiftBoxProvider>
    </StorefrontProvider>
  );
}
