import type { Any, Cases } from "./make.js";
import { outcome } from "./make.js";

// Which index serves a query, what `explain` tells of it, and the order documents then come in.

const DOCS = Array.from({ length: 24 }, (_, i) => ({
  _id: (i * 7) % 24, a: (i * 5) % 8, b: ["x", "y", "z"][i % 3], c: i % 5 === 0 ? null : (i * 11) % 13, d: { e: (i * 3) % 7 }, l: [i % 4, (i * 3) % 5], ...(i % 6 === 0 ? {} : { s: i }), t: `n${(i * 13) % 24}`,
}));

/** The stages of a plan from the top, with the index of each scan. */
function chain(p: Any): Any[] {
  if (!p) return [];
  const here = { stage: p.stage, ...(p.indexName ? { index: p.indexName, dir: p.direction, multi: p.isMultiKey } : {}), ...(p.stage === "COLLSCAN" ? { dir: p.direction } : {}) };
  return [here, ...(p.inputStages ? [p.inputStages.map(chain)] : chain(p.inputStage))];
}
export function brief(e: Any): Any {
  const s = e.stages?.[0]?.$cursor ?? e;
  const x = s.executionStats;
  return { plan: chain(s.queryPlanner.winningPlan.queryPlan ?? s.queryPlanner.winningPlan), ns: s.queryPlanner.namespace, stats: x && { n: x.nReturned, keys: x.totalKeysExamined, docs: x.totalDocsExamined, ok: x.executionSuccess }, rest: e.stages?.slice(1).map((y: Any) => Object.keys(y)[0]) };
}

