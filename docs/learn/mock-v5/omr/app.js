const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion:reduce)"), body = document.body.classList;
const wait = (ms) => new Promise((r) => setTimeout(r, still.matches ? 0 : ms));
const bub = (t, c = "", st = "") => `<i class="b ${c}"${st ? ` style="${st}"` : ""}>${t}</i>`;

/* Menu dialog, pages that are not part of the sample, search */
const say = (t) => { $(".toast")?.remove(); const d = document.createElement("p"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); };
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-more]")) $("#more").showModal();
  else if (e.target.closest("[data-close]") || e.target.id === "more") $("#more").close();
  else if (e.target.closest("[data-off]")) { e.preventDefault(); say("This page is not in the sample."); }
});
$(".find")?.addEventListener("submit", (e) => { e.preventDefault(); say("Search is not in the sample."); });

/* Roll-number grid: a value as columns of digits 0 to 9 */
const roll = (el, v) => {
  const s = String(v);
  if (!el.firstChild) el.innerHTML = `<div class="band">${el.dataset.label}</div><div class="cols">${[...s].map(() => `<div class="col"><span class="box"></span>${[..."0123456789"].map((d) => bub(d)).join("")}</div>`).join("")}</div>`;
  $$(".col", el).forEach((c, i) => { $(".box", c).textContent = s[i]; $$(".b", c).forEach((b, d) => b.classList.toggle("on", d === +s[i])); });
};
$$("[data-roll]").forEach((e) => { e.setAttribute("aria-hidden", "true"); roll(e, e.dataset.roll); });

/* Sample 1 as a picture: one bubble is one square metre of water */
const poles = (l, r) => {
  const h = [3, 8, 1, 2, 8, 4], top = Math.min(h[l], h[r]); let s = "";
  for (let y = 0; y < 8; y++) for (let x = 0; x < 5; x++) s += bub("", x >= l && x < r && y < top ? "on" : "", `--x:${x};--y:${y}`);
  h.forEach((v, i) => { const p = i === l || i === r ? "pk" : ""; s += `<u class="${p}" style="--x:${i};--h:${v}"></u><s class="${p}" style="--x:${i}">${v}</s>`; });
  return `<div class="poles" aria-hidden="true">${s}</div>`;
};
$$("[data-poles]").forEach((e) => { e.innerHTML = poles(...e.dataset.poles.split(",").map(Number)); });

/* Landing: the dry run */
if (body.contains("lp")) {
  const A = [2, 5, 7, 11, 14, 18, 23], S = [[0, 6], [0, 5], [1, 5], [1, 4], [2, 4]], box = $("#dry");
  const two = (v) => [...Array(10).keys()].map((d) => bub(d, d === Math.floor(v / 10) ? "on" : "") + bub(d, d === v % 10 ? "on" : "")).join("");
  $(".vals", box).innerHTML = A.map((v) => `<div class="val">${bub(v)}<div class="dg">${two(v)}</div></div>`).join("");
  $("[data-dgoal]").innerHTML = two(21);
  const sum = $("[data-dsum]"); sum.innerHTML = two(0);
  const show = (k) => {
    const [l, r] = S[k], v = A[l] + A[r];
    $("[data-l]").style.setProperty("--i", l); $("[data-r]").style.setProperty("--i", r);
    $$(".val", box).forEach((e, i) => { const out = i < l || i > r; e.classList.toggle("gone", out); const b = e.firstChild; b.className = `b ${out ? "out" : i === l || i === r ? "on" : "idle"}`; });
    $("[data-sum]").textContent = v;
    $$(".b", sum).forEach((b, i) => b.classList.toggle("on", i >> 1 === (i % 2 ? v % 10 : Math.floor(v / 10))));
    $$(".log li", box).forEach((e, i) => { e.classList.toggle("see", i <= k); $(".b", e).classList.toggle("on", i <= k); }); box.classList.toggle("done", k === 4);
  };
  let run = 0;
  const play = async () => { const me = ++run; for (let k = 0; k < 5; k++) { if (me !== run) return; show(k); if (k < 4) await new Promise((r) => setTimeout(r, 1300)); } };
  $(".log li:last-child small").insertAdjacentHTML("afterbegin", '<i class="ok"></i> ');
  $("[data-replay]").onclick = play;
  still.matches ? show(4) : play();
  $("[data-t50]").innerHTML = [...Array(50).keys()].map((i) => `<div>${bub(i + 1, "on")}<i class="ok"></i></div>`).join("");
  $("[data-again]").innerHTML = [..."MTWTFSSMTWTFSS"].map((d, i) => `<div>${bub(d, i === 1 ? "on" : i === 9 ? "next" : "")}${i === 1 ? "Solved" : i === 9 ? "Again" : ""}</div>`).join("");
}

