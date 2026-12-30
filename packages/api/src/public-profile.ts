import { PROJECT_LANGUAGE_NAMES, type ActivityDay, type ProfileBody, type ProfileLink, type ProfileSectionId, type ProfileTotals } from "@parikshaa/core";
import type { ProjectDone } from "@parikshaa/store";
import type { ShownProof, SolvedKind } from "./learn-space.js";
import { shell, wrap, type PublicFrame } from "./public-html.js";
import { icon } from "./public-icons.js";
import { escapeHtml as e } from "./public-markdown.js";

/**
 * A learner's own page, `/u/<username>` (docs/learn/PROOF-BUILD.md P1), as a whole HTML document like the other outside
 * pages (public-html.ts): what they have shown they can do first, then the year, the contests, what they solved, and what
 * they wrote about themselves, marked as theirs. Only what the profile's view holds is here (learn-space.ts `view`), so a
 * part its owner keeps back is not in the page at all.
 */

type Share = { readonly solved: number; readonly of: number };
export interface ProfilePageData {
  readonly username: string;
  readonly name: string;
  readonly joinedAt: string;
  readonly today: string;
  readonly sections: readonly ProfileSectionId[];
  readonly body: ProfileBody;
  readonly days: readonly ActivityDay[];
  readonly totals: ProfileTotals | null;
  readonly kinds: Readonly<Record<SolvedKind, Readonly<Record<"easy" | "medium" | "hard", Share>>>> | null;
  readonly topics: readonly { readonly tag: string; readonly solved: number; readonly of: number }[];
  readonly badges: readonly { readonly id: string; readonly title: string; readonly line: string }[];
  readonly contests: { readonly rating: number | null; readonly title: string; readonly history: readonly { readonly contest: string; readonly rank: number; readonly field: number; readonly after: number; readonly at: string }[] } | null;
  readonly proof: ShownProof | null;
  /** The projects they did here, within the time and before our answer, best first. */
  readonly built: readonly ProjectDone[];
  /** What this site calls the three levels. */
  readonly levels: { readonly easy: string; readonly medium: string; readonly hard: string };
  /** The two pictures' addresses. */
  readonly cards: { readonly wide: string; readonly story: string };
}

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const some = (n: number, one: string, many: string) => `${count(n)} ${n === 1 ? one : many}`;
const DATE = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const MONTH = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const MONTH_YEAR = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
const FULL = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const when = (iso: string) => `<time datetime="${e(iso)}">${DATE.format(new Date(iso))}</time>`;
const span = (from: string, to: string | null) => `${MONTH_YEAR.format(new Date(`${from}-01`))} to ${to === null ? "now" : MONTH_YEAR.format(new Date(`${to}-01`))}`;

const box = (id: string, title: string, inner: string, side = "", cls = "") => `<section class="box pb${cls}" id="${id}" aria-labelledby="${id}-h"><div class="bh"><h2 class="grow" id="${id}-h">${e(title)}</h2>${side}</div>${inner}</section>`;
const theirs = `<span class="meta">In their own words</span>`;

// --- the year -------------------------------------------------------------------------------------------------

