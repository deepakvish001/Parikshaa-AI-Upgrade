import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { LEARN_SCREEN_IDS, unfilled, type PublicItem, type PublicPage, type PublicSection } from "@parikshaa/core";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { codeLines } from "./public-code.js";
import { CODE_FONT, HEADLINE_FONT, PUBLIC_FACES, publicFont, TEXT_FONT } from "./public-fonts.js";
import { blogHtml, hallHtml, landingHtml, legalHtml, missingHtml, postHtml, pricingHtml, PUBLIC_CSS, sitemapXml, widths, type LandingLive, type PublicFrame } from "./public-html.js";
import { AI_CODE, AI_WRONG, BATTLE_TESTS, EMPTY_HOME, LAB_ROWS, laidOut, MOVE_DAYS, MOVES, SEAT_CHECKS, SHAPES, type HomeLive } from "./public-home.js";
import { ICON_PATHS } from "./public-icons.js";
import { SCENE_CODE, SCENE_CSS, SCENE_MARKS, sceneHtml, sceneSteps } from "./public-scene.js";

/** The outside pages' HTML (public-html.ts): what is drawn only when it is real, what is escaped, and the brand's own colours. */

const f: PublicFrame = { origin: "https://x.test", siteTitle: "A & B", slug: "demo", noindex: false, path: "/", home: "/", nav: [{ label: "Blog", href: "/blog" }], foot: [{ title: "Learn", links: [{ label: "Courses", href: "/practice/demo/courses" }] }, { title: "Practice", links: [] }], examHref: "/exam", opens: (to) => to !== "sheet" };
const live: LandingLive = { sheets: [], learners: null, problemsSolved: null, stories: [], free: true, now: Date.parse("2026-12-20T06:00:00Z"), home: EMPTY_HOME };
const card1 = { title: "Learn <C++>", sub: "From a line.", href: "/practice/demo/course/learn-cpp", picture: "cpp", tone: "blue" as const, note: "460 problems" };
/** Everything a site may have for the home page. */
const full: HomeLive = {
  numbers: [{ n: 6453, what: "problems to solve", tone: "blue" }],
  plan: { title: "Interview 75", picture: "p75", total: 75, href: "/practice/demo/sheet/interview-75", rows: [{ title: "Pair <sum>", href: "/practice/demo/problems/pair", level: "easy" }] },
  courses: [card1],
  rounds: [{ name: "Acme & Co", href: "/practice/demo/interview/acme-co", minutes: [90, 60] }],
  tracks: [
    { id: "dsa", name: "DSA", href: "/practice/demo/practice", tone: "blue", asked: "Online tests", line: "Arrays.", total: 560, path: [{ title: "Getting <started>", problems: 40 }, { title: "Foundations 1", problems: 520 }], rows: [{ title: "Pair <sum>", href: "/practice/demo/problems/pair", level: "easy" }] },
    { id: "lld", name: "Low-level design", href: "/practice/demo/lld", tone: "navy", asked: "Design rounds", line: "Classes.", total: 40, path: [{ title: "OOP", problems: 40 }], rows: [] },
  ],
  projects: { total: 30, href: "/practice/demo/build", lead: { title: "Seat Hold", summary: "Hold a <seat>.", href: "/practice/demo/build/seat-hold" }, cards: [{ title: "Slow <report>", summary: "Mend it.", href: "/practice/demo/build/slow-report", kind: "fix", minutes: 60, level: "medium" }] },
  labs: { total: 36, sample: "/practice/demo/labs/mandi-prices" },
  ai: true,
  battles: true,
  subjects: [{ ...card1, title: "DBMS", href: "/practice/demo/core-cs", picture: "dbms", note: "132 questions" }],
  contest: { title: "Round 10", startsAt: "2026-12-27T10:00:00Z", endsAt: "2026-12-27T12:00:00Z", problems: 4, href: "/practice/demo/contests" },
  stages: [{ title: "Getting started", problems: 40 }, { title: "Foundations 1", problems: 520 }],
  stagesHref: "/practice/demo/roadmap",
  sahayak: "soon",
  now: Date.parse("2026-12-20T06:00:00Z"),
};
const HOME = ["numbers", "tracks", "projects", "labs", "ai", "battles", "plan", "moves", "courses", "sahayak", "rounds", "subjects", "contest", "stages"];
const item = (tag: string, title: string, more: Partial<PublicItem> = {}): PublicItem => ({ tag: { en: tag }, title: { en: title }, body: { en: "" }, to: "", code: "", free: "", plus: "", asked: "", ...more });
/** What the landing page of another site might have: a table and questions under two groups, which the starter has not. */
const compareItems = DEFAULT_PAGES.pricing.sections.find((s) => s.id === "compare")!.items;
const faqItems = [item("Getting started", "First?", { body: { en: "Yes" } }), item("Your account", "Second?", { body: { en: "No" } })];
const allOn = (patch: Partial<Record<string, Partial<PublicSection>>> = {}): PublicPage => ({ ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => ({ ...s, on: true, ...(s.id === "compare" ? { items: compareItems } : s.id === "note" ? { body: { en: "" } } : {}), ...patch[s.id] })) });

