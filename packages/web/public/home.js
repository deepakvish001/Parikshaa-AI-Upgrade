/**
 * What moves on the server's pages (packages/api/src/public-html.ts): the dots (dots.js), light and dark, the plan that lays
 * itself out again, the countdown. The page is whole without it; everything here changes what is already drawn.
 */
import { start } from "./dots.js";

const root = document.documentElement;
const all = (selector) => [...document.querySelectorAll(selector)];
const isLight = () => root.dataset.theme === "light";

// ---- the dots -------------------------------------------------------------------------------------------------------
const shapeButtons = all("[data-shape]");
const dots = [];
/** When the page has settled: its words come first. */
const later = window.requestIdleCallback ?? ((run) => setTimeout(run, 200));
later(() => {
  for (const canvas of all("canvas[data-dots]")) {
    const shapes = canvas.dataset.dots.split(" ");
    const onShape = shapes.length === 1 ? undefined : (name) => shapeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shape === name)));
    const drawn = start(canvas, { shapes, place: canvas.dataset.place, light: isLight(), onShape });
    if (drawn === null) canvas.hidden = true;
    else dots.push(drawn);
  }
  // Nothing to pause or to pick where the browser cannot draw them.
  if (dots.length === 0) for (const b of all("[data-pause], .cpw")) b.hidden = true;
  mark();
});
function mark() {
  const on = dots.some((d) => d.playing);
  for (const b of all("[data-pause]")) {
    b.classList.toggle("stopped", !on);
    b.setAttribute("aria-label", on ? "Pause the animation" : "Play the animation");
  }
}
for (const b of all("[data-pause]"))
  b.addEventListener("click", () => {
    const on = !dots.some((d) => d.playing);
    for (const d of dots) d.play(on);
    mark();
  });
shapeButtons.forEach((b, i) => b.addEventListener("click", () => dots.find((d) => d.shapes.length > 1)?.pick(i)));

// ---- light and dark ---------------------------------------------------------------------------------------------------
for (const b of all("[data-theme-button]"))
  b.addEventListener("click", () => {
    const next = isLight() ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("parikshaa.learn.theme", next);
    } catch {
      // For this page only.
    }
    for (const d of dots) d.theme(isLight());
  });

// ---- the plan that moves (the same sum as public-home.ts `laidOut`) ------------------------------------------------------
const plan = document.getElementById("shg");
if (plan !== null) {
  const DAYS = 21;
  const free = (move, day) => (move === "off" && day >= 3 && day <= 5) || (move === "exam" && day >= 7 && day <= 11);
  const room = (move, day) => (free(move, day) ? 0 : day % 7 > 4 ? (move === "more" ? 4 : 2) : 1);
  const buttons = all("[data-move]");
  for (const b of buttons)
    b.addEventListener("click", () => {
      const move = b.dataset.move;
      let day = 0;
      let n = 0;
      plan.querySelectorAll(".k").forEach((task, i) => {
        while (n >= room(move, day)) {
          day++;
          n = 0;
        }
        task.style.left = `calc(${day}*100%/${DAYS} + var(--p))`;
        task.style.bottom = `calc(${n}*var(--u))`;
        task.style.transitionDelay = `${i * 14}ms`;
        n++;
      });
      plan.querySelectorAll(".c").forEach((column, d) => column.classList.toggle("x", free(move, d)));
      document.getElementById("lastmark").style.left = `calc(${day + 0.5}*100%/${DAYS})`;
      document.querySelector("#lastday b").textContent = `day ${day + 1}`;
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === b));
    });
}

// ---- the countdown ----------------------------------------------------------------------------------------------------
const clock = document.getElementById("cdn");
if (clock !== null) {
  const at = Date.parse(clock.dataset.at);
  const cells = [...clock.querySelectorAll("b")];
  const tick = () => {
    const s = Math.max(0, Math.floor((at - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((n, i) => {
      const text = String(n).padStart(2, "0");
      if (cells[i].textContent !== text) cells[i].textContent = text;
    });
  };
  tick();
  setInterval(tick, 1000);
}
