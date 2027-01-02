import { createHash } from "node:crypto";
import type { BlogCard, PublicButton, PublicItem, PublicPage, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core";
import { DEMO_SAMPLES } from "./learn-public-defaults.js";
import { languageOf, numbered } from "./public-code.js";
import { CARRIED, TEXT_FONT } from "./public-fonts.js";
import { aiBlock, battlesBlock, contestBlock, coursesBlock, goalForm, heroDots, heroShapes, homeSection, labsBlock, movesBlock, numbersBlock, pauseButton, planBlock, projectsBlock, roundsBlock, sahayakBlock, stagesBlock, subjectsBlock, tracksBlock, type HomeLive } from "./public-home.js";
import { icon, type IconName } from "./public-icons.js";
import { escapeHtml as e, markdownHtml, plainText, topLevel } from "./public-markdown.js";
import { sceneHtml } from "./public-scene.js";
import { PERIODS, PUBLIC_CSS, TABS } from "./public-style.js";

/**
 * The outside pages as whole HTML documents (TP8, TUF-PARITY-PLAN §2 rows 84, 86-88): the landing page, the blog, the
 * plans, the hall of fame and the legal pages, in English, written by the server so that a search engine, a link preview and a phone on a slow line
 * get the words at once. Every page is whole without a script; two of the site's own add to it (`/theme.js`, the learner's
 * own choice of light or dark, and `/home.js`, the dots and the parts that move), and one more (`/exam-return.js`, on the landing page
 * alone: a candidate who reloads an exam at the site's address goes back to it), so the pages' policy stays
 * `script-src 'self'`.
 *
 * Tabs are radio buttons and questions are `<details>`: both work from the keyboard and without a script. The typefaces
 * are Learn's own files (public-fonts.ts), the stylesheet is in the page (public-style.ts), and the pictures are HTML,
 * CSS and inline SVG, but for two drawings of ours from the web app's own `/art/`: the scene at the top of the landing
 * page and, on Parikshaa's own site, the name at the foot. A page asks for nothing else.
 */

export interface PublicNavLink {
  /** How many of them the site has, where the page counted. */
  readonly n?: number;
  readonly label: string;
  readonly href: string;
}

/** What every page is drawn with. */
export interface PublicFrame {
  /** The server's own public address (`PUBLIC_URL`), without a slash at the end: never what a request's Host says. */
  readonly origin: string;
  readonly siteTitle: string;
  /** The site; empty on a page of no site (an address nobody has, on a server without one at its root). */
  readonly slug: string;
  /** A copy of the real site (staging): no page of it is for a search engine. */
  readonly noindex: boolean;
  /** This page's own path, from the origin. */
  readonly path: string;
  /** The landing page's path. */
  readonly home: string;
  readonly nav: readonly PublicNavLink[];
  /** The columns of links at the foot, each with its name; an empty one is not there. */
  readonly foot: readonly { readonly title: string; readonly links: readonly PublicNavLink[] }[];
  /** The exam app's address, where the landing page has taken its place; else null. */
  readonly examHref: string | null;
  /** Whether what a button or an item names is open to learners: one that leads to a screen that is off is not drawn. */
  readonly opens: (to: string) => boolean;
}

export interface Head {
  readonly title: string;
  readonly description: string;
  readonly type?: "website" | "article";
  readonly noindex?: boolean;
  readonly jsonLd?: readonly object[];
  readonly times?: { readonly published: string; readonly modified: string };
  readonly script?: string;
  /** One that waits for the page to be read. */
  readonly late?: string;
  /** A picture made for this page alone (a learner's card), in place of the site's. */
  readonly image?: { readonly url: string; readonly width: number; readonly height: number; readonly alt: string };
  /** The rules of one page's own parts, which no other page carries. */
  readonly css?: string;
}

/** The mark (brand react.tsx `MarkP`): a P whose foot is a tick. */
const mark = (cls: string) => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><path class="mp" d="M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z"/><path class="mc" d="M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z"/></svg>`;
const NAME = /^Parikshaa\b/;
/** The site's name beside the mark; Parikshaa's own is drawn by the stylesheet, as Learn's `Name` is. */
const brandOf = (title: string): string => (NAME.test(title) ? `<span class="nm" aria-hidden="true">${mark("mk")}</span><span class="vh">Parikshaa</span><span>${e(title.replace(NAME, "").trim())}</span>` : `${mark("mk")}<span>${e(title)}</span>`);
const ld = (data: object) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
/** Where a button staff wrote goes: one of Learn's screens, or the address as it is (publicLinkOk checked it). */
export const learnHref = (slug: string, to: string) => (to.startsWith("/") || to.startsWith("https://") ? to : `/practice/${slug}/${to}`);

/** What a link shows where it is shared, when its page has no picture of its own: Parikshaa's card (scripts/brand-kit.mjs). */
const SHARE_CARD = { path: "/share/parikshaa.jpg", width: 1200, height: 630, alt: "Parikshaa: Log kya kahenge? “Selected.”" };

/** The owner's own lines on the home page (2 Jan 2027), which are in Hinglish: said as such, a screen reader reads them right. */
export const HINGLISH_LINES: readonly string[] = ["Log kya kahenge? “Selected.”", "Unhe kehne do. Tum code karo."];
const sentences = (text: string) => text.split(/(?<=[.!?])\s+/);
/** Each sentence of a very large heading on a line of its own; a heading of one is as it is. */
const linesOf = (text: string) => (sentences(text).length === 1 ? e(text) : sentences(text).map((line) => `<span class="ln1">${e(line)}</span>`).join(" "));
/** Its class and language: `two` sets sentences short enough for a line each so that none of them breaks. */
const big = (text: string, cls = "") => {
  const lines = sentences(text);
  const names = [cls, lines.length > 1 && lines.every((line) => line.length <= 17) ? "two" : ""].filter((c) => c !== "").join(" ");
  return `${names === "" ? "" : ` class="${names}"`}${HINGLISH_LINES.includes(text) ? ' lang="hi-Latn"' : ""}`;
};

/** The closing words of the landing page, which its foot says large; other pages' feet have their links and the name. */
interface Closing {
  readonly title: string;
  readonly body: string;
  readonly buttons: string;
}

export function shell(f: PublicFrame, head: Head, main: string, closing: Closing | null = null): string {
  const url = `${f.origin}${f.path}`;
  const title = head.title === f.siteTitle ? head.title : `${head.title} | ${f.siteTitle}`;
  const h = closing === null ? "h2" : "h3";
  const own = NAME.test(f.siteTitle);
  // The card carries Parikshaa's name, so a site under another name keeps the icon.
  const image = head.image ?? (own ? { ...SHARE_CARD, url: `${f.origin}${SHARE_CARD.path}` } : undefined);
  // The home page is drawn once its header and its first section are read whole, which is when the second begins: a slow
  // machine drew what it had, and the rest then moved it (measured 30 Dec 2026). A browser that does not know `expect`
  // draws as it always did.
  const second = closing === null ? undefined : [...main.matchAll(/<section id="([\w-]+)"/g)][1]?.[1];
  return `<!doctype html>
<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(head.description)}">${f.noindex ? '<meta name="robots" content="noindex, nofollow">' : head.noindex === true ? '<meta name="robots" content="noindex, follow">' : ""}
<link rel="canonical" href="${e(url)}">
<meta property="og:type" content="${head.type ?? "website"}"><meta property="og:site_name" content="${e(f.siteTitle)}"><meta property="og:title" content="${e(head.title)}"><meta property="og:description" content="${e(head.description)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image?.url ?? `${f.origin}/icons/icon-512.png`)}">${image === undefined ? "" : `<meta property="og:image:width" content="${image.width}"><meta property="og:image:height" content="${image.height}"><meta property="og:image:alt" content="${e(image.alt)}">`}<meta property="og:locale" content="en_IN"><meta name="twitter:card" content="${image === undefined ? "summary" : "summary_large_image"}">${
    head.times === undefined ? "" : `<meta property="article:published_time" content="${e(head.times.published)}"><meta property="article:modified_time" content="${e(head.times.modified)}">`
  }
