import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The site is published as a GitHub Pages project site. Moving to a real domain means changing `site`
// and dropping `base`; canonical, og:*, JSON-LD, robots.txt and the sitemap all derive from these two.
export default defineConfig({
  site: "https://dominik-o22.github.io",
  base: "/coreshift-labs",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
