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

// ---- the kinds of problems: tabs, and a path whose steps say their names -----------------------------------------------
const tabs = all("[role=tab]");
function open(tab) {
  for (const t of tabs) {
    t.setAttribute("aria-selected", String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).classList.toggle("on", t === tab);
  }
  // Along the row alone: the page stays where it is.
  const row = tab.parentElement;
  row.scrollLeft = Math.min(tab.offsetLeft - row.offsetLeft - 10, Math.max(row.scrollLeft, tab.offsetLeft - row.offsetLeft + tab.offsetWidth - row.clientWidth + 10));
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => open(tab));
  tab.addEventListener("keydown", (event) => {
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    open(next);
    next.focus();
  });
});
for (const step of all("[data-n]")) {
  const say = () => {
    const panel = step.closest(".tkp");
    panel.querySelector(".tkb .on").classList.remove("on");
    step.classList.add("on");
    const label = step.getAttribute("aria-label");
    const at = label.lastIndexOf(", ");
    panel.querySelector(".tks b").textContent = label.slice(0, at);
    panel.querySelector(".tks span").textContent = label.slice(at + 2);
  };
  for (const on of ["click", "mouseenter", "focus"]) step.addEventListener(on, say);
}

// ---- the lab's cell, and the line the AI got wrong -----------------------------------------------------------------------
document.querySelector("[data-run]")?.addEventListener("click", (event) => {
  const [asked, answer] = document.querySelector(".nbo").children;
  asked.hidden = true;
  answer.hidden = false;
  event.currentTarget.disabled = true;
});
/** The code on the page (public-home.ts `AI_CODE`), run for its answer: nothing about it is typed in. */
const hottest = (days) => {
  let best = 0;
  for (const d of days) {
    if (d > best) best = d;
  }
  return best;
};
const LEH = [-9, -4, -12, -7, -6, -11, -8];
const lines = all("[data-bug]");
for (const line of lines)
  line.addEventListener("click", () => {
    const right = line.dataset.bug === "1";
    for (const l of lines) l.className = l === line ? (right ? "yes" : "no") : "";
    const say = document.getElementById("bugsay");
    say.className = `bgo ${right ? "yes" : "no"}`;
    say.textContent = right
      ? `Yes. Leh had ${LEH.join(", ")}. This code answers ${hottest(LEH)}; the hottest day was ${Math.max(...LEH)}. Start from days[0].`
      : "That line is fine. Leh is below zero all week: what does the code start from?";
  });

// ---- what plays once it is in view: Seat Hold's checks, and the sample battle -----------------------------------------------
const battle = document.getElementById("battle");
const seen = (element, run, away) => element !== null && new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : away?.()), { threshold: 0.35 }).observe(element);
const checks = document.querySelector(".ckl");
seen(checks, () => checks.classList.add("seen"));
if (battle !== null && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  /** Seconds in, and the tests each has passed by then. */
  const STEPS = [[0, 0, 0], [3, 4, 0], [6, 4, 6], [9, 9, 6], [12, 9, 11], [15, 14, 11], [18, 14, 13], [21, 18, 13]];
  const sides = [...battle.querySelectorAll(".bts")];
  const [time, said] = battle.querySelector(".btm").children;
  const show = (t) => {
    const [, ...passed] = STEPS.findLast((s) => s[0] <= t);
    sides.forEach((side, i) => {
      side.querySelector("b").textContent = String(passed[i]);
      side.querySelectorAll("i").forEach((test, n) => test.classList.toggle("f", n < passed[i]));
    });
    const left = 900 - t * 26;
    time.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
    said.textContent = passed[0] === 18 ? "You won" : "Two Poles and a Rain Sheet";
  };
  let timer;
  seen(
    battle,
    () => {
      let t = 0;
      show(0);
      clearInterval(timer);
      timer = setInterval(() => (t < 21 ? show(++t) : clearInterval(timer)), 700);
    },
    () => clearInterval(timer),
  );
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
