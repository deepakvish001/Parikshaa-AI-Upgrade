import { createHash } from "node:crypto";
import { publicWords, type BlogCard, type PublicButton, type PublicItem, type PublicLang, type PublicPage, type PublicSection, type PublicSectionId, type PublicText } from "@parikshaa/core";
import { escapeHtml as e, markdownHtml, plainText, topLevel } from "./public-markdown.js";

/**
 * The outside pages as whole HTML documents (TP8, TUF-PARITY-PLAN §2 rows 84, 86-88): the landing page, the blog, the
 * plans and the hall of fame, written by the server so that a search engine, a link preview and a phone on a slow line
 * get the words at once. No script runs on them but one line of the site's own (`/exam-return.js`, on the landing page
 * alone: a candidate who reloads an exam at the site's address goes back to it), so the pages' policy stays
 * `script-src 'self'`.
 *
 * Tabs are radio buttons and questions are `<details>`: both work from the keyboard and without a script.
 */

export interface PublicNavLink {
  readonly label: string;
  readonly href: string;
}

/** What every page is drawn with. */
export interface PublicFrame {
  /** `https://…`, without a slash at the end. */
  readonly origin: string;
  readonly siteTitle: string;
  readonly slug: string;
  readonly lang: PublicLang;
  /** This page's own path, from the origin, without the language. */
  readonly path: string;
  /** The landing page's path. */
  readonly home: string;
  readonly nav: readonly PublicNavLink[];
  /** The columns of links at the foot, each with its name; an empty one is not there. */
  readonly foot: readonly { readonly title: string; readonly links: readonly PublicNavLink[] }[];
  /** The exam app's address, where the landing page has taken its place; else null. */
  readonly examHref: string | null;
  /** Whether what a button names is open to learners: one that leads to a screen that is off is not drawn. */
  readonly opens: (to: string) => boolean;
}

interface Head {
  readonly title: string;
  readonly description: string;
  /** Languages the page is written in: more than one adds the switch and the alternates. */
  readonly langs: readonly PublicLang[];
  readonly type?: "website" | "article";
  readonly noindex?: boolean;
  readonly jsonLd?: readonly object[];
  readonly times?: { readonly published: string; readonly modified: string };
  readonly script?: string;
}

const LANG_TAG: Readonly<Record<PublicLang, string>> = { en: "en", hg: "hi-Latn" };
const LANG_NAME: Readonly<Record<PublicLang, string>> = { en: "English", hg: "Hinglish" };
const LANG_QUERY: Readonly<Record<PublicLang, string>> = { en: "", hg: "?lang=hg" };

const LOGO =
  '<svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#2349e6"/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"><path d="M16 30.5V9.5h6.2a6.1 6.1 0 0 1 0 12.2H16" stroke="#ffffff"/><path d="M10.2 25.2 16 30.5" stroke="#ffd84d"/></g></svg>';

/** The most tabs a set has: what the stylesheet has a rule for. More groups than this are drawn one under another. */
const TABS = 12;
const nth = (rule: (i: number) => string) => Array.from({ length: TABS }, (_, i) => rule(i + 1)).join(",");
const PERIODS = [30, 60, 90] as const;