/* Sign in: each letter fills its bubble */
if (body.contains("lgp")) {
  const N = 20, AZ = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], cells = $("[data-cells]"), REST = "PARIKSHAA LEARN"; let h = "";
  for (let c = 0; c < N; c++) h += `<span class="bx${c > 9 ? " far" : ""}" style="--c:${c};--r:-1"></span>` + AZ.map((a, r) => bub(a, c > 9 ? "far" : "", `--c:${c};--r:${r}`)).join("");
  cells.innerHTML = h + AZ.map((a, r) => `<span class="az" style="--r:${r}">${a}</span>`).join("");
  const ink = (t) => { cells.classList.toggle("print", !t); t = (t || REST).toUpperCase(); for (let c = 0; c < N; c++) { cells.children[c * 27].textContent = t[c] ?? ""; AZ.forEach((a, r) => cells.children[c * 27 + r + 1].classList.toggle("on", t[c] === a)); } };
  const view = () => {
    const up = location.hash === "#signup";
    $$("[data-view]").forEach((s) => { s.hidden = (s.dataset.view === "up") !== up; });
    $$("[data-pick]").forEach((a) => { const on = (a.dataset.pick === "up") === up; on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); $(".b", a).classList.toggle("on", on); });
    document.title = (up ? "Make an account" : "Sign in") + " | parikshaa";
    ink($(up ? "#n2" : "#e1").value.split("@")[0]);
  };
  addEventListener("hashchange", view); view();
  $$("[data-fill]").forEach((i) => i.addEventListener("input", () => ink(i.value.split("@")[0])));
  $$("form").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault(); let first;
    $$("input", f).forEach((i) => {
      $(".err", i.parentElement)?.remove(); const hint = $(".hint", i.parentElement);
      const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.minLength > 0 && i.value.length < i.minLength);
      i.setAttribute("aria-invalid", bad); if (hint) hint.textContent = (bad ? "" : "12 characters or more. ") + "A short sentence is easy to remember."; if (!bad) return; first ??= i;
      const p = document.createElement("p"); p.className = "err"; p.id = `${i.id}-e`; p.innerHTML = '<i class="no"></i>'; p.append(i.value.trim() && i.type === "email" ? "This email is not complete." : i.dataset.miss); i.after(p); i.setAttribute("aria-describedby", p.id + (i.minLength > 0 ? " ph" : ""));
    });
    first ? first.focus() : (location.href = f.dataset.to);
  }));
}

/* Today: filling the big bubble finishes the task */
if (body.contains("tdp")) {
  const b = $("[data-done]"), day = $(".week .today");
  $("[data-t90]").insertAdjacentHTML("afterbegin", [...Array(90).keys()].map((i) => `<i${i < 38 || i > 86 && i !== 88 ? ` class="${{ 37: "p t", 87: "e", 89: "l" }[i] ?? "p"}"` : ""}></i>`).join(""));
  b.onclick = () => {
    const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on);
    $(".b", b).classList.toggle("on", on); day.classList.toggle("on", on);
    $("span", b).textContent = on ? "Done, undo" : "Mark done";
    $("[data-left]").textContent = on ? "3 left today, about 75 min" : "4 left today, about 105 min";
    $("[data-keep]").textContent = on ? "Today is filled: 13 days" : "Fill today to keep 12 days";
    $(".last .no").hidden = $("[data-coins]").hidden = on; $("[data-next]").hidden = !on; $("[data-one]").textContent = on ? "Today counts." : "One more task fills today."; $("[data-last]").textContent = on ? "You marked this done. Not checked by the judge." : "Last try: wrong answer on sample 1";
    const g = $("[data-go]"); g.textContent = on ? "Start problem 3" : "Resume problem 2"; g.toggleAttribute("data-off", on);
    roll($("[data-streak]"), on ? 13 : 12);
  };
}