const DAY_MS = 86_400_000;
const CELL = 15;
const doneOn = (d: ActivityDay) => d.problems + d.quizzes + d.lessons + d.contests;
const shade = (n: number) => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);
function yearBox(d: ProfilePageData): string {
  const by = new Map(d.days.map((x) => [x.day, doneOn(x)]));
  const end = Date.parse(`${d.today}T00:00:00Z`);
  const start = end - 364 * DAY_MS;
  // Weeks start on Monday.
  const first = start - ((new Date(start).getUTCDay() + 6) % 7) * DAY_MS;
  let cells = "";
  let names = "";
  let month = "";
  let named = -9;
  for (let ms = start; ms <= end; ms += DAY_MS) {
    const day = new Date(ms).toISOString().slice(0, 10);
    const week = Math.floor((ms - first) / (7 * DAY_MS));
    if (day.slice(0, 7) !== month) {
      month = day.slice(0, 7);
      // A month's name needs room before the next: the first one, when little of it is left, has none.
      if (week - named > 2 && (names !== "" || day.slice(8) <= "10")) {
        names += `<text x="${30 + week * CELL}" y="12">${MONTH.format(ms)}</text>`;
        named = week;
      }
    }
    const n = by.get(day) ?? 0;
    cells += `<rect class="h${shade(n)}" x="${30 + week * CELL}" y="${20 + (Math.floor((ms - first) / DAY_MS) % 7) * CELL}" width="12" height="12" rx="2.5">${n === 0 ? "" : `<title>${count(n)} on ${FULL.format(ms)}</title>`}</rect>`;
  }
  const width = 30 + (Math.floor((end - first) / (7 * DAY_MS)) + 1) * CELL;
  const t = d.totals!;
  return box(
    "year",
    `${some(t.contributions, "thing done", "things done")} in the last year`,
    `<div class="heat" data-end tabindex="0" role="group" aria-label="The year, day by day"><svg viewBox="0 0 ${width} 125" style="min-width:${Math.round(width * 0.9)}px" role="img" aria-label="${e(`${some(t.contributions, "thing done", "things done")} on ${some(t.activeDays, "day", "days")} of the last year`)}">${names}${["Mon", "Wed", "Fri"].map((x, i) => `<text x="0" y="${30 + i * 2 * CELL}">${x}</text>`).join("")}${cells}</svg></div><p class="in1 meta">${some(t.activeDays, "active day", "active days")}. ${some(t.currentRun, "day", "days")} in a row now, ${count(t.bestRun)} at the longest. Problems, quizzes, lessons and contests count.</p>`,
  );
}

// --- a line over time -----------------------------------------------------------------------------------------

/**
 * Points in the order they came, evenly apart; at the left the highest and the lowest. The drawing is stretched to its
 * box, so its lines keep their width and the numbers are words of the page: both read alike on a phone and a laptop.
 */
function lineHtml(points: readonly number[], label: string): string {
  const [low, high] = [Math.min(...points), Math.max(...points)];
  const at = points.map((v, i) => `${(points.length === 1 ? 50 : 2 + (i * 96) / (points.length - 1)).toFixed(2)} ${(high === low ? 50 : 6 + ((high - v) * 88) / (high - low)).toFixed(2)}`);
  return `<div class="gr"><p aria-hidden="true"><span>${high}</span>${high === low ? "" : `<span>${low}</span>`}</p><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="${e(label)}"><path class="gl" d="${high === low ? "M0 50H100" : "M0 6H100M0 94H100"}"/><path class="gp" d="M${at.join("L")}"/>${points.length > 40 ? "" : `<path class="gd" d="${at.map((p) => `M${p}h0`).join("")}"/>`}</svg></div>`;
}

function proofBox(p: ShownProof, solved: number): string {
  const day = (x: { readonly day: string }) => DATE.format(new Date(`${x.day}T00:00:00+05:30`));
  const line = p.graph.length < 2 ? "" : `<div class="in1">${lineHtml(p.graph.map((x) => x.score), `The score went from ${p.graph[0]!.score} to ${p.graph.at(-1)!.score} between ${day(p.graph[0]!)} and ${day(p.graph.at(-1)!)}`)}</div>`;
  return box("proof", "Checked, with evidence", `<dl class="nums"><div><dt>Pramaan Score</dt><dd>${count(p.score)}<small> of 900</small></dd></div><div><dt>Verified solves</dt><dd>${count(p.verified.total)}${solved < p.verified.total ? "" : `<small> of ${count(solved)} solved</small>`}</dd></div></dl>${line}<p class="in1 meta">Verified: after the solution passed, they answered questions about their own code.</p>`, "", " o2");
}

