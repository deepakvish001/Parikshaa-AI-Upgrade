import type { PublicSection } from "@parikshaa/core";
import { icon, type IconName } from "./public-icons.js";
import { escapeHtml as e, inlineHtml } from "./public-markdown.js";

/**
 * The home page's own blocks (docs/learn/mock-v7, home.js): what a visitor sees of the site itself. Each has its heading
 * and its line from staff's words, and below them only what the site has: a number that is zero, a contest that is not
 * planned and a screen that is off are not there. The two blocks that move (the plan that lays itself out again, the
 * countdown) stand finished without a script; web public/home.js moves them.
 */

export type HomeTone = "blue" | "violet" | "sky" | "gold" | "red" | "pink" | "navy" | "teal" | "green" | "orange";
export interface HomeCard {
  readonly title: string;
  readonly sub: string;
  readonly href: string;
  /** One of our drawings in the web app's `/art/`. */
  readonly picture: string;
  readonly tone: HomeTone;
  readonly note: string;
}
/** A kind of problem with a page of its own in Learn: its path, and its first problem of each level. */
export interface HomeTrack {
  readonly id: string;
  readonly name: string;
  readonly href: string;
  readonly tone: HomeTone;
  /** Which rounds ask it. */
  readonly asked: string;
  readonly line: string;
  readonly total: number;
  readonly path: readonly { readonly title: string; readonly problems: number }[];
  readonly rows: readonly { readonly title: string; readonly href: string; readonly level: "easy" | "medium" | "hard" | null }[];
}
export interface HomeProjects {
  readonly total: number;
  readonly href: string;
  /** Seat Hold, whose checks are drawn here (`SEAT_CHECKS`); null on a site without it. */
  readonly lead: { readonly title: string; readonly summary: string; readonly href: string } | null;
  readonly cards: readonly { readonly title: string; readonly summary: string; readonly href: string; readonly kind: "build" | "fix" | "design" | "ai"; readonly minutes: number; readonly level: "easy" | "medium" | "hard" }[];
}
export interface HomeLive {
  readonly numbers: readonly { readonly n: number; readonly what: string; readonly tone: HomeTone }[];
  readonly plan: { readonly title: string; readonly picture: string; readonly total: number; readonly href: string; readonly rows: readonly { readonly title: string; readonly href: string; readonly level: "easy" | "medium" | "hard" | null }[] } | null;
  readonly courses: readonly HomeCard[];
  /** The companies it has timed rounds in the style of, each round's minutes. */
  readonly rounds: readonly { readonly name: string; readonly href: string; readonly minutes: readonly number[] }[];
  readonly tracks: readonly HomeTrack[];
  readonly projects: HomeProjects | null;
  /** How many labs; `sample`: where the one drawn here is, while the site has it. */
  readonly labs: { readonly total: number; readonly sample: string | null } | null;
  /** Each while its screen is on. */
  readonly ai: boolean;
  readonly battles: boolean;
  readonly subjects: readonly HomeCard[];
  readonly contest: { readonly title: string; readonly startsAt: string; readonly endsAt: string; readonly problems: number; readonly href: string } | null;
  readonly stages: readonly { readonly title: string; readonly problems: number }[];
  readonly stagesHref: string;
  /** Whether Sahayak answers now, or is coming with the paid plan. */
  readonly sahayak: "on" | "soon";
  readonly now: number;
}

/** Nothing of the site's: for the preview of words alone, and the tests. */
export const EMPTY_HOME: HomeLive = { numbers: [], plan: null, courses: [], rounds: [], tracks: [], projects: null, labs: null, ai: false, battles: false, subjects: [], contest: null, stages: [], stagesHref: "", sahayak: "soon", now: 0 };

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const problems = (n: number) => `${count(n)} problem${n === 1 ? "" : "s"}`;
const TONES: readonly HomeTone[] = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "teal", "green"];
const turn = (i: number) => TONES[i % TONES.length]!;
const LEVEL = { easy: "Easy", medium: "Medium", hard: "Hard" } as const;

