export const SITE_CONFIG = {
  /** Live GitHub Pages URL (automatically overridden in GitHub Actions if needed) */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://john99991.github.io/underpick",
  brandName: "UnderPick",
  contactEmail: "contact@underpick.example.com",
  /**
   * Swap this to your live Gumroad / Etsy checkout URL (e.g. "https://underpick.gumroad.com/l/analog-reset")
   * once created to monetize at ~90% margin. Defaults to direct PDF preview/download on site.
   */
  analogResetKitUrl: "/downloads/The-30-Day-Analog-Reset-Workbook.pdf",
};

/**
 * Prefixes NEXT_PUBLIC_BASE_PATH ("/underpick" on GitHub Pages) to local public assets
 * so raw <img> tags and local downloads never 404 under static export subpath hosting.
 */
export function resolvePublicAsset(url: string): string {
  if (!url.startsWith("/")) return url;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (basePath && url.startsWith(`${basePath}/`)) return url;
  return `${basePath}${url}`;
}