<link rel="icon" href="/icons/icon-192.png">${second === undefined ? "" : `<link rel="expect" href="#${second}" blocking="render">`}${closing === null ? "" : `<script type="application/json" id="faces">${CARRIED}</script>`}<script src="/theme.js"></script>${head.script === undefined ? "" : `<script src="${e(head.script)}"></script>`}${closing === null ? `<link rel="preload" href="${TEXT_FONT}" as="font" type="font/woff2" crossorigin>` : ""}<style>${PUBLIC_CSS}${head.css ?? ""}</style><script type="module" src="/home.js"></script>${head.late === undefined ? "" : `<script type="module" src="${e(head.late)}"></script>`}${(head.jsonLd ?? []).map(ld).join("")}</head>
<body><a class="skip" href="#main">Skip to the content</a>
<header class="top"><div class="w"><a class="brand" href="${e(f.home)}">${brandOf(f.siteTitle)}</a><nav aria-label="Main">${f.nav
    .map((n) => `<a href="${e(n.href)}"${n.href === f.path ? ' aria-current="page"' : ""}>${e(n.label)}</a>`)
    .join("")}</nav><div class="acts"><button type="button" class="ib js" data-theme-button aria-label="Light or dark">${icon("sun", "ic lt")}${icon("moon", "ic dk")}</button>${f.slug === "" ? "" : `<a class="in" href="/practice/${e(f.slug)}/signin">Sign in</a><a class="btn main sm" href="/practice/${e(f.slug)}/signup">Start free</a>`}</div></div></header>
