/** Absolute URL for `path` under the deployed site root, i.e. Astro's `site` plus `base`. */
export function siteUrl(site: URL | undefined, path = ""): string {
  if (!site) throw new Error("Set `site` in astro.config.ts; canonical, og:* and the sitemap need it.");
  const root = new URL(import.meta.env.BASE_URL.replace(/\/?$/, "/"), site);
  return new URL(path, root).href;
}
