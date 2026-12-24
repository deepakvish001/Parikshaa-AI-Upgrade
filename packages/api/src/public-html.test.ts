import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LEARN_SCREEN_IDS, unfilled, type PublicItem, type PublicPage, type PublicSection } from "@parikshaa/core";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { hallHtml, landingHtml, legalHtml, missingHtml, postHtml, pricingHtml, PUBLIC_CSS, sitemapXml, type LandingLive, type PublicFrame } from "./public-html.js";

/** The outside pages' HTML (public-html.ts): what is drawn only when it is real, what is escaped, and the brand's own colours. */

const f: PublicFrame = { origin: "https://x.test", siteTitle: "A & B", slug: "demo", noindex: false, path: "/", home: "/", nav: [{ label: "Blog", href: "/blog" }], foot: [{ title: "Learn", links: [{ label: "Courses", href: "/practice/demo/courses" }] }, { title: "Practice", links: [] }], examHref: "/exam", opens: (to) => to !== "sheet" };
const live: LandingLive = { sheets: [], learners: null, problemsSolved: null, stories: [], free: true, now: Date.parse("2026-12-20T06:00:00Z") };
const item = (tag: string, title: string, more: Partial<PublicItem> = {}): PublicItem => ({ tag: { en: tag }, title: { en: title }, body: { en: "" }, to: "", code: "", free: "", plus: "", asked: "", ...more });
/** What the landing page of another site might have: a table and questions under two groups, which the starter has not. */
const compareItems = DEFAULT_PAGES.pricing.sections.find((s) => s.id === "compare")!.items;
const faqItems = [item("Getting started", "First?", { body: { en: "Yes" } }), item("Your account", "Second?", { body: { en: "No" } })];
const allOn = (patch: Partial<Record<string, Partial<PublicSection>>> = {}): PublicPage => ({ ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => ({ ...s, on: true, ...(s.id === "compare" ? { items: compareItems } : s.id === "note" ? { body: { en: "" } } : {}), ...patch[s.id] })) });

describe("the landing page", () => {
  it("leaves out a section with nothing real to show, even when it is on", () => {
    const html = landingHtml(f, allOn(), live);
    for (const id of ["proof", "sheets", "companies", "stories", "note"]) expect(html, id).not.toContain(`<section id="${id}"`);
    // A button to a screen that is off is not drawn; the other stays.
    expect(html).not.toContain('href="/practice/demo/sheet"');
    expect(html).toContain('href="/practice/demo/courses"');
    expect(html).toContain("A &amp; B");
  });

  it("draws the site's own numbers, sheets, companies and stories, escaped", () => {
    const html = landingHtml(f, allOn({ companies: { items: [item("Acme", "Two sum", { to: "problems/two-sum" }), item("Globex", "LRU")] } }), {
      sheets: [{ title: "DSA <1>", subtitle: "", href: "/practice/demo/sheet/dsa", group: "sheet" }],
      now: live.now,
      learners: 125_000,
      problemsSolved: null,
      free: true,
      stories: [{ name: "Asha", company: "Acme", role: "SDE", story: '"><img src=x>' }],
    });
    expect(html).toContain("<strong>1,25,000</strong>learners have joined");
    expect(html).not.toContain("problems solved");
    expect(html).toContain("DSA &lt;1&gt;");
    expect(html).not.toContain("<img");
    expect(html.match(/<input type="radio" name="company"/g)).toHaveLength(2);
    // Nobody said when: no periods to pick, and one group of sheets: no tabs.
    expect(html).not.toContain('name="asked"');
    expect(html).not.toContain('name="sheets"');
    expect(html).toContain('href="/practice/demo/problems/two-sum"');
  });
});