/* Problem: Submit inks the tests one by one */
if (body.contains("pb")) {
  const q = new URLSearchParams(location.search), ta = $("textarea"), ol = $(".ed ol"), tests = $("[data-tests]"), V = $("[data-verdict]"), sayEl = $("[data-say]"), brk = $("[data-brk]");
  tests.innerHTML = [...Array(50).keys()].map((i) => `<li>${bub(i + 1)}<span class="m"></span></li>`).join("");
  const li = [...tests.children], bs = li.map((e) => e.firstChild), lang = $("select"), keep = { Python: ta.value };
  const wide = matchMedia("(min-width:1200px)");
  const lines = () => { const n = ta.value.split("\n").length, all = Math.max(n, wide.matches ? Math.floor((ta.clientHeight - 4) / 27) : 15); ol.innerHTML = [...Array(all).keys()].map((i) => `<li${i >= n ? ' class="dim"' : ""}>${i + 1}</li>`).join(""); };
  ta.addEventListener("input", lines); ta.addEventListener("scroll", () => { ol.scrollTop = ta.scrollTop; });
  ta.addEventListener("keydown", (e) => { if (e.key === "Tab" && !e.shiftKey && ta.selectionStart) { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); } });
  let was = "Python"; lang.onchange = () => { keep[was] = ta.value; was = lang.value; ta.value = keep[was] ?? ""; $("[data-lim]").textContent = `${{ Python: 3, Java: 2, JavaScript: 2 }[was] ?? 1} s, 256 MB`; lines(); };
  const tab = (code) => { $("#tp").setAttribute("aria-selected", !code); $("#tc").setAttribute("aria-selected", code); phone(); };
  const phone = () => { const c = $("#tc").getAttribute("aria-selected") === "true"; $("#pp").hidden = !wide.matches && c; $("#pc").classList.toggle("off", !wide.matches && !c); [ol.parentElement, $(".cbar")].forEach((e) => { e.hidden = !wide.matches && !c; }); };
  addEventListener("resize", lines);
  $("#tp").onclick = () => tab(false); $("#tc").onclick = () => tab(true); wide.onchange = phone;
  const mark = (i, m, w = "") => { bs[i].classList.toggle("on", !!m); li[i].lastChild.innerHTML = m ? `<i class="${m}"></i>${w && `<em class="ph">${w}</em>`}` : ""; };
  /* On the phone a stopped run is one line: 1 Wrong, 2, 3, to 50 not run */
  const few = (t, mute) => { const c = $(".strip").classList; c.toggle("few", !!t); c.toggle("mute", !!mute); $("[data-rest]").textContent = t; };
  const label = (a) => { brk.innerHTML = a.map(([f, t, w, c = ""]) => `<span class="${c}" style="grid-column:${f}/${t + 1}">${w}</span>`).join(""); };
  const fig = (name, n, l, r, m) => `<figure><figcaption><span>${m}${name}</span><b class="num">${n}</b></figcaption>${poles(l, r)}</figure>`;
  const NO = '<i class="no"></i>', OK = '<i class="ok"></i>';
  const fixed = () => !/h\[l\]\s*>=?\s*h\[r\]/.test(ta.value);
  const draw = (s) => {
    li.forEach((_, i) => mark(i, s === "accepted" ? "ok" : s === "wrong" && !i ? "no" : "", "Wrong")); few(s === "wrong" ? "to 50 not run" : "", true); body.toggle("okd", s === "accepted"); V.hidden = s === "idle";
    if (s === "idle") { sayEl.textContent = "50 tests, none run yet"; label([[1, 3, "Samples"], [4, 50, "Hidden tests"]]); }
    if (s === "wrong") {
      sayEl.innerHTML = "1 test run. The tests after it were not run."; label([[1, 1, "Wrong", "v"], [2, 50, "Not run", "nr"]]);
      V.innerHTML = `<h2>${NO}Wrong answer on sample 1</h2><div class="cmp">${fig("Your output", 15, 0, 5, NO + " ")}${fig("Expected", 24, 1, 4, "")}</div><p class="io"><b>Input</b><span class="mono">6 / 3 8 1 2 8 4</span><span class="ea">One bubble is 1 square metre.</span></p>`;
    }
    if (s === "accepted") {
      sayEl.innerHTML = `<span class="ph">${OK} </span>50 of 50 tests passed`; label([[1, 3, "Samples"], [4, 50, "Hidden tests"]]);
      V.innerHTML = `<h2>${OK}Accepted</h2><div class="won"><div><b class="num">50</b><p class="of">of 50 tests passed</p><p><strong>+15 coins</strong></p><p>Comes back for revision on a later day</p><p class="nx"><a class="btn" href="today.html">Back to Today</a></p></div><figure>${poles(1, 4)}</figure></div>`;
    }
    history.replaceState(null, "", `?${[["state", s], ...[...q].filter(([k]) => k !== "state")].map((p) => p.join("=")).join("&")}`);
  };
  let busy = false;
  const submit = async () => {
    if (busy) return; if (!ta.value.trim()) { sayEl.textContent = "Write some code first, then submit."; return; }
    busy = true; const s = fixed() ? "accepted" : "wrong", btn = $("[data-submit]"); btn.disabled = true; btn.textContent = "Checking"; V.hidden = true; li.forEach((_, i) => mark(i, "")); few(""); body.remove("okd"); label([[1, 3, "Samples"], [4, 50, "Hidden tests"]]); sayEl.textContent = "Checking 50 tests";
    await wait(60);
    if (s === "wrong") { bs[0].classList.add("on"); await wait(220); }
    else { for (let i = 0; i < 3; i++) { mark(i, "ok"); await wait(60); } if (!still.matches) { bs.slice(3).forEach((b, i) => { const d = `${i * 6}ms`; b.style.setProperty("--d", d); }); tests.classList.add("sweep"); for (let i = 3; i < 50; i++) mark(i, "ok"); await wait(400); tests.classList.remove("sweep"); } }
    draw(s); btn.disabled = false; btn.textContent = "Submit"; busy = false; if (!wide.matches) scrollTo(0, 0);
  };
  $("[data-submit]").onclick = submit;
  $("[data-run]").onclick = () => {
    if (!ta.value.trim()) { sayEl.textContent = "Write some code first, then run."; return; }
    const good = fixed(), R = [[good ? 24 : 15, 24], [good ? 9 : 0, 9], [3000000000, 3000000000]]; li.forEach((_, i) => mark(i, R[i] ? (R[i][0] === R[i][1] ? "ok" : "no") : "")); few("4 to 50 not run"); body.remove("okd"); label([[1, 3, "Samples"], [4, 50, "Hidden tests"]]); sayEl.textContent = "Ran the 3 samples. Nothing was submitted.";
    V.hidden = false; V.innerHTML = `<h2>${good ? OK : NO}${good ? "All 3 samples are right" : "1 of 3 samples is right"}</h2><ul class="runs">${R.map(([a, b], n) => `<li><span>Sample ${n + 1}</span><span>Your output <b class="mono">${a}</b></span><span>Expected <b class="mono">${b}</b></span><span>${a === b ? OK + " Right" : NO + " Wrong"}</span></li>`).join("")}</ul>`;
  };
  const s0 = ["wrong", "accepted"].includes(q.get("state")) ? q.get("state") : "idle";
  if (s0 === "accepted") ta.value = ta.value.replace("h[l] > h[r]", "h[l] < h[r]");
  lines(); tab(s0 !== "idle"); draw(s0); lines();
}

