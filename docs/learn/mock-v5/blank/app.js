// Fill in the Blank: one move everywhere, fill(). A value slides up into its blank.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const root = document.documentElement;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function fill(el, text, ms = 200) {
  el.classList.toggle("empty", text === "");
  if (still || !text) { el.textContent = text; return; }
  el.innerHTML = text.split(" ").map((w) => `<span class="w"><i>${esc(w)}</i></span>`).join(" ");
  const run = $$("i", el).map((i) => i.animate([{ transform: "translateY(.9em)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
  Promise.all(run.map((a) => a.finished)).then(() => { if (el.textContent === text) el.textContent = text; }).catch(() => {});
}
const press = (el, fn) => { el.addEventListener("click", fn); el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); } }); };

// links keep the chosen theme; places outside the sample say so
const keep = (h) => { const t = root.dataset.pinned; if (!t || !/\.html/.test(h)) return h; const u = new URL(h, location.href); u.searchParams.set("theme", t); return u.href; };
let noteT;
function note(text, undo) {
  let n = $(".note"); if (!n) { n = document.body.appendChild(document.createElement("div")); n.className = "note"; n.setAttribute("role", "status"); }
  n.hidden = false; n.textContent = text; clearTimeout(noteT); noteT = setTimeout(() => (n.hidden = true), undo ? 7000 : 2600);
  if (undo) { const b = n.appendChild(document.createElement("button")); b.type = "button"; b.className = "txt"; b.textContent = "Undo"; b.onclick = () => { n.hidden = true; undo(); }; }
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a"); if (!a) return;
  if (a.dataset.soon !== undefined) { e.preventDefault(); $(".go")?.close(); return note(`${a.dataset.soon || a.textContent.trim()} is not part of this sample.`); }
  if (a.getAttribute("href")?.includes(".html")) a.href = keep(a.getAttribute("href"));
});

// search: a blank too
const PLACES = [["Two poles and a rain sheet", "problem.html?state=idle", "Problem, Medium"], ["Valid brackets", "", "Problem, Easy"], ["Stack: the LIFO idea", "", "Lesson"], ["Revise: two pointers", "", "Revision"], ["Weekly Round 13", "", "Contest"], ["Today", "today.html", "Page"], ["My plan", "", "Page"], ["Revision", "", "Page"], ["Companies", "", "Page"], ["Console home", "admin.html", "Staff"]];
function search(input, box, all) {
  const draw = () => {
    const q = input.value.trim().toLowerCase(); box.hidden = !q && !all; if (box.hidden) return;
    const hit = PLACES.filter((p) => p[0].toLowerCase().includes(q)).slice(0, 6);
    box.innerHTML = hit.length ? `<ul>${hit.map(([t, h, k]) => `<li><a href="${h || "#"}"${h ? "" : ` data-soon="${t}"`}><span>${t}</span><span>${k}</span></a></li>`).join("")}</ul>` : `<p>Nothing found for ${esc(input.value.trim())}. Try a problem or a topic.</p>`;
  };
  if (all) draw(); input.addEventListener("input", draw); input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; draw(); } if (e.key === "Enter") { e.preventDefault(); $("a", box)?.click(); } });
}
if ($(".find")) search($(".find input"), $(".find .hits"));

// one full-screen sheet, three uses: the menu (phone), search (phone), and what is under More
const nav = $(".top nav");
if (nav) {
  const d = document.body.appendChild(document.createElement("dialog")), staff = $(".adm"), word = (text, href, on, m, t = esc(text), h = esc(href)) => `<a href="${h}"${m ? " data-more" : h === "#" ? ` data-soon="${t}"` : ""}${on ? ' aria-current="page"><span class="b">' + t + "</span>" : `>${t}`}</a>`;
  d.className = "go";
  d.innerHTML = `<div class="top"><span data-h></span><button class="txt" data-x type="button">Close</button></div><div class="words" data-in="go">${$$(".top nav a, .top a.wide").map((a) => word(a.textContent.trim(), a.getAttribute("href"), a.hasAttribute("aria-current"), a.id === "more")).join("")}</div>
    <div class="words" data-in="more">${(staff ? [["Learner view", "today.html"], ["Sign out", "login.html"]] : [["My plan", "#"], ["Revision", "#"], ["Companies", "#"]]).map(([t, h]) => word(t, h)).join("")}</div>
    <div class="find2" data-in="find"><input id="q2" type="search" placeholder=" " autocomplete="off" aria-label="Search"></div><div data-in="find"><div class="hits"></div></div><p class="foot" data-in="go more"><button class="txt" data-t type="button"></button></p>`;
  const t = $("[data-t]", d), name = () => (t.textContent = root.dataset.theme === "dark" ? "Use light colours" : "Use dark colours"); name();
  const open = (m) => { $("[data-h]", d).textContent = { go: "Go to", more: "More", find: "Search" }[m]; d.setAttribute("aria-label", $("[data-h]", d).textContent); $$("[data-in]", d).forEach((e) => (e.hidden = !e.dataset.in.includes(m))); d.open || d.showModal(); d.scrollTop = 0; if (m === "find") $("#q2", d).focus(); };
  t.onclick = () => { root.dataset.theme = root.dataset.pinned = root.dataset.theme === "dark" ? "light" : "dark"; name(); };
  $("[data-x]", d).onclick = () => d.close(); search($("#q2", d), $(".hits", d), true);
  $$(".goto").forEach((b) => (b.onclick = () => open("go"))); $$(".find-btn").forEach((b) => (b.onclick = () => open("find")));
  [$("#more"), $("[data-more]", d)].forEach((a) => a?.addEventListener("click", (e) => { e.preventDefault(); open("more"); }));
}

