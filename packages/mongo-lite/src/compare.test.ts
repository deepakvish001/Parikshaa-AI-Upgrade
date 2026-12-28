import { readFileSync, writeFileSync } from "node:fs";
import { BSON } from "mongodb";
import { describe, expect, it } from "vitest";
import { start } from "./server.js";
import { CASES } from "./testing/all.js";
import { fuzz } from "./testing/fuzz.js";
import { plans } from "./testing/plans.js";
import { KNOWN } from "./testing/known.js";
import { runMongoose } from "./testing/mongoose.js";
import { type Outcome, runAll } from "./testing/run.js";

// Ours against real MongoDB. Its answers to the listed operations are written down in testing/real.json, so every run of the tests
// compares with them. With MONGO_REAL_URL (CI's job `mongo`, a throwaway container) the real server itself is asked, random operations
// and mongoose too. MONGO_RECORD=1 writes its answers down again.

const LIVE = process.env["MONGO_REAL_URL"];
const RECORDED = new URL("./testing/real.json", import.meta.url);

async function ours<T>(f: (url: string) => Promise<T>): Promise<T> {
  const s = await start();
  try {
    return await f(s.url);
  } finally {
    await s.close();
  }
}

// Side by side: they spend their time waiting for two servers.
describe.concurrent("compared with real MongoDB", () => {
  it(`gives the same answer to each of ${CASES.length} operations, but the known few`, { timeout: 120_000 }, async () => {
    const [here, real] = await Promise.all([ours((url) => runAll(url, CASES)), LIVE ? runAll(LIVE, CASES) : (JSON.parse(readFileSync(RECORDED, "utf8")) as Record<string, Outcome>)]);
    if (LIVE && process.env["MONGO_RECORD"]) writeFileSync(RECORDED, `{\n${CASES.map((c) => `${JSON.stringify(c.name)}: ${JSON.stringify(real[c.name])}`).join(",\n")}\n}\n`);
    expect(Object.keys(real).length, "testing/real.json is not of these operations: record it again").toBe(CASES.length);
    const differ = CASES.map((c) => c.name).filter((n) => JSON.stringify(here[n]) !== JSON.stringify(real[n]));
    const faults = differ.filter((n) => !KNOWN[n]).map((n) => ({ operation: n, real: real[n], ours: here[n] }));
    expect(faults).toEqual([]);
    expect(Object.keys(KNOWN).filter((n) => !differ.includes(n)), "no longer different: take them out of known.ts").toEqual([]);
  });

  it.skipIf(!LIVE)("gives the same answers through mongoose", { timeout: 60_000 }, async () => {
    const [here, real] = await Promise.all([ours(runMongoose), runMongoose(LIVE!)]);
    expect(here).toEqual(real);
  });

  const seed = Number(process.env["FUZZ_SEED"] ?? 1);
  const rounds = Number(process.env["FUZZ_ROUNDS"] ?? 40);
  it.skipIf(!LIVE).each([0, 1, 2, 3])("gives the same answers to random operations (%i)", { timeout: 120_000 }, async (i) => {
    const r = await fuzz(LIVE!, seed + i, rounds);
    const show = r.differences.filter((d) => d.how === "answer").map((d) => BSON.EJSON.stringify({ kind: d.kind, op: d.op, real: d.real, ours: d.ours }).slice(0, 1500));
    // Odd corners remain (README): at most one in five hundred. Reads and dates have none.
    if (show.length) console.warn(show.join("\n"));
    expect(show.length).toBeLessThanOrEqual(r.ran / 500);
  });
  it.skipIf(!LIVE)("reads an index as the real server does: the plan, the order, the keys looked at", { timeout: 120_000 }, async () => {
    const r = await plans(LIVE!, seed, rounds * 5);
    expect(r.asked).toBe(rounds * 15);
    expect(r.differences).toEqual([]);
  });
  it.skipIf(!LIVE).each(["find", "dates", "positional"])("has no wrong answer in random %s", { timeout: 120_000 }, async (kind) => {
    const r = await fuzz(LIVE!, seed + 1000, rounds / 2, kind);
    expect(r.differences.filter((d) => d.how === "answer").map((d) => BSON.EJSON.stringify({ op: d.op, docs: d.docs, real: d.real, ours: d.ours }).slice(0, 3000))).toEqual([]);
  });
});
