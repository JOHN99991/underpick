# UnderPick — Amazon Affiliate Setup Guide

## 1. Add Your Real Amazon Associates Tags
Open `src/config/affiliates.ts` and replace the placeholder `affiliateTag` values inside `STOREFRONTS` with your real Amazon Partner IDs:
- `FR` (`amazon.fr`): e.g. `yourtag-21`
- `US` (`amazon.com`): e.g. `yourtag-20`
- `UK` (`amazon.co.uk`): e.g. `yourtag-21`
- `DE` (`amazon.de`): e.g. `yourtag-21`
- `CA` (`amazon.ca`): e.g. `yourtag-20`

## 2. How Product Links Work (Zero Broken Links)
Inside `src/data/catalog.ts`, each product supports:
- `asins`: Optional per-country ASINs (e.g. `{ FR: "B0...", US: "B0..." }`). When present, visitors are sent directly to `https://www.amazon.<tld>/dp/<ASIN>?tag=<your-tag>`.
- `searchQuery`: Bilingual fallback query (`fr` and `en`) so if an ASIN isn't listed for a visitor's country, it automatically routes to a tagged Amazon search URL (`https://www.amazon.<tld>/s?k=...&tag=<your-tag>`).

## 3. Compliance Before & After PA-API / Creators API
- Amazon Associates rules require dynamic API calls for real-time prices.
- Until your account reaches 3 qualifying sales and unlocks Amazon PA-API / Creators API, you can set `showLiveDealPrices: false` in `src/config/affiliates.ts` so cards display compliant budget-cap labels (`Moins de 25 €` / `Under $25`) instead of static prices.

## 4. Adding a New Product in 30 Seconds
Add a new entry to `PRODUCTS` in `src/data/catalog.ts`. Set `imageUrl` if you want to display an approved product image, or leave it unset to render the built-in studio card artwork.