// landing: substitution
const run = $(".run");
if (run) {
  const A = [2, 5, 7, 11, 14, 18, 23], S = [[0, 6, "too big", "so r moves left"], [0, 5, "too small", "so l moves right"], [1, 5, "too big", "so r moves left"], [1, 4, "too small", "so l moves right"], [2, 4, "found", ""]];
  const line = $(".sum"), [x, y, z] = $$(".cell", line), cmp = $(".cmp", line), cells = $$(".arr .cell"), told = $(".told .say2"), ctl = $(".told button"); let turn = 0, on = false;
  const put = (c, v, cap) => { const e = $(".v", c); if (e.textContent !== v) { e.innerHTML = `<i>${v}</i>`; if (!still) e.firstChild.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, easing: "cubic-bezier(.2,.7,.2,1)" }); } $("small", c).textContent = cap; };
  const mark = (l, r) => cells.forEach((c, i) => { c.className = "cell" + (i === l || i === r ? " on" : i < l || i > r ? " out" : ""); $("small", c).innerHTML = i === l || i === r ? `<b>${i === l ? "l" : "r"}=${i}</b>` : i; });
  const wait = (ms) => new Promise((k) => setTimeout(k, ms));
  async function play() {
    const me = ++turn; on = true; ctl.textContent = "Skip to the end";
    for (const [k, [l, r, , move]] of S.entries()) {
      const s = A[l] + A[r], beat = k ? 450 : 800;
      line.classList.remove("added"); $(".v", z).textContent = ""; mark(l, r); put(x, `a[${l}]`, "a[l]"); put(y, `a[${r}]`, "a[r]"); told.textContent = `Check ${k + 1} of 5: l = ${l}, r = ${r}.`;
      await wait(beat); if (me !== turn) return;
      put(x, `${A[l]}`, `a[${l}]`); put(y, `${A[r]}`, `a[${r}]`);
      await wait(beat); if (me !== turn) return;
      if (k === 4) break;
      put(z, `${s}`, `${A[l]} + ${A[r]}`); cmp.textContent = `${s > 21 ? ">" : "<"} 21`; line.classList.add("added"); told.textContent = `${s} is ${S[k][2]}, ${move}.`;
      await wait(k ? 900 : 1300); if (me !== turn) return;
    }
    end();
  }
  const end = () => { turn++; on = false; mark(2, 4); put(x, "7", "a[2]"); put(y, "14", "a[4]"); put(z, "21", "7 + 14"); cmp.textContent = "found"; line.classList.add("added"); told.innerHTML = `7 + 14 = <span class="b">21</span>. Done in 5 checks, not 21.`; ctl.textContent = "Replay"; };
  ctl.onclick = () => (on ? end() : play());
  still ? end() : document.fonts.ready.then(play);
}

