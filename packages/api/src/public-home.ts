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
export interface HomeLive {
  readonly numbers: readonly { readonly n: number; readonly what: string; readonly tone: HomeTone }[];
  readonly plan: { readonly title: string; readonly picture: string; readonly total: number; readonly href: string; readonly rows: readonly { readonly title: string; readonly href: string; readonly level: "easy" | "medium" | "hard" | null }[] } | null;
  readonly courses: readonly HomeCard[];
  readonly rounds: readonly { readonly name: string; readonly href: string }[];
  readonly subjects: readonly HomeCard[];
  readonly contest: { readonly title: string; readonly startsAt: string; readonly endsAt: string; readonly problems: number; readonly href: string } | null;
  readonly stages: readonly { readonly title: string; readonly problems: number }[];
  readonly stagesHref: string;
  /** Whether Sahayak answers now, or is coming with the paid plan. */
  readonly sahayak: "on" | "soon";
  readonly now: number;
}

/** Nothing of the site's: for the preview of words alone, and the tests. */
export const EMPTY_HOME: HomeLive = { numbers: [], plan: null, courses: [], rounds: [], subjects: [], contest: null, stages: [], stagesHref: "", sahayak: "soon", now: 0 };

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const TONES: readonly HomeTone[] = ["blue", "violet", "sky", "gold", "red", "pink", "navy", "teal", "green"];
const turn = (i: number) => TONES[i % TONES.length]!;
const LEVEL = { easy: "Easy", medium: "Medium", hard: "Hard" } as const;

/** A section of the home page: a very large heading, its words beside it, and the block under both. */
export const homeSection = (s: PublicSection, level: 1 | 2, block: string, more = ""): string =>
  `<div class="hd3"><h${level} class="x">${e(s.title.en)}</h${level}><div>${s.body.en === "" ? "" : `<p>${inlineHtml(s.body.en)}</p>`}${more}</div></div>${block}`;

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
    : `<ul class="box mq">${live.rounds.map((c) => `<li><a href="${e(c.href)}"><span class="lgt" aria-hidden="true">${e([...c.name][0]?.toUpperCase() ?? "")}</span>${e(c.name)}</a></li>`).join("")}</ul><p class="meta small">Written by us in the style of each company. The names belong to them.</p>`;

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

/** The hero's form: a plain GET, so it works before any script; My Prep reads `say` and plans from it. */
export const GOALS = ["FAANG interview in 6 months", "Campus placement in 3 months", "ICPC regionals in 10 weeks"] as const;
export const goalForm = (slug: string): string => {
  const to = `/practice/${encodeURIComponent(slug)}/plan/ask`;
  return `<form class="hq" action="${e(to)}">${icon("target")}<label class="vh" for="say">Your goal</label><input id="say" name="say" maxlength="300" placeholder="Placement in 3 months, 2 hours a day" autocomplete="off"><button class="btn main">Plan it</button></form><ul class="hc">${GOALS.map((g) => `<li><a class="btn sm" href="${e(`${to}?${new URLSearchParams({ say: g }).toString()}`)}">${g}</a></li>`).join("")}</ul>`;
};

/** What the dots become, in turn; the words are web public/dots.js `SHAPES`, and home.js marks the one on show. */
export const SHAPES = [
  ["code", "Write the first line", "A short lesson, then problems on it.", "code-xml"],
  ["tree", "Learn DSA in order", "One idea at a time.", "network"],
  ["cup", "Reach the final round", "The offer, and the ICPC World Finals.", "trophy"],
  ["tick", "See it Accepted", "The best word on the screen.", "circle-check"],
] as const satisfies readonly (readonly [string, string, string, IconName])[];
export const pauseButton = `<button type="button" class="ib js" data-pause aria-label="Pause the animation">${icon("pause", "ic on")}${icon("play", "ic off")}</button>`;
export const heroDots = `<canvas data-dots="${SHAPES.map(([id]) => id).join(" ")}" data-place="beside" aria-hidden="true"></canvas>`;
export const heroShapes = `<div class="cpw js"><div class="cps" role="group" aria-label="Shapes the dots take">${SHAPES.map(([id, name, line, ic], i) => `<button type="button" data-shape="${id}" aria-pressed="${i === 0}"><b>${icon(ic)}${name}</b><span>${line}</span></button>`).join("")}</div>${pauseButton}</div>`;
