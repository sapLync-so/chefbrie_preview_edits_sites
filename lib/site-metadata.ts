/** Production canonical site — preview deployments still point SEO here. */
export const CHEF_BRIE_CANONICAL_URL = "https://chefbrie.llc";

export const CHEF_BRIE_HOTPLATE_URL = "https://www.hotplate.com/chefbriellc";

/** Block indexing on Vercel preview/development; production deploys of chefbrie.llc should set VERCEL_ENV=production. */
export function isPreviewSearchBlocked(): boolean {
  const env = process.env.VERCEL_ENV;
  if (env === "production") return false;
  if (env === "preview" || env === "development") return true;
  return process.env.NODE_ENV !== "production";
}