// Writes the static mark (small build) to public/favicon.svg and assets/icon.svg, and renders public/og.png
// (1200x630 link preview) and public/apple-touch-icon.png (180x180) with the agent-browser CLI.
// Run: node scripts/mark.ts
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { FULL, REST, SMALL, rayPaths, rayTone, type Build } from "../src/aperture.ts";
import { spectrum } from "../src/spectrum.ts";

const rays = (build: Build) =>
  `<g fill="none" stroke-width="${build.stroke}" stroke-linecap="round">${rayPaths(REST, build)
    .map((d, i) => `<path d="${d}" stroke="${spectrum(rayTone(i, build))}"/>`)
    .join("")}</g>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200">
<rect x="-100" y="-100" width="200" height="200" fill="#000"/>
${rays(SMALL)}
</svg>
`;
for (const path of ["public/favicon.svg", "assets/icon.svg"]) writeFileSync(path, favicon);

// The site's self-hosted Archivo, inlined because Chrome will not load fonts across file:// pages.
const archivo = readFileSync("node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2").toString("base64");

const og = `<!doctype html><html><head><style>
  @font-face { font-family: Archivo; src: url(data:font/woff2;base64,${archivo}) format("woff2");
    font-weight: 100 900; font-stretch: 62% 125%; font-display: block; }
  body { margin: 0; width: 1200px; height: 630px; background: #000; color: #ede7dd; font-family: Archivo;
    display: flex; align-items: center; gap: 72px; padding: 0 88px; box-sizing: border-box; }
  svg { width: 380px; flex: none; }
  h1 { font-stretch: 125%; font-weight: 900; font-size: 84px; letter-spacing: -0.04em; line-height: 0.9; margin: 0; }
  p { font-size: 30px; color: #8c867d; margin: 28px 0 0; line-height: 1.35; }
</style></head><body>
<svg viewBox="-100 -100 200 200">${rays(FULL)}</svg>
<div><h1>coreshift<br>labs</h1><p>Business Central, IT services<br>and AI workshops.</p></div>
</body></html>`;

// iOS rounds the corners itself, so the mark sits on a full black square.
const touchIcon = `<!doctype html><html><body style="margin:0;background:#000">
<svg viewBox="-100 -100 200 200" width="180" height="180" style="display:block">${rays(FULL)}</svg>
</body></html>`;

// Own session so a render never steers someone else's agent-browser tab.
const browser = (...args: string[]) =>
  execFileSync("agent-browser", args, { stdio: "ignore", env: { ...process.env, AGENT_BROWSER_SESSION: "coreshift-mark" } });
const dir = mkdtempSync(join(tmpdir(), "coreshift-mark-"));
const shoot = (html: string, width: number, height: number, out: string) => {
  const page = join(dir, `${width}x${height}.html`);
  writeFileSync(page, html);
  browser("set", "viewport", String(width), String(height));
  browser("open", `file://${page}`);
  browser("wait", "500");
  browser("screenshot", resolve(out));
};
shoot(og, 1200, 630, "public/og.png");
shoot(touchIcon, 180, 180, "public/apple-touch-icon.png");
browser("close");
