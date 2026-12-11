<img src="assets/icon.svg" width="64" height="64" alt="">

# coreshift labs

Landing page. Astro and Tailwind, hosted on Cloudflare at https://coreshift-labs.git-726.workers.dev. Every push to `main` deploys through Workers Builds, which runs `pnpm build` and then `pnpm exec cf deploy dist`.

```sh
pnpm install
pnpm dev                  # http://localhost:4321/
pnpm build                # astro check + static build into dist/
pnpm exec cf deploy dist  # manual deploy of dist/ (needs cf auth login)
node scripts/mark.ts      # regenerate favicon, apple-touch-icon and og.png from src/aperture.ts
```

Copy lives in `src/locale.ts`. Contact and booking URLs live in `src/content.ts`.

## Photography

The illustrative photos in `public/images/` were generated for this site with OpenAI ImageGen and are served locally as responsive WebP files. `fertigung` depicts a precision-machining workshop, `artikelpruefung` shows a seal and calliper on a workbench, and `wareneingang` shows a parcel being scanned next to a paper delivery note. The scenes are fictional. See the [OpenAI terms on ownership of output](https://openai.com/policies/eu-terms-of-use/).

## SEO checks before and after deployment

- Confirm the intended public HTTPS origin before building. The fallback is the existing Cloudflare address. If using a custom domain, set `SITE_URL` in the build environment and redirect alternate public hosts to the primary origin.
- Build, then run `node scripts/check-seo.mjs` to verify both pages, robots and sitemap against that origin. The local test does not publish or ask Google to crawl anything.
- After an authorized launch, confirm the two public pages return 200 and are not blocked by robots or a noindex header. Inspect both URLs and submit the sitemap in Google Search Console. Check the reported indexing status and search performance there; a successful build is not proof of Google indexing.