/** A heading of two sentences has a line for each. */
const twoLines = (title: string) => {
  const said = title.split(/(?<=[.!?])\s+/);
  return said.length === 2 ? said.map((line) => `<span class="ln1">${e(line)}</span>`).join(" ") : e(title);
};
/** A section of the home page: a very large heading, its words beside it, and the block under both. */
export const homeSection = (s: PublicSection, level: 1 | 2, block: string, more = ""): string =>
  `<div class="hd3"><h${level} class="x">${twoLines(s.title.en)}</h${level}><div>${s.body.en === "" ? "" : `<p>${inlineHtml(s.body.en)}</p>`}${more}</div></div>${block}`;

const cards = (list: readonly HomeCard[], level: number, w: number) =>
  `<ul class="gc" style="--w:${w}px">${list
    .map(
      (c) =>
        `<li class="card t t-${c.tone} hc1"><img src="/art/${c.picture}.webp" width="84" height="84" alt="" loading="lazy"><div><h${level}><a class="all" href="${e(c.href)}">${e(c.title)}</a></h${level}><p>${e(c.sub)}</p>${c.note === "" ? "" : `<p class="note1">${e(c.note)}</p>`}</div></li>`,
    )
    .join("")}</ul>`;

export const numbersBlock = (live: HomeLive): string | null =>
  live.numbers.length === 0 ? null : `<dl class="four">${live.numbers.map((x) => `<div class="t t-${x.tone}"><dt>${e(x.what)}</dt><dd>${count(x.n)}</dd></div>`).join("")}</dl>`;

export const planBlock = (live: HomeLive, level: number): string | null => {
  const p = live.plan;
  if (p === null || p.rows.length === 0) return null;
  return `<div class="box"><div class="bh t t-red"><img src="/art/${p.picture}.webp" width="44" height="44" alt="" loading="lazy"><div class="grow"><h${level}>${e(p.title)}</h${level}><p>${count(p.total)} problems</p></div><a class="btn main sm" href="${e(p.href)}">Open the plan</a></div><ol class="prow">${p.rows
    .map((r) => `<li><i class="ck" aria-hidden="true"></i><a href="${e(r.href)}">${e(r.title)}</a>${r.level === null ? "" : `<span class="lv ${r.level}">${LEVEL[r.level]}</span>`}</li>`)
    .join("")}</ol></div>`;
};

// ---- the plan that moves ---------------------------------------------------------------------------------------------

export const MOVES = [
  ["none", "As planned", "calendar-check"],
  ["off", "3 holidays", "tree-palm"],
  ["exam", "Exam week", "graduation-cap"],
  ["more", "Longer weekends", "sun"],
] as const satisfies readonly (readonly [string, string, IconName])[];
export type Move = (typeof MOVES)[number][0];
export const MOVE_DAYS = 21;
export const MOVE_TASKS = 20;
const DAY_NAMES = "MTWTFSS";
/** Days nothing is planned on. */
const free = (move: Move, day: number) => (move === "off" && day >= 3 && day <= 5) || (move === "exam" && day >= 7 && day <= 11);
const room = (move: Move, day: number) => (free(move, day) ? 0 : day % 7 > 4 ? (move === "more" ? 4 : 2) : 1);
/** Where each task goes: its day and its place in it. The same sum web public/home.js does when a button is pressed. */
export function laidOut(move: Move): readonly (readonly [day: number, place: number])[] {
  const out: (readonly [number, number])[] = [];
  let day = 0;
  let n = 0;
  for (let i = 0; i < MOVE_TASKS; i++) {
    while (n >= room(move, day)) {
      day++;
      n = 0;
    }
    out.push([day, n++]);
  }
  return out;
}
export const movesBlock = (): string => {
  const at = laidOut("none");
  const last = at.at(-1)![0];
  return `<div class="box shf"><div class="bh"><div class="pills js" role="group" aria-label="What changed">${MOVES.map(([id, label, ic], i) => `<button type="button" class="pill" data-move="${id}" aria-pressed="${i === 0}">${icon(ic)}${label}</button>`).join("")}</div><p id="lastday" aria-live="polite">Last day: <b>day ${last + 1}</b></p></div><div class="shg" id="shg" aria-hidden="true">${Array.from({ length: MOVE_DAYS }, (_, d) => `<i class="c" style="left:calc(${d}*100%/${MOVE_DAYS})"><b>${DAY_NAMES[d % 7]}</b></i>`).join("")}${at
    .map(([d, n], i) => `<span class="k t t-${turn(Math.floor(i / 2.5))}" style="left:calc(${d}*100%/${MOVE_DAYS} + var(--p));bottom:calc(${n}*var(--u))"></span>`)
    .join("")}<em id="lastmark" style="left:calc(${last + 0.5}*100%/${MOVE_DAYS})"></em></div></div>`;
};