function contestsBox(c: NonNullable<ProfilePageData["contests"]>): string {
  const latest = c.history.slice(-8).reverse();
  return box(
    "contests",
    "Contests",
    `${c.history.length < 2 ? "" : `<div class="in1">${lineHtml(c.history.map((x) => x.after), `Rating after each of ${c.history.length} contests: ${c.history[0]!.after} after the first, ${c.history.at(-1)!.after} now`)}</div>`}<table class="ct"><thead><tr><th scope="col">Contest</th><th scope="col">Rank</th><th scope="col">Rating</th></tr></thead><tbody>${latest
      .map((x) => `<tr><th scope="row">${e(x.contest === "" ? "Contest" : x.contest)}<span class="meta">${when(x.at)}</span></th><td>${count(x.rank)}<span class="meta"> of ${count(Math.max(x.field, x.rank))}</span></td><td>${x.after}</td></tr>`)
      .join("")}</tbody></table>${c.history.length > latest.length ? `<p class="in1 meta">The last ${latest.length} of ${count(c.history.length)}.</p>` : ""}`,
    c.rating === null ? "" : `<p><b>${c.rating}</b>${c.title === "" ? "" : `, ${e(c.title)}`}</p>`,
  );
}

const KINDS: readonly (readonly [SolvedKind, string])[] = [["dsa", "DSA"], ["sql", "SQL"], ["web", "Web"], ["ml", "Machine learning"], ["fde", "Forward deployed engineering"], ["lld", "Low-level design"], ["hld", "System design"]];
const LEVELS = ["easy", "medium", "hard"] as const;
export const solvedIn = (levels: Readonly<Record<(typeof LEVELS)[number], Share>>) => LEVELS.reduce((n, l) => n + levels[l].solved, 0);
function solvedBox(kinds: NonNullable<ProfilePageData["kinds"]>, names: ProfilePageData["levels"]): string {
  const with1 = KINDS.filter(([id]) => solvedIn(kinds[id]) > 0);
  if (with1.length === 0) return box("solved", "Problems solved", `<p class="in1">None yet.</p>`);
  return box(
    "solved",
    "Problems solved",
    with1
      .map(([id, name]) => `<div class="kd"><h3>${name}<span>${count(solvedIn(kinds[id]))}</span></h3><ul>${LEVELS.filter((l) => kinds[id][l].of > 0).map((l) => `<li><span class="lv ${l}">${e(names[l])}</span><span>${count(kinds[id][l].solved)}<span class="meta"> of ${count(kinds[id][l].of)}</span></span></li>`).join("")}</ul></div>`)
      .join(""),
  );
}

const LANGUAGE: Readonly<Record<string, string>> = PROJECT_LANGUAGE_NAMES;
const builtBox = (built: ProfilePageData["built"]) =>
  box(
    "built",
    "Projects built here",
    `<ul class="en">${built.slice(0, 12).map((p) => `<li><b>${e(p.title)}</b><span class="meta">${p.points} of 100 points in ${e(LANGUAGE[p.language] ?? p.language)}, ${when(p.at)}</span></li>`).join("")}</ul>${built.length > 12 ? `<p class="in1 meta">And ${built.length - 12} more.</p>` : ""}`,
    `<span class="meta">Against the clock, with hidden checks</span>`,
  );

const topicsBox = (topics: ProfilePageData["topics"]) =>
  box(
    "topics",
    "By topic",
    `<ul class="tp">${topics
      .slice(0, 12)
      .map((t) => `<li><span>${e(t.tag)}</span><span class="br" aria-hidden="true"><i style="width:${Math.max(2, Math.round((100 * t.solved) / t.of))}%"></i></span><span class="meta">${count(t.solved)} of ${count(t.of)}</span></li>`)
      .join("")}</ul>`,
  );

// --- what they wrote -------------------------------------------------------------------------------------------

