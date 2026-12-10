import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Canonical, og:*, JSON-LD, robots.txt and the sitemap all derive from `site`. Change it when the domain changes.
export default defineConfig({
  site: process.env.SITE_URL || "https://coreshift-labs.git-726.workers.dev",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
