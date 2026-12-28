import { BSON, type Db, MongoClient } from "mongodb";
import { DATA } from "./data.js";

// Runs the compared operations against a server, whichever it is, and writes down what a learner's program would see of each.

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Case {
  name: string;
  /** Changes data: gets the documents fresh. */
  writes: boolean;
  /** The order of what comes back is the server's own business (`$group`, a set). */
  anyOrder: boolean;
  run(db: Db, client: MongoClient): Promise<unknown>;
}
export type Outcome = { ok: any } | { error: any };

const { EJSON } = BSON;
const text = (v: unknown): string => EJSON.stringify(v, { relaxed: false } as never);

/** An error as the driver gives it, with all a program can look at. */
function told(e: any): any {
  const out: any = { code: e.code, message: e.message };
  for (const k of ["codeName", "keyPattern", "keyValue", "errInfo"]) if (e[k] !== undefined) out[k] = e[k];
  if (e.errorResponse?.keyValue) Object.assign(out, { keyPattern: e.errorResponse.keyPattern, keyValue: e.errorResponse.keyValue });
  if (e.writeErrors) {
    const all = Array.isArray(e.writeErrors) ? e.writeErrors : [e.writeErrors];
    out.writeErrors = all.map((w: any) => ({ index: w.index, code: w.code, message: w.errmsg ?? w.err?.errmsg }));
  }
  if (e.result?.insertedCount !== undefined) out.counts = { inserted: e.result.insertedCount, matched: e.result.matchedCount, modified: e.result.modifiedCount, deleted: e.result.deletedCount, upserted: e.result.upsertedCount };
  if (e.errorLabels?.length) out.labels = [...e.errorLabels].sort();
  return out;
}

/** What no two runs share: ids made on the way, UUIDs, addresses. */
const mask = (s: string): string =>
  s.replace(/"\$oid":"(?!0{16})[0-9a-f]{24}"/g, '"$oid":"made"').replace(/ObjectId\('(?!0{16})[0-9a-f]{24}'\)/g, "ObjectId('made')").replace(/UUID\([^)]*\)/g, "UUID(…)").replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/g, "uuid").replace(/"\$timestamp":\{"t":\d{9,},"i":\d+\}/g, '"$timestamp":"now"').replace(/\bcmp\d\b/g, "cmp").replace(/127\.0\.0\.1:\d+/g, "HOST");

const sortDeep = (v: any): any => (Array.isArray(v) ? v.map(sortDeep).sort((a, b) => (text(a) < text(b) ? -1 : 1)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sortDeep(x)])) : v);

/** Runs the cases in several databases side by side, each case in one of them. */
export async function runAll(url: string, cases: readonly Case[], lanes = 4): Promise<Record<string, Outcome>> {
  const done = await Promise.all(Array.from({ length: lanes }, (_, i) => runLane(url, cases.filter((_c, k) => k % lanes === i), `cmp${i}`)));
  const all = Object.assign({}, ...done) as Record<string, Outcome>;
  return Object.fromEntries(cases.map((c) => [c.name, all[c.name]!]));
}

async function runLane(url: string, cases: readonly Case[], name: string): Promise<Record<string, Outcome>> {
  const client = await MongoClient.connect(url, { serverSelectionTimeoutMS: 10_000, retryWrites: false });
  const db = client.db(name);
  const out: Record<string, Outcome> = {};
  const fresh = async (): Promise<void> => {
    for (const c of await db.listCollections({}, { nameOnly: true }).toArray()) if (!(c.name in DATA)) await db.collection(c.name).drop();
    for (const [name, docs] of Object.entries(DATA)) {
      const c = db.collection(name);
      const indexes = await c.indexes().catch(() => []);
      if (indexes.length > 1) await c.drop();
      else await c.deleteMany({});
      await c.insertMany(docs.map((x) => ({ ...x })));
    }
  };
  try {
    await db.dropDatabase();
    await fresh();
    for (const c of cases) {
      let o: Outcome;
      try {
        o = { ok: await c.run(db, client) };
      } catch (e) {
        o = { error: told(e) };
      }
      let seen = JSON.parse(mask(text({ v: "ok" in o ? (o.ok === undefined ? null : o.ok) : o.error }))).v;
      if (c.anyOrder && "ok" in o) seen = sortDeep(seen);
      out[c.name] = "ok" in o ? { ok: seen } : { error: seen };
      if (c.writes) await fresh();
    }
    await db.dropDatabase();
  } finally {
    await client.close();
  }
  return out;
}
