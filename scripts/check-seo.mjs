import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
const root = new URL("/", process.env.SITE_URL || "https://coreshift-labs.git-726.workers.dev").href;
const urls = { de: root, en: new URL("en/", root).href };
const sitemap = read("sitemap-0.xml");
const robots = read("robots.txt");
const titles = new Set();

for (const [locale, file] of [["de", "index.html"], ["en", "en/index.html"]]) {
  const other = locale === "de" ? "en" : "de";
  const html = read(file);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && /ERP/.test(title) && !titles.has(title), "Descriptive, unique title");
  titles.add(title);
  assert.ok(html.includes('<html lang="' + locale + '"'));
  assert.ok(html.includes('<link rel="canonical" href="' + urls[locale] + '"'));
  for (const [lang, url] of Object.entries({ ...urls, "x-default": root })) {
    assert.ok(html.includes('hreflang="' + lang + '" href="' + url + '"'), "Alternate " + lang);
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/);
  assert.match(html, /<h2\b[^>]*id="check-title"[^>]*>[^<]+<\/h2>/, "Heading for the process section");
  assert.equal((html.match(/class="practice-label"/g) || []).length, 4);
  assert.equal(/<meta[^>]*name="(?:robots|googlebot)"[^>]*noindex/i.test(html), false);
  assert.ok(html.includes('href="' + new URL(urls[other]).pathname + '" lang="' + other + '"'), "Crawlable language link");
  assert.ok(sitemap.includes("<loc>" + urls[locale] + "</loc>"));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const graph = JSON.parse(blocks[0][1])["@graph"];
  assert.equal(graph.find((node) => node["@type"] === "WebSite").url, root);
  assert.equal(graph.find((node) => node["@type"] === "Organization").url, root);
  assert.equal(graph.find((node) => node["@type"] === "WebPage").url, urls[locale]);
  assert.ok(html.includes('property="og:image" content="' + new URL("og.png", root).href + '"'));
  console.log(locale + ": title, heading, canonical, language, sitemap, and structured data OK");
}
assert.match(robots, /^User-agent: \*\r?\nAllow: \//m);
assert.ok(robots.includes("Sitemap: " + new URL("sitemap-index.xml", root).href));
assert.ok(read("sitemap-index.xml").includes(new URL("sitemap-0.xml", root).href));
const image = readFileSync(new URL("../dist/og.png", import.meta.url));
assert.equal(image.readUInt32BE(16), 1200);
assert.equal(image.readUInt32BE(20), 630);
console.log("robots.txt, sitemap index, and social image dimensions OK");