export const coursesBlock = (live: HomeLive, level: number): string | null => (live.courses.length === 0 ? null : cards(live.courses, level, 340));
export const subjectsBlock = (live: HomeLive, level: number): string | null => (live.subjects.length === 0 ? null : cards(live.subjects, level, 360));

export const sahayakBlock = (live: HomeLive, level: number): string => {
  const face = `<img src="/art/sahayak.webp" width="32" height="32" alt="" loading="lazy">`;
  return `<div class="half"><div class="card t t-violet sh1"><div><h${level}>On every page</h${level}>${live.sahayak === "soon" ? `<p class="soon">Coming soon</p>` : ""}<p>A problem or a lesson: it knows which one is open.</p></div><img src="/art/sahayak.webp" width="170" height="170" alt="" loading="lazy"></div><div class="box talk"><p class="me"><span class="vh">You: </span>I tried every pair and it is too slow.</p><div class="it1">${face}<p><span class="vh">Sahayak: </span>Good, that is the right first step. You have 10<sup>5</sup> poles. If you start from both ends, which pole can you safely drop?</p></div><p class="me"><span class="vh">You: </span>The shorter one?</p><div class="it1">${face}<p><span class="vh">Sahayak: </span>Yes. Say why, then write the loop.</p></div></div></div>`;
};

export const roundsBlock = (live: HomeLive): string | null =>
  live.rounds.length === 0
    ? null
    : `<ul class="box mq">${live.rounds.map((c) => `<li><a href="${e(c.href)}"><b>${e(c.name)}</b><span>${c.minutes.join(", ")} min</span></a></li>`).join("")}</ul><p class="meta small">Written by us in the style of each company. The names belong to them.</p>`;

/** Days, hours, minutes and seconds left; web public/home.js counts them down. */
const left = (ms: number): readonly (readonly [string, string])[] => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return ([["days", Math.floor(s / 86_400)], ["hours", Math.floor(s / 3600) % 24], ["min", Math.floor(s / 60) % 60], ["sec", s % 60]] as const).map(([what, n]) => [String(n).padStart(2, "0"), what]);
};
export const contestBlock = (live: HomeLive, level: number): string | null => {
  const c = live.contest;
  if (c === null) return null;
  const starts = Date.parse(c.startsAt);
  const when = new Date(starts).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const minutes = Math.round((Date.parse(c.endsAt) - starts) / 60_000);
  const long = minutes % 60 === 0 ? `${minutes / 60} hour${minutes === 60 ? "" : "s"}` : `${minutes} minutes`;
  const on = starts <= live.now;
  return `<div class="card t t-pink nxt"><div class="grow"><h${level}>${e(c.title)}</h${level}><p>${on ? "Running now" : `<time datetime="${e(c.startsAt)}">${e(when)}</time>`}. ${count(c.problems)} problem${c.problems === 1 ? "" : "s"}, ${long}.</p></div><img src="/art/icpc.webp" width="90" height="90" alt="" loading="lazy">${
    on ? "" : `<div class="cdn" id="cdn" role="timer" aria-label="Time until it starts" data-at="${e(c.startsAt)}">${left(starts - live.now).map(([n, what]) => `<div><b>${n}</b><span>${what}</span></div>`).join("")}</div>`
  }<a class="btn main" href="${e(c.href)}">See the round</a></div>`;
};

