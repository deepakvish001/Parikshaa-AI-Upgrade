#!/usr/bin/env node
/** Lists scene controls (slider names, choices) that are cut at 360 or 720 px, in both languages: draw.mjs's lint does not look at them.
 *  Run draw.mjs once before: it builds the page.   node scripts/ml-qa/controls.mjs <item.json>... */
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../.."), APP = "/tmp/ml-qa-app";
const { chromium } = createRequire(join(ROOT, "packages/e2e/package.json"))("@playwright/test");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = createServer((q, r) => { const f = join(APP, q.url === "/" ? "index.html" : q.url); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" }); r.end(readFileSync(f)); });
await new Promise((ok) => server.listen(0, ok));
const browser = await chromium.launch(existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {});
const page = await (await browser.newContext({ viewport: { width: 1500, height: 900 }, reducedMotion: "reduce" })).newPage();
await page.goto(`http://localhost:${server.address().port}/`); await page.waitForFunction(() => window.ready);
let views = 0, found = 0;
for (const file of process.argv.slice(2)) {
  const item = JSON.parse(readFileSync(file, "utf8")); const doc = item.visuals.find((v) => v.kind === "scene").data;
  for (const lang of ["en", "hi-Latn"]) for (const width of [360, 720]) {
    await page.evaluate(([d, l, w]) => window.show(d, [[0, 0]], w, "light", l, 1), [doc, lang, width]); await page.evaluate(() => document.fonts.ready);
    const cut = await page.evaluate(() => [...document.querySelectorAll(".sc-controls, .sc-controls *")].filter((e) => e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1 && !e.matches("input, output")).map((e) => `${e.className || e.tagName} ${e.scrollWidth} > ${e.clientWidth}`));
    views++; if (cut.length > 0) { found++; console.log(`${item.slug} ${lang} ${width}: ${cut.join("; ")}`); }
  }
}
console.log(`${found} cut of ${views} views`); await browser.close(); server.close();
