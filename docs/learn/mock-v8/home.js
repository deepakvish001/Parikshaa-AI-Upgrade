// Home: kya dikhta hai. Har ginti aur har sawaal ka naam live site se (2 Jan 2027); jo "Coming soon" hai wo yahan nahi.
{
const { paths, companies } = window.LIVE, I = (n) => window.ICONS[n] ?? "", fmt = (n) => n.toLocaleString("en-IN");
const SITE = "https://www.parikshaa.org/practice/learn/", to = (p) => `${SITE}${p}`;
const TONES = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "teal", "green"];
const logo = `<span class="nm" aria-hidden="true"><svg class="mk" viewBox="0 0 100 100"><path class="mp" d="M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z"/><path class="mc" d="M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z"/></svg></span><span class="vh">Parikshaa</span>`;
const pause = `<button type="button" class="ib" data-pause aria-label="Pause the animation">${window.ICONS.pause.replace('class="ic"', 'class="ic on"')}${window.ICONS.play.replace('class="ic"', 'class="ic off"')}</button>`;
const theme = `<button type="button" class="ib" data-theme-button aria-label="Light or dark">${window.ICONS.sun.replace('class="ic"', 'class="ic lt"')}${window.ICONS.moon.replace('class="ic"', 'class="ic dk"')}</button>`;
const sec = (id, title, text, block, more = "") => `<section id="${id}"><div class="w"><div class="hd3"><h2 class="x">${title}</h2><div><p>${text}</p>${more}</div></div>${block}</div></section>`;

// ---- saat tarah ke sawaal ---------------------------------------------------------------------------------------------
const TRACKS = [
  { id: "dsa", go: "practice", name: "DSA", tone: "blue", total: 4115, asked: "Online tests and coding rounds", line: "Arrays to graphs and dynamic programming, then contest level.", of: "stages", rows: [["First Pair to Reach a Target Sum", "easy"], ["Group Words That Are Anagrams of Each Other", "medium"], ["Find the Smallest Missing Positive Integer", "medium"]] },
  { id: "lld", go: "lld", name: "Low-level design", tone: "navy", total: 320, asked: "Machine coding and design rounds", line: "Classes that work together, SOLID, the patterns, then whole small systems.", of: "stages", rows: [["Pocket Money Ledger with a History", "easy"], ["A Turtle Language with Repeat", "medium"], ["Train Seats with Quotas and Waiting", "hard"]] },
  { id: "hld", go: "hld", name: "System design", tone: "gold", total: 380, asked: "System design rounds", line: "Scope, numbers, data, cache and queues, and designs that a simulator runs.", of: "stages", rows: [["Milk tokens as requests a second", "easy"], ["Metro Balances That Expire Apart", "medium"], ["Cab Prices While the Mela Lets Out", "hard"]] },
  { id: "sql", go: "sql", name: "SQL", tone: "orange", total: 220, asked: "Data, analyst and backend rounds", line: "From a first SELECT to window functions. The judge runs your query on hidden tables.", of: "topics", rows: [["Daily Bill Count and Total Takings", "easy"], ["Average Star Rating Weighted by Votes", "medium"], ["Find Tour Packages with the Same Set of Cities", "hard"]] },
  { id: "web", go: "web", name: "Web", tone: "teal", total: 820, asked: "Frontend and full-stack rounds", line: "HTML, CSS, React, Node, Express and MongoDB: pages and servers to build and mend.", of: "stages", rows: [["Render a List from an Array with map", "easy"], ["Rate Limiter with a Token Bucket", "medium"], ["Verify a Payment Webhook and Apply It Once", "hard"]] },
  { id: "ml", go: "ml", name: "Machine learning", tone: "violet", total: 1163, asked: "ML and AI engineer rounds", line: "Built by hand: from your first array to transformers and research papers.", of: "stages", rows: [["Backward Pass of ReLU and Sigmoid", "easy"], ["Grouped-Query Attention for the Last Token", "medium"], ["Token Count of Every Prefix under BPE", "hard"]] },
  { id: "fde", go: "fde", name: "Forward deployed", tone: "pink", total: 600, asked: "FDE rounds: code, data and customer cases", line: "The engineer who sits with the customer: messy data, APIs, AI apps and cases.", of: "stages", rows: [["Merge Duplicate Cards Field by Field", "easy"], ["Resumable Export That Survives Power Cuts", "medium"], ["Reversible PII Masking around a Model Call", "hard"]] },
];
const LEVEL = { easy: "Easy", medium: "Medium", hard: "Hard" };
const panel = (t) => {
  const p = paths[t.id], n = p.length;
  return `<div class="tkp t t-${t.tone}" id="tk-${t.id}" role="tabpanel" aria-labelledby="tb-${t.id}"${t.id === "dsa" ? "" : " hidden"}>
  <div class="tkh"><div><h3>${t.asked}</h3><p>${t.line}</p></div><a class="btn main" href="${to(t.go)}">Open ${t.name}</a></div>
  <p class="tks" aria-live="polite"><b>${p[0][0]}</b> <span>${p[0][1]} problems</span></p>
  <ol class="tkb" aria-label="${n} ${t.of}">${p.map(([name, c], i) => `<li style="height:${t.of === "topics" ? Math.round((c / 83) * 100) : Math.round(26 + (i * 74) / (n - 1))}%"><button type="button" data-stage="${name}|${c}" aria-label="${name}, ${c} problems"${i === 0 ? ' class="on"' : ""}></button></li>`).join("")}</ol>
  <ul class="prow">${t.rows.map(([name, l]) => `<li><i class="ck" aria-hidden="true"></i><a href="${to(t.go)}">${name}</a><span class="lv ${l}">${LEVEL[l]}</span></li>`).join("")}</ul></div>`;
};
const tracks = `<div class="tk box"><div class="tkl" role="tablist" aria-label="Kinds of problems" aria-orientation="vertical">${TRACKS.map((t, i) => `<button type="button" role="tab" id="tb-${t.id}" aria-controls="tk-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="t t-${t.tone}"><b>${t.name}</b><span>${fmt(t.total)}</span></button>`).join("")}</div><div class="tkr">${TRACKS.map(panel).join("")}</div></div>`;

