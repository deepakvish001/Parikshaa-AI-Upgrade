import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { contentTypeOf } from "./content-bundle.js";
import { extrasOf, extrasRules, videoHost } from "./content-extras.js";
import { readFolder } from "./content-import.js";
import { overlaysOf, project, projectIn, textOf, type Projection } from "./content-publish.js";
import type { Built } from "./content-gates.js";
import { schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";
import type { DsaItem, SqlItem } from "./content/types.js";
import { dsaItem, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { bilingualDsa } from "./testing/content-v11-fixtures.js";

/**
 * A problem's extras (migration 0100, TP1 lane L4a): projected at publish onto the live row (content-publish.ts), their
 * Hinglish in the overlay, and the v1.2 gate rules (content-rules.ts) from the same reading (content-extras.ts).
 */

const V12 = {
  check: { stem: "What does it print for `2\\n4 5`?", options: ["9", "20", "45", "4"], correct: 0, explanation: "It adds the two values: 4 + 5 = 9." },
  doubts: [{ q: "Can the total overflow an int?", a: "No: at most 10^5 values of 1000 each is 10^8, which fits." }],
  follow_ups: [{ q: "What if the list arrives as a stream?", a: "Keep the running total: nothing else needs storing." }, { q: "And with many queries over ranges?" }],
  facts: ["A running total is also called a prefix sum when you keep every step."],
  video_url: "https://www.youtube-nocookie.com/embed/abc123",
};

const HINGLISH_V12 = {
  check: { stem: "`2\\n4 5` ke liye ye kya chhapega?", options: ["9", "20", "45", "4"], explanation: "Ye dono values jodta hai: 4 + 5 = 9." },
  doubts: [{ q: "Kya total int se bahar ja sakta hai?", a: "Nahi: 10^5 values, har ek 1000 tak, to 10^8, jo fit hota hai." }],
  follow_ups: [{ q: "Agar list ek stream me aaye to?", a: "Chalta total rakho: aur kuch store nahi karna." }, { q: "Aur ranges par bahut saare queries ho to?" }],
  facts: ["Chalte total ko prefix sum bhi kehte hain jab har step rakho."],
};

/** A DSA problem's built: its tests by the gates' ids, enough for its text (as content-localize.test.ts makes it). */
function builtOf(item: DsaItem): Built {
  const tests = item.test_plan.flatMap((g) => {
    const literal = g.tests ?? [];
    return [
      ...literal.map((t, i) => ({ id: `${g.group}-${i + 1}`, group: g.group, hidden: g.hidden, input: t.input, expected: t.expected ?? `out ${i}\n`, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) })),
      ...(g.args ?? []).map((a, i) => ({ id: `${g.group}-${literal.length + i + 1}`, group: g.group, hidden: g.hidden, input: `${a.join(" ")}\n`, expected: "made\n" })),
    ];
  });
  return { tests };
}

const problemOf = (p: Projection | null) => {
  if (p?.kind !== "problem") throw new Error("expected a problem");
  return p.problem;
};

describe("extrasOf: what publishing projects onto the live row", () => {
  it("takes every hint rung, the approaches in words, related slugs, topics, patterns and company claims; v1.2's parts in core's shape", () => {
    const item = dsaItem({ ...V12, tags: { topics: ["arrays"], patterns: ["simulation"], companies: [{ name: "Acme", source: "Acme interview report 2025", verified: true }] } }) as unknown as DsaItem;
    expect(extrasOf(item)).toEqual({
      hints: ["Walk the list once.", "Keep a running total as you go.", "Add each value to the total, then print it."],
      approaches: [
        { name: "Brute force", time: "O(n)", space: "O(1)", summary: "Add the values one by one in a loop." },
        { name: "Optimal", time: "O(n)", space: "O(1)", summary: "The same single pass; nothing better is possible." },
      ],
      related: ["pair-sums", "running-average"],
      topics: ["arrays"],
      patterns: ["simulation"],
      companies: [{ name: "Acme", source: "Acme interview report 2025" }],
      predict: { input: V12.check.stem, options: V12.check.options, answer: 0, why: V12.check.explanation },
      doubts: V12.doubts,
      followUps: [{ q: V12.follow_ups[0]!.q, a: V12.follow_ups[0]!.a }, { q: V12.follow_ups[1]!.q, a: null }],
      facts: V12.facts,
      video: { url: V12.video_url },
    });
  });

  it("gives an item before v1.2 its hints and the rest it had, and an SQL problem no approaches (they have no time and space)", () => {
    const before = extrasOf(dsaItem() as unknown as DsaItem);
    expect(before).toMatchObject({ predict: null, doubts: [], followUps: [], facts: [], video: null, companies: [] });
    expect(before.hints).toHaveLength(3);
    const sql = extrasOf(sqlItem() as unknown as SqlItem);
    expect(sql).toMatchObject({ hints: ["Group the rows by customer.", "SUM skips NULL on its own.", "Drop customers with no known amount."], approaches: [], related: [], topics: ["group-by"] });
  });
});

describe("publishing a problem's extras", () => {
  it("puts its level and extras in a DSA and an SQL problem's projection; an MCQ has none", () => {
    const dsa = dsaItem(V12) as unknown as DsaItem;
    const p = problemOf(project("dsa-problem", dsa, builtOf(dsa)));
    expect(p.level).toBe("L1");
    expect(p.extras?.predict?.answer).toBe(0);
    expect(p.hint).toBe("Walk the list once.");
    expect(problemOf(project("sql-problem", sqlItem(), {})).extras?.hints).toHaveLength(3);
    const mcq = problemOf(project("mcq", mcqItem(), { values: { s: 42, s1: 43, s2: 41, s3: 360 } }));
    expect(mcq.level).toBeUndefined();
    expect(mcq.extras).toBeUndefined();
  });

  it("keeps their Hinglish in the overlay's extras, text only: never the predict's answer, a slug, a link or a company", () => {
    const base = bilingualDsa(V12);
    const item = { ...base, translations: { "hi-Latn": { ...base.translations["hi-Latn"], ...HINGLISH_V12 } } };
    const hi = problemOf(projectIn("dsa-problem", item, builtOf(item as unknown as DsaItem), "hi-Latn"));
    expect(hi.extras?.predict).toEqual({ input: HINGLISH_V12.check.stem, options: V12.check.options, answer: 0, why: HINGLISH_V12.check.explanation });
    const rows = overlaysOf("dsa-problem", item, builtOf(item as unknown as DsaItem));
    const overlay = (rows!.main as Record<string, { extras?: unknown }>)["hi-Latn"]!.extras;
    expect(overlay).toEqual({
      hints: base.translations["hi-Latn"].hints,
      approaches: base.translations["hi-Latn"].approaches.map((a) => ({ summary: a.summary })),
      predict: { input: HINGLISH_V12.check.stem, options: V12.check.options, why: HINGLISH_V12.check.explanation },
      doubts: HINGLISH_V12.doubts,
      followUps: [{ q: HINGLISH_V12.follow_ups[0]!.q, a: HINGLISH_V12.follow_ups[0]!.a }, { q: HINGLISH_V12.follow_ups[1]!.q }],
      facts: HINGLISH_V12.facts,
    });
    expect(JSON.stringify(overlay)).not.toMatch(/"(answer|related|video|url|companies|source)":/);
    // The item's own language's text holds them too (what textOf reads for the language checks).
    const own = textOf(project("dsa-problem", item, builtOf(item as unknown as DsaItem)));
    expect(own?.kind === "problem" ? own.problem.extras?.facts : null).toEqual(V12.facts);
  });

  it("passes the v1.2 parts through the content schema, in both languages", () => {
    const base = bilingualDsa(V12);
    const item = { ...base, translations: { "hi-Latn": { ...base.translations["hi-Latn"], ...HINGLISH_V12 } } };
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
  });
});

describe("gate 2's v1.2 rules", () => {
  it("passes a whole v1.2 item, and warns of a video Learn would open as a link", () => {
    expect(ruleProblems("dsa-problem", dsaItem(V12)).errors).toEqual([]);
    const elsewhere = ruleProblems("dsa-problem", dsaItem({ ...V12, video_url: "https://videos.example.com/watch/1" }));
    expect(elsewhere.errors).toEqual([]);
    expect(elsewhere.warnings).toContain(
      "video_url: videos.example.com is not one Learn plays inside the page (www.youtube-nocookie.com, player.vimeo.com): it opens as a link unless the site adds its host",
    );
  });

  it("refuses a predict question without four different options, an answer past them or an empty why, and a link that is not https", () => {
    const errors = (over: Record<string, unknown>) => ruleProblems("dsa-problem", dsaItem({ ...V12, ...over })).errors;
    expect(errors({ check: { ...V12.check, options: ["9", "20", "45"] } })).toEqual(["extras: predict.options: four, each 1 to 500 characters", "check: 3 options; a predict question has exactly 4"]);
    expect(errors({ check: { ...V12.check, options: ["9", "9", "45", "4"] } })).toEqual(["extras: predict.options: four different ones"]);
    expect(errors({ check: { ...V12.check, correct: 4 } })).toEqual(["extras: predict.answer: 0, 1, 2 or 3", "check: correct is past the last option"]);
    expect(errors({ check: { ...V12.check, explanation: " " } })).toEqual(["extras: predict.why: 1 to 2000 characters", "check: the explanation (why) is empty"]);
    expect(errors({ video_url: "http://www.youtube-nocookie.com/embed/x" })).toEqual(["extras: video.url: an https link", "video_url: an https link"]);
    expect(errors({ facts: ["x".repeat(601)] })).toEqual(["extras: facts[0]: 1 to 600 characters"]);
  });

  it("reads a video link's host", () => {
    expect(videoHost("https://player.vimeo.com/video/1")).toBe("player.vimeo.com");
    expect(videoHost("http://player.vimeo.com/video/1")).toBeNull();
    expect(videoHost("not a link")).toBeNull();
  });
});

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));

describe("the repository's launch problems' extras", () => {
  // A cap tighter than the content format would refuse live items at gate 2 and drop their approaches from the row.
  it("pass gate 2's v1.2 rules, and keep every approach, hint and claim the item has", () => {
    const stages = readdirSync(LAUNCH).filter((s) => /^S\d+$/.test(s)).sort();
    let problems = 0;
    for (const stage of stages) {
      for (const b of readFolder(join(LAUNCH, stage)).bundle.items) {
        const type = contentTypeOf(b.item);
        if (type !== "dsa-problem" && type !== "sql-problem") continue;
        problems++;
        const where = `${stage}/${b.file}`;
        const r = { errors: [] as string[], warnings: [] as string[] };
        extrasRules(type, b.item, r);
        expect(r.errors, where).toEqual([]);
        const item = b.item as DsaItem | SqlItem;
        const extras = extrasOf(item);
        if (type === "dsa-problem") expect(extras.approaches.length, where).toBe((item as DsaItem).approaches.length);
        expect(extras.hints.length, where).toBeGreaterThan(0);
      }
    }
    expect(problems).toBeGreaterThan(1_000);
  });
});