/** A link a learner gave: never vouched for, and nothing passes to it. */
const out = (l: { readonly url: string; readonly label: string }) => `<a href="${e(l.url)}" rel="noopener noreferrer nofollow ugc">${e(l.label)}</a>`;
const links = (id: string, title: string, list: readonly ProfileLink[], unverified: boolean) =>
  box(id, title, `<ul class="en">${list.map((l) => `<li>${out(l)}${unverified ? `<span class="meta">${e(new URL(l.url).hostname.replace(/^www\./, ""))}. Not verified</span>` : ""}</li>`).join("")}</ul>`, "", " o9");

function written(d: ProfilePageData): { readonly left: string; readonly main: string } {
  const b = d.body;
  const main = [
    b.projects.length === 0 ? "" : box("projects", "Projects", `<ul class="en">${b.projects.map((p) => `<li><b>${p.link === "" ? e(p.title) : out({ url: p.link, label: p.title })}</b>${p.what === "" ? "" : `<p>${e(p.what)}</p>`}${p.tech.length === 0 ? "" : `<span class="meta">${e(p.tech.join(", "))}</span>`}</li>`).join("")}</ul>`, theirs),
    b.work.length === 0 ? "" : box("work", "Work", `<ul class="en">${b.work.map((w) => `<li><b>${e(w.role === "" ? w.place : `${w.role}, ${w.place}`)}</b><span class="meta">${span(w.from, w.to)}</span>${w.what === "" ? "" : `<p>${e(w.what)}</p>`}</li>`).join("")}</ul>`, theirs),
    b.education.length === 0 ? "" : box("studies", "Studies", `<ul class="en">${b.education.map((s) => `<li><b>${e(s.place)}</b>${s.course === "" ? "" : `<span>${e(s.course)}</span>`}<span class="meta">${span(s.from, s.to)}</span></li>`).join("")}</ul>`, theirs),
  ];
  const left = [
    b.skills.length === 0 ? "" : box("skills", "Skills", `<ul class="sk">${b.skills.map((s) => `<li>${e(s)}</li>`).join("")}</ul>`, "", " o9"),
    b.coding.length === 0 ? "" : links("coding", "On other coding sites", b.coding, true),
    b.social.length === 0 ? "" : links("social", "Elsewhere", b.social, false),
    b.other.length === 0 ? "" : links("other", "Other links", b.other, false),
  ];
  return { left: left.join(""), main: main.join("") };
}

// --- sharing ---------------------------------------------------------------------------------------------------

function shareBox(d: ProfilePageData, url: string, site: string): string {
  const words = `${d.name} on ${site}: ${url}`;
  return `<details class="shr"><summary class="btn">${icon("share-2")}Share</summary><div>
<label for="addr">This page's address</label><div class="ad"><input id="addr" readonly value="${e(url)}"><button type="button" class="btn sm js" data-copy="${e(url)}" data-field="addr">${icon("link")}<span aria-live="polite">Copy link</span></button></div>
<div class="btns"><a class="btn sm" href="https://wa.me/?text=${encodeURIComponent(words)}" target="_blank" rel="noopener noreferrer">WhatsApp<span class="vh"> (opens in a new tab)</span></a><a class="btn sm" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer">LinkedIn<span class="vh"> (opens in a new tab)</span></a></div>
<img src="${e(d.cards.wide)}" width="1200" height="630" loading="lazy" alt="The card for this page, with its name, its numbers and a QR code of its address"><div class="btns"><a class="btn sm" href="${e(d.cards.wide)}" download="${e(d.username)}.png">${icon("download")}Card</a><a class="btn sm" href="${e(d.cards.story)}" download="${e(d.username)}-story.png">${icon("download")}For a story</a></div></div></details>`;
}