<main id="main">${main}</main>
<footer><div class="w t2">${
    closing === null ? "" : `<div><h2${big(closing.title, "big")}>${linesOf(closing.title)}</h2>${closing.body === "" ? "" : `<div class="lead">${markdownHtml(closing.body, 3)}</div>`}${closing.buttons}</div>`
  }<nav aria-label="Footer">${f.foot
    .filter((c) => c.links.length > 0)
    .map((c) => `<div><${h}>${e(c.title)}</${h}><ul>${c.links.map((n) => `<li><a href="${e(n.href)}">${e(n.label)}${n.n === undefined ? "" : ` <small>${count(n.n)}</small>`}</a></li>`).join("")}</ul></div>`)
    .join("")}</nav></div>${own ? `<div class="wdw"><canvas data-dots="name" data-place="name" aria-hidden="true"></canvas>${pauseButton}</div>` : ""}<div class="end"><div class="w"><a class="brand" href="${e(f.home)}">${brandOf(f.siteTitle)}</a><span>© ${new Date().getFullYear()} ${e(f.siteTitle)}</span></div></div></footer></body></html>`;
}

/** Where "Start learning" leads on every page: the courses, else the problems, else Learn's own first page. */
const startHref = (f: PublicFrame): string => (f.opens("courses") ? learnHref(f.slug, "courses") : f.opens("practice") ? learnHref(f.slug, "practice") : `/practice/${f.slug}`);
/** The same place by its own name, for a page that has only that to offer. */
const openLearn = (f: PublicFrame): string => `<a class="btn main" href="${e(startHref(f))}">${f.opens("courses") ? "Open the lessons" : f.opens("practice") ? "Open the problems" : "Open Learn"}</a>`;

/** The items whose screen is open, and those that name none: what a landing page says of a screen goes with it. */
const openItems = (f: PublicFrame, items: readonly PublicItem[]) => items.filter((it) => it.to === "" || f.opens(it.to));
const buttons = (f: PublicFrame, all: readonly PublicButton[]) => {
  const list = all.filter((b) => f.opens(b.to));
  return list.length === 0 ? "" : `<div class="btns">${list.map((b, i) => `<a class="btn${i === 0 ? " main" : ""}" href="${e(learnHref(f.slug, b.to))}">${e(b.label.en)}</a>`).join("")}</div>`;
};
const headOf = (s: PublicSection, level: 1 | 2) =>
  `${s.eyebrow.en === "" ? "" : `<p class="eye">${e(s.eyebrow.en)}</p>`}<h${level}>${e(s.title.en)}</h${level}>${s.body.en === "" ? "" : `<div class="lead">${markdownHtml(s.body.en, level + 1)}</div>`}`;
export const wrap = (id: string, inner: string, cls = "", ground = "") => `<section id="${id}"${ground === "" ? "" : ` class="${ground}"`}><div class="w${cls}">${inner}</div></section>`;

/**
 * How wide each of `n` cards is, out of twelve, so that every row is full: rows of three, then the last two halves or the
 * last four quarters. (Narrower than that the stylesheet has two in a row, or one.)
 */
export function widths(n: number): readonly (3 | 4 | 6 | 12)[] {
  if (n === 1) return [12];
  const tail = n % 3 === 0 ? 0 : n % 3 === 2 ? 2 : 4;
  return Array.from({ length: n }, (_, i) => (i < n - tail ? 4 : tail === 2 ? 6 : 3));
}

/** The colour Learn's side bar has for a screen (web learn/screens.ts), for a card that opens it; the courses' cards take turns. */
const TONES: Readonly<Record<string, string>> = { achievements: "pink", aptitude: "pink", blog: "violet", contests: "gold", "core-cs": "teal", ide: "navy", interview: "orange", plan: "blue", "study-plans": "violet", practice: "sky", revision: "gold", roadmap: "green", sheet: "green", sql: "orange" };
const TURNS = ["red", "green", "blue"] as const;
const toneOf = (it: PublicItem, i: number): string => `t t-${TONES[it.to.split("/")[0]!] ?? TURNS[i % TURNS.length]}`;

/** The icon Learn's side bar has for a screen (web learn/screens.ts). */
const SCREEN_ICONS: Readonly<Record<string, IconName>> = {
  achievements: "award",
  aptitude: "sigma",
  blog: "newspaper",
  contests: "trophy",
  "core-cs": "cpu",
  course: "graduation-cap",
  courses: "graduation-cap",
  ide: "square-terminal",
  interview: "timer",
  plan: "calendar-check",
  practice: "code-xml",
  revision: "rotate-ccw",
  roadmap: "map",
  sheet: "list-checks",
  sql: "database",
  "study-plans": "layers",
};
/** A card's icon: its screen's. The courses hold three things, told apart by the card's own words. */
function iconOf(it: PublicItem): IconName {
  const screen = it.to.split("/")[0]!;
  if (screen !== "courses") return SCREEN_ICONS[screen] ?? "circle-check";
  const words = it.title.en;
  return /chapter|lesson|course/i.test(words) ? "book-open" : /dry run|trace/i.test(words) ? "footprints" : /judge|test/i.test(words) ? "circle-check" : "book-open";
}

function grouped(items: readonly PublicItem[]): readonly (readonly [string, readonly PublicItem[]])[] {
  const out = new Map<string, PublicItem[]>();
  for (const it of items) {
    const tag = it.tag.en;
    const list = out.get(tag);
    if (list === undefined) out.set(tag, [it]);
    else list.push(it);
  }
  return [...out];
}

const cell = (v: string) => (v === "yes" ? `${icon("check")}<span class="vh">Yes</span>` : v === "no" || v === "" ? `${icon("minus", "ic no")}<span class="vh">No</span>` : e(v));

/** The choices of a set of tabs: radio buttons, so arrows move between them and no script is needed. `first` is chosen. */
const cats = (name: string, legend: string, all: readonly { readonly label: string; readonly note?: string }[]) =>
  `<fieldset class="cats"><legend class="vh">${e(legend)}</legend>${all
    .map((c, i) => `<input type="radio" name="${name}" id="${name}${i}"${i === 0 ? " checked" : ""}><label for="${name}${i}"><span>${e(c.label)}</span>${c.note === undefined ? "" : `<span class="meta">${e(c.note)}</span>`}</label>`)
    .join("")}</fieldset>`;

const things = (n: number) => (n === 1 ? "1 thing" : `${n} things`);
/** Free beside Plus: the kinds of feature down the side, "All" first, and one table that shows the chosen kind's rows. */
function compareHtml(s: PublicSection): string {
  const groups = grouped(s.items);
  const rows = groups
    .map(
      ([tag, items]) =>
        `<tbody>${tag === "" ? "" : `<tr><th scope="rowgroup" colspan="3">${e(tag)}</th></tr>`}${items
          .map((it) => `<tr><th scope="row">${e(it.title.en)}</th><td>${cell(it.free)}</td><td class="plus">${cell(it.plus)}</td></tr>`)
          .join("")}</tbody>`,
    )
    .join("");
  const table = `<div class="tbl" tabindex="0" role="region" aria-label="Free and Plus"><table><thead><tr><th scope="col">In Learn</th><th scope="col">Free</th><th scope="col" class="plus">Plus</th></tr></thead>${rows}</table></div>`;
  if (groups.length < 2 || groups.length >= TABS) return table;
  return `<div class="tabs side cmp">${cats("kind", "Part of Learn", [{ label: "All", note: things(s.items.length) }, ...groups.map(([tag, items]) => ({ label: tag === "" ? "More" : tag, note: things(items.length) }))])}${table}</div>`;
}
/** Questions under their groups: the groups down the side, the chosen one's questions beside them, each opening its answer. */
function faqHtml(f: PublicFrame, s: PublicSection, level: number): string {
  const groups = grouped(openItems(f, s.items));
  const tabs = groups.length > 1 && groups.length <= TABS;
  const name = (tag: string) => (tag === "" && tabs ? "More" : tag);
  const panels = groups
    .map(
      ([tag, items]) =>
        `<div class="panel faq">${name(tag) === "" ? "" : `<h${level} class="tag">${e(name(tag))}</h${level}>`}${items.map((it) => `<details><summary>${e(it.title.en)}</summary><div>${markdownHtml(it.body.en, level + 1)}</div></details>`).join("")}</div>`,
    )
    .join("");
  return tabs ? `<div class="tabs side">${cats("about", "What the questions are about", groups.map(([tag]) => ({ label: name(tag) })))}<div class="panels">${panels}</div></div>` : panels;
}
/** Its heading and its questions. Groups have their own column of choices; one list stands beside its heading. */
const faqBlock = (f: PublicFrame, s: PublicSection, level: 1 | 2): string => {
  const list = faqHtml(f, s, level + 1);
  return grouped(openItems(f, s.items)).length > 1 ? headOf(s, level) + list : `<div class="pair"><div>${headOf(s, level)}</div><div>${list}</div></div>`;
};
const faqLd = (f: PublicFrame, sections: readonly PublicSection[]): object[] => {
  const items = sections.filter((s) => s.on && s.id === "faq").flatMap((s) => openItems(f, s.items));
  return items.length === 0
    ? []
    : [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((it) => ({ "@type": "Question", name: it.title.en, acceptedAnswer: { "@type": "Answer", text: plainText(it.body.en, 1000) } })) }];
};

const seoOf = (page: PublicPage, fallback: string) => {
  const first = page.sections.find((s) => s.on);
  return {
    title: page.seo.title.en || (first === undefined ? fallback : first.title.en),
    description: page.seo.description.en || (first === undefined ? "" : plainText(first.body.en, 170)),
  };
};

export interface HallCard {
  readonly name: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
}
export interface PlanCard {
  readonly title: string;
  readonly days: number;
  readonly pricePaise: number;
}
/** What the landing page draws of the site's own. A null number is not shown (the site's floor hid it, or it is zero). */
export interface LandingLive {
  readonly sheets: readonly { readonly title: string; readonly subtitle: string; readonly href: string; /** The catalogue's group it is in. */ readonly group: string }[];
  readonly learners: number | null;
  readonly problemsSolved: number | null;
  readonly stories: readonly HallCard[];
  /** Nothing is sold on this site: the section that says Learn is free is drawn. */
  readonly free: boolean;
  /** For the days since a company asked a question. */
  readonly now: number;
  /** The home page's own blocks (public-home.ts). */
  readonly home: HomeLive;
}

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const rupees = (paise: number) => `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(paise / 100)}`;
const initial = (name: string) => [...name.trim()][0]?.toUpperCase() ?? "";
/** Stories fill their rows as every set of cards does: one, two or many. */
const storyCards = (all: readonly HallCard[], max: number, level: number) => {
  const spans = widths(all.length);
  return `<ul class="fill">${all
    .map(
      (s, i) =>
        `<li class="card c${spans[i]}"><div class="who"><span class="ini" aria-hidden="true">${e(initial(s.company))}</span><div><h${level}>${e(s.company)}</h${level}><p class="meta">${e(s.name)}, ${e(s.role)}</p></div></div>${
          s.story.length <= max ? `<p>${e(s.story)}</p>` : `<p>${e(plainText(s.story, 160))}</p><details><summary>Read the story</summary><p>${e(s.story)}</p></details>`
        }</li>`,
    )
    .join("")}</ul>`;
};

export function landingHtml(f: PublicFrame, page: PublicPage, live: LandingLive): string {
  let first = true;
  /** The page has one thing to press above all, at its top and its foot: a section's own button is a plain one. */
  const quiet = (s: PublicSection) => buttons(f, s.buttons).replace('class="btn main"', 'class="btn"');
  /** A section that is there only with what it draws. */
  const own = (s: PublicSection, level: 1 | 2, block: string | null) => (block === null ? null : homeSection(s, level, block, quiet(s)));
  const draw: Partial<Record<PublicSectionId, (s: PublicSection, level: 1 | 2) => string | null>> = {
    // The words over the dots; the form plans from what is typed, while My Prep is on.
    hero: (s, level) =>
      `${heroDots}<div class="w hbi"><div class="hbl"><h${level}${big(s.title.en)}>${linesOf(s.title.en)}</h${level}>${s.body.en === "" ? "" : `<p class="lead1">${inlineOf(s.body)}</p>`}${f.opens("plan") ? goalForm(f.slug) : buttons(f, s.buttons)}</div>${heroShapes}</div>`,
    numbers: (s, level) => {
      const block = numbersBlock(live.home);
      return block === null ? null : `<h${level} class="vh">${e(s.title.en)}</h${level}>${block}`;
    },
    plan: (s, level) => {
      const block = f.opens("plan") ? planBlock(live.home, level + 1) : null;
      return block === null ? null : homeSection(s, level, block, buttons(f, s.buttons));
    },
    moves: (s, level) => (f.opens("plan") ? homeSection(s, level, movesBlock(), buttons(f, s.buttons)) : null),
    tracks: (s, level) => own(s, level, tracksBlock(live.home, level + 1)),
    projects: (s, level) => own(s, level, projectsBlock(live.home, level + 1)),
    labs: (s, level) => own(s, level, labsBlock(live.home, level + 1)),
    ai: (s, level) => own(s, level, aiBlock(live.home, level + 1)),
    battles: (s, level) => own(s, level, battlesBlock(live.home)),
    courses: (s, level) => {
      return own(s, level, f.opens("courses") ? coursesBlock(live.home, level + 1) : null);
    },
    sahayak: (s, level) => homeSection(s, level, sahayakBlock(live.home, level + 1), buttons(f, s.buttons)),
    rounds: (s, level) => {
      const block = f.opens("interview") ? roundsBlock(live.home) : null;
      return block === null ? null : homeSection(s, level, block);
    },
    subjects: (s, level) => {
      const block = subjectsBlock(live.home, level + 1);
      return block === null ? null : homeSection(s, level, block);
    },
    contest: (s, level) => {
      const block = f.opens("contests") ? contestBlock(live.home, level + 1) : null;
      return block === null ? null : homeSection(s, level, block);
    },
    stages: (s, level) => {
      const block = stagesBlock(live.home);
      return block === null ? null : homeSection(s, level, block, buttons(f, s.buttons));
    },
    proof: (s, level) => {
      const numbers = [
        ...(live.learners === null ? [] : [[live.learners, "learners have joined"] as const]),
        ...(live.problemsSolved === null ? [] : [[live.problemsSolved, "problems solved"] as const]),
      ];
      // Nothing real to show and nowhere to send anyone: no section, rather than an empty claim.
      if (numbers.length === 0 && s.items.every((it) => it.to === "")) return null;
      return `<h${level} class="vh">${e(s.title.en)}</h${level}><div class="proof">${numbers.map(([n, what]) => `<p><strong>${count(n)}</strong>${what}</p>`).join("")}${s.items
        .filter((it) => it.to !== "")
        .map((it) => `<p><a href="${e(learnHref(f.slug, it.to))}">${e(it.title.en)}</a></p>`)
        .join("")}</div>`;
    },
    sheets: (s, level) => {
      if (live.sheets.length === 0) return null;
      const list = (sheets: LandingLive["sheets"]) =>
        `<ul class="rows lone">${sheets
          .map((sh) => `<li class="card"><span class="tile">${icon("list-checks")}</span><div class="grow"><h${level + 1}>${e(sh.title)}</h${level + 1}>${sh.subtitle === "" ? "" : `<p>${e(sh.subtitle)}</p>`}</div><a class="btn sm" href="${e(sh.href)}">Open<span class="vh"> ${e(sh.title)}</span></a></li>`)
          .join("")}</ul>`;
      const groups = [...new Set(live.sheets.map((sh) => sh.group))];
      const named = groups.map((g) => ({ label: tagName(g).replace(/^./, (c) => c.toUpperCase()) }));
      return `${headOf(s, level)}${
        groups.length < 2 || groups.length >= TABS
          ? list(live.sheets)
          : `<div class="tabs">${cats("sheets", "Kind of sheet", [{ label: "All" }, ...named])}<div class="panels">${[live.sheets, ...groups.map((g) => live.sheets.filter((sh) => sh.group === g))].map((x) => `<div class="panel">${list(x)}</div>`).join("")}</div></div>`
      }${buttons(f, s.buttons)}`;
    },
    features: (s, level) => {
      const items = openItems(f, s.items);
      if (items.length === 0) return null;
      const spans = widths(items.length);
      const tile = (it: PublicItem) => `<span class="tile">${icon(iconOf(it))}</span>`;
      // Beside its words a dry run from the courses: with them off it would show what cannot be opened.
      return `${f.opens("courses") ? `<div class="duo"><div>${headOf(s, level)}</div>${sceneHtml()}</div>` : headOf(s, level)}<ul class="fill">${items
        .map((it, i) =>
          it.to === ""
            ? `<li class="card it ${toneOf(it, i)} c${spans[i]}">${tile(it)}<h${level + 1}>${e(it.title.en)}</h${level + 1}><p>${inlineOf(it.body)}</p></li>`
            : `<li class="card it go ${toneOf(it, i)} c${spans[i]}"><div class="top2">${tile(it)}${icon("arrow-right")}</div><h${level + 1}><a class="all" href="${e(learnHref(f.slug, it.to))}">${e(it.title.en)}</a></h${level + 1}><p>${inlineOf(it.body)}</p></li>`,
        )
        .join("")}</ul>${buttons(f, s.buttons)}`;
    },
    free: (s, level) => (live.free ? `<div class="slab"><div>${headOf(s, level)}</div>${buttons(f, s.buttons)}</div>` : null),
    demo: (s, level) => {
      const it = openItems(f, s.items)[0];
      if (it === undefined) return null;
      // The starter's program has its samples; of a program staff wrote nobody knows them here, so neither an input nor a result is made up.
      const samples = DEMO_SAMPLES.get(it.code) ?? null;
      const name = languageOf(it.code);
      return `${headOf(s, level)}<div class="work"><div class="ask"><h${level + 1}>${e(it.title.en)}</h${level + 1}>${markdownHtml(it.body.en, level + 2)}${(samples ?? [])
        .map((x, i) => `<dl class="io"><div><dt>Input ${i + 1}</dt><dd>${e(x.input)}</dd></div><div><dt>Expected</dt><dd>${e(x.output)}</dd></div></dl>`)
        .join("")}</div><div class="mine"><div class="bar"><span>${name === "" ? "Your code" : `Your code, ${name}`}</span><span>Sample tests</span></div><pre tabindex="0"><code>${numbered(it.code)}</code></pre></div>${
        samples === null
          ? ""
          : `<div class="result"><p>${icon("circle-check")}${samples.length} of ${samples.length} samples passed</p><ul>${samples.map((x, i) => `<li><span>Sample ${i + 1}</span><span>Output <b>${e(x.output)}</b></span></li>`).join("")}</ul></div>`
      }</div>${buttons(f, s.buttons)}`;
    },
    companies: (s, level) => {
      const groups = grouped(s.items).filter(([tag]) => tag !== "").slice(0, TABS);
      if (groups.length === 0) return null;
      const DAY = 86_400_000;
      /** Which of the periods a question falls in, as classes: `d30 d60 d90`. */
      const since = (it: PublicItem) => (it.asked === "" ? [] : PERIODS.filter((d) => live.now - Date.parse(it.asked) < (d + 1) * DAY && Date.parse(it.asked) <= live.now));
      const dated = groups.some(([, items]) => items.some((it) => since(it).length > 0));
      const panels = groups
        .map(
          ([tag, items]) =>
            `<div class="panel"><h${level + 1} class="tag">${e(tag)}</h${level + 1}><ul class="rows">${items
              .map(
                (it) =>
                  `<li class="card${since(it).map((d) => ` d${d}`).join("")}"><div class="grow"><strong>${e(it.title.en)}</strong>${it.body.en === "" ? "" : `<p>${inlineOf(it.body)}</p>`}${it.asked === "" ? "" : `<p class="meta">Asked on <time datetime="${it.asked}">${day(it.asked)}</time></p>`}</div>${it.to === "" ? "" : `<a class="btn sm" href="${e(learnHref(f.slug, it.to))}">Solve<span class="vh"> ${e(it.title.en)}</span></a>`}</li>`,
              )
              .join("")}</ul>${dated ? PERIODS.filter((d) => !items.some((it) => since(it).includes(d))).map((d) => `<p class="none n${d} meta">None known from the last ${d} days.</p>`).join("") : ""}</div>`,
        )
        .join("");
      return `${headOf(s, level)}<div class="tabs asks">${cats("company", "Company", groups.map(([tag]) => ({ label: tag })))}${
        dated
          ? `<fieldset class="cats days"><legend class="vh">Asked in</legend>${(["", ...PERIODS] as const).map((d) => `<input type="radio" name="asked" id="d${d}"${d === "" ? " checked" : ""}><label for="d${d}">${d === "" ? "Any time" : `Last ${d} days`}</label>`).join("")}</fieldset>`
          : ""
      }<div class="panels">${panels}</div></div>`;
    },
    compare: (s, level) => (s.items.length === 0 ? null : headOf(s, level) + compareHtml(s) + buttons(f, s.buttons)),
    stories: (s, level) => (live.stories.length === 0 ? null : `${headOf(s, level)}${storyCards(live.stories.slice(0, 6), 200, level + 1)}`),
    note: (s, level) => (s.body.en === "" ? null : `<div class="pair"><h${level}>${e(s.title.en)}</h${level}><div class="note">${markdownHtml(s.body.en, level + 1)}</div></div>`),
    faq: (s, level) =>
      openItems(f, s.items).length === 0 ? null
      : grouped(openItems(f, s.items)).length > 1 ? faqBlock(f, s, level)
      : homeSection(s, level, `<div class="box qa">${faqHtml(f, s, level + 1)}</div>`),
  };
  const main = page.sections
    .filter((s) => s.on)
    .map((s) => {
      const inner = draw[s.id]?.(s, first ? 1 : 2) ?? null;
      if (inner === null) return "";
      first = false;
      // The hero is as wide as the window, its dots behind its words.
      return s.id === "hero" ? `<section id="hero" class="hb">${inner}</section>` : wrap(s.id, inner);
    })
    .join("");
  const cta = page.sections.find((s) => s.on && s.id === "cta");
  const seo = seoOf(page, f.siteTitle);
  // At the foot, what the page counted stands beside the link to it.
  const home = live.home;
  const counted = new Map<string, number>([...home.tracks.map((t) => [t.href, t.total] as const), ...(home.projects === null ? [] : [[home.projects.href, home.projects.total] as const]), ...(home.labs === null ? [] : [[learnHref(f.slug, "labs"), home.labs.total] as const])]);
  const foot = f.foot.map((c) => ({ ...c, links: c.links.map((l) => (counted.has(l.href) ? { ...l, n: counted.get(l.href)! } : l)) }));
  return shell(
    { ...f, foot },
    {
      ...seo,
      ...(f.examHref === null ? {} : { script: "/exam-return.js" }),
      jsonLd: [
        { "@context": "https://schema.org", "@type": "WebSite", name: f.siteTitle, url: `${f.origin}${f.path}` },
        { "@context": "https://schema.org", "@type": "EducationalOrganization", name: f.siteTitle, url: `${f.origin}${f.path}`, logo: `${f.origin}/icons/icon-512.png` },
        ...faqLd(f, page.sections),
      ],
    },
    main === "" ? wrap("empty", `<h1>${e(f.siteTitle)}</h1>`) : main,
    cta === undefined ? null : { title: cta.title.en, body: cta.body.en, buttons: buttons(f, cta.buttons) },
  );
}
const inlineOf = (text: PublicText) => markdownHtml(text.en).replace(/^<p>([\s\S]*)<\/p>$/, "$1");

const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const metaLine = (c: BlogCard) => `<p class="meta">${e(c.author)}, <time datetime="${e(c.publishedAt)}">${day(c.publishedAt)}</time>, ${c.minutes} min read${c.views === null ? "" : `, ${count(c.views)} reads`}</p>`;
const tagName = (tag: string) => tag.replace(/-/g, " ");

export interface BlogListView {
  readonly posts: readonly BlogCard[];
  readonly tags: readonly string[];
  readonly q: string;
  readonly tag: string | null;
  /** From 1. */
  readonly page: number;
  readonly pages: number;
}

export function blogHtml(f: PublicFrame, page: PublicPage, view: BlogListView): string {
  const hero = page.sections.find((s) => s.id === "hero")!;
  const promo = page.sections.find((s) => s.id === "promo" && s.on);
  const at = (slug: string) => `${f.path}/${slug}`;
  const asked = view.q !== "" || view.tag !== null;
  const list = (posts: readonly BlogCard[]) =>
    `<ul class="posts">${posts
      .map((c) => `<li><ul class="chips" aria-label="Topics">${c.tags.map((x) => `<li><span>${e(tagName(x))}</span></li>`).join("")}</ul><h3><a href="${e(at(c.slug))}">${e(c.title.en)}</a></h3><p>${e(c.summary.en)}</p>${metaLine(c)}</li>`)
      .join("")}</ul>`;
  const featured = asked || view.page > 1 ? [] : view.posts.filter((p) => p.featured).slice(0, 3);
  const rest = view.posts.filter((p) => !featured.includes(p));
  const turn = (to: number, label: string) => {
    const q = new URLSearchParams({ ...(view.q === "" ? {} : { q: view.q }), ...(view.tag === null ? {} : { tag: view.tag }), ...(to === 1 ? {} : { page: String(to) }) }).toString();
    return `<a class="btn sm" href="${e(`${f.path}${q === "" ? "" : `?${q}`}`)}">${label}</a>`;
  };
  const turns = view.pages < 2 ? "" : `<nav class="btns" aria-label="Pages">${view.page > 1 ? turn(view.page - 1, "Newer") : ""}${view.page < view.pages ? turn(view.page + 1, "Older") : ""}</nav>`;
  const chip = (label: string, tag: string | null) => {
    const q = new URLSearchParams({ ...(tag === null ? {} : { tag }) }).toString();
    return `<li><a href="${e(`${f.path}${q === "" ? "" : `?${q}`}`)}"${view.tag === tag ? ' aria-current="page"' : ""}>${e(label)}</a></li>`;
  };
  const head = `<h1>${e(hero.title.en)}</h1>${hero.body.en === "" ? "" : `<div class="lead">${markdownHtml(hero.body.en)}</div>`}`;
  // Nothing published yet: nothing to search or pick from, and one thing to do.
  const none = !asked && view.page === 1 && view.posts.length === 0;
  const main = none
    ? `${head}<div class="empty"><h2>The first post is being written</h2><p>Until then, there is plenty to learn.</p><div class="btns">${openLearn(f)}</div></div>`
    : `${head}