describe("the landing page", () => {
  it("leaves out a section with nothing real to show, even when it is on", () => {
    const html = landingHtml(f, allOn(), live);
    for (const id of ["proof", "sheets", "companies", "stories", "note", ...HOME.filter((id) => id !== "moves" && id !== "sahayak")]) expect(html, id).not.toContain(`<section id="${id}"`);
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
      home: EMPTY_HOME,
      stories: [{ name: "Asha", company: "Acme", role: "SDE", story: '"><img src=x>' }],
    });
    expect(html).toContain("<strong>1,25,000</strong>learners have joined");
    expect(html).not.toContain("problems solved");
    expect(html).toContain("DSA &lt;1&gt;");
    expect(html).not.toContain("<img src=x");
    expect(html.match(/<input type="radio" name="company"/g)).toHaveLength(2);
    // Nobody said when: no periods to pick, and one group of sheets: no tabs.
    expect(html).not.toContain('name="asked"');
    expect(html).not.toContain('name="sheets"');
    expect(html).toContain('href="/practice/demo/problems/two-sum"');
  });
});

describe("the home page's own blocks", () => {
  const drawn = (home: HomeLive, opens: PublicFrame["opens"] = () => true) => landingHtml({ ...f, opens }, allOn(), { ...live, home });
  const between = (html: string, id: string) => html.slice(html.indexOf(`<section id="${id}"`)).split("</section>")[0]!;

  it("draw what the site has, escaped, each a link to it", () => {
    const html = drawn(full);
    for (const id of HOME) expect(html, id).toContain(`<section id="${id}"`);
    expect(between(html, "numbers")).toContain("<dd>6,453</dd>");
    expect(between(html, "plan")).toContain('<a href="/practice/demo/problems/pair">Pair &lt;sum&gt;</a><span class="lv easy">Easy</span>');
    expect(between(html, "courses")).toContain('<a class="all" href="/practice/demo/course/learn-cpp">Learn &lt;C++&gt;</a>');
    expect(between(html, "rounds")).toContain("Acme &amp; Co");
    expect(between(html, "rounds")).toContain("The names belong to them.");
    expect(between(html, "stages").match(/<li /g)).toHaveLength(2);
    // What is not open yet says so.
    expect(between(html, "sahayak")).toContain("Coming soon");
    expect(between(drawn({ ...full, sahayak: "on" }), "sahayak")).not.toContain("Coming soon");
  });

  it("go with their screens", () => {
    for (const [screen, ids] of [["plan", ["plan", "moves"]], ["courses", ["courses"]], ["interview", ["rounds"]], ["contests", ["contest"]]] as const) {
      const html = drawn(full, (to) => to.split("/")[0] !== screen);
      for (const id of ids) expect(html, `${screen}: ${id}`).not.toContain(`<section id="${id}"`);
    }
    // Without My Prep the hero has its buttons in place of the form.
    const none = between(drawn(full, (to) => !to.startsWith("plan")), "hero");
    expect(none).not.toContain("<form");
    expect(none).toContain(">Start learning</a>");
  });

  it("ask for a goal with a plain form that My Prep reads", () => {
    const hero = between(drawn(full), "hero");
    expect(hero).toContain('<form class="hq" action="/practice/demo/plan/ask">');
    expect(hero).toContain('name="say" maxlength="300"');
    expect(hero).toContain('href="/practice/demo/plan/ask?say=FAANG+interview+in+6+months"');
  });

  it("count down to a contest, and say when it runs", () => {
    expect(between(drawn(full), "contest")).toContain("<b>07</b><span>days</span></div><div><b>04</b><span>hours</span>");
    expect(between(drawn({ ...full, now: Date.parse("2026-12-27T11:00:00Z") }), "contest")).toContain("Running now. 4 problems, 2 hours.");
  });

  it("lay a plan out again as the script does: nothing on a free day, every task placed", () => {
    const script = readFileSync(join(__dirname, "../../web/public/home.js"), "utf8");
    // The same two rules, word for word.
    expect(script).toContain('(move === "off" && day >= 3 && day <= 5) || (move === "exam" && day >= 7 && day <= 11)');
    expect(script).toContain('(free(move, day) ? 0 : day % 7 > 4 ? (move === "more" ? 4 : 2) : 1)');
    const last = Object.fromEntries(MOVES.map(([move]) => [move, laidOut(move).at(-1)![0]]));
    expect(last).toEqual({ none: 15, off: 19, exam: 19, more: 12 });
    expect(Math.max(...Object.values(last))).toBeLessThan(MOVE_DAYS);
    expect(laidOut("off").filter(([day]) => day >= 3 && day <= 5)).toEqual([]);
  });

  it("name the shapes the dots take as the dots do", async () => {
    const file = join(__dirname, "../../web/public/dots.js");
    const { SHAPES: drawnShapes } = (await import(/* @vite-ignore */ file)) as { SHAPES: Record<string, readonly string[]> };
    expect(Object.entries(drawnShapes).map(([id, words]) => [id, ...words])).toEqual(SHAPES.map(([id, name, line]) => [id, name, line]));
  });
});