export const stagesBlock = (live: HomeLive): string | null =>
  live.stages.length === 0
    ? null
    : `<ol class="stp" start="0">${live.stages
        .map((s, i) => `<li class="t t-${turn(i)}" style="height:${(24 + (i * 76) / Math.max(1, live.stages.length - 1)).toFixed(2)}%"><a href="${e(live.stagesHref)}" title="${e(s.title)}"><span aria-hidden="true">${i}</span><span class="vh">Stage ${i}: ${e(s.title)}, </span><small>${count(s.problems)}<span class="vh"> problems</span></small></a></li>`)
        .join("")}</ol>`;

// ---- the kinds of problems ------------------------------------------------------------------------------------------

const rowsOf = (rows: HomeTrack["rows"]) =>
  `<ol class="prow">${rows.map((r) => `<li><i class="ck" aria-hidden="true"></i><a href="${e(r.href)}">${e(r.title)}</a>${r.level === null ? "" : `<span class="lv ${r.level}">${LEVEL[r.level]}</span>`}</li>`).join("")}</ol>`;
/** A tab for each kind, its path as steps that say their names. Without a script every kind stands under the one before, whole. */
export const tracksBlock = (live: HomeLive, level: number): string | null => {
  if (live.tracks.length < 2) return null;
  const tab = (t: HomeTrack, i: number) => `<button type="button" role="tab" id="tb-${t.id}" aria-controls="tk-${t.id}" aria-selected="${i === 0}"${i === 0 ? "" : ' tabindex="-1"'} class="t t-${t.tone}"><b>${e(t.name)}</b><span>${count(t.total)}</span></button>`;
  const panel = (t: HomeTrack, i: number) => {
    const first = t.path[0]!;
    const steps = t.path.map((p, n) => `<li style="height:${Math.round(t.path.length === 1 ? 100 : 26 + (n * 74) / (t.path.length - 1))}%"><button type="button"${n === 0 ? ' class="on"' : ""} data-n="${p.problems}" aria-label="${e(p.title)}, ${problems(p.problems)}"></button></li>`);
    return `<div class="tkp t t-${t.tone}${i === 0 ? " on" : ""}" id="tk-${t.id}" role="tabpanel" aria-labelledby="tb-${t.id}"><div class="tkh"><div><h${level}>${e(t.asked)}</h${level}><p>${e(t.line)}</p></div><a class="btn main" href="${e(t.href)}">Open ${e(t.name)}</a></div><p class="tks js" aria-live="polite"><b>${e(first.title)}</b> <span>${problems(first.problems)}</span></p><ol class="tkb js" aria-label="Its path, step by step">${steps.join("")}</ol>${rowsOf(t.rows)}</div>`;
  };
  return `<div class="box tk"><div class="tkl js" role="tablist" aria-label="Kinds of problems">${live.tracks.map(tab).join("")}</div><div>${live.tracks.map(panel).join("")}</div></div>`;
};

// ---- projects, labs, work with AI, battles --------------------------------------------------------------------------

