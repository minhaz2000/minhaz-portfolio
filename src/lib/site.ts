/**
 * Site-wide configuration.
 * The public URL lives in ONE place: the NEXT_PUBLIC_SITE_URL env variable.
 * Change it on Vercel when the custom domain is added.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