describe("the starter landing page", () => {
  const starter = DEFAULT_PAGES.landing;
  const drawn = (on: readonly string[], more: Partial<LandingLive> = {}) =>
    landingHtml({ ...f, nav: [], foot: [], opens: (to) => !(LEARN_SCREEN_IDS as readonly string[]).includes(to) || on.includes(to) }, starter, { ...live, ...more });
  const all = ["courses", "practice", "sheet", "roadmap", "revision", "contests", "plan"];

  it("can go out as it is, and speaks of Learn alone", () => {
    expect(unfilled(starter)).toEqual([]);
    const html = drawn(all);
    // Not of what is shown later (owner, 24 Dec 2026), nor of anyone or anything we cannot show.
    expect(html.replace(/<style>[\s\S]*?<\/style>/, "")).not.toMatch(/compan|pric|Plus\b|referr|invite|hall of fame|placement|callback|testimonial|founder|follower|₹|\bbest\b|#1/i);
    for (const id of ["companies", "compare", "stories"]) expect(html).not.toContain(`<section id="${id}"`);
    expect(html).toContain("Why we built this");
    expect(html).toContain("<p>Team Parikshaa</p>");
  });

  it("says nothing of a part of Learn that is off", () => {
    const words: Readonly<Record<string, RegExp>> = { practice: /Practice with a judge/, sheet: /<a[^>]*>Sheets<|See the sheets/, roadmap: /Roadmap/, revision: /revision/i, contests: /contest/i, plan: /Planner/ };
    const html = drawn(all);
    for (const [screen, said] of Object.entries(words)) {
      expect(html, screen).toMatch(said);
      expect(drawn(all.filter((s) => s !== screen)).replace(/<style>[\s\S]*?<\/style>/, ""), screen).not.toMatch(said);
    }
    expect(drawn([])).not.toContain('<section id="features"');
  });

  it("says Learn is free only while nothing is sold", () => {
    expect(drawn(all)).toContain('<section id="free"');
    expect(drawn(all, { free: false })).not.toMatch(/free now|costs nothing/i);
  });
});

describe("tabs", () => {
  const between = (html: string, id: string) => html.slice(html.indexOf(`<section id="${id}"`)).split("</section>")[0]!;

  it("pick a kind of feature, a group of questions and a kind of sheet, without a script", () => {
    const sheet = (title: string, group: string) => ({ title, subtitle: "", href: "/x", group });
    const html = landingHtml(f, allOn({ faq: { items: faqItems } }), { ...live, sheets: [sheet("One", "beginner"), sheet("Two", "interview-prep")] });
    const compare = between(html, "compare");
    expect(compare.match(/<input type="radio" name="kind"/g)).toHaveLength(4);
    expect(compare).toContain("7 features");
    expect(compare.match(/<table/g)).toHaveLength(1);
    const faq = between(html, "faq");
    expect(faq.match(/<input type="radio" name="about"/g)).toHaveLength(2);
    expect(faq.match(/<div class="panel faq">/g)).toHaveLength(2);
    const sheets = between(html, "sheets");
    expect(sheets).toContain("<span>Interview prep</span>");
    expect(sheets.match(/<div class="panel">/g)).toHaveLength(3);
    // The pricing page's questions are of one group: no tabs, and its table has them.
    const pricing = pricingHtml(f, DEFAULT_PAGES.pricing, [], false);
    expect(pricing).toContain('name="kind"');
    expect(pricing).not.toContain('name="about"');
  });

  it("show what a company asked in the last 30, 60 and 90 days by the day staff gave", () => {
    const html = landingHtml(f, allOn({ companies: { items: [item("Acme", "Two sum", { asked: "2026-12-01" }), item("Acme", "LRU", { asked: "2026-10-10" }), item("Acme", "Old", { asked: "2025-01-01" }), item("Globex", "Heap")] } }), live);
    expect(html).toContain('<li class="card d30 d60 d90"><div class="grow"><strong>Two sum');
    expect(html).toContain('<li class="card d90"><div class="grow"><strong>LRU');
    expect(html).toContain('<li class="card"><div class="grow"><strong>Old');
    expect(html).toContain('<time datetime="2026-12-01">1 Dec 2026</time>');
    // Globex has none in any period and says so; Acme has one in each.
    expect(html.match(/None known from the last/g)).toHaveLength(3);
  });
});

describe("headings", () => {
  it("never skip a level", () => {
    const stories = [{ name: "A", company: "Acme", role: "SDE", story: "s1" }];
    const text = (en: string) => ({ en });
    const card = { slug: "a", title: text("A"), summary: text("s"), tags: [], author: "T", minutes: 1, featured: false, publishedAt: "2026-12-01T00:00:00Z", updatedAt: "2026-12-01T00:00:00Z", views: null };
    const pages = {
      landing: landingHtml(f, allOn({ companies: { items: [item("Acme", "Two sum")] } }), { ...live, stories, sheets: [{ title: "S", subtitle: "", href: "/x", group: "a" }] }),
      pricing: pricingHtml(f, DEFAULT_PAGES.pricing, [{ title: "Plus", days: 30, pricePaise: 49_900 }], true),
      hall: hallHtml(f, DEFAULT_PAGES["hall-of-fame"], stories, null),
      post: postHtml(f, { card, body: text("## One\n\nx\n\n### Two"), seo: { title: text(""), description: text("") }, next: [], blogPath: "/blog" }),
    };
    for (const [name, html] of Object.entries(pages)) {
      const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => Number(m[1]));
      expect(levels[0], name).toBe(1);
      levels.reduce((before, level) => (expect(level - before, `${name}: ${levels.join(" ")}`).toBeLessThanOrEqual(1), level));
    }
  });
});

