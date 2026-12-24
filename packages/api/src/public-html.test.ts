import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { type PublicItem, type PublicPage, type PublicSection } from "@parikshaa/core";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { hallHtml, landingHtml, pricingHtml, PUBLIC_CSS, sitemapXml, type LandingLive, type PublicFrame } from "./public-html.js";

/** The outside pages' HTML (public-html.ts): what is drawn only when it is real, what is escaped, and the brand's own colours. */

const f: PublicFrame = { origin: "https://x.test", siteTitle: "A & B", slug: "demo", lang: "en", path: "/", home: "/", nav: [{ label: "Blog", href: "/blog" }], examHref: "/exam", opens: (to) => to !== "sheet" };
const live: LandingLive = { sheets: [], learners: null, problemsSolved: null, stories: [] };
const item = (tag: string, title: string, more: Partial<PublicItem> = {}): PublicItem => ({ tag: { en: tag, hg: "" }, title: { en: title, hg: "" }, body: { en: "", hg: "" }, to: "", code: "", free: "", plus: "", ...more });
const allOn = (patch: Partial<Record<string, Partial<PublicSection>>> = {}): PublicPage => ({ ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => ({ ...s, on: true, ...patch[s.id] })) });

describe("the landing page", () => {
  it("leaves out a section with nothing real to show, even when it is on", () => {
    const html = landingHtml(f, allOn(), live);
    for (const id of ["proof", "sheets", "companies", "stories"]) expect(html, id).not.toContain(`<section id="${id}"`);
    // A button to a screen that is off is not drawn; the other stays.
    expect(html).not.toContain('href="/practice/demo/sheet"');
    expect(html).toContain('href="/practice/demo/courses"');
    expect(html).toContain("A &amp; B");
  });

  it("draws the site's own numbers, sheets, companies and stories, escaped", () => {
    const html = landingHtml(f, allOn({ companies: { items: [item("Acme", "Two sum", { to: "problems/two-sum" }), item("Globex", "LRU")] } }), {
      sheets: [{ title: "DSA <1>", subtitle: "", href: "/practice/demo/sheet/dsa" }],
      learners: 125_000,
      problemsSolved: null,
      stories: [{ name: "Asha", company: "Acme", role: "SDE", story: '"><img src=x>' }],
    });
    expect(html).toContain("<strong>1,25,000</strong>learners have joined");
    expect(html).not.toContain("problems solved");
    expect(html).toContain("DSA &lt;1&gt;");
    expect(html).not.toContain("<img");
    expect(html.match(/<input type="radio"/g)).toHaveLength(2);
    expect(html).toContain('href="/practice/demo/problems/two-sum"');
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