/* Admin: one bubble is one chapter; filled when its lesson is live */
if (body.contains("ad")) {
  const S = [[5, 5, 32], [19, 19, 285], [21, 21, 313], [23, 23, 290], [29, 29, 446], [23, 23, 306], [23, 0, 308], [16, 0, 231], [23, 0, 135], [23, 0, 277], [35, 0, 462], [39, 0, 432], [5, 0, 100], [21, 0, 300]];
  $("[data-stages]").innerHTML = S.map(([ch, l, p], i) => `<li class="${l ? "" : "no0"}"><span class="nm">S${i}</span><span class="bs" role="img" aria-label="${l} of ${ch} chapters have a lesson">${[...Array(ch).keys()].map((k) => bub("", k < l ? "on" : "")).join("")}</span><span class="ls">${l}<span>lessons</span></span><span class="pb0">${p}<span>problems</span></span></li>`).join("");
  $$("[data-act]").forEach((b) => { b.onclick = () => {
    const row = b.closest("li"), left = $$(".b:not(.on)", row), n = left.length - 1, q = $("[data-q]", row), [one, all] = q.dataset.q.split("|");
    left[0].classList.add("on"); q.textContent = n ? `${n} ${n > 1 ? all : one}` : `No ${all}`;
    if (!n) { b.disabled = true; b.innerHTML = '<i class="ok"></i>Done'; }
    $$("[data-act]").forEach((x, i, a) => x.classList.toggle("line", x !== a.find((y) => !y.disabled)));
    $("h1").textContent = `${$$(".queue .b:not(.on)").length || "Nothing"} waiting for you`;
  }; });
}