// login
const log = $(".log");
if (log) {
  const COPY = { in: ["Your plan is waiting.", "Sign in to pick up where you left off.", "Sign in"], up: ["Make your account.", "Under a minute, then six questions and your plan.", "Make my account"] };
  const say = { name: "Write your name here.", email: "Write your email here.", pass: "Write your password here." };
  const hint = (id, bad) => { const h = $(`#${id}-h`); h.textContent = bad || (id === "pass" && log.dataset.mode === "up" ? "12 characters or more. A short sentence is easy to remember." : ""); h.classList.toggle("bad", !!bad); $(`#${id}`).setAttribute("aria-invalid", !!bad); };
  const mode = () => {
    const m = location.hash === "#signup" ? "up" : "in"; log.dataset.mode = m; const [a, b, c] = COPY[m];
    $("h1").textContent = a; $("h1+p").textContent = b; $(".send .btn").textContent = c; document.title = `${c} | Parikshaa Learn`;
    $$("[data-only]").forEach((e) => (e.hidden = e.dataset.only !== m));
    $$(".sw a").forEach((e) => { const on = e.hash === (m === "up" ? "#signup" : "#signin"); on ? e.setAttribute("aria-current", "page") : e.removeAttribute("aria-current"); $("span", e).className = on ? "b" : ""; });
    $("#pass").autocomplete = m === "up" ? "new-password" : "current-password"; ["name", "email", "pass"].forEach((i) => hint(i));
  };
  addEventListener("hashchange", mode); mode();
  if (matchMedia("(min-width:1100px)").matches) $(log.dataset.mode === "up" ? "#name" : "#email").focus({ preventScroll: true });
  $$(".ask input").forEach((i) => i.addEventListener("input", () => { i.parentElement.classList.toggle("has", !!i.value); hint(i.id); }));
  $("#show").onclick = (e) => { const p = $("#pass"), on = p.type === "password"; p.type = on ? "text" : "password"; e.target.textContent = on ? "Hide" : "Show"; e.target.setAttribute("aria-pressed", on); };
  $("form").onsubmit = (e) => {
    e.preventDefault(); let first;
    for (const id of ["name", "email", "pass"]) { const i = $(`#${id}`); if (i.closest("[hidden]")) continue; const v = i.value.trim();
      const bad = !v ? say[id] : id === "email" && !/^\S+@\S+\.\S+$/.test(v) ? "This does not look like an email. Check the part after @." : id === "pass" && log.dataset.mode === "up" && v.length < 12 ? `12 characters or more. This has ${v.length}.` : "";
      hint(id, bad); if (bad) first ??= i; }
    first ? first.focus() : (location.href = keep("today.html"));
  };
}

// today: two values hold the whole page, the task in the sentence and the tasks done
const plan = $(".plan");
if (plan) {
  const T = [
    { t: "Revise: two pointers", v: "revise", s: "two pointers", m: 15, p: "Revision. 6 revision cards are due." },
    { t: "Update my resume", v: "update", s: "my resume", m: 25, p: "Your own task. You added it to today." },
    { t: "Two poles and a rain sheet", s: "Two\u00a0poles and a\u00a0rain\u00a0sheet", v: "fix", m: 30, h: "problem.html?state=wrong", gain: true, p: $("#why").innerHTML },
    { t: "Valid brackets", v: "solve", m: 35, p: `Problem, <span class="lv" aria-hidden="true"><i class="on"></i><i></i><i></i></span>Easy.` }];
  let now = T[2], lock = false; const time = $("#time"), task = $("#task"), pick = $(".pick"), go = $("#start"), change = $("#change"), li = (x) => $$(".day li").find((l) => $(".t", l).textContent === x.t);
  const open = (on) => { pick.hidden = !on; [time, task, change].forEach((b) => b.setAttribute("aria-expanded", on)); if (on) { draw(); ($("[aria-pressed=true]", pick) ?? $("button", pick)).focus(); } };
  const draw = () => { pick.innerHTML = ""; for (const x of T.filter((x) => !x.done)) { const b = pick.appendChild(document.createElement("button")); b.type = "button"; b.setAttribute("aria-pressed", x === now); b.innerHTML = `<span>${x.m} min</span><span>${x.t}</span>`; b.onclick = () => { set(x); open(false); task.focus(); }; } };
  const rows = () => T.forEach((x) => { const f = $(".f", li(x)), w = x.done ? "Done" : x === now ? "Now" : ""; if (f.textContent !== w) x.done ? fill(f, w, 220) : (f.textContent = w); f.classList.toggle("empty", !x.done); });
  const set = (x) => { now = x; fill(time, `${x.m} min`); fill(task, x.s ?? x.t); $("#verb").textContent = x.v; $("#why").innerHTML = x.p; $("#gain").style.visibility = x.gain ? "" : "hidden"; x.h ? (go.href = x.h, delete go.dataset.soon) : (go.href = "#", (go.dataset.soon = x.t)); rows(); };
  const tally = () => { const rest = T.filter((x) => !x.done), n = 5 - rest.length; fill($("#count"), `${n}`, 220); $("#keep").firstChild.textContent = n > 1 ? "That keeps " : "One more keeps "; $("#left").textContent = rest.length ? `${rest.length} left, about ${rest.reduce((a, x) => a + x.m, 0)} min` : "Nothing left today";
    $("#ask").hidden = !rest.length; $("#over").hidden = !!rest.length; $(".start").hidden = $("#gain").hidden = !rest.length; return rest; };
  [time, task, change].forEach((b) => press(b, () => open(pick.hidden)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !pick.hidden) { open(false); task.focus(); } });
  document.addEventListener("click", (e) => { if (!pick.hidden && !plan.contains(e.target) && e.target !== change) open(false); });
  $("#done").onclick = () => {
    if (lock) return; lock = true; setTimeout(() => (lock = false), 600);
    const x = now; x.done = true; open(false); rows(); const rest = tally();
    if (rest.length) setTimeout(() => set(rest.find((r) => r.m >= x.m) ?? rest[0]), still ? 0 : 260);
    note(`${x.t} is marked done.`, () => { x.done = false; tally(); set(x); $("#done").focus(); });
  };
}