<form class="find" action="${e(f.path)}" role="search"><label class="vh" for="q">Search the blog</label><input id="q" name="q" type="search" value="${e(view.q)}" maxlength="80" placeholder="Search posts and topics"><button class="btn" type="submit">Search</button></form>
${view.tags.length === 0 ? "" : `<nav aria-label="Topics"><ul class="chips filter">${chip("All", null)}${view.tags.map((x) => chip(tagName(x), x)).join("")}</ul></nav>`}
<div class="cols" style="margin-top:34px"><div>${featured.length === 0 ? "" : `<h2>Start with these</h2>${list(featured)}<div style="height:36px"></div>`}<h2>${asked ? "Posts found" : "Newest posts"}</h2>${
    rest.length > 0 ? list(rest) : `<p class="lead">${asked ? `Nothing matches. <a href="${e(f.path)}">See every post</a>.` : "That is all for now."}</p>`
  }${turns}</div>${promo === undefined ? "" : `<aside class="card" aria-label="${e(promo.title.en)}"><h2 style="font-size:20px">${e(promo.title.en)}</h2>${markdownHtml(promo.body.en, 3)}${buttons(f, promo.buttons)}</aside>`}</div>`;
  const seo = seoOf(page, "Blog");
  return shell(
    f,
    {
      ...seo,
      noindex: asked || view.page > 1,
      jsonLd: [{ "@context": "https://schema.org", "@type": "Blog", name: hero.title.en, url: `${f.origin}${f.path}`, blogPost: rest.slice(0, 20).map((c) => ({ "@type": "BlogPosting", headline: c.title.en, url: `${f.origin}${f.path}/${c.slug}`, datePublished: c.publishedAt })) }],
    },
    wrap("blog", main),
  );
}

export interface PostView {
  readonly card: BlogCard;
  readonly body: PublicText;
  readonly seo: { readonly title: PublicText; readonly description: PublicText };
  readonly next: readonly BlogCard[];
  readonly blogPath: string;
}

export function postHtml(f: PublicFrame, v: PostView): string {
  const c = v.card;
  const title = c.title.en;
  const description = v.seo.description.en || c.summary.en;
  const url = `${f.origin}${f.path}`;
  const main = `<article><nav aria-label="You are in"><a href="${e(v.blogPath)}">Blog</a></nav><h1 style="font-size:clamp(28px,5vw,42px);margin:14px 0 12px">${e(title)}</h1><p class="lead">${e(c.summary.en)}</p>${metaLine(c)}<ul class="chips" aria-label="Topics" style="margin:14px 0 30px">${c.tags
    .map((x) => `<li><a href="${e(`${v.blogPath}?${new URLSearchParams({ tag: x }).toString()}`)}">${e(tagName(x))}</a></li>`)
    .join("")}</ul><div class="text">${markdownHtml(v.body.en, 3 - topLevel(v.body.en))}</div></article>${
    v.next.length === 0 ? "" : `<h2 style="margin-top:52px;font-size:24px">Read next</h2><ul class="posts">${v.next.map((n) => `<li><h3><a href="${e(`${v.blogPath}/${n.slug}`)}">${e(n.title.en)}</a></h3><p>${e(n.summary.en)}</p></li>`).join("")}</ul>`
  }<div class="btns"><a class="btn main" href="${e(startHref(f))}">Start learning</a></div>`;
  return shell(
    f,
    {
      title: v.seo.title.en || title,
      description,
      type: "article",
      times: { published: c.publishedAt, modified: c.updatedAt },
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          datePublished: c.publishedAt,
          dateModified: c.updatedAt,
          inLanguage: "en",
          mainEntityOfPage: url,
          author: { "@type": c.author === f.siteTitle ? "Organization" : "Person", name: c.author },
          publisher: { "@type": "Organization", name: f.siteTitle, logo: { "@type": "ImageObject", url: `${f.origin}/icons/icon-512.png` } },
          keywords: c.tags.map(tagName).join(", "),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Blog", item: `${f.origin}${v.blogPath}` },
            { "@type": "ListItem", position: 2, name: title, item: url },
          ],
        },
      ],
    },
    wrap("post", main, " narrow"),
  );
}

/**
 * With nothing on sale the page says so and no more: no table of limits, no tax, nothing about paying (screen review,
 * tools 3). While Plus is on with no plan listed, the later lessons are locked: then it does not say that all is free.
 * Learn's own page says the same (web learn/LearnPricing.tsx).
 */
const NOT_SOLD = {
  free: { title: "Everything open here is free", words: "There is no plan to buy now. Whatever is open on this site costs nothing to use, and your progress stays with your account." },
  plans: { title: "No plan is on sale now", words: "The free lessons and problems stay free, and your progress stays with your account." },
} as const;

/** `mode`: `free` while the site sells no Plus, `plans` while it does, `preview` for staff: their words as they stand once a plan is on sale. */
export function pricingHtml(f: PublicFrame, page: PublicPage, plans: readonly PlanCard[], mode: "free" | "plans" | "preview"): string {
  const sells = mode === "preview" || (mode === "plans" && plans.length > 0);
  let first = sells;
  // Every second section stands on the other ground, as on the landing page; the words that all is free are the first.
  let band = !sells;
  const main = page.sections
    .filter((s) => s.on && (sells || s.id === "callback"))
    .map((s) => {
      const level = first ? 1 : 2;
      const inner =
        s.id === "plans"
          ? plans.length === 0
            ? // Staff's preview alone gets here: no price is made up.
              `${headOf(s, level)}<div class="empty"><p>Your plans and their prices show here once you make one.</p></div>`
            : `${headOf(s, level)}<ul class="fill">${plans
              .map((p, i) => `<li class="card c${widths(plans.length)[i]}"><h${level + 1}>${e(p.title)}</h${level + 1}><p class="price">${rupees(p.pricePaise)}</p><p>For ${count(p.days)} days, GST included</p><div class="btns"><a class="btn main" href="/practice/${e(f.slug)}/plus">Choose<span class="vh"> ${e(p.title)}</span></a></div></li>`)
              .join("")}</ul>`
          : s.id === "compare"
            ? s.items.length === 0
              ? null
              : headOf(s, level) + compareHtml(s)
            : s.id === "faq"
              ? openItems(f, s.items).length === 0
                ? null
                : faqBlock(f, s, level)
              : s.id === "callback"
                ? // The number is typed inside Learn, by someone signed in: this page keeps nothing.
                  `${headOf(s, level)}<div class="btns"><a class="btn" href="/practice/${e(f.slug)}/pricing">Ask for a call</a></div>`
                : headOf(s, level) + buttons(f, s.buttons);
      if (inner === null) return "";
      first = false;
      return wrap(s.id, inner, "", "");
    })
    .join("");
  if (sells) return shell(f, { ...seoOf(page, "Plans"), jsonLd: faqLd(f, page.sections) }, main);
  const said = NOT_SOLD[mode === "plans" ? "plans" : "free"];
  const free = wrap("free", `<h1>${said.title}</h1><p class="lead">${said.words}</p><div class="btns">${openLearn(f)}</div>`);
  return shell(f, { title: "Plans", description: said.words }, free + main);
}

export function hallHtml(f: PublicFrame, page: PublicPage, stories: readonly HallCard[], company: string | null): string {
  const hero = page.sections.find((s) => s.id === "hero")!;
  const companies = [...new Set(stories.map((s) => s.company))].sort((a, b) => a.localeCompare(b));
  const shown = company === null ? stories : stories.filter((s) => s.company === company);
  const main = `${headOf({ ...hero, title: hero.title }, 1)}<div class="btns"><a class="btn main" href="/practice/${e(f.slug)}/hall-of-fame">Share your story</a></div>${
    companies.length < 2
      ? ""
      : `<form class="find" action="${e(f.path)}"><label class="vh" for="company">Company</label><select id="company" name="company"><option value="">Every company</option>${companies.map((c) => `<option${c === company ? " selected" : ""}>${e(c)}</option>`).join("")}</select><button class="btn" type="submit">Show</button></form>`
  }${shown.length === 0 ? `<p class="lead" style="margin-top:28px">${company === null ? "No story is up yet. Yours can be the first." : "No story from there yet."}</p>` : `<h2 class="vh">Stories</h2>${storyCards(shown, 260, 3)}`}`;
  return shell(f, { ...seoOf(page, "Hall of fame"), noindex: company !== null }, wrap("hall", main));
}

/** Terms, privacy or refunds: the words above, then each clause under its own heading. */
export function legalHtml(f: PublicFrame, page: PublicPage, publishedAt: string | null): string {
  const hero = page.sections.find((s) => s.id === "hero");
  const clauses = page.sections.find((s) => s.id === "clauses" && s.on)?.items ?? [];
  const title = hero === undefined || hero.title.en === "" ? page.seo.title.en : hero.title.en;
  const main = `<article class="text"><h1 style="font-size:clamp(28px,5vw,42px);margin:0 0 12px">${e(title)}</h1>${publishedAt === null ? "" : `<p class="meta">Published on <time datetime="${e(publishedAt)}">${day(publishedAt)}</time></p>`}${hero === undefined || !hero.on ? "" : markdownHtml(hero.body.en, 2)}${clauses
    .map((c) => `<h2>${e(c.title.en)}</h2>${markdownHtml(c.body.en, 3)}`)
    .join("")}</article>`;
  return shell(f, seoOf(page, title), wrap("legal", main, " narrow"));
}

export const missingHtml = (f: PublicFrame): string =>
  shell(f, { title: "Page not found", description: "There is no page here.", noindex: true }, wrap("missing", `<h1>There is no page here</h1><p class="lead">It may have moved or been taken down.</p><div class="btns"><a class="btn main" href="${e(f.home)}">Go to the start</a></div>`));

export interface SitemapEntry {
  readonly path: string;
  readonly at: string | null;
}
export const sitemapXml = (origin: string, entries: readonly SitemapEntry[]): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries
    .map((s) => `<url><loc>${e(`${origin}${s.path}`)}</loc>${s.at === null ? "" : `<lastmod>${e(s.at)}</lastmod>`}</url>`)
    .join("")}</urlset>\n`;

export { PUBLIC_CSS };

/** For `If-None-Match`: the page's own bytes. */
export const etagOf = (body: string): string => `"${createHash("sha256").update(body).digest("base64url").slice(0, 22)}"`;