describe("what the home page shows of Learn's parts is Learn's own", () => {
  const content = join(__dirname, "../../../content");
  const between = (html: string, id: string) => html.split(`<section id="${id}"`)[1]!.split("</section>")[0]!;
  const html = landingHtml(f, DEFAULT_PAGES.landing, { ...live, home: full });
  const script = readFileSync(join(__dirname, "../../web/public/home.js"), "utf8");

  it("gives each kind of problem a tab and its path, escaped, and no section for one kind alone", () => {
    const tracks = between(html, "tracks");
    expect(tracks.match(/role="tab"/g)).toHaveLength(2);
    expect(tracks.match(/role="tabpanel"/g)).toHaveLength(2);
    expect(tracks).toContain("Getting &lt;started&gt;");
    expect(tracks).toContain('<a href="/practice/demo/problems/pair">Pair &lt;sum&gt;</a>');
    // The tabs and the path need the script: without it each kind stands whole, its button and problems with it.
    expect(tracks).toContain('<div class="tkl js" role="tablist"');
    expect(landingHtml(f, DEFAULT_PAGES.landing, { ...live, home: { ...full, tracks: full.tracks.slice(0, 1) } })).not.toContain('<section id="tracks"');
  });

  it("names Seat Hold's own checks, and which of them a learner sees", () => {
    const item = JSON.parse(readFileSync(join(content, "projects/seat-hold/item.json"), "utf8")) as { groups: { checks: { title: { en: string }; hidden: boolean }[] }[] };
    const checks = new Map(item.groups.flatMap((g) => g.checks.map((c) => [c.title.en, !c.hidden] as const)));
    for (const [title, shown] of SEAT_CHECKS) expect([title, checks.get(title)]).toEqual([title, shown]);
    expect(between(html, "projects")).toContain("Slow &lt;report&gt;");
    const none = landingHtml(f, DEFAULT_PAGES.landing, { ...live, home: { ...full, projects: { ...full.projects!, lead: null } } });
    expect(between(none, "projects")).not.toContain("Hidden check");
  });

  it("asks the lab's own table, and answers what it holds", () => {
    const rows = readFileSync(join(content, "labs/mandi-prices/mandi.csv"), "utf8").trim().split(/\r?\n/).map((l) => l.split(","));
    const at = (name: string) => rows[0]!.indexOf(name);
    const body = rows.slice(1);
    expect(body).toHaveLength(LAB_ROWS.total);
    expect(body.slice(0, LAB_ROWS.first.length).map((r) => [r[at("mandi")], r[at("crop")], Number(r[at("price")]), Number(r[at("arrivals")])])).toEqual(LAB_ROWS.first);
    const sums = new Map<string, number>();
    for (const r of body) if (r[at("crop")] === "Onion") sums.set(r[at("mandi")]!, (sums.get(r[at("mandi")]!) ?? 0) + Number(r[at("arrivals")]));
    expect([...sums].sort((a, b) => b[1] - a[1])).toEqual(LAB_ROWS.onions);
  });

  it("says an AI's line is wrong where it is, and runs the same code for the answer", () => {
    const run = (code: readonly string[]) => new Function(`${code.join("\n")} return hottest;`)() as (days: readonly number[]) => number;
    const cold = [-9, -4, -12];
    expect([run(AI_CODE)([31, 40, 38]), run(AI_CODE)(cold)]).toEqual([40, 0]);
    expect(run(AI_CODE.map((line, i) => (i === AI_WRONG ? line.replace("0", "days[0]") : line)))(cold)).toBe(-4);
    const flat = (code: string) => code.replace(/\s+/g, "");
    expect(flat(script)).toContain(flat(AI_CODE.slice(1, 3).join("")));
    expect(script).toContain(`line.dataset.bug === "${AI_WRONG}"`);
    expect(between(html, "ai").match(/data-bug/g)).toHaveLength(AI_CODE.length);
  });

  it("calls the battle a sample, and ends it as the script does", () => {
    const battle = between(html, "battles");
    expect(battle).toContain("A sample battle.");
    expect(script).toContain(`[21, ${BATTLE_TESTS}, 13]];`);
    expect(battle.match(/class="f"/g)).toHaveLength(BATTLE_TESTS + 13);
    expect(battle).toContain("<b>05:54</b>");
  });

  it("is not there for a part that is off or empty", () => {
    const none = landingHtml(f, DEFAULT_PAGES.landing, { ...live, home: { ...full, tracks: [], projects: null, labs: null, ai: false, battles: false } });
    for (const id of ["tracks", "projects", "labs", "ai", "battles"]) expect(none).not.toContain(`<section id="${id}"`);
  });

  it("counts beside the links at the foot", () => {
    const own = landingHtml({ ...f, foot: [{ title: "Practise", links: [{ label: "DSA", href: "/practice/demo/practice" }, { label: "Help", href: "/practice/demo/help" }] }] }, DEFAULT_PAGES.landing, { ...live, home: full });
    expect(own.split("<footer>")[1]).toContain('<a href="/practice/demo/practice">DSA <small>560</small></a>');
    expect(own.split("<footer>")[1]).toContain('<a href="/practice/demo/help">Help</a>');
  });

  it("gives each sentence of the first line a line, in its own language", () => {
    expect(between(html, "hero")).toContain('<h1 class="two" lang="hi-Latn"><span class="ln1">Log kya kahenge?</span> <span class="ln1">“Selected.”</span></h1>');
    const page = { ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => (s.id === "hero" ? { ...s, title: { en: "One <line>" } } : s)) };
    expect(between(landingHtml(f, page, live), "hero")).toContain("<h1>One &lt;line&gt;</h1>");
  });
});

