<img src="assets/icon.svg" width="64" height="64" alt="">

# coreshift labs

Landing page. Astro, Tailwind, deployed to GitHub Pages on every push to `main`.

```sh
pnpm install
pnpm dev                # http://localhost:4321/coreshift-labs/
pnpm build              # astro check + static build into dist/
node scripts/mark.ts    # regenerate favicon, apple-touch-icon and og.png from src/aperture.ts
```

Copy lives in `src/content.ts`. The booking link is `CAL_URL` there.