export function indexes(c: Cases): void {
  const set = (name: string, make: (t: Any) => Promise<unknown>, queries: [Any, Any?][]): void => {
    for (const [f, o = {}] of queries) {
      c.steps(`index ${name}: ${JSON.stringify([f, o], (_k, v) => (v instanceof RegExp ? String(v) : v))}`, async (db) => {
        const t = db.collection("t");
        await t.insertMany(DOCS as Any[]);
        await make(t);
        const q = (): Any => t.find(f, o);
        return { ids: await outcome(q().toArray().then((r: Any[]) => r.map((x) => x._id ?? x))), why: await outcome(q().explain("executionStats").then(brief)) };
      });
    }
  };
  const id = { projection: { _id: 1 } };
  set("none", async () => undefined, [[{}], [{ a: 3 }], [{ _id: 3 }], [{ _id: { $in: [9, 3, 5] } }], [{ _id: { $gt: 5, $lt: 11 } }], [{}, { sort: { _id: -1 } }], [{ a: { $gt: 3 } }, { sort: { a: 1 } }], [{}, { limit: 3 }], [{}, { sort: { _id: 1 }, limit: 3 }], [{ $or: [{ _id: 3 }, { _id: 1 }] }], [{ _id: 3, a: 99 }], [{ _id: { $ne: 3 } }], [{ _id: { $gte: 20 } }, { sort: { a: 1 } }], [{ a: 3 }, { projection: { a: 1 } }]]);
  const a = (t: Any): Promise<unknown> => t.createIndex({ a: 1 });
  set("a", a, [[{ a: 3 }], [{ a: { $gt: 3 } }], [{ a: { $in: [6, 2] } }], [{ a: { $gte: 5 }, b: "x" }], [{}, { sort: { a: 1 } }], [{}, { sort: { a: -1 } }], [{ b: "x" }, { sort: { a: 1 } }], [{ a: { $ne: 3 } }], [{ a: { $exists: true } }], [{ a: { $not: { $gt: 3 } } }], [{ $or: [{ a: 1 }, { a: 7 }] }], [{ $or: [{ a: 1 }, { b: "x" }] }], [{ a: 3 }, { projection: { a: 1, _id: 0 } }], [{ a: { $gt: 2 } }, { limit: 2 }], [{ a: { $lt: 4 } }, { sort: { b: 1 } }], [{ $and: [{ a: { $gt: 1 } }, { a: { $lt: 4 } }] }], [{ a: 1, _id: { $gt: 3 } }], [{}, { hint: { a: 1 } }], [{ a: { $type: "int" } }], [{ a: { $mod: [2, 0] } }], [{ a: 99 }], [{ $expr: { $eq: ["$a", 3] } }], [{ a: null }], [{ a: { $gt: 1 } }, { hint: { $natural: 1 } }], [{ a: 3 }, { hint: "_id_" }]]);
  set("a, b", (t) => t.createIndex({ a: 1, b: -1 }), [[{ a: 3 }], [{ b: "x" }], [{ a: 3, b: "x" }], [{ a: { $gt: 5 } }, { sort: { a: 1, b: -1 } }], [{ a: { $gt: 5 } }, { sort: { a: -1, b: 1 } }], [{ a: { $gt: 5 } }, { sort: { a: 1, b: 1 } }], [{ a: 3 }, { sort: { b: 1 } }], [{ a: { $in: [5, 1] } }, { sort: { b: 1 } }], [{ a: { $gt: 5 }, b: { $gt: "x" } }], [{ a: 3 }, { projection: { b: 1, _id: 0 } }], [{ a: 3 }, { projection: { b: 1 } }], [{}, { sort: { a: 1 } }]]);
  set("l", (t) => t.createIndex({ l: 1 }), [[{ l: 2 }], [{ l: { $gt: 2 } }], [{ l: { $all: [1, 3] } }], [{}, { sort: { l: 1 } }], [{ l: { $elemMatch: { $gt: 1, $lt: 3 } } }], [{ l: [1, 3] }]]);
  set("d.e", (t) => t.createIndex({ "d.e": 1 }), [[{ "d.e": { $gte: 4 } }], [{ d: { e: 3 } }], [{}, { sort: { "d.e": -1 } }]]);
  set("s, sparse", (t) => t.createIndex({ s: 1 }, { sparse: true }), [[{ s: { $gt: 15 } }], [{}, { sort: { s: 1 } }], [{ s: null }], [{ s: { $exists: true } }], [{ s: { $exists: false } }], [{}, { hint: { s: 1 } }]]);
  set("c where b is x", (t) => t.createIndex({ c: 1 }, { partialFilterExpression: { b: "x" } }), [[{ c: { $gt: 3 } }], [{ c: { $gt: 3 }, b: "x" }], [{ c: 5, b: "y" }], [{}, { hint: { c: 1 } }]]);
  set("t", (t) => t.createIndex({ t: 1 }), [[{ t: /^n1/ }], [{ t: /1/ }], [{ t: /^n1/i }], [{ t: { $gt: "n2" } }], [{ t: "n5" }, id]]);
  set("a; b", async (t) => [await t.createIndex({ a: 1 }), await t.createIndex({ b: 1 })], [[{ b: "y" }], [{ a: 3 }], [{ b: { $gt: "x" } }]]);
  set("a; a, b", async (t) => [await t.createIndex({ a: 1 }), await t.createIndex({ a: 1, b: 1 })], [[{ a: 3, b: "x" }], [{ a: { $gt: 4 } }, { sort: { a: 1, b: 1 } }]]);
  set("a, hashed", (t) => t.createIndex({ a: "hashed" }), [[{ a: 3 }], [{ a: { $gt: 5 } }]]);
  set("c", (t) => t.createIndex({ c: 1 }), [[{ c: null }], [{ c: { $gte: null } }], [{}, { sort: { c: 1 } }], [{ c: { $nin: [1, 2] } }], [{ c: { $exists: false } }]]);

  const more = (name: string, run: (t: Any) => Promise<Any>): void => c.steps(`index, ${name}`, async (db) => {
    const t = db.collection("t");
    await t.insertMany(DOCS as Any[]);
    await t.createIndex({ a: 1 });
    return run(t);
  });
  const ids = (r: Any[]): Any[] => r.map((x) => x._id);
  more("aggregate begins with a match", async (t) => [ids(await t.aggregate([{ $match: { a: { $gt: 4 } } }]).toArray()), brief(await t.aggregate([{ $match: { a: { $gt: 4 } } }, { $group: { _id: "$b" } }]).explain("executionStats"))]);
  more("aggregate begins with a sort", async (t) => [ids(await t.aggregate([{ $sort: { a: 1 } }]).toArray()), brief(await t.aggregate([{ $sort: { a: 1 } }, { $limit: 3 }]).explain("queryPlanner"))]);
  more("aggregate without one", async (t) => [ids(await t.aggregate([{ $project: { a: 1 } }]).toArray())]);
  more("updateOne takes the first of the index", async (t) => [await t.updateOne({ a: { $gt: 3 } }, { $set: { hit: 1 } }), ids(await t.find({ hit: 1 }).toArray())]);
  more("deleteOne takes the first of the index", async (t) => [await t.deleteOne({ a: { $gt: 3 } }), await t.countDocuments(), ids(await t.find().toArray())]);
  more("findOneAndUpdate takes the first of the index", async (t) => (await t.findOneAndUpdate({ a: { $gt: 3 } }, { $set: { hit: 1 } }))._id);
  more("updateMany that moves documents along the index", async (t) => [await t.updateMany({ a: { $gt: 3 } }, { $inc: { a: 10 } }), ids(await t.find({ a: { $gt: 3 } }).toArray())]);
  more("distinct", async (t) => [await t.distinct("a"), await t.distinct("a", { a: { $gt: 3 } })]);
  more("hidden", async (t) => {
    await t.createIndex({ b: 1 }, { hidden: true });
    return [brief(await t.find({ b: "x" }).explain("queryPlanner")), await outcome(t.find({ b: "x" }).hint({ b: 1 }).toArray()), await t.indexes()];
  });
  more("explain of update, delete and count", async (t) => [await t.find({ a: 3 }).explain("allPlansExecution").then(brief), await t.find({ a: 3 }).explain().then((e: Any) => brief(e).plan)]);
}
