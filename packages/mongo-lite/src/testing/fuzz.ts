import { BSON, type Db, Decimal128, MongoClient, ObjectId } from "mongodb";
import { start } from "../server.js";
import { MADE_ON_PURPOSE, plainMessage } from "./known.js";

// Random operations on random documents, on a real server and on ours, side by side. The same seed makes the same operations.
//   MONGO_REAL_URL=… node fuzz [seed] [rounds] [kind]

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const { EJSON } = BSON;

function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Maker {
  readonly r: () => number;
  constructor(seed: number) {
    this.r = random(seed);
  }
  int = (n: number): number => Math.floor(this.r() * n);
  one = <T>(xs: readonly T[]): T => xs[this.int(xs.length)]!;
  chance = (p: number): boolean => this.r() < p;
  some = <T>(n: number, f: () => T): T[] => Array.from({ length: n }, f);

  scalar(): Any {
    return this.one<Any>([null, true, false, 0, 1, 2, 3, -1, 1.5, 2.5, 10, "", "a", "b", "ab", "B", "abc", new Date(0), new Date("2026-03-05T14:07:09.123Z"), new ObjectId("000000000000000000000007"), 5, 1, 2]);
  }
  value(depth = 2): Any {
    const x = this.r();
    if (depth === 0 || x < 0.55) return this.scalar();
    if (x < 0.8) return this.some(this.int(4), () => this.value(depth - 1));
    return this.object(depth - 1);
  }
  object(depth: number): Any {
    const o: Any = {};
    for (const k of ["a", "b", "c"]) if (this.chance(0.5)) o[k] = this.value(depth);
    return o;
  }
  doc(i: number): Any {
    const o: Any = { _id: i };
    for (const k of ["a", "b", "c", "d"]) if (this.chance(0.8)) o[k] = this.value(k === "d" ? 0 : 2);
    return o;
  }
  path(): string {
    return this.one(["a", "b", "c", "d", "a.b", "a.a", "b.a", "a.b.c", "a.0", "b.1", "a.0.b", "b.0.a", "a.b.0", "c.a", "c.b.a"]);
  }
  fieldPath(): string {
    return this.one(["a", "b", "c", "d", "a.b", "a.a", "b.a", "a.b.c", "c.a", "_id"]);
  }

  test(depth: number): Any {
    switch (this.int(depth > 0 ? 15 : 9)) {
      case 0: return { $eq: this.value(1) };
      case 1: return { [this.one(["$gt", "$gte", "$lt", "$lte"])]: this.value(1) };
      case 2: return { $gt: this.int(3), $lt: 1 + this.int(4) };
      case 3: return { [this.one(["$in", "$nin"])]: this.some(this.int(4), () => this.value(1)) };
      case 4: return { $exists: this.chance(0.5) };
      case 5: return { $ne: this.value(1) };
      case 6: return { $size: this.int(4) };
      case 7: return { $type: this.one(["int", "string", "array", "object", "null", "bool", "number", "double", "date"]) };
      case 8: return { $regex: this.one(["a", "^a", "b$", "B"]), ...(this.chance(0.3) ? { $options: "i" } : {}) };
      case 9: return { $not: this.test(depth - 1) };
      case 10: return { $elemMatch: this.test(depth - 1) };
      case 11: return { $elemMatch: this.filter(depth - 1) };
      case 12: return { $all: this.some(1 + this.int(2), () => this.value(1)) };
      case 13: return { $mod: [this.one([2, 3]), this.int(2)] };
      default: return { ...this.test(0), ...this.test(0) };
    }
  }
  filter(depth = 2): Any {
    const x = this.r();
    if (depth > 0 && x < 0.2) return { [this.one(["$and", "$or", "$nor"])]: this.some(1 + this.int(2), () => this.filter(depth - 1)) };
    const f: Any = {};
    for (let n = this.chance(0.25) ? 2 : 1; n; n--) f[this.path()] = this.chance(0.35) ? this.value(1) : this.test(depth);
    return f;
  }

  /** A filter with several conditions on lists, for what `$` then means. */
  positional(): Any {
    const f: Any = {};
    for (let n = 1 + this.int(3); n; n--) f[this.one(["a", "b", "a.a", "b.b", "a.b", "b.0", "a.1"])] = this.chance(0.3) ? this.scalar() : { ...this.test(1), ...(this.chance(0.4) ? this.test(0) : {}) };
    return f;
  }

  update(): Any {
    const u: Any = {};
    for (let n = this.chance(0.25) ? 2 : 1; n; n--) {
      const p = this.chance(0.12) ? this.one(["a.$[]", "a.$[].b", "b.$[]", "a.$", "a.$.b"]) : this.path();
      const [op, v] = this.one<() => [string, Any]>([
        () => ["$set", this.value(2)], () => ["$set", this.value(1)], () => ["$unset", 1], () => ["$inc", this.one([1, -1, 0.5, 2])], () => ["$mul", this.one([2, 0, 1.5])], () => ["$min", this.value(1)], () => ["$max", this.value(1)],
        () => ["$push", this.value(1)], () => ["$push", { $each: this.some(this.int(3), () => this.value(1)), ...(this.chance(0.4) ? { $sort: this.one<Any>([1, -1, { a: 1 }, { b: -1 }]) } : {}), ...(this.chance(0.4) ? { $slice: this.int(5) - 2 } : {}), ...(this.chance(0.3) ? { $position: this.int(4) - 1 } : {}) }],
        () => ["$addToSet", this.value(1)], () => ["$addToSet", { $each: this.some(this.int(3), () => this.value(1)) }], () => ["$pop", this.one([1, -1])], () => ["$pull", this.value(1)], () => ["$pull", this.chance(0.5) ? this.test(0) : this.filter(0)], () => ["$pullAll", this.some(this.int(3), () => this.value(0))],
        () => ["$rename", this.path()], () => ["$setOnInsert", 1],
      ])();
      (u[op] ??= {})[p] = v;
    }
    return u;
  }

  expr(depth = 2): Any {
    if (depth === 0 || this.chance(0.3)) {
      const v = this.scalar();
      return this.chance(0.65) ? `$${this.fieldPath()}` : typeof v === "string" ? { $literal: v } : v;
    }
    const e = (): Any => this.expr(depth - 1);
    return this.one<() => Any>([
      () => ({ [this.one(["$add", "$multiply", "$concat", "$concatArrays", "$setUnion", "$setIntersection", "$and", "$or", "$mergeObjects", "$max", "$min", "$sum", "$avg"])]: this.some(1 + this.int(3), e) }),
      () => ({ [this.one(["$subtract", "$divide", "$mod", "$eq", "$ne", "$gt", "$gte", "$lt", "$lte", "$cmp", "$in", "$arrayElemAt", "$setDifference", "$setIsSubset", "$ifNull", "$indexOfArray", "$split", "$pow", "$slice"])]: [e(), e()] }),
      () => ({ [this.one(["$eq", "$gt", "$lt", "$cmp", "$ifNull", "$add", "$subtract"])]: [e(), e()] }),
      () => ({ [this.one(["$not", "$isArray", "$type", "$toString", "$size", "$abs", "$toLower", "$toUpper", "$objectToArray", "$first", "$last", "$reverseArray", "$toBool", "$isNumber", "$ceil", "$floor", "$toInt", "$toDouble", "$strLenCP", "$max", "$min", "$sum", "$avg", "$year", "$anyElementTrue"])]: [e()] }),
      () => ({ $cond: [e(), e(), e()] }),
      () => ({ $switch: { branches: [{ case: e(), then: e() }], default: e() } }),
      () => ({ $map: { input: e(), as: "x", in: this.one<Any>(["$$x", "$$x.a", { $type: "$$x" }, { v: "$$x" }, { $eq: ["$$x", 1] }]) } }),
      () => ({ $filter: { input: e(), as: "x", cond: this.one<Any>([{ $gt: ["$$x", 1] }, "$$x", { $ne: ["$$x.a", null] }]) } }),
      () => ({ $reduce: { input: e(), initialValue: 0, in: this.one<Any>([{ $add: ["$$value", 1] }, { $max: ["$$value", "$$this"] }]) } }),
      () => ({ a: e(), b: e() }), () => [e(), e()], () => ({ $let: { vars: { v: e() }, in: this.one<Any>(["$$v", "$$v.a", { $isArray: "$$v" }]) } }),
      () => ({ $sortArray: { input: e(), sortBy: this.one<Any>([1, -1, { a: 1 }]) } }), () => ({ $convert: { input: e(), to: this.one(["int", "double", "string", "bool", "date", "long"]), onError: "bad", onNull: "nil" } }), () => ({ $round: [e(), this.int(3)] }),
      () => ({ $zip: { inputs: [e(), e()], useLongestLength: this.chance(0.5) } }), () => ({ $regexMatch: { input: e(), regex: "a" } }), () => ({ $getField: { field: "a", input: e() } }), () => ({ $setField: { field: "z", input: e(), value: e() } }),
      () => ({ $dateToString: { date: e(), format: "%Y-%m-%d" } }), () => ({ $dateTrunc: { date: e(), unit: this.one(["month", "day", "week"]) } }), () => ({ $range: [0, this.int(4)] }), () => ({ $arrayToObject: { $map: { input: e(), in: ["k", "$$this"] } } }), () => ({ $trim: { input: e() } }),
    ])();
  }
  /** A date between 1960 and 2040, often at a border: midnight, a month's end, a change of the clocks. */
  date(): Date {
    const x = this.r();
    if (x < 0.25) return new Date(Date.UTC(2020 + this.int(8), this.int(12), 1) - this.int(2));
    if (x < 0.4) return new Date(this.one(["2026-03-08T06:59:59Z", "2026-03-08T07:00:00Z", "2026-11-01T05:30:00Z", "2026-11-01T06:30:00Z", "2026-03-29T00:59:59Z", "2026-03-29T01:00:00Z", "2026-10-25T01:00:00Z", "2024-02-29T12:00:00Z", "2020-12-31T23:59:59.999Z", "2027-01-03T00:00:00Z"]));
    return new Date(-315619200000 + Math.floor(this.r() * 2524608000000));
  }
  dates(): Any {
    const zone = (): Any => (this.chance(0.6) ? { timezone: this.one(["Asia/Kolkata", "America/New_York", "Europe/London", "UTC", "+05:30", "-08:00", "Australia/Sydney", "Asia/Kathmandu"]) } : {});
    const unit = (): string => this.one(["year", "quarter", "month", "week", "day", "hour", "minute", "second", "millisecond"]);
    const week = (u: string): Any => (u === "week" && this.chance(0.5) ? { startOfWeek: this.one(["monday", "Sunday", "wed", "saturday"]) } : {});
    const d = (): Any => this.date();
    return this.one<() => Any>([
      () => ({ $dateToString: { date: d(), format: this.one(["%Y-%m-%d", "%Y-%m-%dT%H:%M:%S.%L%z", "%G-W%V-%u", "%j %U %w", "%d %b %Y", "%B %Z", "%H:%M"]), ...zone() } }), () => ({ $dateToParts: { date: d(), ...zone(), ...(this.chance(0.4) ? { iso8601: true } : {}) } }),
      () => { const u = unit(); return { $dateTrunc: { date: d(), unit: u, ...(this.chance(0.5) ? { binSize: 1 + this.int(7) } : {}), ...zone(), ...week(u) } }; }, () => { const u = unit(); return { $dateDiff: { startDate: d(), endDate: d(), unit: u, ...zone(), ...week(u) } }; },
      () => ({ [this.one(["$dateAdd", "$dateSubtract"])]: { startDate: d(), unit: unit(), amount: this.int(60) - 20, ...zone() } }), () => ({ [this.one(["$year", "$month", "$dayOfMonth", "$dayOfWeek", "$dayOfYear", "$hour", "$minute", "$week", "$isoWeek", "$isoWeekYear", "$isoDayOfWeek"])]: { date: d(), ...zone() } }),
      () => ({ $dateFromParts: { year: 2020 + this.int(10), month: this.int(16) - 1, day: this.int(40) - 2, hour: this.int(30), ...zone() } }), () => ({ $dateFromParts: { isoWeekYear: 2018 + this.int(10), isoWeek: 1 + this.int(53), isoDayOfWeek: 1 + this.int(7), ...zone() } }),
      () => ({ $dateFromString: { dateString: d().toISOString().slice(0, this.one([10, 16, 19, 23])), ...zone() } }), () => ({ $dateFromString: { dateString: d().toISOString(), format: "%Y-%m-%dT%H:%M:%S.%LZ" } }), () => ({ $toString: d() }), () => ({ $add: [d(), this.int(1e9)] }), () => ({ $subtract: [d(), d()] }), () => ({ $toDate: d().toISOString() }),
    ])();
  }
  number(): Any {
    return this.one<() => Any>([() => this.int(200) - 100, () => Math.round(this.r() * 1e5) / 100, () => this.r() * 100, () => Math.round((this.r() - 0.5) * 1e4) / 1000, () => (this.int(40) - 20) / 2, () => this.r() * 1e12, () => this.r() * 1e-6, () => 0, () => this.int(2 ** 31), () => this.int(1e15), () => Decimal128.fromString((this.r() * 1000).toFixed(this.int(6)))])();
  }
  numbers(): Any {
    const n = (): Any => this.number();
    const ns = (): Any[] => this.some(1 + this.int(6), n);
    return this.one<() => Any>([
      () => ({ [this.one(["$sum", "$avg", "$add", "$multiply", "$max", "$min", "$stdDevPop", "$stdDevSamp"])]: ns() }), () => ({ $sum: this.some(8, () => Math.round(this.r() * 1000) / 100) }), () => ({ $avg: this.some(7, () => Math.round(this.r() * 1000) / 100) }), () => ({ $round: [n(), this.int(5) - 1] }), () => ({ $trunc: [n(), this.int(5) - 1] }), () => ({ $divide: [n(), this.one([3, 7, 0.3, 12, 100])] }), () => ({ $subtract: [n(), n()] }), () => ({ $mod: [n(), this.one([3, 7, 2.5, 10])] }),
      () => ({ [this.one(["$abs", "$ceil", "$floor", "$toString", "$toInt", "$toLong", "$toDouble", "$toDecimal", "$toBool", "$type"])]: n() }), () => ({ $cmp: [n(), n()] }), () => ({ $sortArray: { input: ns(), sortBy: 1 } }), () => ({ $toString: this.r() * 10 ** (this.int(40) - 20) }), () => ({ $toDouble: { $toString: this.r() * 1000 } }), () => ({ $pow: [this.int(20), this.int(6)] }), () => ({ $sqrt: this.int(1000) }), () => ({ [this.one(["$ln", "$log10", "$exp", "$sin"])]: this.r() * 10 }), () => ({ $log: [this.r() * 1000, 2] }),
    ])();
  }
  projection(find: boolean): Any {
    const p: Any = {};
    const out = this.chance(0.35);
    for (let n = 1 + this.int(2); n; n--) p[this.fieldPath()] = out ? 0 : this.chance(0.6) ? 1 : this.expr(1);
    if (this.chance(0.3)) p._id = this.int(2);
    if (find && this.chance(0.2)) p[this.one(["a", "b"])] = this.one<Any>([{ $slice: this.int(5) - 2 }, { $slice: [this.int(3) - 1, 1 + this.int(2)] }, { $elemMatch: this.filter(0) }]);
    return p;
  }
  sort(): Any {
    const s: Any = {};
    for (let n = 1 + this.int(2); n; n--) s[this.one(["a", "b", "c", "d", "a.b", "b.a", "a.0"])] = this.one([1, -1]);
    s._id = this.one([1, -1]);
    return s;
  }
  stage(): Any {
    return this.one<() => Any>([
      () => ({ $match: this.filter(1) }), () => ({ $match: { $expr: this.expr(2) } }), () => ({ $project: this.projection(false) }), () => ({ $addFields: { [this.fieldPath().replace("_id", "a")]: this.expr(2) } }), () => ({ $unset: this.one(["a", "a.b", "b.a", "c"]) }),
      () => ({ $unwind: this.chance(0.5) ? "$a" : { path: this.one(["$a", "$b", "$a.b"]), preserveNullAndEmptyArrays: this.chance(0.6), ...(this.chance(0.4) ? { includeArrayIndex: "i" } : {}) } }), () => ({ $sort: this.sort() }), () => ({ $limit: 1 + this.int(5) }), () => ({ $skip: this.int(4) }),
      () => ({ $replaceWith: { $mergeObjects: [{ _id: "$_id" }, { v: this.expr(1) }] } }),
      () => ({ $lookup: { from: "other", localField: this.fieldPath(), foreignField: this.fieldPath(), as: "j" } }), () => ({ $lookup: { from: "other", let: { v: `$${this.fieldPath()}` }, pipeline: [{ $match: { $expr: { $eq: [`$${this.fieldPath()}`, "$$v"] } } }, { $project: { _id: 1 } }], as: "j" } }),
    ])();
  }
  accumulator(): Any {
    return this.one<() => Any>([
      () => ({ [this.one(["$sum", "$avg", "$min", "$max", "$first", "$last", "$push", "$stdDevPop"])]: this.expr(1) }), () => ({ $count: {} }), () => ({ [this.one(["$firstN", "$lastN", "$minN", "$maxN"])]: { n: 2, input: this.expr(0) } }), () => ({ $top: { sortBy: { _id: -1 }, output: this.expr(0) } }),
      () => ({ [this.one(["$sum", "$avg"])]: `$${this.fieldPath()}` }),
    ])();
  }
  pipeline(): Any[] {
    const p = this.some(1 + this.int(2), () => this.stage());
    if (this.chance(0.4)) p.push({ $sort: { _id: 1 } }, { $group: { _id: this.chance(0.3) ? null : this.expr(1), x: this.accumulator(), y: this.accumulator() } });
    return p;
  }
}

