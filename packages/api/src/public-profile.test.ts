import { describe, expect, it } from "vitest";
import { EMPTY_PROFILE, PROFILE_SECTION_IDS } from "@parikshaa/core";
import { profileHtml, type ProfilePageData } from "./public-profile.js";
import type { PublicFrame } from "./public-html.js";
import { PUBLIC_CSS } from "./public-style.js";

const FRAME: PublicFrame = { origin: "https://parikshaa.test", siteTitle: "Parikshaa", slug: "demo", noindex: false, path: "/u/asha", home: "/", nav: [], foot: [], examHref: null, opens: () => true };
const levels = (solved: number) => ({ easy: { solved, of: 1400 }, medium: { solved: 0, of: 20 }, hard: { solved: 0, of: 0 } });
const PAGE: ProfilePageData = {
  username: "asha",
  name: "Asha Rao",
  joinedAt: "2026-03-01T00:00:00Z",
  today: "2026-12-29",
  sections: PROFILE_SECTION_IDS,
  body: { ...EMPTY_PROFILE, headline: "Final year" },
  days: [{ day: "2026-12-29", problems: 2, quizzes: 0, lessons: 1, contests: 0 }],
  totals: { contributions: 3, activeDays: 1, contests: 0, bestRun: 4, currentRun: 1 },
  kinds: { dsa: levels(1203), sql: levels(0), web: levels(0), ml: levels(0), fde: levels(0), lld: levels(0), hld: levels(0) },
  topics: [{ tag: "Graphs", solved: 2, of: 40 }, { tag: "Greedy", solved: 0, of: 9 }],
  badges: [],
  contests: null,
  built: [],
  proof: { verified: { total: 148 }, score: 612, graph: [{ day: "2026-11-01", score: 300 }, { day: "2026-12-01", score: 540 }, { day: "2026-12-20", score: 612 }] },
  levels: { easy: "Easy", medium: "Medium", hard: "Hard" },
  cards: { wide: "/u/asha/card.png?v=1", story: "/u/asha/story.png?v=1" },
};

describe("a learner's page", () => {
  it("names the projects done here with their points and language, and has no such part without any", () => {
    expect(profileHtml(FRAME, PAGE)).not.toContain('id="built"');
    const html = profileHtml(FRAME, { ...PAGE, built: [{ title: "Seat <Hold>", kind: "build", difficulty: "medium", language: "python", points: 85, at: "2026-12-20T06:00:00Z" }] });
    expect(html).toContain("Seat &lt;Hold&gt;");
    expect(html).toContain("85 of 100 points in Python");
  });

  it("has the proof first, with its score's way there, and claims no more than was checked", () => {
    const html = profileHtml(FRAME, PAGE);
    expect(html).toContain("612<small> of 900</small>");
    expect(html).toContain("148<small> of 1,203 solved</small>");
    // The solved counts are kept back: nothing is said of them here either.
    expect(profileHtml(FRAME, { ...PAGE, kinds: null })).toContain("<dd>148</dd>");
    expect(html).toContain("The score went from 300 to 612 between 1 Nov 2026 and 20 Dec 2026");
    expect(html).toContain("1,203<span class=\"meta\"> of 1,400</span>");
    expect(html.indexOf('id="proof"')).toBeLessThan(html.indexOf('id="year"'));
    expect(html.replace(/<style>[\s\S]*?<\/style>/, "")).not.toMatch(/100%|genuine/i);
    // A topic with nothing solved says nothing of them.
    expect(html).not.toContain("Greedy");
  });

  it("draws every day of the year once, and today with what was done", () => {
    const html = profileHtml(FRAME, PAGE);
    expect(html.match(/<rect class="h/g)).toHaveLength(365);
    expect(html).toContain("<title>3 on 29 December 2026</title>");
  });

  it("escapes what a learner wrote, in the page, its head and its data for a search engine", () => {
    const bad = '"><script>alert(1)</script>';
    const html = profileHtml(FRAME, {
      ...PAGE,
      name: bad,
      topics: [{ tag: bad, solved: 1, of: 1 }],
      badges: [{ id: "b", title: bad, line: bad }],
      body: { ...EMPTY_PROFILE, listed: true, headline: bad, about: bad, skills: [bad], projects: [{ title: bad, what: bad, link: "", tech: [bad] }], work: [{ place: bad, role: bad, from: "2026-01", to: null, what: bad }], education: [{ place: bad, course: bad, from: "2026-01", to: null }], social: [{ label: bad, url: 'https://x.test/?q="><script>alert(1)</script>' }], coding: [], other: [] },
      contests: { rating: 1200, title: "Coder", history: [{ contest: bad, rank: 5, field: 3, after: 1200, at: "2026-12-01T00:00:00Z" }] },
    });
    expect(html).not.toContain("<script>alert");
    // Accounts deleted since leave the field smaller than a rank: it is never drawn so.
    expect(html).toContain('5<span class="meta"> of 5</span>');
  });

  it("uses the outside pages' own colours alone", () => {
    const css = /<style>([\s\S]*?)<\/style>/.exec(profileHtml(FRAME, PAGE))![1]!.slice(PUBLIC_CSS.length);
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b(?=[;,)}])/i);
    for (const [, name] of css.matchAll(/var\((--[\w-]+)/g)) expect(PUBLIC_CSS, name).toContain(`${name}:`);
  });
});