// ---- courses ----------------------------------------------------------------------------------------------------------
const card = ([title, sub, art, tone, note, href]) => `<li class="card t t-${tone} hc1"><img src="art/${art}.webp" width="84" height="84" alt="" loading="lazy"><div><h3><a class="all" href="${to(href)}">${title}</a></h3><p>${sub}</p><p class="note1">${note}</p></div></li>`;
const courses = `<ul class="gc" style="--w:340px">${[
  ["Python", "Data types, functions, classes and the standard library.", "python", "teal", "420 problems", "course/learn-python"],
  ["Java", "OOP, Collections, streams and threads.", "java", "red", "470 problems", "course/learn-java"],
  ["C++", "Classes, memory, templates and the whole STL.", "cpp", "blue", "460 problems", "course/learn-cpp"],
  ["JavaScript", "Closures, prototypes, promises and interview design.", "js", "gold", "450 problems", "course/learn-javascript"],
  ["C", "Pointers, memory by hand and interview questions.", "c", "navy", "320 problems", "course/learn-c"],
  ["NumPy and pandas", "Arrays, tables, groupby, merges and time series.", "numpy", "violet", "120 problems", "courses"],
].map(card).join("")}</ul>`;

// ---- plan jo khisakta hai (product ka hi hisaab, home.js) ------------------------------------------------------------------
const MOVES = [["none", "As planned", "calendar-check"], ["off", "3 holidays", "tree-palm"], ["exam", "Exam week", "graduation-cap"], ["more", "Longer weekends", "sun"]];
const moves = `<div class="box shf"><div class="bh"><div class="pills" role="group" aria-label="What changed">${MOVES.map(([id, t, ic], i) => `<button type="button" class="pill" data-move="${id}" aria-pressed="${i === 0}">${I(ic)}${t}</button>`).join("")}</div><p id="lastday" aria-live="polite"></p></div><div class="shg" id="shg" aria-hidden="true">${Array.from({ length: 21 }, (_, d) => `<i class="c" style="left:calc(${d}*100%/21)"><b>${"MTWTFSS"[d % 7]}</b></i>`).join("")}${Array.from({ length: 20 }, (_, i) => `<span class="k t t-${TONES[Math.floor(i / 2.5) % 9]}"></span>`).join("")}<em id="lastmark"></em></div></div>`;

// ---- company rounds -----------------------------------------------------------------------------------------------------
const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const rounds = `<ul class="box mq rnd">${companies.map(([c, m]) => `<li><a href="${to(`interview/${slug(c)}`)}"><b>${c}</b><span>${m.join(", ")} min</span></a></li>`).join("")}</ul><p class="meta small">Written by us in the style of each company. The names belong to them.</p>`;

