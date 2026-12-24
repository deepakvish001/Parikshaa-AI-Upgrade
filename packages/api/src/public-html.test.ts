import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { type PublicItem, type PublicPage, type PublicSection } from "@parikshaa/core";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { hallHtml, landingHtml, postHtml, pricingHtml, PUBLIC_CSS, sitemapXml, type LandingLive, type PublicFrame } from "./public-html.js";

/** The outside pages' HTML (public-html.ts): what is drawn only when it is real, what is escaped, and the brand's own colours. */

const f: PublicFrame = { origin: "https://x.test", siteTitle: "A & B", slug: "demo", lang: "en", path: "/", home: "/", nav: [{ label: "Blog", href: "/blog" }], foot: [{ title: "Learn", links: [{ label: "Courses", href: "/practice/demo/courses" }] }, { title: "Practice", links: [] }], examHref: "/exam", opens: (to) => to !== "sheet" };
const live: LandingLive = { sheets: [], learners: null, problemsSolved: null, stories: [], now: Date.parse("2026-12-20T06:00:00Z") };
const item = (tag: string, title: string, more: Partial<PublicItem> = {}): PublicItem => ({ tag: { en: tag, hg: "" }, title: { en: title, hg: "" }, body: { en: "", hg: "" }, to: "", code: "", free: "", plus: "", asked: "", ...more });
const allOn = (patch: Partial<Record<string, Partial<PublicSection>>> = {}): PublicPage => ({ ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => ({ ...s, on: true, ...patch[s.id] })) });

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

describe("tabs", () => {
  const between = (html: string, id: string) => html.slice(html.indexOf(`<section id="${id}"`)).split("</section>")[0]!;

  it("pick a kind of feature, a group of questions and a kind of sheet, without a script", () => {
    const sheet = (title: string, group: string) => ({ title, subtitle: "", href: "/x", group });
    const html = landingHtml(f, allOn(), { ...live, sheets: [sheet("One", "beginner"), sheet("Two", "interview-prep")] });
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
    const text = (en: string) => ({ en, hg: "" });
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

  it("list each address in each language it is written in", () => {
    const xml = sitemapXml("https://x.test", [{ path: "/blog/a", langs: ["en", "hg"], at: "2026-12-01T00:00:00Z" }, { path: "/pricing", langs: ["en"], at: null }]);
    expect(xml.match(/<loc>[^<]*<\/loc>/g)).toEqual(["<loc>https://x.test/blog/a</loc>", "<loc>https://x.test/blog/a?lang=hg</loc>", "<loc>https://x.test/pricing</loc>"]);
  });

  it("take their colours from the brand's tokens", () => {
    const brand = ["tokens.css", "learn.css"].map((name) => readFileSync(join(__dirname, "../../brand/src", name), "utf8").toLowerCase()).join("");
    for (const hex of new Set(PUBLIC_CSS.match(/#[0-9a-f]{6}/g))) expect(brand, hex).toContain(hex);
  });
});
