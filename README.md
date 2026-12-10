<img src="assets/icon.svg" width="64" height="64" alt="">

# coreshift labs

Landing page. Astro and Tailwind, hosted on Cloudflare at https://coreshift-labs.git-726.workers.dev.

```sh
pnpm install
pnpm dev                # http://localhost:4321/
pnpm build              # astro check + static build into dist/
cf deploy dist          # publish dist/ to Cloudflare (cf CLI, logged in)
node scripts/mark.ts    # regenerate favicon, apple-touch-icon and og.png from src/aperture.ts
```

Copy lives in `src/content.ts`. The booking link is `CAL_URL` there.