/** Some of Seat Hold's checks, as content/projects/seat-hold has them (public-html.test.ts holds them to it), and whether a learner sees it run. */
export const SEAT_CHECKS: readonly (readonly [check: string, shown: boolean])[] = [
  ["A held seat is not in the free list", true],
  ["The second person gets 409", true],
  ["After 5 minutes the seat is free again", true],
  ["Two people press one seat in the same moment", false],
  ["Twenty people, three seats, one moment", false],
  ["Sold seats stay sold after a restart", false],
];
const KIND = { build: ["Build", "green"], fix: ["Fix", "red"], design: ["Design", "gold"], ai: ["AI", "violet"] } as const;
export const projectsBlock = (live: HomeLive, level: number): string | null => {
  const p = live.projects;
  if (p === null || (p.lead === null && p.cards.length === 0)) return null;
  const lead = p.lead === null ? "" : `<div class="box"><div class="bh"><div class="grow"><h${level}>${e(p.lead.title)}</h${level}><p>${e(p.lead.summary)}</p></div><a class="btn main sm" href="${e(p.lead.href)}">Open it</a></div><ol class="ckl">${SEAT_CHECKS.map(([check, shown], i) => `<li><span class="tik" style="--i:${i}">${icon("check")}</span><span class="grow">${check}</span><small>${shown ? "You see this check" : "Hidden check"}</small></li>`).join("")}</ol></div>`;
  return `<div class="${lead === "" ? "" : "pj"}">${lead}<ul class="pj2">${p.cards
    .map((c) => `<li class="card t t-${KIND[c.kind][1]}"><p class="kd"><b>${KIND[c.kind][0]}</b><span>${c.minutes} min, ${c.level}</span></p><h${level}><a class="all" href="${e(c.href)}">${e(c.title)}</a></h${level}><p>${e(c.summary)}</p></li>`)
    .join("")}</ul></div>`;
};

/** The Mandi prices lab's own table, its first rows and the answer to the question, counted from content/labs/mandi-prices (public-html.test.ts). */
export const LAB_ROWS = { total: 12_000, first: [["Mandsaur", "Garlic", 7510, 907], ["Kolar", "Onion", 1570, 662], ["Mandsaur", "Onion", 1460, 296], ["Pimpalgaon", "Garlic", 8660, 145], ["Lasalgaon", "Potato", 810, 881]], onions: [["Azadpur", 300_452], ["Indore", 295_507], ["Mandsaur", 291_362], ["Lasalgaon", 290_462], ["Kolar", 289_623], ["Pimpalgaon", 277_639], ["Hubballi", 272_682]] } as const;
export const labsBlock = (live: HomeLive, level: number): string | null => {
  if (live.labs === null || live.labs.sample === null) return null;
  const table = (head: readonly string[], rows: readonly (readonly (string | number)[])[]) =>
    `<table><thead><tr>${head.map((h) => `<th scope="col"${h === "mandi" || h === "crop" ? "" : ' class="num"'}>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => (typeof v === "number" ? `<td class="num">${count(v)}</td>` : `<td>${v}</td>`)).join("")}</tr>`).join("")}</tbody></table>`;
  return `<div class="box nb"><div class="nbc"><h${level}>Which mandi got the most onions in the year?</h${level}><pre tabindex="0"><code><span class="com"># ${count(LAB_ROWS.total)} rows: date, mandi, state, crop, price, arrivals</span>
onion = df[df[<span class="str">"crop"</span>] == <span class="str">"Onion"</span>]
onion.groupby(<span class="str">"mandi"</span>)[<span class="str">"arrivals"</span>].sum().sort_values(ascending=<span class="kw">False</span>)</code></pre><div class="btns"><button type="button" class="btn sm js" data-run>${icon("play")}Run this cell</button> <a class="btn sm" href="${e(live.labs.sample)}">Open this lab</a></div></div><div class="nbo" aria-live="polite"><div><p>The first ${LAB_ROWS.first.length} of ${count(LAB_ROWS.total)} rows</p>${table(["mandi", "crop", "price", "arrivals"], LAB_ROWS.first)}</div><div hidden><p>The answer, most first</p>${table(["mandi", "arrivals"], LAB_ROWS.onions)}</div></div></div><p class="meta small">The mandis are real. The numbers are made up for practice.</p>`;
};

