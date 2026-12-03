import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { BUDGET_TIERS, GIFT_GUIDES, PRODUCTS } from "@/data/catalog";
import { SUPPORTED_LOCALES } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    // Home
    entries.push({
      url: `${base}/${locale}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: {
        languages: {
          fr: `${base}/fr`,
          en: `${base}/en`,
        },
      },
    });

    // Deals & Guides hubs & Legal
    for (const staticPath of ["deals", "guides", "legal"]) {
      entries.push({
        url: `${base}/${locale}/${staticPath}`,
        lastModified: now,
        changeFrequency: staticPath === "deals" ? "daily" : "weekly",
        priority: staticPath === "legal" ? 0.3 : 0.85,
        alternates: {
          languages: {
            fr: `${base}/fr/${staticPath}`,
            en: `${base}/en/${staticPath}`,
          },
        },
      });
    }

    // Budget tiers
    for (const b of BUDGET_TIERS) {
      entries.push({
        url: `${base}/${locale}/under/${b.tier}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: {
          languages: {
            fr: `${base}/fr/under/${b.tier}`,
            en: `${base}/en/under/${b.tier}`,
          },
        },
      });
    }

    // SEO Guides
    for (const g of GIFT_GUIDES) {
      entries.push({
        url: `${base}/${locale}/guides/${g.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: {
          languages: {
            fr: `${base}/fr/guides/${g.slug}`,
            en: `${base}/en/guides/${g.slug}`,
          },
        },
      });
    }

    // Product detail pages
    for (const p of PRODUCTS) {
      entries.push({
        url: `${base}/${locale}/product/${p.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
        alternates: {
          languages: {
            fr: `${base}/fr/product/${p.slug}`,
            en: `${base}/en/product/${p.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