// ---- project: chhupe checks ------------------------------------------------------------------------------------------------
const CHECKS = [["A held seat is not in the free list", 1], ["The second person gets 409", 1], ["After 5 minutes the seat is free again", 1], ["Two people press one seat in the same moment", 0], ["Paying twice gives the same answer", 0], ["Sold seats stay sold after a restart", 0]];
const project = `<div class="pj"><div class="box pj1"><div class="bh"><div class="grow"><h3>Seat Hold</h3><p>Hold a cinema seat for 5 minutes, take the money, never sell it twice.</p></div><a class="btn main sm" href="${to("build")}">Open projects</a></div><ol class="ckl">${CHECKS.map(([t, shown], i) => `<li style="--i:${i}"><span class="tik">${I("check")}</span><span class="grow">${t}</span><small>${shown ? "You see this check" : "Hidden check"}</small></li>`).join("")}</ol></div>
<ul class="pj2">${[
  ["Build", "green", "LRU Cache Service", "A slow library catalogue, and a crowd before the exams.", "45 min, easy"],
  ["Fix", "red", "Login That Never Logs Out", "Members log out and stay logged in. Mend what 5 complaints say.", "45 min, easy"],
  ["Design", "gold", "Exam Seating Service", "Who sits where, also when a room is closed. The tables are your design.", "90 min, hard"],
  ["AI", "violet", "Agent That Asks First", "It looks things up alone, but waits for a person before it sends or deletes.", "75 min, hard"],
].map(([k, tone, t, l, m]) => `<li class="card t t-${tone}"><p class="kd"><b>${k}</b><span>${m}</span></p><h3><a class="all" href="${to("build")}">${t}</a></h3><p>${l}</p></li>`).join("")}</ul></div>`;

// ---- lab: pandas ka asli nateeja (content/labs/mandi-prices, tools/lab.py) ----------------------------------------------------
const MANDI = [["Azadpur", 300452], ["Indore", 295507], ["Mandsaur", 291362], ["Lasalgaon", 290462], ["Kolar", 289623], ["Pimpalgaon", 277639], ["Hubballi", 272682]];
const HEAD = [["Mandsaur","Garlic",7510,907],["Kolar","Onion",1570,662],["Mandsaur","Onion",1460,296],["Pimpalgaon","Garlic",8660,145],["Lasalgaon","Potato",810,881]];
const lab = `<div class="box nb"><div class="nbc"><p class="nbq">Which mandi got the most onions in the year?</p><pre><code><span class="com"># 12,000 rows: date, mandi, state, crop, price, arrivals</span>
onion = df[df[<span class="str">"crop"</span>] == <span class="str">"Onion"</span>]
onion.groupby(<span class="str">"mandi"</span>)[<span class="str">"arrivals"</span>].sum().sort_values(ascending=<span class="kw">False</span>)</code></pre><button type="button" class="btn sm" data-run>${I("play")}Run this cell</button></div>
<div class="nbo" aria-live="polite"><div id="lab-in"><p class="nbe">The first 5 of 12,000 rows</p><table><thead><tr><th>mandi</th><th>crop</th><th class="num">price</th><th class="num">arrivals</th></tr></thead><tbody>${HEAD.map(([m, c, p, n]) => `<tr><td>${m}</td><td>${c}</td><td class="num">${fmt(p)}</td><td class="num">${fmt(n)}</td></tr>`).join("")}</tbody></table></div><div id="lab-out" hidden><p class="nbe">The answer, most first</p><table><thead><tr><th>mandi</th><th class="num">arrivals</th></tr></thead><tbody>${MANDI.map(([m, n]) => `<tr><td>${m}</td><td class="num">${fmt(n)}</td></tr>`).join("")}</tbody></table></div></div></div>
<p class="meta small">The mandis are real. The numbers are made up for practice.</p>`;

// ---- AI ki galat line: code sach me chalta hai (app.js) -----------------------------------------------------------------------
const BUG = ["function hottest(days) {", "  let best = 0;", "  for (const d of days) {", "    if (d > best) best = d;", "  }", "  return best;", "}"];
const bug = `<div class="box bug"><div class="bga"><h3>Return the hottest day of the week.</h3><p>An AI wrote this. It works for Delhi in May. One line is wrong for Leh in January. Press it.</p><p class="bgo" id="bugsay" aria-live="polite">Nothing pressed yet.</p></div><ol class="bgl">${BUG.map((l, i) => `<li><button type="button" data-bug="${i}"><span>${i + 1}</span><code>${l.replace(/</g, "&lt;").replace(/\b(function|let|for|const|of|if|return)\b/g, '<i class="kw">$1</i>')}</code></button></li>`).join("")}</ol></div>`;

