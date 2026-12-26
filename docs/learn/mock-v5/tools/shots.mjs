// node tools/shots.mjs <folder> [outDir] [scale]: every page of a direction at 1440 and 390, main and other theme.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const require = createRequire("/opt/node-tools/node_modules/");
let pw; try { pw = require("playwright"); } catch { pw = createRequire(import.meta.url)("playwright"); }
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2]; const out = resolve(process.argv[3] ?? `/tmp/shots/${dir}`); const scale = Number(process.argv[4] ?? 1);
mkdirSync(out, { recursive: true });
const PAGES = [["landing", ""], ["login", ""], ["login-signup", "#signup"], ["today", ""], ["problem-wrong", "state=wrong"], ["problem-accepted", "state=accepted"], ["admin", ""]];
const b = await pw.chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) for (const theme of ["light", "dark"]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, reducedMotion: "reduce" });
  await Promise.all(PAGES.map(async ([name, q]) => {
    const p = await c.newPage(); const file = name.split("-")[0] + ".html";
    const hash = q.startsWith("#") ? q : ""; const query = q && !hash ? `&${q}` : "";
    await p.goto(`${pathToFileURL(`${root}/${dir}/${file}`)}?theme=${theme}${query}${hash}`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${out}/${name}-${w}-${theme}.png`, fullPage: name === "landing" || w === 390 });
    await p.close();
  }));
  await c.close();
}
await b.close(); console.log("shots in", out);
