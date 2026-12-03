export type Locale = "fr" | "en";

export type StorefrontCode = "FR" | "US" | "UK" | "DE" | "CA";

export type CurrencyCode = "EUR" | "USD" | "GBP" | "CAD";

export interface StorefrontConfig {
  code: StorefrontCode;
  label: string;
  countryName: Record<Locale, string>;
  domain: string;
  currency: CurrencyCode;
  symbol: string;
  symbolAfter: boolean;
  /**
   * Replace these placeholder Amazon Associates tags with your real Partner IDs
   * before deploying to production.
   */
  affiliateTag: string;
  /**
   * Amazon allows showing exact prices only when fetched dynamically from PA-API / Creators API.
   * When false, the site displays compliant budget-cap labels (e.g. "Under 25 €").
   */
  showLiveDealPrices: boolean;
}

export const STOREFRONTS: Record<StorefrontCode, StorefrontConfig> = {
  FR: {
    code: "FR",
    label: "FR",
    countryName: { fr: "France", en: "France" },
    domain: "amazon.fr",
    currency: "EUR",
    symbol: "€",
    symbolAfter: true,
    affiliateTag: "underpickfr-21",
    showLiveDealPrices: true,
  },
  US: {
    code: "US",
    label: "US",
    countryName: { fr: "États-Unis", en: "United States" },
    domain: "amazon.com",
    currency: "USD",
    symbol: "$",
    symbolAfter: false,
    affiliateTag: "underpickus-20",
    showLiveDealPrices: true,
  },
  UK: {
    code: "UK",
    label: "UK",
    countryName: { fr: "Royaume-Uni", en: "United Kingdom" },
    domain: "amazon.co.uk",
    currency: "GBP",
    symbol: "£",
    symbolAfter: false,
    affiliateTag: "underpickuk-21",
    showLiveDealPrices: true,
  },
  DE: {
    code: "DE",
    label: "DE",
    countryName: { fr: "Allemagne", en: "Germany" },
    domain: "amazon.de",
    currency: "EUR",
    symbol: "€",
    symbolAfter: true,
    affiliateTag: "underpickde-21",
    showLiveDealPrices: true,
  },
  CA: {
    code: "CA",
    label: "CA",
    countryName: { fr: "Canada", en: "Canada" },
    domain: "amazon.ca",
    currency: "CAD",
    symbol: "CA$",
    symbolAfter: false,
    affiliateTag: "underpickca-20",
    showLiveDealPrices: true,
  },
};

export const DEFAULT_STOREFRONT_BY_LOCALE: Record<Locale, StorefrontCode> = {
  fr: "FR",
  en: "US",
};

export function formatMoney(amount: number, storefront: StorefrontConfig): string {
  const formatted = Number.isInteger(amount) ? `${amount}` : amount.toFixed(2);
  if (storefront.symbolAfter) {
    return `${formatted.replace(".", ",")} ${storefront.symbol}`;
  }
  return `${storefront.symbol}${formatted}`;
}

export function buildAmazonAffiliateUrl(params: {
  storefront: StorefrontConfig;
  asins?: Partial<Record<StorefrontCode, string>>;
  searchQuery: string | Record<Locale, string>;
}): string {
  const { storefront, asins, searchQuery } = params;
  const asin = asins?.[storefront.code];

  if (asin) {
    return `https://www.${storefront.domain}/dp/${asin}?tag=${encodeURIComponent(
      storefront.affiliateTag
    )}&linkCode=ll1&ref_=as_li_ss_tl`;
  }

  const resolvedQuery =
    typeof searchQuery === "string"
      ? searchQuery
      : storefront.code === "FR"
      ? searchQuery.fr
      : searchQuery.en;

  const encodedQuery = encodeURIComponent(resolvedQuery);
  return `https://www.${storefront.domain}/s?k=${encodedQuery}&tag=${encodeURIComponent(
    storefront.affiliateTag
  )}&linkCode=ll2`;
}