const CSS = `
.pf{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);gap:18px;align-items:start}.pf>div{display:grid;gap:18px;min-width:0}#profile{padding-top:32px}
.pf h1{font-size:28px;line-height:1.2}.pb h2,.pb h3{font-size:17px;line-height:1.35}.pb .bh p{color:var(--ink)}.in1{padding:12px 18px;margin:0}.who1{display:grid;gap:12px;justify-items:start}.who1 p{margin:0}.who1 .un{color:var(--ink2)}.fc{display:grid;gap:6px;margin:0;padding:0;list-style:none;color:var(--ink2);font-size:15px}.fc li{display:flex;gap:9px;align-items:center}.fc .ic{color:var(--ink3)}
.ini1{display:grid;place-items:center;width:72px;height:72px;border-radius:18px;background:var(--fill);color:var(--on);font-size:32px;font-weight:600}
.heat{overflow-x:auto;padding:14px 18px 4px}.heat svg{display:block;width:100%}.pb svg text{fill:var(--ink3);font-size:12px}.h0{fill:var(--sunk)}.h1{fill:color-mix(in srgb,var(--ok) 32%,var(--panel))}.h2{fill:color-mix(in srgb,var(--ok) 54%,var(--panel))}.h3{fill:color-mix(in srgb,var(--ok) 77%,var(--panel))}.h4{fill:var(--ok)}
.gr{display:flex;gap:12px;height:170px}.gr p{display:flex;flex-direction:column;justify-content:space-between;margin:0;color:var(--ink3);font-size:14px;line-height:1.4;font-variant-numeric:tabular-nums}.gr svg{flex:1;min-width:0;height:100%}.gr path{vector-effect:non-scaling-stroke}.gl{fill:none;stroke:var(--row)}.gp{fill:none;stroke:var(--fill);stroke-width:2.5;stroke-linejoin:round}.gd{stroke:var(--fill);stroke-width:9;stroke-linecap:round}
.nums{display:flex;flex-wrap:wrap;gap:14px 44px;margin:0;padding:16px 18px 6px}.nums dt{color:var(--ink2);font-size:15px}.nums dd{margin:0;font-size:38px;font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums}.nums small{font-size:15px;font-weight:450;color:var(--ink3)}
.ct{width:100%;border-collapse:collapse;font-size:15px}.ct :is(th,td){padding:10px 18px;border:0;border-top:1px solid var(--row);text-align:right;font-weight:450;font-variant-numeric:tabular-nums;background:none}.ct :is(th:first-child){text-align:left}.ct thead th{color:var(--ink3);font-size:14px}.ct tbody th{color:var(--ink)}.ct tbody th .meta{display:block}
.kd{padding:12px 18px;border-top:1px solid var(--row)}.bh+.kd{border-top:0}.kd h3{display:flex;justify-content:space-between}.kd ul{list-style:none;margin:6px 0 0;padding:0}.kd li{display:flex;justify-content:space-between;min-height:30px;align-items:center;font-size:15px;font-variant-numeric:tabular-nums}
.tp{list-style:none;margin:0;padding:8px 18px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 32px}.tp li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:6px 0;font-size:15px}.br{grid-row:2;grid-column:1/-1;height:6px;border-radius:3px;background:var(--sunk);overflow:hidden}.br i{display:block;height:100%;border-radius:3px;background:var(--ok)}
.en,.bd{list-style:none;margin:0;padding:0}.en li,.bd li{display:grid;gap:3px;padding:12px 18px;border-top:1px solid var(--row);font-size:15px}.en li:first-child,.bd li:first-child{border-top:0}.en p{margin:0;color:var(--ink2)}.en a{display:inline-block;padding:4px 0;justify-self:start}.sk{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:14px 18px;list-style:none;font-size:15px}.sk li{padding:4px 11px;border:1px solid var(--line);border-radius:8px}.bd li{grid-template-columns:auto minmax(0,1fr);gap:0 12px;align-items:center}.bd .ic{grid-row:span 2;color:var(--med)}
.shr{width:100%}.shr summary{list-style:none;width:max-content;min-height:42px}.shr summary::-webkit-details-marker{display:none}.shr>div{margin-top:14px;font-size:15px}.shr .btns{margin-top:12px}.shr img{display:block;width:100%;height:auto;margin-top:14px;border:1px solid var(--line);border-radius:10px}.ad{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.ad input{flex:1 1 150px;min-width:0;height:40px;padding:0 10px;border:1px solid var(--line2);border-radius:10px;background:var(--page);color:var(--ink);font:inherit;font-size:14px}.shr .btn.sm{min-height:40px}
@media (max-width:900px){.pf{grid-template-columns:minmax(0,1fr)}.pf>div{display:contents}.pf .o1{order:-3}.pf .o2{order:-2}.pf .o9{order:1}}@media (max-width:560px){.tp{grid-template-columns:minmax(0,1fr)}.ct :is(th,td){padding:10px 12px}}
`.replace(/\n/g, "");