describe("the starter landing page", () => {
  const starter = DEFAULT_PAGES.landing;
  const drawn = (on: readonly string[], more: Partial<LandingLive> = {}) =>
    landingHtml({ ...f, nav: [], foot: [], opens: (to) => !(LEARN_SCREEN_IDS as readonly string[]).includes(to.split("/")[0]!) || on.includes(to.split("/")[0]!) }, starter, { ...live, home: full, ...more });
  const all = ["courses", "practice", "contests", "plan", "interview"];

  it("can go out as it is, and speaks of Learn alone", () => {
    expect(unfilled(starter)).toEqual([]);
    const html = drawn(all);
    // Nor of anyone or anything we cannot show.
    expect(html.replace(/<style>[\s\S]*?<\/style>/, "")).not.toMatch(/₹|Plus\b|referr|invite|hall of fame|testimonial|founder|follower|#1/i);
    for (const id of ["proof", "features", "demo", "sheets", "free", "companies", "compare", "stories", "note"]) expect(html).not.toContain(`<section id="${id}"`);
  });

  it("says nothing of a part of Learn that is off", () => {
    const words: Readonly<Record<string, RegExp>> = { practice: /SQL for database problems/, contests: /Round 10/, plan: /Plan it|Make my plan/, interview: /company rounds real/ };
    const html = drawn(all);
    for (const [screen, said] of Object.entries(words)) {
      expect(html, screen).toMatch(said);
      expect(drawn(all.filter((s) => s !== screen)).replace(/<style>[\s\S]*?<\/style>/, ""), screen).not.toMatch(said);
    }
  });

  it("says Learn is free only while nothing is sold, where staff turn that section on", () => {
    const page = allOn();
    expect(landingHtml(f, page, live)).toContain('<section id="free"');
    expect(landingHtml(f, page, { ...live, free: false })).not.toMatch(/free now|costs nothing/i);
  });
});

describe("a link to the site, where it is shared", () => {
  const meta = (html: string, name: string) => new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`).exec(html)?.[1];

  it("shows Parikshaa's card, a file the web app serves at the size it says", () => {
    const own = { ...f, siteTitle: "Parikshaa" };
    for (const html of [landingHtml(own, DEFAULT_PAGES.landing, live), pricingHtml(own, DEFAULT_PAGES.pricing, [], "free")]) {
      expect(meta(html, "og:image")).toBe("https://x.test/share/parikshaa.jpg");
      expect(meta(html, "twitter:card")).toBe("summary_large_image");
      const jpeg = readFileSync(new URL("../../web/public/share/parikshaa.jpg", import.meta.url));
      // The frame header: its marker, length and depth, then the height and the width.
      const at = jpeg.indexOf(Buffer.from([0xff, 0xc0])) + 5;
      expect([meta(html, "og:image:width"), meta(html, "og:image:height")]).toEqual([String(jpeg.readUInt16BE(at + 2)), String(jpeg.readUInt16BE(at))]);
      // WhatsApp leaves out a picture much larger than this.
      expect(jpeg.length).toBeLessThan(300_000);
    }
  });

  it("shows the icon on a site under another name, which the card does not carry", () => {
    const html = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(meta(html, "og:image")).toBe("https://x.test/icons/icon-512.png");
    expect(meta(html, "twitter:card")).toBe("summary");
  });
});

describe("the look, v7 (DESIGN-SYSTEM §0)", () => {
  const art = join(__dirname, "../../web/public");
  it("asks only for drawings the web app has, each with its size", () => {
    const html = landingHtml({ ...f, siteTitle: "Parikshaa" }, DEFAULT_PAGES.landing, { ...live, home: full });
    const asked = new Set([...html.matchAll(/\/art\/[\w.-]+/g)].map((m) => m[0]));
    expect([...asked].sort()).toEqual(["/art/cpp.webp", "/art/dbms.webp", "/art/icpc.webp"]);
    for (const file of asked) expect(readFileSync(join(art, file)).length, file).toBeLessThan(110_000);
    for (const [img] of html.matchAll(/<img [^>]*>/g)) expect(img).toMatch(/ width="\d+" height="\d+"/);
  });

  it("draws Parikshaa's own name, and the mark beside any other site's; the dots write the name on Parikshaa's alone", () => {
    const own = landingHtml({ ...f, siteTitle: "Parikshaa Learn" }, DEFAULT_PAGES.landing, live);
    expect(own).toContain('<span class="vh">Parikshaa</span><span>Learn</span></a>');
    expect(own).toContain('class="nm" aria-hidden="true"');
    expect(own).toContain('data-dots="name"');
    const other = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(other).toContain("<span>A &amp; B</span></a>");
    expect(other).not.toContain('data-dots="name"');
    expect(landingHtml({ ...f, siteTitle: "Parikshaabc" }, DEFAULT_PAGES.landing, live)).not.toContain('data-dots="name"');
  });

  it("opens dark, as Learn does, and has the learner's own choice before anything is drawn", () => {
    const html = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(html).toContain('<html lang="en" data-theme="dark">');
    expect(html.indexOf('<script src="/theme.js">')).toBeLessThan(html.indexOf("<style>"));
    expect(html).toContain('<script type="module" src="/home.js"></script>');
  });

  it("gives each sentence of the closing line, at the foot, a line", () => {
    const html = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(html.split("<footer>")[1]).toContain('<h2 class="big two" lang="hi-Latn"><span class="ln1">Unhe kehne do.</span> <span class="ln1">Tum code karo.</span></h2>');
    expect(pricingHtml(f, DEFAULT_PAGES.pricing, [], "free")).not.toContain('class="big"');
  });
});

describe("the dry run beside what Learn has", () => {
  it("is a real run of its program: the lit line, the variables and the output agree", () => {
    const { steps, output } = sceneSteps();
    const lines = SCENE_CODE.split("\n");
    // What the program itself says of each step's line, worked out apart from `sceneSteps`.
    expect(output).toBe(String(Math.max(...SCENE_MARKS)));
    for (const s of steps) {
      if (lines[s.line - 1]!.includes("cout")) {
        expect([s.i, s.changed, s.top]).toEqual([null, false, Math.max(...SCENE_MARKS)]);
        continue;
      }
      const seen = SCENE_MARKS.slice(0, (s.i ?? 0) + 1);
      if (lines[s.line - 1]!.includes("if (")) expect(s.top).toBe(Math.max(...seen.slice(0, -1)));
      else expect([s.top, s.changed]).toEqual([Math.max(...seen), true]);
    }
    // It rests on the line that prints: before it there is no output to show.
    expect(lines[steps.at(-1)!.line - 1]!.trim()).toBe("cout << top;");
    expect(steps.at(-1)!.says).toBe(`Prints ${output}`);
    expect(steps.slice(0, -1).some((s) => /cout/.test(lines[s.line - 1]!) || /print/i.test(s.says))).toBe(false);
    expect(sceneSteps([3, 9, 1, 9]).steps.map((s) => s.top)).toEqual([3, 3, 9, 9, 9, 9]);
    const html = sceneHtml();
    expect(html).toContain(`Output <b class="said">${output}</b>`);
    // The output and the verdict are held back until the last step, together.
    expect(SCENE_CSS).toMatch(/\.scene \.step:last-child,\.verdict,\.said\{animation:off [\d.]+s 0s\}/);
    expect(html).toContain(`Line ${steps.at(-1)!.line} is lit`);
    expect(SCENE_CSS).toContain(`.lit{transform:translateY(calc(${steps.at(-1)!.line - 1}*var(--lh)))}`);
  });

  it("moves for under five seconds, once, and only for those who have not asked for less motion", () => {
    const [still, moving] = SCENE_CSS.split("@media (prefers-reduced-motion:no-preference)");
    expect(still).not.toMatch(/animation|keyframes/);
    expect(moving).not.toContain("infinite");
    for (const [, s] of moving!.matchAll(/(\d[\d.]*)s\b/g)) expect(Number(s)).toBeLessThan(5);
  });

  it("is not there while the courses are off", () => {
    expect(landingHtml(f, allOn(), live)).toContain('class="scene"');
    expect(landingHtml({ ...f, opens: (to) => to !== "courses" }, allOn(), live)).not.toContain('class="scene"');
  });
});

describe("the cards", () => {
  it("fill every row, whatever number is on", () => {
    for (let n = 1; n <= 20; n++) {
      let row = 0;
      for (const w of widths(n)) {
        row += w;
        expect(row, `${n} cards`).toBeLessThanOrEqual(12);
        if (row === 12) row = 0;
      }
      expect(widths(n)).toHaveLength(n);
      expect(row, `${n} cards: the last row`).toBe(0);
    }
  });

  it("have an icon and one link each, over the whole card", () => {
    const html = landingHtml({ ...f, opens: () => true }, allOn(), live);
    const cards = html.split('<section id="features"')[1]!.split("</section>")[0]!.split("<li ").slice(1);
    expect(cards).toHaveLength(7);
    for (const card of cards) {
      expect(card.match(/<a /g)).toHaveLength(1);
      expect(card).toContain('class="all"');
      expect(card.match(/<svg/g)).toHaveLength(2);
    }
  });

  it("draw the icons Learn draws for the same screens", async () => {
    // Whole drawings: a circle or a box moved in the package shows here too, not only a path.
    for (const [name, drawn] of Object.entries(ICON_PATHS)) {
      const file = join(__dirname, "../../../node_modules/lucide-react/dist/esm/icons", `${name}.mjs`);
      const { __iconData } = (await import(/* @vite-ignore */ file)) as { __iconData: { node: [string, Record<string, string>][] } };
      const own = __iconData.node.map(([tag, { key: _key, ...attrs }]) => `<${tag}${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join("")}/>`).join("");
      expect(drawn, name).toBe(own);
    }
  });
});

describe("the program beside its question", () => {
  it("is coloured as Learn colours it", async () => {
    const brand = join(__dirname, "../../brand/src/highlight.ts");
    const { highlight } = (await import(/* @vite-ignore */ brand)) as { highlight: (code: string, kind: "c" | "java") => (string | [string, string])[][] };
    const text = (html: string) => html.split(/<\/?span[^>]*>/).join("").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
    const java = DEFAULT_PAGES.landing.sections.find((s) => s.id === "demo")!.items[0]!.code;
    const cpp = '#include <map>\n/* a\n   b */ int x1 = 0x1F; // "no"\nstd::cout << "a \\" b" << \'c\' << 2.5;';
    for (const [code, kind] of [[java, "java"], [SCENE_CODE, "c"], [cpp, "c"]] as const) {
      const ours = codeLines(code);
      const theirs = highlight(code, kind);
      expect(ours.map(text)).toEqual(code.split("\n"));
      expect(ours.map((l) => [...l.matchAll(/<span class="(kw|str|com|num)2?">(.*?)<\/span>/g)].map((m) => [m[1], text(m[2]!)]))).toEqual(theirs.map((l) => l.filter((p) => typeof p !== "string")));
    }
    // Another language, or none: as it is, and never HTML.
    expect(codeLines("print('<b>')")).toEqual(["print(&#39;&lt;b&gt;&#39;)"]);
  });

  it("has its samples and what it printed; of staff's own program no input and no result is made up", () => {
    const html = landingHtml(f, allOn(), live);
    expect(html).toContain("<dd>3\n40 35 20</dd>");
    expect(html).toContain("<dd>95</dd>");
    expect(html).toContain("Output <b>95</b>");
    const own = landingHtml(f, allOn({ demo: { items: [item("", "Ours", { code: "print(1)" })] } }), live).split('<section id="demo"')[1]!.split("</section>")[0]!;
    // Nobody ran it, so nothing says it passed.
    expect(own).toContain("<code>");
    expect(own).not.toContain('class="result"');
    expect(own).not.toMatch(/samples? passed</i);
    expect(own).not.toContain('<dl class="io">');
  });
});

describe("the typefaces", () => {
  it("are the files Learn is built with, in the same ranges, with something of the same size to stand in", () => {
    const learn = ["fonts.css", "look.css", "learn-look.css"].map((name) => readFileSync(join(__dirname, "../../brand/src", name), "utf8")).join("");
    for (const face of PUBLIC_FACES) {
      expect(learn).toContain(`url("${face.file.replace("@parikshaa/brand/", "../")}")`);
      expect(learn).toContain(`unicode-range: ${face.range};`);
    }
    const css = PUBLIC_CSS;
    // Ours is always what a visit ends in, a first one too; the stand-ins keep its widths, so nothing moves (e2e, learn-public).
    expect(css.match(/font-display:swap/g)).toHaveLength(PUBLIC_FACES.length);
    expect(css).not.toContain("font-display:optional");
    expect(css.match(/size-adjust:/g)!.length).toBeGreaterThan(3);
    expect(css).not.toMatch(/url\("(?!\/site\/-\/fonts\/)/);
    for (const [, file] of css.matchAll(/\/site\/-\/fonts\/([\w.-]+)/g)) expect(publicFont(file!)).not.toBeNull();
  });

  it("are in the landing page itself, right from its first paint, and asked for early on every other page", () => {
    const early = (html: string) => [...html.matchAll(/<link rel="preload" href="([^"]*)" as="font" type="font\/woff2" crossorigin>/g)].map((m) => m[1]);
    const home = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(early(home)).toEqual([]);
    // Before the script that makes them into faces, which is before the stylesheet: nothing is drawn without them.
    const carried = /<script type="application\/json" id="faces">([^<]*)<\/script><script src="\/theme\.js"><\/script>/.exec(home);
    const faces = JSON.parse(carried![1]!) as [string, string, string, string][];
    expect(faces.map(([family, weight, range]) => [family, weight, range])).toEqual(PUBLIC_FACES.filter((p) => ["instrument-sans", "headline"].includes(p.name)).map((p) => [p.family, p.weight, p.range]));
    expect(faces.map((face) => Buffer.from(face[3], "base64"))).toEqual([TEXT_FONT, HEADLINE_FONT].map((at) => publicFont(at.split("/").at(-1)!)));
    expect(home.indexOf("<style>")).toBeGreaterThan(home.indexOf("/theme.js"));
    // What a link's preview reads (the title, og:*) is in the first few KB, ahead of the faces.
    expect(home.indexOf('property="og:image"')).toBeLessThan(4_000);
    expect(home.indexOf('property="og:image"')).toBeLessThan(home.indexOf('id="faces"'));
    expect(pricingHtml(f, DEFAULT_PAGES.pricing, [], "free")).not.toContain('id="faces"');
    expect(early(pricingHtml(f, DEFAULT_PAGES.pricing, [], "free"))).toEqual([TEXT_FONT]);
  });

  it("are drawn with the header and the first section whole, not a part that moves when the rest is read", () => {
    const waits = (html: string) => [...html.matchAll(/<link rel="expect" href="#([^"]*)" blocking="render">/g)].map((m) => m[1]);
    const sections = (html: string) => [...html.matchAll(/<section id="([^"]*)"/g)].map((m) => m[1]);
    const home = landingHtml(f, DEFAULT_PAGES.landing, live);
    expect(sections(home)[0]).toBe("hero");
    // The second section's start is the first one's end.
    expect(waits(home)).toEqual([sections(home)[1]]);
    expect(home.indexOf('rel="expect"')).toBeLessThan(home.indexOf("<body>"));
    // Whichever sections staff have on; with one alone there is nothing to wait for.
    const only = (...ids: string[]) => landingHtml(f, { ...DEFAULT_PAGES.landing, sections: DEFAULT_PAGES.landing.sections.map((s) => ({ ...s, on: ids.includes(s.id) })) }, live);
    expect(waits(only("hero", "faq", "cta"))).toEqual(["faq"]);
    expect(waits(only("hero", "cta"))).toEqual([]);
    expect(waits(pricingHtml(f, DEFAULT_PAGES.pricing, [], "free"))).toEqual([]);
  });

  it("leave the landing page under 200 KB as it is sent", () => {
    const sent = gzipSync(landingHtml(f, DEFAULT_PAGES.landing, { ...live, home: full })).length + publicFont(CODE_FONT.split("/").at(-1)!)!.length;
    expect(sent).toBeLessThan(110_000);
  });
});

describe("the blog with nothing in it", () => {
  const list = { posts: [], tags: [], q: "", tag: null, page: 1, pages: 1 };
  it("has one button, and nothing to search or pick from; a search that finds nothing keeps its box", () => {
    const main = (html: string) => html.split("<main")[1]!.split("</main>")[0]!;
    const none = main(blogHtml(f, DEFAULT_PAGES.blog, list));
    expect(none).toContain("The first post is being written");
    expect(none).not.toMatch(/<form|aria-label="Topics"|<aside/);
    expect(none.match(/class="btn[ "]/g)).toHaveLength(1);
    const asked = main(blogHtml(f, DEFAULT_PAGES.blog, { ...list, q: "x" }));
    expect(asked).toContain("<form");
    expect(asked).toContain("See every post");
  });
});

/** What the study notes of another site's own words (TUF-STUDY-DEC §17, 19, 24, 25, 27): our pages say none of them. */
describe("the first words", () => {
  it("are ours", () => {
    const theirs = /learn with clarity|upgrade your plan|compare all plans|discover what more|personali[sz]ed plan|learning experience|video solutions|request a callback|i am confused|start for free|get plus|\d+ features|one-stop|sheets used by|best way to learn|what they actually ask|free to learn|plus to be ready|note before you begin|head over to|signed up|get rewarded|cash reward|your earnings|earning history|no earnings|affiliate|referral link|submit your achievement|goodies|featured blogs|latest blogs|see plans and pricing/i;
    const plans = [{ title: "Plus", days: 30, pricePaise: 49_900 }];
    const all = { ...f, opens: () => true };
    const drawn = [landingHtml(all, DEFAULT_PAGES.landing, { ...live, home: full }), pricingHtml(all, DEFAULT_PAGES.pricing, plans, "plans"), pricingHtml(all, DEFAULT_PAGES.pricing, [], "free"), hallHtml(all, DEFAULT_PAGES["hall-of-fame"], [], null), blogHtml(all, DEFAULT_PAGES.blog, { posts: [], tags: [], q: "", tag: null, page: 1, pages: 1 }), JSON.stringify(DEFAULT_PAGES)];
    for (const words of drawn) expect(words.replace(/<style>[\s\S]*?<\/style>/, "")).not.toMatch(theirs);
  });
});

describe("tabs", () => {
  const between = (html: string, id: string) => html.slice(html.indexOf(`<section id="${id}"`)).split("</section>")[0]!;

  it("pick a kind of feature, a group of questions and a kind of sheet, without a script", () => {
    const sheet = (title: string, group: string) => ({ title, subtitle: "", href: "/x", group });
    const html = landingHtml(f, allOn({ faq: { items: faqItems } }), { ...live, sheets: [sheet("One", "beginner"), sheet("Two", "interview-prep")] });
    const compare = between(html, "compare");
    expect(compare.match(/<input type="radio" name="kind"/g)).toHaveLength(4);
    expect(compare).toContain("7 things");
    expect(compare.match(/<table/g)).toHaveLength(1);
    const faq = between(html, "faq");
    expect(faq.match(/<input type="radio" name="about"/g)).toHaveLength(2);
    expect(faq.match(/<div class="panel faq">/g)).toHaveLength(2);
    const sheets = between(html, "sheets");
    expect(sheets).toContain("<span>Interview prep</span>");
    expect(sheets.match(/<div class="panel">/g)).toHaveLength(3);
    // The pricing page's questions are of one group: no tabs, and its table has them.
    const pricing = pricingHtml(f, DEFAULT_PAGES.pricing, [{ title: "Plus", days: 30, pricePaise: 49_900 }], "plans");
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
      landing: landingHtml(f, allOn({ companies: { items: [item("Acme", "Two sum")] } }), { ...live, home: full, stories, sheets: [{ title: "S", subtitle: "", href: "/x", group: "a" }] }),
      pricing: pricingHtml(f, DEFAULT_PAGES.pricing, [{ title: "Plus", days: 30, pricePaise: 49_900 }], "plans"),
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
    for (const [off, said] of [
      [pricingHtml(f, DEFAULT_PAGES.pricing, plans, "free"), "Everything open here is free"],
      // Plus is on, so later lessons are locked: it does not say that all is free.
      [pricingHtml(f, DEFAULT_PAGES.pricing, [], "plans"), "No plan is on sale now"],
    ] as const) {
      const body = off.slice(off.indexOf("<body"));
      expect(body).toContain(`<h1>${said}</h1>`);
      expect(body.includes("costs nothing")).toBe(said === "Everything open here is free");
      expect(body).not.toMatch(/₹|GST|upgrade|<table|renew/i);
      expect(body.split("<main")[1]!.split("</main>")[0]!.match(/class="btn[ "]/g)).toHaveLength(1);
    }
    expect(pricingHtml(f, DEFAULT_PAGES.pricing, plans, "plans")).toContain("₹499");
  });

  it("show staff their own words in the preview before anything is on sale, and make up no price", () => {
    const html = pricingHtml(f, DEFAULT_PAGES.pricing, [], "preview");
    const body = html.slice(html.indexOf("<body"));
    expect(body).toContain("<h1>Choose a plan</h1>");
    expect(body).toContain("<table");
    expect(body).toContain("Before you pay");
    expect(body).not.toMatch(/₹|Everything open here is free/);
  });

  it("fill the stories' rows, one or many", () => {
    const story = (company: string) => ({ name: "A", company, role: "SDE", story: "s" });
    const spans = (n: number) => [...hallHtml(f, DEFAULT_PAGES["hall-of-fame"], Array.from({ length: n }, (_, i) => story(`C${i}`)), null).matchAll(/<li class="card c(\d+)"/g)].map((m) => Number(m[1]));
    for (const n of [1, 2, 3, 5]) expect(spans(n), String(n)).toEqual([...widths(n)]);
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
      expect(html).toContain('<html lang="en" ');
      expect(html).not.toMatch(/hreflang|lang=hg|hi-Latn|Hinglish|Seekho|Baatein|Ek<|saar|Dono|Khoj/);
    }
  });

  it("are all kept out of search engines on a copy of the site", () => {
    const copy = { ...f, noindex: true };
    for (const html of [landingHtml(copy, allOn(), live), pricingHtml(copy, DEFAULT_PAGES.pricing, [], "free"), hallHtml(copy, DEFAULT_PAGES["hall-of-fame"], [], null), legalHtml(copy, DEFAULT_PAGES.terms, null), missingHtml(copy)]) {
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
    const brand = ["tokens.css", "learn.css", "look.css", "learn-look.css"].map((name) => readFileSync(join(__dirname, "../../brand/src", name), "utf8").toLowerCase()).join("");
    for (const hex of new Set(PUBLIC_CSS.match(/#[0-9a-f]{6}/g))) expect(brand, hex).toContain(hex);
  });
});