describe("the other pages", () => {
  it("name no price while nothing is on sale", () => {
    const plans = [{ title: "Plus", days: 30, pricePaise: 49_900 }];
    expect(pricingHtml(f, DEFAULT_PAGES.pricing, plans, false)).not.toContain("₹");
    expect(pricingHtml(f, DEFAULT_PAGES.pricing, plans, true)).toContain("₹499");
  });

  it("filter the hall of fame by a company, kept out of search results", () => {
    const stories = [{ name: "A", company: "Acme", role: "SDE", story: "s1" }, { name: "B", company: "Globex", role: "SDE", story: "s2" }];
    expect(hallHtml(f, DEFAULT_PAGES["hall-of-fame"], stories, null)).not.toContain("noindex");
    const one = hallHtml(f, DEFAULT_PAGES["hall-of-fame"], stories, "Acme");
    expect(one).toContain("noindex, follow");
    expect(one).not.toContain("B, SDE");
  });

  it("list each address once: these pages are in English alone", () => {
    const xml = sitemapXml("https://x.test", [{ path: "/blog/a", at: "2026-12-01T00:00:00Z" }, { path: "/pricing", at: null }]);
    expect(xml.match(/<loc>[^<]*<\/loc>/g)).toEqual(["<loc>https://x.test/blog/a</loc>", "<loc>https://x.test/pricing</loc>"]);
    expect(xml).not.toContain("hreflang");
  });

  it("offer no other language, whatever an older row still holds", () => {
    const both = (en: string, hg: string) => ({ en, hg });
    const page: PublicPage = { ...DEFAULT_PAGES.landing, sections: [{ ...DEFAULT_PAGES.landing.sections[0]!, title: both("Learn it", "Seekho"), body: both("Words", "Baatein") }] };
    const card = { slug: "a", title: both("A", "Ek"), summary: both("s", "saar"), tags: ["x"], author: "T", minutes: 1, featured: false, publishedAt: "2026-12-01T00:00:00Z", updatedAt: "2026-12-01T00:00:00Z", views: null };
    for (const html of [landingHtml(f, page, live), postHtml(f, { card, body: both("Body", "Dono"), seo: { title: both("", "Khoj"), description: both("", "") }, next: [card], blogPath: "/blog" })]) {
      expect(html).toContain('<html lang="en">');
      expect(html).not.toMatch(/hreflang|lang=hg|hi-Latn|Hinglish|Seekho|Baatein|Ek<|saar|Dono|Khoj/);
    }
  });

  it("are all kept out of search engines on a copy of the site", () => {
    const copy = { ...f, noindex: true };
    for (const html of [landingHtml(copy, allOn(), live), pricingHtml(copy, DEFAULT_PAGES.pricing, [], false), hallHtml(copy, DEFAULT_PAGES["hall-of-fame"], [], null), legalHtml(copy, DEFAULT_PAGES.terms, null), missingHtml(copy)]) {
      expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
    }
    expect(landingHtml(f, allOn(), live)).not.toContain('name="robots"');
  });

  it("draw the legal pages' clauses in order, each under its heading", () => {
    const html = legalHtml(f, { ...DEFAULT_PAGES.terms, sections: DEFAULT_PAGES.terms.sections.map((s) => (s.id === "clauses" ? { ...s, items: [item("", "One <b>", { body: { en: "- a\n- b" } }), item("", "Two")] } : s)) }, "2026-12-24T00:00:00Z");
    expect(html).toContain("<h1");
    expect(html).toContain("One &lt;b&gt;</h2><ul><li>a</li>");
    expect(html.indexOf("One &lt;b&gt;")).toBeLessThan(html.indexOf("<h2>Two</h2>"));
    expect(html).toContain('Published on <time datetime="2026-12-24T00:00:00Z">24 Dec 2026</time>');
  });

  it("take their colours from the brand's tokens", () => {
    const brand = ["tokens.css", "learn.css"].map((name) => readFileSync(join(__dirname, "../../brand/src", name), "utf8").toLowerCase()).join("");
    for (const hex of new Set(PUBLIC_CSS.match(/#[0-9a-f]{6}/g))) expect(brand, hex).toContain(hex);
  });
});
