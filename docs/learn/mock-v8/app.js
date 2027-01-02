// Kaunsa page, aur jo cheezein chalti hain. Bindu ki animation product ki dots.js hi chalati hai, bina badle.
import { start } from "./dots.js";
const root = document.documentElement, view = document.getElementById("view");
const $ = (q) => view.querySelector(q), all = (q) => [...view.querySelectorAll(q)];
const still = matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "parikshaa.learn.theme";
const light = () => root.dataset.theme === "light";
try { root.dataset.theme = localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch { root.dataset.theme = "dark"; }
let dots = [], timers = [], watch = null, mail = "you@college.edu";

const mark = () => { const on = dots.some((d) => d.playing); for (const b of all("[data-pause]")) { b.classList.toggle("stopped", !on); b.setAttribute("aria-label", on ? "Pause the animation" : "Play the animation"); } };
function drawDots() {
  for (const c of all("canvas[data-dots]")) {
    const shapes = c.dataset.dots.split(" ");
    const d = start(c, { shapes, place: c.dataset.place, light: light(), onShape: shapes.length === 1 ? undefined : (n) => all("[data-shape]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shape === n))) });
    if (d === null) c.hidden = true; else dots.push(d);
  }
  if (dots.length === 0) for (const b of all("[data-pause], .cpw")) b.hidden = true;
  mark();
}

// ---- home ---------------------------------------------------------------------------------------------------------------
const free = (v, d) => (v === "off" && d >= 3 && d <= 5) || (v === "exam" && d >= 7 && d <= 11);
const room = (v, d) => (free(v, d) ? 0 : d % 7 > 4 ? (v === "more" ? 4 : 2) : 1);
function move(v) {
  let d = 0, n = 0, last = 0;
  all("#shg .k").forEach((k, i) => { while (n >= room(v, d)) { d++; n = 0; } k.style.cssText = `left:calc(${d}*100%/21 + var(--p));bottom:calc(${n}*var(--u));transition-delay:${i * 14}ms`; n++; last = d; });
  all("#shg .c").forEach((c, i) => c.classList.toggle("x", free(v, i)));
  $("#lastmark").style.left = `calc(${last + 0.5}*100%/21)`;
  $("#lastday").innerHTML = `Last day: <b>day ${last + 1}</b>`;
  all("[data-move]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.move === v)));
}
function tab(b, focus) {
  all("[role=tab]").forEach((t) => { const on = t === b; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; $(`#${t.getAttribute("aria-controls")}`).hidden = !on; });
  if (focus) b.focus();
  b.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function stage(b) { const p = b.closest(".tkp"), [n, c] = b.dataset.stage.split("|"); p.querySelectorAll(".on").forEach((x) => x.classList.remove("on")); b.classList.add("on"); p.querySelector(".tks b").textContent = n; p.querySelector(".tks span").textContent = `${c} problems`; }

// AI wala code: dono roop sach me chalte hain, jawab likha hua nahi
const aiHottest = (days) => { let best = 0; for (const d of days) if (d > best) best = d; return best; };
const LEH = [-9, -4, -12, -7, -6, -11, -8];
function bug(b) {
  const say = $("#bugsay"), right = b.dataset.bug === "1";
  all("[data-bug]").forEach((x) => x.classList.remove("no", "yes"));
  b.classList.add(right ? "yes" : "no");
  say.className = `bgo ${right ? "ok1" : "bad"}`;
  say.textContent = right ? `Yes. Leh had ${LEH.join(", ")}. This code answers ${aiHottest(LEH)}; the hottest day was ${Math.max(...LEH)}. Start from days[0].` : "That line is fine. Leh is below zero all week: what does the code start from?";
}

// Battle ka namoona: kaun kab kitne test paas karta hai
const STEPS = [[0, 0, 0], [3, 4, 0], [6, 4, 6], [9, 9, 6], [12, 9, 11], [15, 14, 11], [18, 14, 13], [21, 18, 13]];
function battle(t) {
  const now = STEPS.filter((s) => s[0] <= t).at(-1), left = 900 - Math.round(t * 26);
  [["#bt-a", now[1], ".you"], ["#bt-b", now[2], ".opp"]].forEach(([id, n, side]) => { $(id).textContent = n; $(`.bt ${side}`).querySelectorAll("i").forEach((x, i) => x.classList.toggle("f", i < n)); });
  $("#bt-t").textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  $("#bt-s").textContent = now[1] === 18 ? "You won. 18 of 18 tests." : "Two Poles and a Rain Sheet";
}
function home() {
  move("none");
  let t = 21;
  battle(still.matches ? 21 : 0);
  watch = new IntersectionObserver((es) => { for (const e of es) {
    if (e.target.matches(".ckl")) { if (e.isIntersecting) e.target.classList.add("go"); }
    else if (e.isIntersecting && !still.matches && timers.length === 0) { t = 0; timers.push(setInterval(() => { t = t >= 27 ? 0 : t + 1; battle(Math.min(t, 21)); }, 700)); }
    else if (!e.isIntersecting) { timers.forEach(clearInterval); timers = []; }
  } }, { threshold: 0.35 });
  watch.observe($(".ckl")); watch.observe($(".bt"));
}

// ---- sign in, sign up -----------------------------------------------------------------------------------------------------
const bad = (id, text) => { const e = $(`#${id}-e`), i = $(`#${id}`); e.textContent = text; e.hidden = text === ""; i.setAttribute("aria-invalid", String(text !== "")); if (text) i.setAttribute("aria-errormessage", `${id}-e`); return text !== ""; };
const alertBox = (html) => { const a = $(".al"); a.innerHTML = html; a.hidden = html === ""; };
const STATES = {
  wrong: () => alertBox('That email and password do not match an account here. <a href="#forgot">Reset the password</a>'),
  many: () => alertBox("Too many tries. Wait a few minutes, then try again."),
  taken: () => alertBox('There is already an account with this email. <a href="#login">Sign in</a>'),
};
function submit(form) {
  const id = form.dataset.auth, val = (k) => $(`#${k}`)?.value.trim() ?? "", wrong = [];
  alertBox("");
  if (id === "signup" && bad("name", val("name") === "" ? "Write your name." : "")) wrong.push("name");
  if (bad("email", /^\S+@\S+\.\S+$/.test(val("email")) ? "" : "Write your email, like you@college.edu.")) wrong.push("email");
  if (id === "login" && bad("password", $("#password").value === "" ? "Write your password." : "")) wrong.push("password");
  if (id === "signup" && bad("password", $("#password").value.length < 12 ? "Use 12 characters or more." : "")) wrong.push("password");
  if (id === "signup" && bad("adult", $("#adult").checked ? "" : "Tick “I am 18 or older” to make an account here.")) wrong.push("adult");
  if (wrong.length > 0) return $(`#${wrong[0]}`).focus();
  mail = val("email");
  if (id === "signup") location.hash = "verify";
  else if (id === "forgot") { $("#sent").textContent = `If ${mail} has an account, a link is on its way. It works once.`; $("#sent").hidden = false; }
  else STATES.wrong();
}
function strength(v) { const n = v.length === 0 ? 0 : v.length < 8 ? 1 : v.length < 12 ? 2 : v.length < 18 ? 3 : 4; all(".bars i").forEach((b, i) => b.classList.toggle("f", i < n)); $("#st-t").textContent = n === 0 ? "12 characters or more. A short sentence is easy to remember." : n < 3 ? `${12 - v.length} more to go.` : n === 3 ? "Good." : "Strong."; }

// ---- page badalna ----------------------------------------------------------------------------------------------------------
const PAGES = ["home", "login", "signup", "verify", "forgot"];
let last = null;
function show() {
  const h = location.hash.slice(1), id = PAGES.includes(h) ? h : document.getElementById(h) && last === "home" ? null : "home";
  if (id === null) return; // home ke andar ka link
  dots.forEach((d) => d.stop()); dots = []; timers.forEach(clearInterval); timers = []; watch?.disconnect();
  view.innerHTML = id === "home" ? window.Home() : window.Auth(id);
  document.title = { home: "Parikshaa home and sign in", login: "Sign in | Parikshaa", signup: "Make an account | Parikshaa", verify: "Check your email | Parikshaa", forgot: "Reset your password | Parikshaa" }[id];
  scrollTo(0, 0);
  if (id === "home") home();
  if (id === "verify") $("#to-mail").textContent = mail;
  if (last !== null) $("#main").focus({ preventScroll: true });
  last = id;
  setTimeout(drawDots, 60);
}
addEventListener("hashchange", show);

view.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b === null) return;
  const d = b.dataset;
  if ("themeButton" in d) { root.dataset.theme = light() ? "dark" : "light"; try { localStorage.setItem(KEY, root.dataset.theme); } catch { /* bina yaad ke */ } dots.forEach((x) => x.theme(light())); }
  else if ("pause" in d) { const on = !dots.some((x) => x.playing); dots.forEach((x) => x.play(on)); mark(); }
  else if (d.shape) dots.find((x) => x.shapes.length > 1)?.pick(all("[data-shape]").indexOf(b));
  else if (b.getAttribute("role") === "tab") tab(b, false);
  else if (d.stage) stage(b);
  else if (d.move) move(d.move);
  else if (d.goal) { $("#say").value = d.goal; $("#say").focus(); }
  else if ("run" in d) { $("#lab-in").hidden = true; $("#lab-out").hidden = false; b.disabled = true; }
  else if (d.bug) bug(b);
  else if (d.eye) { const i = $(`#${d.eye}`), on = i.type === "password"; i.type = on ? "text" : "password"; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Hide the password" : "Show the password"); }
  else if ("google" in d) alertBox("Google sign in opens here. It is not part of this preview.");
  else if ("again" in d) { b.textContent = "Sent again"; b.disabled = true; }
  else if (d.state) STATES[d.state]();
});
view.addEventListener("mouseover", (e) => { const b = e.target.closest("[data-stage]"); if (b) stage(b); });
view.addEventListener("focusin", (e) => { const b = e.target.closest("[data-stage]"); if (b) stage(b); });
view.addEventListener("keydown", (e) => { const t = e.target.closest("[role=tab]"); if (!t) return; const l = all("[role=tab]"), i = l.indexOf(t), n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: l.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); tab(l[(n + l.length) % l.length], true); });
view.addEventListener("input", (e) => { if (e.target.id === "password" && $(".bars")) strength(e.target.value); });
view.addEventListener("submit", (e) => { e.preventDefault(); if (e.target.id === "goal") location.hash = "signup"; else submit(e.target); });
show();