export function profileHtml(f: PublicFrame, d: ProfilePageData): string {
  const url = `${f.origin}${f.path}`;
  const has = (id: ProfileSectionId) => d.sections.includes(id);
  const solved = d.kinds === null ? 0 : KINDS.reduce((n, [id]) => n + solvedIn(d.kinds![id]), 0);
  const topics = d.topics.filter((t) => t.solved > 0);
  const wrote = written(d);
  const who = `<section class="card who1 o1" aria-label="${e(d.name)}"><span class="ini1" aria-hidden="true">${e([...d.name.trim()][0]?.toUpperCase() ?? "")}</span><div><h1>${e(d.name)}</h1><p class="un">@${e(d.username)}</p></div>${d.body.headline === "" ? "" : `<p>${e(d.body.headline)}</p>`}${d.body.about === "" ? "" : `<p>${e(d.body.about)}</p>`}<ul class="fc"><li>${icon("calendar-days")}<span>Joined ${MONTH_YEAR.format(new Date(d.joinedAt))}</span></li>${
    d.body.education[0] === undefined ? "" : `<li>${icon("graduation-cap")}<span>${e(d.body.education[0].place)}</span></li>`
  }${d.totals === null ? "" : `<li>${icon("flame")}<span>${some(d.totals.currentRun, "day streak", "day streak")}, longest ${count(d.totals.bestRun)}</span></li>`}</ul>${shareBox(d, url, f.siteTitle)}</section>`;
  const left = [
    who,
    has("progress") && d.kinds !== null ? solvedBox(d.kinds, d.levels) : "",
    d.badges.length === 0 ? "" : box("badges", "Badges", `<ul class="bd">${d.badges.slice(0, 12).map((b) => `<li>${icon("award")}<b>${e(b.title)}</b><span class="meta">${e(b.line)}</span></li>`).join("")}</ul>${d.badges.length > 12 ? `<p class="in1 meta">And ${d.badges.length - 12} more.</p>` : ""}`),
    wrote.left,
  ].join("");
  const main = [
    d.proof === null ? "" : proofBox(d.proof, solved),
    d.totals === null ? "" : yearBox(d),
    d.contests === null || d.contests.history.length === 0 ? "" : contestsBox(d.contests),
    d.built.length === 0 ? "" : builtBox(d.built),
    topics.length === 0 ? "" : topicsBox(topics),
    wrote.main,
  ].join("");
  const description = d.body.headline !== "" ? d.body.headline : solved > 0 ? `${some(solved, "problem", "problems")} solved on ${f.siteTitle}.` : `A learner on ${f.siteTitle}.`;
  return shell(
    f,
    {
      title: `${d.name} (@${d.username})`,
      description,
      noindex: !d.body.listed,
      late: "/profile.js",
      css: CSS,
      image: { url: `${f.origin}${d.cards.wide}`, width: 1200, height: 630, alt: `${d.name}'s card on ${f.siteTitle}` },
      ...(d.body.listed ? { jsonLd: [{ "@context": "https://schema.org", "@type": "ProfilePage", url, mainEntity: { "@type": "Person", name: d.name, alternateName: d.username, ...(d.body.headline === "" ? {} : { description: d.body.headline }) } }] } : {}),
    },
    wrap("profile", `<div class="pf"><div>${left}</div><div>${main === "" ? `<section class="box pb"><p class="in1">Nothing is shown here yet.</p></section>` : main}</div></div>`),
  );
}
