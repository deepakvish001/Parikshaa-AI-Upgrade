// Checks every screen of the built mock for sideways overflow, console errors and empty pages; on phone widths also
// that no pane-head tab is cut off or sits under a control beside it (the EN | HG switch, the hide button), which
// page overflow alone misses. Then that a dialog opened by the mock (picture enlarge, dry-run expand) has focus.
// [ROLE=finance] [ROUTES=file] [VAR="state=error"] node qa.mjs [w=1440] [theme=light] [lang=en]
import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const [w = "1440", theme = "light", lang = "en"] = process.argv.slice(2);
const routes = (process.env.ROUTES ? readFileSync(process.env.ROUTES, "utf8") : [...readFileSync("src/screens/registry.ts", "utf8").matchAll(/s\(\{ id: "([a-z0-9-]+)"/g)].map((m) => m[1]).join(","))
  .trim()
  .split(",");
const file = resolve("dist/preview.html");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const ctx = await b.newContext({ viewport: { width: +w, height: +w < 600 ? 844 : 900 }, colorScheme: theme });
await ctx.addInitScript(([th, lg, rl, vr]) => { localStorage.setItem("pk4-theme", th); localStorage.setItem("pk3-lang", lg); localStorage.setItem("pk-mock-shots", "1"); if (rl) localStorage.setItem("pk3-role", rl); for (const kv of vr.split(",").filter(Boolean)) localStorage.setItem(`pk43-v-${kv.split("=")[0]}`, kv.split("=")[1]); }, [theme, lang, process.env.ROLE || "", process.env.VAR || ""]);
const p = await ctx.newPage();
let errs = [];
p.on("pageerror", (e) => errs.push(String(e)));
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
let bad = 0;
for (const r of routes) {
  errs = [];
  await p.goto(`file://${file}#${r}`); await p.waitForTimeout(700);
  const res = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, soon: !!document.querySelector(".soon-page, [data-soon]"), h: document.body.innerText.length }));
  const ov = res.sw - +w;
  // A tab's visible part (clipped to its scrolling tab bar) must be whole and must not meet a head control.
  const tabs = +w < 600 ? await p.evaluate(() => {
    const out = [];
    const shown = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden" ? r : null; };
    for (const head of document.querySelectorAll(".pane-h")) {
      if (!shown(head)) continue;
      const ctrls = [...head.querySelectorAll(".pane-tl, .pane-x")].map(shown).filter(Boolean);
      for (const tab of head.querySelectorAll("[role=tab]")) {
        const r = tab.getBoundingClientRect();
        const bar = (tab.closest(".tabs") ?? head).getBoundingClientRect();
        const name = tab.textContent.trim().slice(0, 16);
        if (r.left < bar.left - 1 || r.right > bar.right + 1) out.push(`TAB CUT "${name}"`);
        const l = Math.max(r.left, bar.left), rr = Math.min(r.right, bar.right);
        if (ctrls.some((c) => l < c.right - 1 && rr > c.left + 1 && r.top < c.bottom && r.bottom > c.top)) out.push(`TAB UNDER CONTROL "${name}"`);
      }
    }
    return out;
  }) : [];
  if (ov > 0 || errs.length || res.h < 40 || tabs.length) { bad++; console.log(r, ov > 0 ? `OVERFLOW ${ov}` : "", errs.join(" | ").slice(0, 300), res.h < 40 ? "EMPTY" : "", tabs.join("; ")); }
}
// Dialogs the mock opens on load must hold focus (DESIGN-SYSTEM §8a: focus inside, Escape closes, focus back).
for (const [route, vr] of [["lesson", "fig=open"], ["editorial", "dryx=open"]]) {
  const c2 = await b.newContext({ viewport: { width: +w, height: +w < 600 ? 844 : 900 }, colorScheme: theme });
  await c2.addInitScript(([th, lg, v]) => { localStorage.setItem("pk4-theme", th); localStorage.setItem("pk3-lang", lg); localStorage.setItem("pk-mock-shots", "1"); localStorage.setItem(`pk43-v-${v.split("=")[0]}`, v.split("=")[1]); }, [theme, lang, vr]);
  const p2 = await c2.newPage();
  await p2.goto(`file://${file}#${route}`); await p2.waitForTimeout(500);
  const inside = await p2.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));
  if (!inside) { bad++; console.log(`${route} (${vr}): FOCUS NOT IN DIALOG`); }
  await c2.close();
}
console.log(`${w} ${theme} ${lang}: ${routes.length} routes + 2 dialogs, ${bad} with issues`);
await b.close();