/** The brand's own values (brand tokens.css and learn.css): these pages have no stylesheet to fetch. public-html.test.ts holds them to it. */
export const PUBLIC_CSS = `
:root{color-scheme:light dark;--page:#f6f6f4;--panel:#ffffff;--sunk:#ececea;--line:#e2e2de;--line2:#c9c9c3;--ink:#0a0a0b;--ink2:#43444c;--ink3:#5c5e66;--pen:#2349e6;--on:#ffffff;--link:#1b3bc4;--soft:#ebefff;--gold:#ffd84d;--ok:#0f6f33}
@media (prefers-color-scheme:dark){:root{--page:#000000;--panel:#101013;--sunk:#1f1f24;--line:#2a2a2f;--line2:#3f3f46;--ink:#fafafa;--ink2:#c4c4cc;--ink3:#a3a3ad;--pen:#3b62f5;--link:#94a9ff;--soft:#16161a;--ok:#2ccf78}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--page);color:var(--ink);font:400 16px/1.6 "IBM Plex Sans","IBM Plex Sans Devanagari",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--link)}a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible,pre:focus-visible,.tbl:focus-visible{outline:2px solid var(--pen);outline-offset:2px;border-radius:6px}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;background:var(--panel);padding:10px 14px;z-index:2}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.w{max-width:1120px;margin:0 auto;padding:0 20px}.narrow{max-width:760px}
header.top{border-bottom:1px solid var(--line);background:var(--panel)}header.top .w{display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;padding-top:10px;padding-bottom:10px}
.brand{display:inline-flex;align-items:center;gap:9px;font-weight:650;color:var(--ink);text-decoration:none;min-height:40px;margin-right:auto}
nav a,.lang a{display:inline-flex;align-items:center;min-height:40px;color:var(--ink2);text-decoration:none;padding:0 6px}nav a:hover,.lang a:hover{color:var(--ink);text-decoration:underline}nav a[aria-current]{color:var(--ink);font-weight:600}
nav{display:flex;flex-wrap:wrap;gap:0 10px}
h1,h2,h3{line-height:1.2;margin:0;text-wrap:balance}h1{font-size:clamp(32px,6vw,56px);font-weight:700}h2{font-size:clamp(24px,3.6vw,34px);font-weight:700}h3,.card h2,.card h3{font-size:17px;font-weight:600}
main section{padding:56px 0}main section+section{border-top:1px solid var(--line)}
.eye{color:var(--ink3);font-weight:600;margin:0 0 12px}.lead{color:var(--ink2);max-width:62ch;font-size:18px}.lead p{margin:14px 0 0}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:8px;border:1px solid var(--line2);color:var(--ink);background:var(--panel);font:inherit;font-weight:600;text-decoration:none;cursor:pointer}.btn:hover{border-color:var(--ink3)}.btn.main{background:var(--pen);border-color:var(--pen);color:var(--on)}.btn.sm{min-height:40px;padding:0 14px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:20px}.card p{margin:8px 0 0;color:var(--ink2)}
.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));margin:28px 0 0;padding:0;list-style:none}
.fan{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:52px 0 10px;padding:0;list-style:none}.fan li{min-height:150px;margin:0 -7px}.fan li:nth-child(odd){transform:rotate(-3deg)}.fan li:nth-child(even){transform:rotate(2.5deg) translateY(14px)}.fan .bar{display:block;height:6px;border-radius:3px;background:var(--sunk);margin-top:16px;overflow:hidden}.fan .bar:before{content:"";display:block;height:100%;background:var(--pen)}.fan li:nth-child(1) .bar:before{width:35%}.fan li:nth-child(2) .bar:before{width:60%}.fan li:nth-child(3) .bar:before{width:75%}.fan li:nth-child(4) .bar:before{width:48%}
.proof{display:flex;flex-wrap:wrap;gap:20px 48px;align-items:baseline}.proof strong{display:block;font-size:34px;font-variant-numeric:tabular-nums}
.rows{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:12px;margin:28px 0 0;padding:0;list-style:none}.rows li{display:flex;align-items:center;gap:14px}.rows .grow{flex:1;min-width:0}.rows p{margin:2px 0 0;font-size:14.5px}
.demo{display:grid;grid-template-columns:1fr 1.25fr;margin-top:28px;padding:0;overflow:hidden}.demo>div{padding:20px;min-width:0}.demo>div+div{border-left:1px solid var(--line);background:var(--page)}.demo .t{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 0;padding:0;list-style:none}.demo .t li{border:1px solid var(--line2);border-radius:6px;padding:3px 10px;font-size:14px}.demo .t b{color:var(--ok)}
pre,code{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Consolas,monospace;font-size:14px}pre{background:var(--sunk);border-radius:8px;padding:14px;overflow:auto;margin:16px 0}code{background:var(--sunk);border-radius:4px;padding:1px 5px;overflow-wrap:anywhere}pre code{background:none;padding:0;overflow-wrap:normal}
fieldset{border:0;margin:0;padding:0;min-width:0}.cats>label{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;margin:0 8px 8px 0;border:1px solid var(--line2);border-radius:8px;cursor:pointer;font-weight:600}.cats>input{position:absolute;opacity:0}.cats>input:checked+label,.cats>input:checked+label .meta{color:var(--page)}.cats>input:checked+label{background:var(--ink);border-color:var(--ink)}.cats>input:focus-visible+label{outline:2px solid var(--pen);outline-offset:2px}
.tabs{margin-top:26px}.tabs .panel>.tag{margin-top:18px}.days,.none{display:none}
.side .cats>label{display:flex;flex-wrap:wrap;gap:0 10px;justify-content:space-between;margin:0 0 8px;padding:8px 14px}.side{display:grid;grid-template-columns:240px minmax(0,1fr);gap:12px 32px;align-items:start}.side .tbl,.side .faq{margin-top:0}
@supports selector(:has(*)){${nth((i) => `.tabs:has(>.cats:first-child>input:nth-of-type(${i}):checked)>.panels>.panel:not(:nth-of-type(${i}))`)},${nth((i) => `.cmp:has(>.cats>input:nth-of-type(${i + 1}):checked) tbody:not(:nth-of-type(${i}))`)}{display:none}.tabs .panel>.tag{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.days{display:block}${PERIODS.map((d) => `.asks:has(#d${d}:checked) .rows>li:not(.d${d}){display:none}.asks:has(#d${d}:checked) .n${d}{display:block}`).join("")}}
.tbl{overflow-x:auto;margin-top:22px}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top}thead th{font-size:14px;color:var(--ink3)}tbody th{font-weight:500}tbody th[scope=rowgroup]{font-weight:700;padding-top:24px}.num{text-align:right;font-variant-numeric:tabular-nums}.md-c{text-align:center}.plus{background:var(--soft)}
.faq details{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;padding:15px 4px;font-weight:600;min-height:44px}.faq details>div{padding:0 4px 16px;color:var(--ink2);max-width:68ch}.faq details p{margin:0 0 8px}.faq .tag{margin:26px 0 6px;color:var(--ink3);font-size:15px}
.note{border-left:3px solid var(--gold);padding-left:22px;max-width:68ch;margin-top:20px;color:var(--ink2)}
.ini{display:grid;place-items:center;aspect-ratio:4/3;border-radius:8px;background:var(--soft);color:var(--link);font-size:44px;font-weight:700;margin-bottom:14px}
.meta{color:var(--ink3);font-size:14.5px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.chips a,.chips span{display:inline-flex;align-items:center;min-height:32px;padding:0 11px;border:1px solid var(--line2);border-radius:6px;color:var(--ink2);text-decoration:none;font-size:14px}.chips a[aria-current]{background:var(--ink);color:var(--page);border-color:var(--ink)}.filter a{min-height:40px}
.find{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0 18px}.find input,.find select{flex:1 1 220px;min-width:0;min-height:44px;padding:0 14px;border:1px solid var(--line2);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:36px;align-items:start}.posts{list-style:none;margin:16px 0 0;padding:0}.posts li{padding:20px 0;border-bottom:1px solid var(--line)}.posts h3{font-size:20px;margin:8px 0 6px}.posts h3 a{color:var(--ink);text-decoration:none}.posts h3 a:hover{text-decoration:underline}.posts p{margin:0 0 8px;color:var(--ink2)}
.text{max-width:70ch}.text h2{font-size:26px;margin:38px 0 10px}.text h3{font-size:20px;margin:28px 0 8px}.text h4,.text h5{margin:22px 0 6px}.text p,.text li{overflow-wrap:anywhere}.text p{margin:0 0 16px}.text hr{border:0;border-top:1px solid var(--line);margin:28px 0}blockquote,.call{margin:20px 0;padding:14px 18px;border-left:3px solid var(--line2);background:var(--panel)}.call{border-left-color:var(--pen)}.call-warning{border-left-color:var(--gold)}.call-t{font-weight:700;margin:0 0 4px!important}blockquote p:last-child,.call p:last-child{margin-bottom:0}
.price{font-size:32px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ink)!important}
footer{border-top:1px solid var(--line);background:var(--panel);overflow:hidden}footer .w{padding-top:34px}footer nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:22px 30px}footer h2{font-size:15px;margin:0 0 4px}footer ul{list-style:none;margin:0;padding:0}footer li a{padding:0;display:inline-flex;align-items:center;min-height:40px;color:var(--ink2)}.big{font-size:clamp(56px,17vw,210px);line-height:.95;font-weight:700;color:var(--sunk);margin:26px 0 -.14em;white-space:nowrap;user-select:none}.big:before{content:"parikshaa"}
@media (max-width:760px){.fan{grid-template-columns:1fr 1fr;gap:12px}.fan li{margin:0}.demo,.cols,.side{grid-template-columns:minmax(0,1fr)}.side .cats>label{display:inline-flex;margin-right:8px}.demo>div+div{border-left:0;border-top:1px solid var(--line)}main section{padding:40px 0}}
@media (max-width:360px){.w{padding:0 14px}}
`.replace(/\n/g, "");

const ld = (data: object) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const langUrl = (f: PublicFrame, lang: PublicLang) => `${f.origin}${f.path}${LANG_QUERY[lang]}`;

/** An address in the page's own language, for the links between these pages. */
const inside = (f: PublicFrame, path: string) => `${path}${LANG_QUERY[f.lang]}`;
/** Where a button staff wrote goes: one of Learn's screens, or the address as it is (publicLinkOk checked it). */
export const learnHref = (slug: string, to: string) => (to.startsWith("/") || to.startsWith("https://") ? to : `/practice/${slug}/${to}`);

function shell(f: PublicFrame, head: Head, main: string): string {
  // A page read in a language it is not written in is the other one's copy: its canonical address says so.
  const lang = head.langs.includes(f.lang) ? f.lang : "en";
  const url = langUrl(f, lang);
  const title = head.title === f.siteTitle ? head.title : `${head.title} | ${f.siteTitle}`;
  const both = head.langs.length > 1;
  return `<!doctype html>
