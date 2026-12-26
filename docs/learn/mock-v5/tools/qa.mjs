// node tools/qa.mjs <folder>: sideways scroll, small touch targets, low contrast (solid backgrounds), console errors.
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
let pw; try { pw = createRequire("/opt/node-tools/node_modules/")("playwright"); } catch { pw = createRequire(import.meta.url)("playwright"); }
const root = resolve(dirname(fileURLToPath(import.meta.url)), ".."); const dir = process.argv[2]; let bad = 0;
const b = await pw.chromium.launch();
for (const w of [1440, 390]) for (const theme of ["light", "dark"]) await Promise.all( [["landing", ""], ["login", ""], ["login", "#signup"], ["today", ""], ["problem", "&state=idle"], ["problem", "&state=wrong"], ["problem", "&state=accepted"], ["admin", ""]].map(async ([f, q]) => {
  const c = await b.newContext({ viewport: { width: w, height: 844 }, reducedMotion: "reduce" }); const p = await c.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("request", (r) => /^https?:/.test(r.url()) && errs.push(`network: ${r.url()}`));
  await p.goto(`${pathToFileURL(`${root}/${dir}/${f}.html`)}?theme=${theme}${q}`); await p.waitForTimeout(200);
  const r = await p.evaluate((phone) => {
    const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const rgb = (s) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#000"; cv.fillStyle = s; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const vis = (e) => { const s = getComputedStyle(e), k = e.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05 && k.width > 1 && k.height > 1 && !e.closest("[hidden],[aria-hidden=true],.sr-only"); };
    const out = []; const de = document.documentElement;
    if (de.scrollWidth > de.clientWidth + 1) out.push(`sideways scroll ${de.scrollWidth}>${de.clientWidth}`);
    if (phone) for (const e of document.querySelectorAll("a,button,input,select,summary,[role=tab]")) if (vis(e) && !e.closest("p,li>span")) { const k = e.getBoundingClientRect(); if (k.height < 43.5 || k.width < 43.5) out.push(`touch ${Math.round(k.width)}x${Math.round(k.height)} "${(e.innerText || e.getAttribute("aria-label") || e.name || "").trim().slice(0, 30)}"`); }
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const seen = new Set();
    while (tw.nextNode()) { const e = tw.currentNode.parentElement; if (!tw.currentNode.data.trim() || seen.has(e) || !vis(e) || e.closest("svg,script,style")) continue; seen.add(e);
      const s = getComputedStyle(e); let bg = null; for (let n = e; n; n = n.parentElement) { const g = rgb(getComputedStyle(n).backgroundColor); if (g[3] > 0.98) { bg = g; break; } } bg ??= [255, 255, 255];
      const fg = rgb(s.color); const a = lum(fg), z = lum(bg); const cr = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05); const big = parseFloat(s.fontSize) >= 24;
      if (cr < (big ? 3 : 4.5)) out.push(`contrast ${cr.toFixed(2)} "${tw.currentNode.data.trim().slice(0, 30)}"`); }
    return [...new Set(out)].slice(0, 12);
  }, w === 390);
  const all = [...errs, ...r]; bad += all.length; if (all.length) console.log(`${f}${q} ${w} ${theme}\n  - ${all.join("\n  - ")}`);
  await c.close();
}));
await b.close(); console.log(bad ? `${bad} problems` : "clean"); process.exit(bad ? 1 : 0);