// ---- battle -----------------------------------------------------------------------------------------------------------------
const battle = `<div class="bt"><div class="bts you"><p>You</p><b id="bt-a">0</b><div class="btb" aria-hidden="true">${"<i></i>".repeat(18)}</div></div><div class="btm"><span id="bt-t">15:00</span><p id="bt-s">Two Poles and a Rain Sheet</p></div><div class="bts opp"><p>Your friend</p><b id="bt-b">0</b><div class="btb" aria-hidden="true">${"<i></i>".repeat(18)}</div></div></div><p class="meta small">A sample battle. Each square is one hidden test.</p>`;

const subjects = `<ul class="gc" style="--w:360px">${[
  ["Quantitative aptitude", "Numbers, percentages, speed, work and chance.", "math", "violet", "394 questions", "aptitude"],
  ["Reasoning", "Series, codes, seating and puzzles.", "patterns", "green", "246 questions", "aptitude"],
  ["Verbal ability", "Reading, grammar and words.", "book", "orange", "160 questions", "aptitude"],
  ["DBMS", "Tables, keys, SQL joins, normal forms and transactions.", "dbms", "blue", "112 questions", "core-cs"],
  ["Computer networks", "Layers, addresses, TCP, DNS and HTTP.", "cn", "sky", "132 questions", "core-cs"],
  ["Operating systems", "Processes, scheduling, locks and memory.", "os", "teal", "114 questions", "core-cs"],
].map(card).join("")}</ul>`;

const FAQ = [
  ["I have never written code. Where do I begin?", "At stage 0. The first problem only asks you to print a line, and each one after it adds one new idea."],
  ["Which languages can I use?", "C, C++, Java, Python and JavaScript, and SQL for database problems. Projects take Python or Node. Labs are in Python, with SQL inside."],
  ["Do I have to install anything?", "No. You write, run and submit in the browser, notebooks too. Running code needs an account."],
  ["Are the company rounds real papers?", "No. We write them in the style of each company. The names belong to them."],
  ["Who can make an account?", "Anyone who is 18 or older. We keep only that you said so, not your age."],
  ["Is there an AI tutor?", "Not yet. Sahayak, which gives a hint and not the answer, is coming. Until then, you can open written hints on a problem, one step at a time."],
  ["What do others see of me?", "Your notes are yours alone, and other learners see your code only if you share it. You are not on the leaderboard unless you join it, under a name you choose for it."],
];
const SHAPES = [["code", "Code it", "7,914 problems, from printing one line.", "code-xml"], ["tree", "Design it", "Classes, then whole systems.", "network"], ["cup", "Win it", "Company rounds and battles, on a clock.", "trophy"], ["tick", "See it Accepted", "The best word on the screen.", "circle-check"]];
const GOALS = ["Campus placement in 3 months", "FAANG interview in 6 months", "ICPC regionals in 10 weeks"];
const FOOT = [
  ["Practise", [["DSA", "practice", 4115], ["Low-level design", "lld", 320], ["System design", "hld", 380], ["SQL", "sql", 220], ["Web", "web", 820], ["Machine learning", "ml", 1163], ["Forward deployed", "fde", 600]]],
  ["Learn", [["Courses", "courses"], ["Study Plans", "study-plans"], ["Roadmap", "roadmap"], ["Aptitude", "aptitude"], ["Core CS", "core-cs"], ["Work with AI", "ai-track"]]],
  ["Build and test", [["Projects", "build", 30], ["Labs", "labs", 36], ["Mock Interview", "interview", 62], ["Battles", "battles"], ["Contests", "contests"], ["Problem of the day", "potd"], ["Leaderboard", "leaderboard"]]],
  ["Parikshaa", [["Articles", "blog"], ["Code editor", "ide"], ["Help", "help"]]],
];