<html lang="${LANG_TAG[lang]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${head.script === undefined ? "" : `<script src="${e(head.script)}"></script>`}
<title>${e(title)}</title><meta name="description" content="${e(head.description)}">${head.noindex === true ? '<meta name="robots" content="noindex, follow">' : ""}
<link rel="canonical" href="${e(url)}">${both ? `${head.langs.map((l) => `<link rel="alternate" hreflang="${LANG_TAG[l]}" href="${e(langUrl(f, l))}">`).join("")}<link rel="alternate" hreflang="x-default" href="${e(langUrl(f, "en"))}">` : ""}
<meta property="og:type" content="${head.type ?? "website"}"><meta property="og:site_name" content="${e(f.siteTitle)}"><meta property="og:title" content="${e(head.title)}"><meta property="og:description" content="${e(head.description)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(f.origin)}/icons/icon-512.png"><meta property="og:locale" content="${lang === "en" ? "en_IN" : "hi_IN"}"><meta name="twitter:card" content="summary">${
    head.times === undefined ? "" : `<meta property="article:published_time" content="${e(head.times.published)}"><meta property="article:modified_time" content="${e(head.times.modified)}">`
  }
<link rel="icon" href="/icons/icon-192.png"><style>${PUBLIC_CSS}</style>${(head.jsonLd ?? []).map(ld).join("")}</head>
<body><a class="skip" href="#main">Skip to the content</a>
<header class="top"><div class="w"><a class="brand" href="${e(inside(f, f.home))}">${LOGO}<span>${e(f.siteTitle)}</span></a><nav aria-label="Main">${f.nav
    .map((n) => `<a href="${e(n.href.startsWith("/practice/") ? n.href : inside(f, n.href))}"${n.href === f.path ? ' aria-current="page"' : ""}>${e(n.label)}</a>`)
    .join("")}<a href="/practice/${e(f.slug)}/signin">Sign in</a></nav>${
    both
      ? `<div class="lang">${head.langs
          .filter((l) => l !== lang)
          .map((l) => `<a href="${e(`${f.path}${LANG_QUERY[l]}`)}" hreflang="${LANG_TAG[l]}"><span class="vh">Read this page in </span>${LANG_NAME[l]}</a>`)
          .join("")}</div>`
      : ""
  }</div></header>
