import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { packAddresses, PACKS, PENDING_PACKS, type StarterPacks } from "./starter-packs.js";
import { addOrganisation, freshDatabase, wire } from "./testing/harness.js";

/**
 * scripts/content-launch-dupes.mjs, the check run before the launch content is imported stage by stage: a slug two
 * stages use, and a slug a starter pack put on the site, both fail the import (content-store.ts #foreign). The
 * staging import (run 46592995328) refused two launch problems whose slugs were the DSA pack's, which the demo site
 * had taken in; the check now knows every pack's addresses, from packAddresses, and here those are the addresses a
 * pack's import really gives.
 */

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");

type Pack = { readonly name: string; readonly lessons: readonly string[]; readonly problems: readonly string[] };
type Found = {
  items: number;
  stages: string[];
  unreadable: string[];
  clashes: { kind: string; key: string; uses: { stage: string; file: string; what: string }[] }[];
};
type Dupes = { findDuplicates(root: string, options?: { packs?: readonly Pack[] }): Found; childSlug(lesson: string, suffix: string): string };

const ALL = [...PACKS, ...PENDING_PACKS];
const packs: Pack[] = ALL.map((name) => ({ name, ...packAddresses(name) }));
let dupes: Dupes;
beforeAll(async () => {
  const script: string = new URL("../../../scripts/content-launch-dupes.mjs", import.meta.url).href;
  dupes = (await import(script)) as Dupes;
});

describe("the launch content check", () => {
  let root: string;
  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), "launch-dupes-"));
  });
  afterAll(() => rmSync(root, { recursive: true, force: true }));

  const item = (stage: string, folder: string, json: object) => {
    mkdirSync(join(root, stage, folder), { recursive: true });
    writeFileSync(join(root, stage, folder, "item.json"), JSON.stringify(json));
  };

  it("fails a launch problem, a lesson and a lesson's quiz problem that have a starter pack's address, naming the item and the pack", () => {
    const csLesson = packAddresses("cs-fundamentals").lessons[0]!;
    item("S1", "loops/problems/best-streak-sum", { schema: "parikshaa.content/dsa-problem@1", slug: "best-streak-sum", title: "Best streak sum" });
    item("S1", "loops/problems/own-slug", { schema: "parikshaa.content/dsa-problem@1", slug: "loops-own-slug", title: "Its own problem" });
    item("S1", "intro/lesson", { schema: "parikshaa.content/lesson@1", slug: csLesson, title: "An intro", quiz: [{}] });
    item("S2", "tour/lesson", { schema: "parikshaa.content/lesson@1", slug: "tour", title: "A tour", quiz: [{}, {}] });

    const quizPack: Pack = { name: "quiz-pack", lessons: [], problems: [dupes.childSlug("tour", "q2")] };
    const found = dupes.findDuplicates(root, { packs: [...packs, quizPack] });
    expect(found.unreadable).toEqual([]);
    const pack = (what: string) => ({ stage: "starter pack", file: "packages/api/src/starter-packs.ts", what });
    expect(found.clashes.map((c) => ({ kind: c.kind, key: c.key, uses: c.uses.map((u) => (u.stage === "starter pack" ? u : { stage: u.stage, what: u.what })) }))).toEqual([
      { kind: "lesson slug", key: csLesson, uses: [{ stage: "S1", what: `lesson ${csLesson}` }, pack(`lesson ${csLesson} of the cs-fundamentals pack`)] },
      { kind: "problem slug", key: "best-streak-sum", uses: [{ stage: "S1", what: "dsa-problem best-streak-sum" }, pack("problem best-streak-sum of the dsa-starter pack")] },
      { kind: "problem slug", key: "tour-q2", uses: [{ stage: "S2", what: "quiz question 2 of lesson tour" }, pack("problem tour-q2 of the quiz-pack pack")] },
    ]);
    // Without the packs, only stages are checked against each other, and these four items clash with none.
    expect(dupes.findDuplicates(root).clashes).toEqual([]);
  });

  it("follows stage folders that are symbolic links, as a scratch copy of the content links the stages it keeps", () => {
    const linked = mkdtempSync(join(tmpdir(), "launch-dupes-links-"));
    try {
      symlinkSync(join(root, "S1"), join(linked, "S1"), "dir");
      mkdirSync(join(linked, "S6", "trees", "problems", "best-streak-sum"), { recursive: true });
      writeFileSync(join(linked, "S6", "trees", "problems", "best-streak-sum", "item.json"), JSON.stringify({ schema: "parikshaa.content/dsa-problem@1", slug: "best-streak-sum", title: "A new title" }));
      const found = dupes.findDuplicates(linked);
      expect(found.stages).toEqual(["S1", "S6"]);
      expect(found.items).toBe(4);
      expect(found.clashes.map((c) => `${c.kind} ${c.key}: ${c.uses.map((u) => u.stage).join(", ")}`)).toEqual(["problem slug best-streak-sum: S1, S6"]);
    } finally {
      rmSync(linked, { recursive: true, force: true });
    }
  });

  it("finds no slug used twice and no starter pack's address in content/launch", () => {
    const found = dupes.findDuplicates(LAUNCH, { packs });
    expect(found.unreadable).toEqual([]);
    expect(found.stages.length).toBeGreaterThan(0);
    expect(found.clashes.map((c) => `${c.kind} "${c.key}": ${c.uses.map((u) => `${u.stage} ${u.what}`).join(", ")}`)).toEqual([]);
  });
});

describe("a starter pack's addresses", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let starter: StarterPacks;
  let identity: Awaited<ReturnType<typeof wire>>["identity"];

  beforeAll(async () => {
    db = await freshDatabase();
    ({ app, identity, starterPacks: starter } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, pendingPacks: true }));
  });
  afterAll(async () => {
    await app.close();
    await db.close();
  });

  it("are the ones its import gives a site, every pack's different from the others'", async () => {
    for (const [i, name] of ALL.entries()) {
      // A site of its own: one that has no problem yet, as packAddresses assumes.
      const org = await addOrganisation(identity, `org-${i}`, `Site ${i}`);
      await starter.import(org, name);
      const problems = await db.query<{ slug: string }>(`SELECT slug FROM practice_problems WHERE org_id = $1 ORDER BY position`, [org]);
      const lessons = await db.query<{ slug: string }>(`SELECT slug FROM prep_lessons WHERE org_id = $1`, [org]);
      const addresses = packAddresses(name);
      expect(problems.rows.map((r) => r.slug), name).toEqual(addresses.problems);
      expect(lessons.rows.map((r) => r.slug).sort(), name).toEqual([...addresses.lessons].sort());
    }
    const every = packs.flatMap((p) => [...p.lessons.map((s) => `lesson ${s}`), ...p.problems.map((s) => `problem ${s}`)]);
    expect(new Set(every).size).toBe(every.length);
  }, 60_000);
});