window.PARTS = { logo, pause, theme, I, to };
window.Home = () => `<header class="top"><div class="w"><a class="brand" href="#home">${logo}</a><nav aria-label="Main">${[["Problems", "practice"], ["Courses", "courses"], ["Projects", "build"], ["Mock Interview", "interview"]].map(([t, p]) => `<a href="${to(p)}">${t}</a>`).join("")}</nav><div class="acts">${theme}<a class="in" href="#login">Sign in</a><a class="btn main sm" href="#signup">Start free</a></div></div></header>
<main id="main" tabindex="-1">
<section id="hero" class="hb"><canvas data-dots="code tree cup tick" data-place="beside" aria-hidden="true"></canvas><div class="w hbi"><div class="hbl"><h1 lang="hi-Latn"><span class="ln1">Log kya kahenge?</span> <span class="ln1">“Selected.”</span></h1><p class="lead1">DSA, machine coding, system design, SQL, web and ML: learn each in order, from your first line of code. Then build projects, work in data labs, and sit timed company rounds.</p><form class="hq" id="goal">${I("target")}<label class="vh" for="say">Your goal</label><input id="say" maxlength="300" placeholder="Placement in 3 months, 2 hours a day" autocomplete="off"><button class="btn main">Plan it</button></form><ul class="hc">${GOALS.map((g) => `<li><button type="button" class="btn sm" data-goal="${g}">${g}</button></li>`).join("")}</ul></div>
<div class="cpw"><div class="cps" role="group" aria-label="Shapes the dots take">${SHAPES.map(([id, n, l, ic], i) => `<button type="button" data-shape="${id}" aria-pressed="${i === 0}"><b>${I(ic)}${n}</b><span>${l}</span></button>`).join("")}</div>${pause}</div></div></section>
<section id="numbers"><div class="w"><dl class="four">${[["blue", 7914, "problems to solve"], ["red", 62, "timed company rounds"], ["teal", 36, "data labs in a notebook"], ["gold", 30, "projects with hidden checks"]].map(([t, n, w]) => `<div class="t t-${t}"><dt>${w}</dt><dd>${fmt(n)}</dd></div>`).join("")}</dl></div></section>
${sec("tracks", "DSA is one round. There are more.", "Pick the round you are getting ready for. Each has its own path, from the first idea to the interview itself.", tracks)}
${sec("courses", "New to code?<br>Start with a blank file.", "Each course is problems that grow one step at a time. The first one only asks you to print a line.", courses, `<div class="btns"><a class="btn" href="${to("courses")}">All courses</a></div>`)}
${sec("plan", "Life happens. The plan moves.", "Say your goal and your date, and get a plan, day by day. Then tell it about holidays or exams: it lays the rest out again and shows the new last day.", moves, `<div class="btns"><a class="btn main" href="${to("plan/ask")}">Make my plan</a></div>`)}
${sec("rounds", "Sit the round before the round.", "62 rounds in the style of 21 companies. Same length, same number of problems, same clock.", rounds)}
${sec("projects", "Build it.<br>We try to break it.", "30 small real systems to build, fix or design. Some checks you can see. The hidden ones send twenty people to three seats at once.", project)}
${sec("labs", "Ask a table, get an answer.", "36 labs in NumPy, pandas, SQL, statistics and machine learning. You write Python in a notebook that runs in your browser.", lab, `<div class="btns"><a class="btn" href="${to("labs")}">See the labs</a></div>`)}
${sec("ai", "The AI wrote it.<br>Is it right?", "Interviews now look at how you work with an AI too. Practise finding its mistakes, mending tickets with it, and explaining its code.", bug, `<div class="btns"><a class="btn" href="${to("ai-track")}">Work with AI</a></div>`)}
${sec("battles", "One problem. One clock.<br>Two people.", "Send a friend the link, play someone else here, or play the computer. The first to pass every test wins.", battle, `<div class="btns"><a class="btn" href="${to("battles")}">Start a battle</a></div>`)}
${sec("subjects", "The half most people skip.", "Aptitude comes first in campus hiring, and core CS comes right after the code. Both are here, with every answer explained.", subjects)}
${sec("faq", "Before you start", "Seven things people ask first.", `<div class="box faq qa">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`)}
</main>
<footer><div class="w t2 ft"><div><h2 class="big" lang="hi-Latn"><span class="ln1">Unhe kehne do.</span> <span class="ln1">Tum code karo.</span></h2><p class="ftp">Solve one problem now. It runs in your browser, with nothing to install.</p><div class="btns"><a class="btn main" href="#signup">Start free</a><a class="btn" href="${to("practice")}">See the problems</a></div></div><nav aria-label="Footer">${FOOT.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([t, p, n]) => `<li><a href="${to(p)}">${t}${n ? `<small>${fmt(n)}</small>` : ""}</a></li>`).join("")}${h === "Parikshaa" ? '<li><a href="#login">Sign in</a></li><li><a href="https://www.parikshaa.org/exam">I have an exam code</a></li>' : ""}</ul></div>`).join("")}</nav></div><div class="wdw"><canvas data-dots="name" data-place="name" aria-hidden="true"></canvas>${pause}</div><div class="end"><div class="w"><a class="brand" href="#home">${logo}</a><span>© 2027 Parikshaa</span></div></div></footer>`;
}
