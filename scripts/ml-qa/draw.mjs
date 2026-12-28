#!/usr/bin/env node
/**
 * Draws ML problems' pictures with the real player and lints every frame (cut or overlapping text, sideways scroll, points outside the axes, missing names).
 *   node scripts/ml-qa/draw.mjs [--lang hg] [--state s,f;s,f] [--no-lint] [--no-draw] <problem folder>...
 * Pictures: /tmp/ml-qa/<slug>/{720,360}-{light,dark}.png. The player is this checkout's; if it has none yet (packages/brand/src/scene.tsx), set
 * ML_QA_PLAYER to a worktree that has it. The page is built once into /tmp/ml-qa-app; delete that folder after the player changes.
 */
import { createRequire } from "node:module";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const APP = "/tmp/ml-qa-app";
const { chromium } = createRequire(join(ROOT, "packages/e2e/package.json"))("@playwright/test");
if (!existsSync(join(APP, "index.html"))) {
  const player = resolve(process.env.ML_QA_PLAYER ?? ROOT, "packages");
  if (!existsSync(join(player, "brand/src/scene.tsx"))) { console.error("This checkout has no scene player: set ML_QA_PLAYER to a worktree that has one."); process.exit(2); }
  const { build } = await import("vite"); const modules = join(ROOT, "node_modules");
  await build({ root: join(ROOT, "scripts/ml-qa/app"), configFile: false, logLevel: "warn", base: "./", esbuild: { jsx: "automatic" }, build: { outDir: APP, emptyOutDir: true, assetsInlineLimit: 1e8 },
    resolve: { alias: [{ find: /^@parikshaa\/brand\/(.*)\.css$/, replacement: `${player}/brand/src/$1.css` }, { find: /^@parikshaa\/brand\/(.*)$/, replacement: `${player}/brand/src/$1.tsx` }, { find: "@parikshaa/core/scene", replacement: `${player}/core/src/scene.ts` }, { find: "@web", replacement: `${player}/web/src` }, { find: /^(@fontsource(?:-variable)?)\//, replacement: `${modules}/$1/` }, { find: /^(react|react-dom|@tanstack)(\/.*)?$/, replacement: `${modules}/$1$2` }] } });
}
const argv = process.argv.slice(2); let lang = "en", only = null, lint = true, draw = true; const dirs = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === "--lang") lang = argv[++i] === "hg" ? "hi-Latn" : "en"; else if (a === "--state") only = argv[++i].split(";").map((x) => x.split(",").map(Number)); else if (a === "--no-lint") lint = false; else if (a === "--no-draw") draw = false; else dirs.push(a.replace(/\/item\.json$/, "")); }
const server = createServer((q, r) => { const f = join(APP, q.url === "/" ? "index.html" : q.url); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" }[extname(f)] ?? "application/octet-stream" }); r.end(readFileSync(f)); });
await new Promise((ok) => server.listen(0, ok));
const browser = await chromium.launch(existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {});
const page = await (await browser.newContext({ viewport: { width: 1500, height: 900 }, reducedMotion: "reduce" })).newPage();
page.on("pageerror", (e) => console.log("PAGE ERROR", e.message));
await page.goto(`http://localhost:${server.address().port}/`); await page.waitForFunction(() => window.ready);
const group = (list) => { const m = new Map(); for (const x of list) { const i = x.indexOf(": "); const k = x.slice(i + 2); (m.get(k) ?? m.set(k, []).get(k)).push(x.slice(0, i)); } return [...m].map(([k, v]) => `${k}  [${v.length} frames: ${v.slice(0, 3).join(", ")}${v.length > 3 ? " …" : ""}]`); };
for (const dir of dirs) {
  const item = JSON.parse(readFileSync(join(dir, "item.json"), "utf8")); const doc = item.visuals?.find((v) => v.kind === "scene")?.data;
  console.log(`\n=== ${item.slug} (${item.level})`); if (!doc) { console.log("NO SCENE"); continue; }
  const out = `/tmp/ml-qa/${item.slug}`; mkdirSync(out, { recursive: true });
  console.log(`controls: ${doc.controls.map((c) => `${c.id}[${c.values.length}]`).join(" ") || "none"}; frames per scene: ${[...new Set(doc.scenes.map((s) => s.frames.length))].join(",")}; ${JSON.stringify(doc).length} bytes`);
  // facts of the data
  const facts = [];
  doc.scenes.forEach((s, i) => s.frames.forEach((f, j) => { const at = `s${i} f${j + 1}`; const put = (w) => facts.push(`${at}: ${w}`);
    if (!f.caption["hi-Latn"]) put("caption has no Hinglish");
    f.panels.forEach((p) => { if (f.panels.length > 1 && !p.title) put("two panels, one has no title");
      if (p.type === "plot") { if (!p.xLabel) put("plot without x name"); if (!p.yLabel) put("plot without y name");
        const [a, b] = p.x, [c, d] = p.y, ex = (b - a) * 1e-3, ey = (d - c) * 1e-3; const bad = (x, y) => x < a - ex || x > b + ex || y < c - ey || y > d + ey;
        p.marks.map((m) => doc.marks[m]).forEach((m) => { const pts = m.type === "words" ? [m.at] : m.points ?? (m.pairs ?? m.boxes).flatMap((q) => [[q[0], q[1]], [q[2], q[3]]]); const n = pts.filter((q) => bad(...q)).length; if (n) put(`${m.type}(${m.tone}): points outside the axes`); if (m.type === "words" && !m.text["hi-Latn"]) put(`words without Hinglish "${m.text.en}"`); }); }
      if (p.type === "bars") p.values.forEach((v) => { if (v < p.range[0] - 1e-9 || v > p.range[1] + 1e-9) put("a bar is outside its range"); }); }); }));
  for (const l of group(facts)) console.log("data:", l);
  const S = doc.scenes.length, all = doc.scenes.flatMap((s, i) => s.frames.map((_, j) => [i, j])); let states;
  if (only) states = only.map(([s, f]) => [s, f - 1]);
  else if (doc.scenes.every((s) => s.frames.length === 1)) states = [[0, 0], [S >> 1, 0], [S - 1, 0]];
  else states = (S === 1 ? [0] : [0, S - 1]).flatMap((s) => { const n = doc.scenes[s].frames.length; return [...new Set([0, n >> 1, n - 1])].map((f) => [s, f]); });
  states = [...new Map(states.map((x) => [x.join(), x])).values()];
  if (draw) for (const [width, cols] of [[720, states.length > 3 ? 3 : 1], [360, 3]]) for (const theme of ["light", "dark"]) {
    await page.evaluate(([d, s, w, t, l, c]) => window.show(d, s, w, t, l, c), [doc, states, width, theme, lang, width === 720 ? (states.length > 1 ? 2 : 1) : cols]); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(80);
    await page.locator("#root > div").screenshot({ path: `${out}/${width}-${theme}${lang === "en" ? "" : "-hg"}.png` }); }
  if (draw) { console.log(`pictures: ${out}/{720,360}-{light,dark}${lang === "en" ? "" : "-hg"}.png`); for (const [s, f] of states) { const c = doc.scenes[s].frames[f]; console.log(`  s${s} f${f + 1}: ${c.caption.en}\n      hg: ${c.caption["hi-Latn"]}`); } }
  if (lint) { for (const l of ["en", "hi-Latn"]) for (const width of [360, 720]) { const found = [];
      for (let i = 0; i < all.length; i += 12) { await page.evaluate(([d, s, w, l2]) => window.show(d, s, w, "light", l2, 3), [doc, all.slice(i, i + 12), width, l]); if (i === 0) await page.evaluate(() => document.fonts.ready); await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r()))); found.push(...await page.evaluate(() => window.lint())); }
      const g = group(found); for (const x of g.slice(0, 14)) console.log(`${width}px ${l}: ${x}`); if (g.length > 14) console.log(`${width}px ${l}: … and ${g.length - 14} more kinds`); } }
}
await browser.close(); server.close();