// problem
const prob = $(".prob");
if (prob) {
  const src = $("#src"), pre = $(".ed pre"), KW = /\b(import|for|in|while|if|else|print)\b/g;
  const BAD = src.dataset.code, GOOD = BAD.replace("h[l] > h[r]", "h[l] < h[r]");
  const paint = () => { pre.innerHTML = src.value.split("\n").map((l) => `<span>${esc(l).replace(KW, "<b>$1</b>")}</span>`).join("\n") + "\n"; };
  const line = $(".verdict .say"), why = $(".verdict .more"), b = (t, id = "") => `<span class="b${t ? "" : " empty"}"${id}>${t}</span>`;
  const ask = (got) => `Test 1: expected ${b("24")}, <span class="nw">you gave ${b(got, ' data-v')}.</span>`;
  const IN = `<span class="mono">6 / 3 8 1 2 8 4</span>`, next = $("#next"), sub = $("#submit"), run = $("#run");
  const SAY = {
    idle: [ask(""), `Input ${IN}. Run your code and the blank fills.`],
    ran: [ask("24"), "Sample 1 matches. Submit to run every test."],
    wrong: [ask("15"), `Wrong answer on sample 1. Input ${IN}. The tests after it were not run.`],
    accepted: [`${b("50", " data-v")} of ${b("50")} tests passed, <span class="nw">${b("+15", " data-v")} coins.</span>`, "Accepted. <br>Comes back for revision on a later day."] };
  const after = (ok) => { next.hidden = !ok; run.hidden = ok; sub.classList.toggle("line", ok); }; // solved: the loud button is the next task
  const show = (s, move) => { prob.dataset.state = s; line.innerHTML = SAY[s][0]; why.innerHTML = SAY[s][1]; after(s === "accepted"); if (move) $$("[data-v]", line).forEach((e) => e.textContent && fill(e, e.textContent, 240)); };
  const tab = (t) => { prob.dataset.tab = t; $$(".tabs button").forEach((e) => { const on = e.dataset.t === t; e.setAttribute("aria-selected", on); $("span", e).className = on ? "b" : ""; }); };
  $$(".tabs button").forEach((e) => (e.onclick = () => tab(e.dataset.t)));
  const judge = (all) => (e) => { const btn = e.currentTarget, was = btn.textContent, ok = /h\[l\]\s*<=?\s*h\[r\]/.test(src.value); tab("code"); show("idle"); btn.textContent = all ? "Checking" : "Running"; btn.setAttribute("aria-disabled", "true");
    setTimeout(() => { btn.textContent = was; btn.removeAttribute("aria-disabled"); show(ok ? (all ? "accepted" : "ran") : "wrong", true); }, still ? 0 : 380); };
  run.onclick = judge(false); sub.onclick = judge(true);
  const s = new URLSearchParams(location.search).get("state"); const st = SAY[s] ? s : "idle";
  src.value = st === "accepted" ? GOOD : BAD; paint(); src.addEventListener("input", () => { paint(); if (!next.hidden) after(false); });
  src.addEventListener("keydown", (e) => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); src.setRangeText("    ", src.selectionStart, src.selectionEnd, "end"); paint(); } });
  tab(st === "idle" ? "text" : "code"); show(st);
}

// admin: an answered row counts down; at zero the blank is empty again
$$(".wait .rows button").forEach((b) => { const li = b.closest("li"), n = $(".b", li), what = n.nextElementSibling, was = what.textContent;
  const put = (v) => { fill(n, v ? `${v}` : ""); b.hidden = !v; what.textContent = v ? was : `Nothing waiting: ${was}`; };
  b.onclick = () => { const v = +n.textContent; put(v - 1); note(`${b.dataset.say}.`, () => { put(v); b.focus(); }); }; });
