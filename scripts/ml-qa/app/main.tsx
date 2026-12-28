// The page draw.mjs opens: the real scene player, many frames side by side, and window.lint(). Built by draw.mjs.
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Scene, sceneAt } from "@parikshaa/brand/scene";
import "@parikshaa/brand/scene.css";
import "@web/styles.css";
import "@web/learn/learn.css";
import "@web/learn/problem-scene.css";
const turn = (doc: any, s: number, f: number) => {
  const picks: number[] = []; let r = s;
  for (const c of [...doc.controls].reverse()) { picks.unshift(r % c.values.length); r = Math.floor(r / c.values.length); }
  const frames = doc.scenes[s].frames;
  return { ...doc, controls: doc.controls.map((c: any, i: number) => ({ ...c, start: picks[i] })), scenes: doc.scenes.map((x: any, i: number) => i === s ? { frames: [frames[f], ...frames.filter((_: any, k: number) => k !== f)] } : x) };
};
let root: any = null;
const w = window as any;
w.show = (doc: any, states: [number, number][], width: number, theme: string, lang: any, cols: number) => {
  document.documentElement.setAttribute("data-theme", theme);
  root?.unmount(); root = createRoot(document.getElementById("root")!);
  flushSync(() => root.render(<div className="ln-app" style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${width}px)`, gap: 12, padding: 10, width: "max-content", height: "auto", gridTemplateRows: "none", gridTemplateAreas: "none", gridAutoRows: "auto", minHeight: 0, alignItems: "start", background: "var(--bg)" }}>
    {states.map(([s, f], i) => <div key={i} style={{ width, minWidth: 0 }} className="qa" data-s={s} data-f={f}>
      <div style={{ font: "12px monospace", padding: 2 }}>scene {s} frame {f + 1}/{doc.scenes[s].frames.length} [{doc.controls.map((c: any, k: number) => `${c.id}=${((v: any) => v.en ?? v)(turn(doc, s, f).controls[k].values[turn(doc, s, f).controls[k].start])}`).join(" ")}]</div>
      <section className="lsc lsc-open"><Scene doc={turn(doc, s, f)} alt="ALT ONLY: DOC REFUSED" lang={lang} /></section></div>)}
  </div>));
};
/** Overlaps, cuts and overflows of what is shown now. */
w.lint = () => {
  const out: string[] = [];
  for (const q of Array.from(document.querySelectorAll<HTMLElement>(".qa"))) {
    const at = `s${q.dataset.s} f${Number(q.dataset.f) + 1}`;
    if (q.querySelector(".sc-alt")) out.push(`${at}: doc refused by the guard`);
    for (const svg of Array.from(q.querySelectorAll<SVGElement>("svg.sc-svg"))) {
      const box = svg.getBoundingClientRect();
      const ts = Array.from(svg.querySelectorAll("text")).map((t) => ({ t: t.textContent!, b: t.getBoundingClientRect(), c: t.getAttribute("class") ?? "tick", k: (t.closest(".sc-node") as any) }));
      for (const a of ts) if (a.t && (a.b.left < box.left - 1.5 || a.b.right > box.right + 1.5 || a.b.top < box.top - 1.5 || a.b.bottom > box.bottom + 1.5)) out.push(`${at}: cut "${a.t}"`);
      ts.forEach((a, i) => ts.slice(i + 1).forEach((b) => {
        const x = Math.min(a.b.right, b.b.right) - Math.max(a.b.left, b.b.left), y = Math.min(a.b.bottom, b.b.bottom) - Math.max(a.b.top, b.b.top);
        if (x > 2 && y > 4 && a.t && b.t) out.push(`${at}: overlap "${a.t}" x "${b.t}"`);
      }));
      const dots = Array.from(svg.querySelectorAll(".sc-dots circle, .sc-dots rect")).map((d) => d.getBoundingClientRect()).filter((d) => d.width > 10);
      for (const a of ts) if (a.c.includes("sc-label")) for (const d of dots) {
        const x = Math.min(a.b.right, d.right) - Math.max(a.b.left, d.left), y = Math.min(a.b.bottom, d.bottom) - Math.max(a.b.top, d.top);
        if (x > 4 && y > 6) { out.push(`${at}: "${a.t}" over a big dot`); break; }
      }
    }
    for (const c of Array.from(q.querySelectorAll<HTMLElement>("td, th"))) if (c.scrollWidth > c.clientWidth + 1) out.push(`${at}: cell text wider than its cell "${c.textContent}"`);
    for (const c of Array.from(q.querySelectorAll<HTMLElement>(".sc-cells, .sc-scroll"))) if (c.scrollWidth > c.clientWidth + 1) out.push(`${at}: scrolls sideways ${c.scrollWidth}>${c.clientWidth}`);
  }
  return out;
};
const st = document.createElement("style"); st.textContent = ".sc-foot{display:none!important}"; document.head.append(st);
w.ready = true;
