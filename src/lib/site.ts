/**
 * The public address. Vercel supplies the production host; set
 * NEXT_PUBLIC_SITE_URL to override it for a custom domain. Without this,
 * share images and the sitemap would point at localhost.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