<main id="main">${main}</main>
<footer><div class="w"><nav aria-label="Footer">${f.foot
    .filter((c) => c.links.length > 0)
    .map((c) => `<div><h2>${e(c.title)}</h2><ul>${c.links.map((n) => `<li><a href="${e(n.href.startsWith("/practice/") || n.href === f.examHref ? n.href : inside(f, n.href))}">${e(n.label)}</a></li>`).join("")}</ul></div>`)
    .join("")}</nav><div class="big" aria-hidden="true"></div></div></footer></body></html>`;
}

const words = (f: PublicFrame, text: PublicText) => publicWords(text, f.lang);
const buttons = (f: PublicFrame, all: readonly PublicButton[]) => {
  const list = all.filter((b) => f.opens(b.to));
  return list.length === 0 ? "" : `<div class="btns">${list.map((b, i) => `<a class="btn${i === 0 ? " main" : ""}" href="${e(learnHref(f.slug, b.to))}">${e(words(f, b.label))}</a>`).join("")}</div>`;
};
const headOf = (f: PublicFrame, s: PublicSection, level: 1 | 2) =>
  `${s.eyebrow.en === "" && s.eyebrow.hg === "" ? "" : `<p class="eye">${e(words(f, s.eyebrow))}</p>`}<h${level}>${e(words(f, s.title))}</h${level}>${words(f, s.body) === "" ? "" : `<div class="lead">${markdownHtml(words(f, s.body), level + 1)}</div>`}`;
const wrap = (id: string, inner: string, cls = "") => `<section id="${id}"><div class="w${cls}">${inner}</div></section>`;

function grouped(f: PublicFrame, items: readonly PublicItem[]): readonly (readonly [string, readonly PublicItem[]])[] {
  const out = new Map<string, PublicItem[]>();
  for (const it of items) {
    const tag = words(f, it.tag);
    const list = out.get(tag);
    if (list === undefined) out.set(tag, [it]);
    else list.push(it);
  }
  return [...out];
}

const cell = (v: string) => (v === "yes" ? '<span aria-hidden="true">✓</span><span class="vh">Yes</span>' : v === "no" || v === "" ? '<span aria-hidden="true">–</span><span class="vh">No</span>' : e(v));

/** The choices of a set of tabs: radio buttons, so arrows move between them and no script is needed. `first` is chosen. */
const cats = (name: string, legend: string, all: readonly { readonly label: string; readonly note?: string }[]) =>
  `<fieldset class="cats"><legend class="vh">${e(legend)}</legend>${all
    .map((c, i) => `<input type="radio" name="${name}" id="${name}${i}"${i === 0 ? " checked" : ""}><label for="${name}${i}"><span>${e(c.label)}</span>${c.note === undefined ? "" : `<span class="meta">${e(c.note)}</span>`}</label>`)
    .join("")}</fieldset>`;

const features = (n: number) => (n === 1 ? "1 feature" : `${n} features`);
/** Free beside Plus: the kinds of feature down the side, "All" first, and one table that shows the chosen kind's rows. */
function compareHtml(f: PublicFrame, s: PublicSection): string {
  const groups = grouped(f, s.items);
  const rows = groups
    .map(
      ([tag, items]) =>
        `<tbody>${tag === "" ? "" : `<tr><th scope="rowgroup" colspan="3">${e(tag)}</th></tr>`}${items
          .map((it) => `<tr><th scope="row">${e(words(f, it.title))}</th><td>${cell(it.free)}</td><td class="plus">${cell(it.plus)}</td></tr>`)
          .join("")}</tbody>`,
    )
    .join("");
  const table = `<div class="tbl" tabindex="0" role="region" aria-label="Free and Plus"><table><thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col" class="plus">Plus</th></tr></thead>${rows}</table></div>`;
  if (groups.length < 2 || groups.length >= TABS) return table;
  return `<div class="tabs side cmp">${cats("kind", "Kind of feature", [{ label: "All", note: features(s.items.length) }, ...groups.map(([tag, items]) => ({ label: tag === "" ? "More" : tag, note: features(items.length) }))])}${table}</div>`;
}
/** Questions under their groups: the groups down the side, the chosen one's questions beside them, each opening its answer. */
function faqHtml(f: PublicFrame, s: PublicSection, level: number): string {
  const groups = grouped(f, s.items);
  const tabs = groups.length > 1 && groups.length <= TABS;
  const name = (tag: string) => (tag === "" && tabs ? "More" : tag);
  const panels = groups
    .map(
      ([tag, items]) =>
        `<div class="panel faq">${name(tag) === "" ? "" : `<h${level} class="tag">${e(name(tag))}</h${level}>`}${items.map((it) => `<details><summary>${e(words(f, it.title))}</summary><div>${markdownHtml(words(f, it.body), level + 1)}</div></details>`).join("")}</div>`,
    )
    .join("");
  return tabs ? `<div class="tabs side">${cats("about", "What the questions are about", groups.map(([tag]) => ({ label: name(tag) })))}<div class="panels">${panels}</div></div>` : panels;
}
const faqLd = (f: PublicFrame, sections: readonly PublicSection[]): object[] => {
  const items = sections.filter((s) => s.on && s.id === "faq").flatMap((s) => s.items);
  return items.length === 0
    ? []
    : [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((it) => ({ "@type": "Question", name: words(f, it.title), acceptedAnswer: { "@type": "Answer", text: plainText(words(f, it.body), 1000) } })) }];
};