/** What the page says an AI wrote, with the line that is wrong in it: web public/home.js runs the same code for its answer (public-html.test.ts). */
export const AI_CODE = ["function hottest(days) {", "  let best = 0;", "  for (const d of days) {", "    if (d > best) best = d;", "  }", "  return best;", "}"] as const;
export const AI_WRONG = 1;
export const aiBlock = (live: HomeLive, level: number): string | null =>
  !live.ai
    ? null
    : `<div class="box bug"><div class="bga"><h${level}>Return the hottest day of the week.</h${level}><p>An AI wrote this. It works for Delhi in May. One line is wrong for Leh in January.<span class="js"> Press it.</span></p><p class="bgo" id="bugsay" aria-live="polite"></p></div><ol class="bgl">${AI_CODE.map((line, i) => `<li><button type="button" data-bug="${i}"><span>${i + 1}</span><code>${e(line).replace(/\b(function|let|for|const|of|if|return)\b/g, '<i class="kw">$1</i>')}</code></button></li>`).join("")}</ol></div>`;

/** A battle that is a sample and says so; web public/home.js plays it. Without a script it stands at its end. */
export const BATTLE_TESTS = 18;
export const battlesBlock = (live: HomeLive): string | null => {
  if (!live.battles) return null;
  const side = (who: string, cls: string, passed: number) => `<div class="bts ${cls}"><p>${who}</p><b>${passed}</b><div class="btb" aria-hidden="true">${Array.from({ length: BATTLE_TESTS }, (_, i) => `<i${i < passed ? ' class="f"' : ""}></i>`).join("")}</div></div>`;
  return `<div class="bt" id="battle">${side("You", "you", BATTLE_TESTS)}<div class="btm"><b>05:54</b><p>You won</p></div>${side("Your friend", "opp", 13)}</div><p class="meta small">A sample battle. Each square is one hidden test.</p>`;
};

/** The hero's form: a plain GET, so it works before any script; My Prep reads `say` and plans from it. */
export const GOALS = ["Campus placement in 3 months", "FAANG interview in 6 months", "ICPC regionals in 10 weeks"] as const;
export const goalForm = (slug: string): string => {
  const to = `/practice/${encodeURIComponent(slug)}/plan/ask`;
  return `<form class="hq" action="${e(to)}">${icon("target")}<label class="vh" for="say">Your goal</label><input id="say" name="say" maxlength="300" placeholder="Placement in 3 months, 2 hours a day" autocomplete="off"><button class="btn main">Plan it</button></form><ul class="hc">${GOALS.map((g) => `<li><a class="btn sm" href="${e(`${to}?${new URLSearchParams({ say: g }).toString()}`)}">${g}</a></li>`).join("")}</ul>`;
};

/** What the dots become, in turn; the words are web public/dots.js `SHAPES`, and home.js marks the one on show. */
export const SHAPES = [
  ["code", "Code it", "Problems that start at printing one line.", "code-xml"],
  ["tree", "Design it", "Classes, then whole systems.", "network"],
  ["cup", "Win it", "Company rounds and battles, on a clock.", "trophy"],
  ["tick", "See it Accepted", "The best word on the screen.", "circle-check"],
] as const satisfies readonly (readonly [string, string, string, IconName])[];
export const pauseButton = `<button type="button" class="ib js" data-pause aria-label="Pause the animation">${icon("pause", "ic on")}${icon("play", "ic off")}</button>`;
export const heroDots = `<canvas data-dots="${SHAPES.map(([id]) => id).join(" ")}" data-place="beside" aria-hidden="true"></canvas>`;
export const heroShapes = `<div class="cpw js"><div class="cps" role="group" aria-label="Shapes the dots take">${SHAPES.map(([id, name, line, ic], i) => `<button type="button" data-shape="${id}" aria-pressed="${i === 0}"><b>${icon(ic)}${name}</b><span>${line}</span></button>`).join("")}</div>${pauseButton}</div>`;