type Outcome = { ok?: Any; code?: number; message?: string; lacks?: boolean };
async function ask(f: () => Promise<Any>): Promise<Outcome> {
  try {
    return { ok: await f() };
  } catch (e) {
    const x = e as Any;
    return { code: x.code, message: x.message, lacks: String(x.message).includes("practice database does not have") };
  }
}
const text = (v: Any): string => EJSON.stringify(v, { relaxed: false } as never);
const sorted = (v: Any): Any => (Array.isArray(v) ? v.map((x) => text(x)).sort() : v);

export interface Difference {
  kind: string;
  op: Any;
  docs: Any[];
  real: Outcome;
  ours: Outcome;
  /** `answer`: ours says something else. `refused`: ours fails where the real one answers. `words`: only an error's text. */
  how: "answer" | "refused" | "words";
}

export async function fuzz(realUrl: string, seed: number, rounds: number, only?: string, each = 40): Promise<{ ran: number; differences: Difference[] }> {
  const s = await start();
  const [real, ours] = await Promise.all([realUrl, s.url].map((u) => MongoClient.connect(u)));
  const name = `fuzz${seed}${only ?? ""}`;
  const dbs = [real!.db(name), ours!.db(name)] as [Db, Db];
  const differences: Difference[] = [];
  let ran = 0;
  try {
    for (let round = 0; round < rounds; round++) {
      const m = new Maker(seed * 1000 + round);
      const docs = m.some(10, () => null).map((_, i) => m.doc(i));
      const other = m.some(6, () => null).map((_, i) => m.doc(i));
      const indexes = m.chance(0.4) ? m.some(1 + m.int(2), () => ({ [m.one(["a", "b", "c", "d", "a.b"])]: m.one([1, -1]), ...(m.chance(0.3) ? { [m.one(["d", "c"])]: 1 } : {}) })) : [];
      const reset = async (): Promise<void> => {
        await Promise.all(dbs.map(async (db) => {
          await db.collection("t").deleteMany({});
          await db.collection("t").insertMany(docs.map((d) => ({ ...d }))).catch(() => undefined);
        }));
      };
      await Promise.all(dbs.map(async (db) => {
        await db.collection("t").deleteMany({});
        await db.collection("t").dropIndexes().catch(() => undefined);
        for (const k of indexes) await db.collection("t").createIndex(k as Any).catch(() => undefined);
        await db.collection("other").deleteMany({});
        await db.collection("other").insertMany(other.map((d) => ({ ...d })));
      }));
      await reset();
      for (let k = 0; k < each; k++) {
        const kind = only ?? m.one(["find", "find", "projection", "sort", "expression", "expression", "pipeline", "pipeline", "update", "update", "distinct", "upsert", "positional"]);
        const many = m.chance(0.5);
        const op: Any = kind === "find" ? m.filter() : kind === "projection" ? [m.filter(0), m.projection(true)] : kind === "sort" ? m.sort() : kind === "dates" ? m.some(12, () => m.dates()) : kind === "numbers" ? m.some(12, () => m.numbers()) : kind === "expression" ? m.expr(3) : kind === "pipeline" ? m.pipeline() : kind === "distinct" ? m.path() : kind === "positional" ? [m.positional(), { $set: { [m.one(["a.$", "b.$", "a.$.z"])]: "X" } }, many] : [m.filter(1), m.update(), many];
        const run = (db: Db): Promise<Outcome> => ask(async () => {
          const t = db.collection("t");
          switch (kind) {
            case "find": return t.find(op).toArray();
            case "projection": return t.find(op[0], { projection: op[1] }).sort({ _id: 1 }).toArray();
            case "sort": return t.find().sort(op).toArray();
            case "dates": case "numbers": {
              // Each by itself, so that one that fails does not hide the rest.
              const out: Any[] = [];
              for (const e of op) out.push(await ask(async () => (await db.aggregate([{ $documents: [{}] }, { $project: { v: e } }]).toArray())[0]!["v"]));
              return out.map((o) => ("ok" in o ? o.ok : plainMessage(o.message!)));
            }
            case "expression": return t.aggregate([{ $sort: { _id: 1 } }, { $project: { v: op } }]).toArray();
            case "pipeline": return t.aggregate(op).toArray();
            case "distinct": return sorted(await t.distinct(op));
          }
          const r: Any = await ask(async () => {
            const x = many ? await t.updateMany(op[0], op[1], { upsert: kind === "upsert" }) : await t.updateOne(op[0], op[1], { upsert: kind === "upsert" });
            return [x.matchedCount, x.modifiedCount, x.upsertedCount];
          });
          const after = await t.find().sort({ $natural: 1 }).toArray();
          // An id made on the way is nobody's to compare.
          for (const d of after) if (d._id instanceof ObjectId && !d._id.toHexString().startsWith("00000000")) d._id = "made" as Any;
          return { r, after };
        });
        const [a, b] = await Promise.all(dbs.map(run)) as [Outcome, Outcome];
        ran++;
        const lacks = b.lacks || (b.ok?.r?.lacks as boolean | undefined);
        const [x, y] = kind === "pipeline" && !("$sort" in (op.at(-1) as Any)) && op.some((q: Any) => "$group" in q) ? [text(sorted(a.ok)), text(sorted(b.ok))] : [text(a.ok), text(b.ok)];
        const answer = (o: Outcome, t: string): string => (o.ok === undefined ? `error ${o.code}` : o.ok?.r ? text({ r: o.ok.r.code ?? o.ok.r.ok, after: o.ok.after }) : t);
        const words = (o: Outcome): string => plainMessage(o.message ?? o.ok?.r?.message ?? "");
        if (!lacks) {
          const how = answer(a, x) !== answer(b, y) ? (a.code === undefined && a.ok?.r?.code === undefined && (b.code ?? b.ok?.r?.code) !== undefined ? "refused" : "answer") : words(a) !== words(b) ? "words" : undefined;
          const d: (Difference & { indexes: Any }) | undefined = how && { kind, op, docs, indexes, real: a, ours: b, how };
          if (d && !MADE_ON_PURPOSE.some((f) => f(d))) differences.push(d);
        }
        if (kind === "update" || kind === "upsert" || kind === "positional") await reset();
      }
    }
    await Promise.all(dbs.map((db) => db.dropDatabase()));
  } finally {
    await Promise.all([real!.close(), ours!.close()]);
    await s.close();
  }
  return { ran, differences };
}