/** The languages a page is written in: Hinglish once its main heading is. */
export const pageLangs = (page: PublicPage): readonly PublicLang[] => (page.sections.some((s) => s.on && s.title.hg !== "" && s === page.sections.find((x) => x.on)) ? ["en", "hg"] : ["en"]);
const seoOf = (f: PublicFrame, page: PublicPage, fallback: PublicText) => {
  const first = page.sections.find((s) => s.on);
  return {
    title: words(f, page.seo.title) || (first === undefined ? words(f, fallback) : words(f, first.title)),
    description: words(f, page.seo.description) || (first === undefined ? "" : plainText(words(f, first.body), 170)),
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
  /** For the days since a company asked a question. */
  readonly now: number;
}

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const rupees = (paise: number) => `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(paise / 100)}`;
const initial = (name: string) => [...name.trim()][0]?.toUpperCase() ?? "";
const storyCard = (s: HallCard, max: number, level: number) =>
  `<li class="card"><div class="ini" aria-hidden="true">${e(initial(s.company))}</div><h${level}>${e(s.company)}</h${level}><p class="meta">${e(s.name)}, ${e(s.role)}</p>${
    s.story.length <= max ? `<p>${e(s.story)}</p>` : `<p>${e(plainText(s.story, 160))}</p><details><summary>Read the story</summary><p>${e(s.story)}</p></details>`
  }</li>`;

export function landingHtml(f: PublicFrame, page: PublicPage, live: LandingLive): string {
  let first = true;
  const draw: Partial<Record<PublicSectionId, (s: PublicSection, level: 1 | 2) => string | null>> = {
    hero: (s, level) =>
      headOf(f, s, level) +
      buttons(f, s.buttons) +
      (s.items.length === 0
        ? ""
        : `<ul class="fan">${s.items
            .slice(0, 4)
            .map((it) => `<li class="card"><h${level + 1}>${e(words(f, it.title))}</h${level + 1}><p>${inlineOf(f, it.body)}</p><span class="bar" aria-hidden="true"></span></li>`)
            .join("")}</ul>`),
    proof: (s, level) => {
      const numbers = [
        ...(live.learners === null ? [] : [[live.learners, "learners have joined"] as const]),
        ...(live.problemsSolved === null ? [] : [[live.problemsSolved, "problems solved"] as const]),
      ];
      // Nothing real to show and nowhere to send anyone: no section, rather than an empty claim.
      if (numbers.length === 0 && s.items.every((it) => it.to === "")) return null;
      return `<h${level} class="vh">${e(words(f, s.title))}</h${level}><div class="proof">${numbers.map(([n, what]) => `<p><strong>${count(n)}</strong>${what}</p>`).join("")}${s.items
        .filter((it) => it.to !== "")
        .map((it) => `<p><a href="${e(learnHref(f.slug, it.to))}">${e(words(f, it.title))}</a></p>`)
        .join("")}</div>`;
    },
    sheets: (s, level) => {
      if (live.sheets.length === 0) return null;
      const list = (sheets: LandingLive["sheets"]) =>
        `<ul class="rows">${sheets
          .map((sh) => `<li class="card"><div class="grow"><h${level + 1}>${e(sh.title)}</h${level + 1}>${sh.subtitle === "" ? "" : `<p>${e(sh.subtitle)}</p>`}</div><a class="btn sm" href="${e(sh.href)}">Learn<span class="vh"> ${e(sh.title)}</span></a></li>`)
          .join("")}</ul>`;
      const groups = [...new Set(live.sheets.map((sh) => sh.group))];
      const named = groups.map((g) => ({ label: tagName(g).replace(/^./, (c) => c.toUpperCase()) }));
      return `${headOf(f, s, level)}${
        groups.length < 2 || groups.length >= TABS
          ? list(live.sheets)
          : `<div class="tabs">${cats("sheets", "Kind of sheet", [{ label: "All" }, ...named])}<div class="panels">${[live.sheets, ...groups.map((g) => live.sheets.filter((sh) => sh.group === g))].map((x) => `<div class="panel">${list(x)}</div>`).join("")}</div></div>`
      }${buttons(f, s.buttons)}`;
    },
    demo: (s, level) => {
      const it = s.items[0];
      if (it === undefined) return null;
      return `${headOf(f, s, level)}<div class="card demo"><div><h${level + 1}>${e(words(f, it.title))}</h${level + 1}>${markdownHtml(words(f, it.body), level + 2)}<ul class="t" aria-label="Sample tests"><li>Sample 1 <b>passed</b></li><li>Sample 2 <b>passed</b></li></ul></div><div><p class="meta">Your code</p><pre tabindex="0"><code>${e(it.code)}</code></pre></div></div>${buttons(f, s.buttons)}`;
    },
    companies: (s, level) => {
      const groups = grouped(f, s.items).filter(([tag]) => tag !== "").slice(0, TABS);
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
                  `<li class="card${since(it).map((d) => ` d${d}`).join("")}"><div class="grow"><strong>${e(words(f, it.title))}</strong>${words(f, it.body) === "" ? "" : `<p>${inlineOf(f, it.body)}</p>`}${it.asked === "" ? "" : `<p class="meta">Asked on <time datetime="${it.asked}">${day(it.asked)}</time></p>`}</div>${it.to === "" ? "" : `<a class="btn sm" href="${e(learnHref(f.slug, it.to))}">Solve<span class="vh"> ${e(words(f, it.title))}</span></a>`}</li>`,
              )
              .join("")}</ul>${dated ? PERIODS.filter((d) => !items.some((it) => since(it).includes(d))).map((d) => `<p class="none n${d} meta">None known from the last ${d} days.</p>`).join("") : ""}</div>`,
        )
        .join("");
      return `${headOf(f, s, level)}<div class="tabs asks">${cats("company", "Company", groups.map(([tag]) => ({ label: tag })))}${
        dated
          ? `<fieldset class="cats days"><legend class="vh">Asked in</legend>${(["", ...PERIODS] as const).map((d) => `<input type="radio" name="asked" id="d${d}"${d === "" ? " checked" : ""}><label for="d${d}">${d === "" ? "Any time" : `Last ${d} days`}</label>`).join("")}</fieldset>`
          : ""
      }<div class="panels">${panels}</div></div>`;
    },
    compare: (s, level) => (s.items.length === 0 ? null : headOf(f, s, level) + compareHtml(f, s) + buttons(f, s.buttons)),
    stories: (s, level) => (live.stories.length === 0 ? null : `${headOf(f, s, level)}<ul class="grid">${live.stories.slice(0, 6).map((x) => storyCard(x, 200, level + 1)).join("")}</ul>`),
    note: (s, level) => (words(f, s.body) === "" ? null : `<h${level}>${e(words(f, s.title))}</h${level}><div class="note">${markdownHtml(words(f, s.body), level + 1)}</div>`),
    faq: (s, level) => (s.items.length === 0 ? null : headOf(f, s, level) + faqHtml(f, s, level + 1)),
    cta: (s, level) => headOf(f, s, level) + buttons(f, s.buttons),
  };
  const main = page.sections
    .filter((s) => s.on)
    .map((s) => {
      const inner = draw[s.id]?.(s, first ? 1 : 2) ?? null;
      if (inner === null) return "";
      first = false;
      return wrap(s.id, inner);
    })
    .join("");
  const seo = seoOf(f, page, { en: f.siteTitle, hg: "" });
  return shell(
    f,
    {
      ...seo,
      langs: pageLangs(page),
      ...(f.examHref === null ? {} : { script: "/exam-return.js" }),
      jsonLd: [
        { "@context": "https://schema.org", "@type": "WebSite", name: f.siteTitle, url: `${f.origin}${f.path}` },
        { "@context": "https://schema.org", "@type": "EducationalOrganization", name: f.siteTitle, url: `${f.origin}${f.path}`, logo: `${f.origin}/icons/icon-512.png` },
        ...faqLd(f, page.sections),
      ],
    },
    main === "" ? wrap("empty", `<h1>${e(f.siteTitle)}</h1>`) : main,
  );
}
const inlineOf = (f: PublicFrame, text: PublicText) => markdownHtml(words(f, text)).replace(/^<p>([\s\S]*)<\/p>$/, "$1");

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
  const at = (slug: string) => inside(f, `${f.path}/${slug}`);
  const asked = view.q !== "" || view.tag !== null;
  const list = (posts: readonly BlogCard[]) =>
    `<ul class="posts">${posts
      .map((c) => `<li><ul class="chips" aria-label="Topics">${c.tags.map((x) => `<li><span>${e(tagName(x))}</span></li>`).join("")}</ul><h3><a href="${e(at(c.slug))}">${e(words(f, c.title))}</a></h3><p>${e(words(f, c.summary))}</p>${metaLine(c)}</li>`)
      .join("")}</ul>`;
  const featured = asked || view.page > 1 ? [] : view.posts.filter((p) => p.featured).slice(0, 3);
  const rest = view.posts.filter((p) => !featured.includes(p));
  const turn = (to: number, label: string) => {
    const q = new URLSearchParams({ ...(view.q === "" ? {} : { q: view.q }), ...(view.tag === null ? {} : { tag: view.tag }), ...(to === 1 ? {} : { page: String(to) }), ...(f.lang === "en" ? {} : { lang: "hg" }) }).toString();
    return `<a class="btn sm" href="${e(`${f.path}${q === "" ? "" : `?${q}`}`)}">${label}</a>`;
  };
  const turns = view.pages < 2 ? "" : `<nav class="btns" aria-label="Pages">${view.page > 1 ? turn(view.page - 1, "Newer") : ""}${view.page < view.pages ? turn(view.page + 1, "Older") : ""}</nav>`;
  const lang = f.lang === "en" ? "" : '<input type="hidden" name="lang" value="hg">';
  const chip = (label: string, tag: string | null) => {
    const q = new URLSearchParams({ ...(tag === null ? {} : { tag }), ...(f.lang === "en" ? {} : { lang: "hg" }) }).toString();
    return `<li><a href="${e(`${f.path}${q === "" ? "" : `?${q}`}`)}"${view.tag === tag ? ' aria-current="page"' : ""}>${e(label)}</a></li>`;
  };
  const main = `<h1>${e(words(f, hero.title))}</h1>${words(f, hero.body) === "" ? "" : `<div class="lead">${markdownHtml(words(f, hero.body))}</div>`}
<form class="find" action="${e(f.path)}" role="search"><label class="vh" for="q">Search the blog</label><input id="q" name="q" type="search" value="${e(view.q)}" maxlength="80" placeholder="Search posts and topics">${lang}<button class="btn" type="submit">Search</button></form>
<nav aria-label="Topics"><ul class="chips filter">${chip("All", null)}${view.tags.map((x) => chip(tagName(x), x)).join("")}</ul></nav>
<div class="cols" style="margin-top:34px"><div>${featured.length === 0 ? "" : `<h2>Featured</h2>${list(featured)}<div style="height:36px"></div>`}<h2>${asked ? "Posts found" : "Latest"}</h2>${
    rest.length > 0 ? list(rest) : `<p class="lead">${asked ? `Nothing matches. <a href="${e(inside(f, f.path))}">See every post</a>.` : featured.length > 0 ? "That is all for now." : "The first post is being written."}</p>`
  }${turns}</div>${promo === undefined ? "" : `<aside class="card" aria-label="${e(words(f, promo.title))}"><h2 style="font-size:20px">${e(words(f, promo.title))}</h2>${markdownHtml(words(f, promo.body), 3)}${buttons(f, promo.buttons)}</aside>`}</div>`;
  const seo = seoOf(f, page, { en: "Blog", hg: "" });
  return shell(
    f,
    {
      ...seo,
      langs: ["en", "hg"],
      noindex: asked || view.page > 1,
      jsonLd: [{ "@context": "https://schema.org", "@type": "Blog", name: words(f, hero.title), url: `${f.origin}${f.path}`, blogPost: rest.slice(0, 20).map((c) => ({ "@type": "BlogPosting", headline: words(f, c.title), url: `${f.origin}${f.path}/${c.slug}`, datePublished: c.publishedAt })) }],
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
  const title = words(f, c.title);
  const description = words(f, v.seo.description) || words(f, c.summary);
  const langs: readonly PublicLang[] = v.body.hg === "" ? ["en"] : ["en", "hg"];
  const url = `${f.origin}${f.path}`;
  const main = `<article><nav aria-label="You are in"><a href="${e(inside(f, v.blogPath))}">Blog</a></nav><h1 style="font-size:clamp(28px,5vw,42px);margin:14px 0 12px">${e(title)}</h1><p class="lead">${e(words(f, c.summary))}</p>${metaLine(c)}<ul class="chips" aria-label="Topics" style="margin:14px 0 30px">${c.tags
    .map((x) => `<li><a href="${e(`${v.blogPath}?${new URLSearchParams({ tag: x, ...(f.lang === "en" ? {} : { lang: "hg" }) }).toString()}`)}">${e(tagName(x))}</a></li>`)
    .join("")}</ul><div class="text">${markdownHtml(words(f, v.body), 3 - topLevel(words(f, v.body)))}</div></article>${
    v.next.length === 0 ? "" : `<h2 style="margin-top:52px;font-size:24px">Read next</h2><ul class="posts">${v.next.map((n) => `<li><h3><a href="${e(inside(f, `${v.blogPath}/${n.slug}`))}">${e(words(f, n.title))}</a></h3><p>${e(words(f, n.summary))}</p></li>`).join("")}</ul>`
  }<div class="btns"><a class="btn main" href="/practice/${e(f.slug)}/${f.opens("practice") ? "practice" : "courses"}">Start learning</a></div>`;
  return shell(
    f,
    {
      title: words(f, v.seo.title) || title,
      description,
      langs,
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
          inLanguage: LANG_TAG[langs.includes(f.lang) ? f.lang : "en"],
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

export function pricingHtml(f: PublicFrame, page: PublicPage, plans: readonly PlanCard[], onSale: boolean): string {
  let first = true;
  const main = page.sections
    .filter((s) => s.on)
    .map((s) => {
      const level = first ? 1 : 2;
      const inner =
        s.id === "plans"
          ? `${headOf(f, s, level)}${
              onSale && plans.length > 0
                ? `<ul class="grid">${plans
                    .map((p) => `<li class="card"><h${level + 1}>${e(p.title)}</h${level + 1}><p class="price">${rupees(p.pricePaise)}</p><p>For ${count(p.days)} days, GST included</p><div class="btns"><a class="btn main" href="/practice/${e(f.slug)}/plus">Choose<span class="vh"> ${e(p.title)}</span></a></div></li>`)
                    .join("")}</ul>`
                : `<p class="lead">No plan is on sale now.</p>`
            }`
          : s.id === "compare"
            ? s.items.length === 0
              ? null
              : headOf(f, s, level) + compareHtml(f, s)
            : s.id === "faq"
              ? s.items.length === 0
                ? null
                : headOf(f, s, level) + faqHtml(f, s, level + 1)
              : s.id === "callback"
                ? // The number is typed inside Learn, by someone signed in: this page keeps nothing.
                  `${headOf(f, s, level)}<div class="btns"><a class="btn" href="/practice/${e(f.slug)}/pricing">Ask for a call</a></div>`
                : headOf(f, s, level) + buttons(f, s.buttons);
      if (inner === null) return "";
      first = false;
      return wrap(s.id, inner);
    })
    .join("");
  return shell(f, { ...seoOf(f, page, { en: "Plans and pricing", hg: "" }), langs: pageLangs(page), jsonLd: faqLd(f, page.sections) }, main);
}

export function hallHtml(f: PublicFrame, page: PublicPage, stories: readonly HallCard[], company: string | null): string {
  const hero = page.sections.find((s) => s.id === "hero")!;
  const companies = [...new Set(stories.map((s) => s.company))].sort((a, b) => a.localeCompare(b));
  const shown = company === null ? stories : stories.filter((s) => s.company === company);
  const main = `${headOf(f, { ...hero, title: hero.title }, 1)}<div class="btns"><a class="btn main" href="/practice/${e(f.slug)}/hall-of-fame">Share your story</a></div>${
    companies.length < 2
      ? ""
      : `<form class="find" action="${e(f.path)}"><label class="vh" for="company">Company</label><select id="company" name="company"><option value="">Every company</option>${companies.map((c) => `<option${c === company ? " selected" : ""}>${e(c)}</option>`).join("")}</select><button class="btn" type="submit">Show</button></form>`
  }${shown.length === 0 ? `<p class="lead" style="margin-top:28px">${company === null ? "No story is up yet. Yours can be the first." : "No story from there yet."}</p>` : `<h2 class="vh">Stories</h2><ul class="grid">${shown.map((s) => storyCard(s, 260, 3)).join("")}</ul>`}`;
  return shell(f, { ...seoOf(f, page, { en: "Hall of fame", hg: "" }), langs: pageLangs(page), noindex: company !== null }, wrap("hall", main));
}

export const missingHtml = (f: PublicFrame): string =>
  shell(f, { title: "Page not found", description: "There is no page here.", langs: ["en"], noindex: true }, wrap("missing", `<h1>There is no page here</h1><p class="lead">It may have moved or been taken down.</p><div class="btns"><a class="btn main" href="${e(f.home)}">Go to the start</a></div>`));

export interface SitemapEntry {
  readonly path: string;
  readonly langs: readonly PublicLang[];
  readonly at: string | null;
}
export function sitemapXml(origin: string, entries: readonly SitemapEntry[]): string {
  const url = (s: SitemapEntry, lang: PublicLang) => `${origin}${s.path}${LANG_QUERY[lang]}`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries
    .flatMap((s) =>
      s.langs.map(
        (lang) =>
          `<url><loc>${e(url(s, lang))}</loc>${s.at === null ? "" : `<lastmod>${e(s.at)}</lastmod>`}${s.langs.length < 2 ? "" : s.langs.map((l) => `<xhtml:link rel="alternate" hreflang="${LANG_TAG[l]}" href="${e(url(s, l))}"/>`).join("")}</url>`,
      ),
    )
    .join("")}</urlset>\n`;
}

/** For `If-None-Match`: the page's own bytes. */
export const etagOf = (body: string): string => `"${createHash("sha256").update(body).digest("base64url").slice(0, 22)}"`;
