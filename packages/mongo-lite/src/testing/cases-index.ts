import type { Any, Cases } from "./make.js";
import { outcome } from "./make.js";

// Which index serves a query, what `explain` tells of it, and the order documents then come in.

const DOCS = Array.from({ length: 24 }, (_, i) => ({
  _id: (i * 7) % 24, a: (i * 5) % 8, b: ["x", "y", "z"][i % 3], c: i % 5 === 0 ? null : (i * 11) % 13, d: { e: (i * 3) % 7 }, l: [i % 4, (i * 3) % 5], ...(i % 6 === 0 ? {} : { s: i }), t: `n${(i * 13) % 24}`,
}));

/** The stages of a plan from the top, with the index of each scan. */
function chain(p: Any): Any[] {
  if (!p) return [];
  const here = { stage: p.stage, ...(p.strategy ? { by: p.strategy } : {}), ...(p.indexName ? { index: p.indexName, dir: p.direction, multi: p.isMultiKey } : {}), ...(p.stage === "COLLSCAN" ? { dir: p.direction } : {}) };
  return [here, ...(p.inputStages ? [p.inputStages.map(chain)] : chain(p.inputStage))];
}
export function brief(e: Any): Any {
  const s = e.stages?.[0]?.$cursor ?? e;
  const x = s.executionStats;
  return { version: e.explainVersion, nested: s.queryPlanner.winningPlan.queryPlan !== undefined, plan: chain(s.queryPlanner.winningPlan.queryPlan ?? s.queryPlanner.winningPlan), ns: s.queryPlanner.namespace, stats: x && { n: x.nReturned, keys: x.totalKeysExamined, docs: x.totalDocsExamined, ok: x.executionSuccess }, rest: e.stages?.slice(1).map((y: Any) => Object.keys(y)[0]) };
}

/** The documents by their ids, as far as MongoDB promises them: among those that sort alike it leaves the order open, and with a limit the choice. */
function promised(r: Any[], o: Any): Any {
  if (!o.sort || "_id" in o.sort) return r.map((x) => x._id ?? x);
  const by = r.map((x) => Object.keys(o.sort).map((k) => (k === "l" ? (o.sort.l < 0 ? Math.max : Math.min)(...x.l) : k.split(".").reduce((v: Any, p) => v?.[p], x) ?? null)));
  return { by, ...(o.limit || o.skip ? {} : { ids: r.map((x) => x._id).sort((a, b) => a - b) }) };
}

export function indexes(c: Cases): void {
  const set = (name: string, make: (t: Any) => Promise<unknown>, queries: [Any, Any?][]): void => {
    for (const [f, o = {}] of queries) {
      c.steps(`index ${name}: ${JSON.stringify([f, o], (_k, v) => (v instanceof RegExp ? String(v) : v))}`, async (db) => {
        const t = db.collection("t");
        await t.insertMany(DOCS as Any[]);
        await make(t);
        const q = (): Any => t.find(f, o);
        return { ids: await outcome(q().toArray().then((r: Any[]) => promised(r, o))), why: await outcome(q().explain("executionStats").then(brief)) };
      });
    }
  };
  const id = { projection: { _id: 1 } };
  set("none", async () => undefined, [[{}], [{ a: 3 }], [{ _id: 3 }], [{ _id: { $in: [9, 3, 5] } }], [{ _id: { $gt: 5, $lt: 11 } }], [{}, { sort: { _id: -1 } }], [{ a: { $gt: 3 } }, { sort: { a: 1 } }], [{}, { limit: 3 }], [{}, { sort: { _id: 1 }, limit: 3 }], [{ $or: [{ _id: 3 }, { _id: 1 }] }], [{ _id: 3, a: 99 }], [{ _id: { $ne: 3 } }], [{ _id: { $gte: 20 } }, { sort: { a: 1 } }], [{ a: 3 }, { projection: { a: 1 } }]]);
  const a = (t: Any): Promise<unknown> => t.createIndex({ a: 1 });
  set("a", a, [[{ a: 3 }], [{ a: { $gt: 3 } }], [{ a: { $in: [6, 2] } }], [{ a: { $gte: 5 }, b: "x" }], [{}, { sort: { a: 1 } }], [{}, { sort: { a: -1 } }], [{ b: "x" }, { sort: { a: 1 } }], [{ a: { $ne: 3 } }], [{ a: { $exists: true } }], [{ a: { $not: { $gt: 3 } } }], [{ $or: [{ a: 1 }, { a: 7 }] }], [{ $or: [{ a: 1 }, { b: "x" }] }], [{ a: 3 }, { projection: { a: 1, _id: 0 } }], [{ a: { $gt: 2 } }, { limit: 2 }], [{ a: { $lt: 4 } }, { sort: { b: 1 } }], [{ $and: [{ a: { $gt: 1 } }, { a: { $lt: 4 } }] }], [{ a: 1, _id: { $gt: 3 } }], [{}, { hint: { a: 1 } }], [{ a: { $type: "int" } }], [{ a: { $mod: [2, 0] } }], [{ a: 99 }], [{ $expr: { $eq: ["$a", 3] } }], [{ a: null }], [{ a: { $gt: 1 } }, { hint: { $natural: 1 } }], [{ a: 3 }, { hint: "_id_" }]]);
  set("a, b", (t) => t.createIndex({ a: 1, b: -1 }), [[{ a: 3 }], [{ b: "x" }], [{ a: 3, b: "x" }], [{ a: { $gt: 5 } }, { sort: { a: 1, b: -1 } }], [{ a: { $gt: 5 } }, { sort: { a: -1, b: 1 } }], [{ a: { $gt: 5 } }, { sort: { a: 1, b: 1 } }], [{ a: 3 }, { sort: { b: 1 } }], [{ a: { $in: [5, 1] } }, { sort: { b: 1 } }], [{ a: { $gt: 5 }, b: { $gt: "x" } }], [{ a: 3 }, { projection: { b: 1, _id: 0 } }], [{ a: 3 }, { projection: { b: 1 } }], [{}, { sort: { a: 1 } }]]);
  set("b, a, c", (t) => t.createIndex({ b: 1, a: 1, c: 1 }), [[{ b: "x", c: { $lte: 5 } }], [{ b: "x", c: { $gt: 5 } }], [{ b: "y", c: { $lte: 5 } }, { sort: { a: 1 }, limit: 3 }], [{ b: "z", c: 4 }], [{ b: { $gt: "x" }, a: { $gt: 5 } }], [{ b: { $in: ["x", "z"] }, a: 2 }], [{ b: "x", a: { $in: [1, 4, 6] } }], [{ b: { $in: ["x", "z"] }, a: { $gt: 3 }, c: { $lt: 9 } }], [{ b: { $gte: "x" }, c: 3 }], [{ b: "x", a: { $ne: 3 }, c: { $lt: 6 } }], [{ b: "x", a: { $gt: 1 } }, { sort: { c: 1, a: 1 }, limit: 2 }], [{ b: "x", a: { $gt: 1 } }, { sort: { c: 1, a: 1 }, skip: 1, limit: 2 }], [{ b: "x", a: { $gt: 1 } }, { sort: { c: -1, a: 1 }, skip: 2 }], [{ b: "x" }, { sort: { d: 1, a: 1 }, limit: 2 }]]);
  const either = [{ $or: [{ a: { $lt: 5 } }, { a: 5, _id: { $lt: 12 } }] }, { $or: [{ a: { $lt: 2 } }, { a: { $gt: 5 } }] }, { $or: [{ a: 1 }, { b: "x" }] }, { $or: [{ b: "x", a: { $lt: 3 } }, { b: "y" }] }, { $or: [{ a: { $lt: 5 } }, { a: 5, c: { $lt: 6 } }] }, { $or: [{ a: { $lt: 5 } }, { c: 3 }] }, { $or: [{ a: 3 }, { a: { $gt: 5 } }, { a: 0 }] }];
  set("a, _id; b, a", async (t) => [await t.createIndex({ a: -1, _id: -1 }), await t.createIndex({ b: 1, a: 1 })], either.flatMap((q): [Any, Any?][] => [[q], [q, { limit: 3 }], [q, { sort: { a: -1, _id: -1 } }], [q, { sort: { a: -1, _id: -1 }, limit: 4 }]]));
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
    return run(Object.assign(t, { db }));
  });
  const ids = (r: Any[]): Any[] => r.map((x) => x._id);
  more("aggregate begins with a match", async (t) => [ids(await t.aggregate([{ $match: { a: { $gt: 4 } } }]).toArray()), brief(await t.aggregate([{ $match: { a: { $gt: 4 } } }, { $group: { _id: "$b" } }]).explain("executionStats"))]);
  more("aggregate begins with a sort", async (t) => [(await t.aggregate([{ $sort: { a: 1 } }]).toArray()).map((x: Any) => x.a), brief(await t.aggregate([{ $sort: { a: 1 } }, { $limit: 3 }]).explain("queryPlanner"))]);
  more("aggregate without one", async (t) => [ids(await t.aggregate([{ $project: { a: 1 } }]).toArray())]);
  more("updateOne takes the first of the index", async (t) => [await t.updateOne({ a: { $gt: 3 } }, { $set: { hit: 1 } }), ids(await t.find({ hit: 1 }).toArray())]);
  more("deleteOne takes the first of the index", async (t) => [await t.deleteOne({ a: { $gt: 3 } }), await t.countDocuments(), ids(await t.find().toArray())]);
  more("findOneAndUpdate takes the first of the index", async (t) => (await t.findOneAndUpdate({ a: { $gt: 3 } }, { $set: { hit: 1 } }))._id);
  more("updateMany that moves documents along the index", async (t) => [await t.updateMany({ a: { $gt: 3 } }, { $inc: { a: 10 } }), ids(await t.find({ a: { $gt: 3 } }).toArray())]);
  more("distinct", async (t) => [(await t.distinct("a")).sort(), (await t.distinct("a", { a: { $gt: 3 } })).sort()]);
  more("hidden", async (t) => {
    await t.createIndex({ b: 1 }, { hidden: true });
    return [brief(await t.find({ b: "x" }).explain("queryPlanner")), await outcome(t.find({ b: "x" }).hint({ b: 1 }).toArray()), await t.indexes()];
  });
  // ---- What the commands beside `find` read, and what a pipeline takes from its index alone
  const asked = (name: string, make: Any[], commands: Any[]): void => {
    for (const q of commands) {
      c.steps(`explain, ${name}: ${JSON.stringify(q)}`, async (db) => {
        const t = db.collection("t");
        await t.insertMany(DOCS as Any[]);
        for (const [k, o = {}] of make) await t.createIndex(k, o);
        const cmd = Array.isArray(q) ? { aggregate: "t", pipeline: q, cursor: {} } : q;
        return outcome(db.command({ explain: cmd, verbosity: "executionStats" }).then(brief));
      });
    }
  };
  const one = { $group: { _id: 1, n: { $sum: 1 } } };
  asked("a and b together, and c", [[{ a: 1, b: 1 }], [{ c: 1 }]], [
    { distinct: "t", key: "a" }, { distinct: "t", key: "a", query: { a: { $gt: 4 } } }, { distinct: "t", key: "t" }, { distinct: "t", key: "a", query: { t: "n5" } }, { count: "t" }, { count: "t", query: {} }, { count: "t", query: { a: 3 } }, { count: "t", query: { a: { $gte: 3 } } }, { count: "t", query: { a: { $in: [1, 3] } } }, { count: "t", query: { t: "n5" } }, { count: "t", query: { a: 3, t: "n5" } }, { count: "t", query: { a: 3, b: "x" } },
    [{ $match: { a: 3 } }, one], [{ $match: { a: { $gt: 3 } } }, one], [{ $match: { a: 3, t: "n5" } }, one], [{ $match: {} }, one], [{ $match: { a: 3 } }, { $count: "n" }],
    [{ $match: { a: 3 } }, { $sort: { b: 1 } }, { $limit: 2 }, { $project: { _id: 0, b: 1 } }], [{ $match: { a: 3 } }, { $project: { _id: 0, a: 1, b: 1 } }], [{ $match: { a: 3 } }, { $project: { b: 1 } }], [{ $project: { b: 1 } }], [{ $match: { a: 3 } }, { $project: { _id: 0, z: { $concat: ["$b", "!"] } } }], [{ $match: { a: 3, t: "n5" } }, { $project: { _id: 0, b: 1 } }], [{ $match: { a: 3 } }, { $group: { _id: null, n: { $max: "$b" } } }], [{ $match: { a: 3 } }, { $group: { _id: null, n: { $max: "$t" } } }],
    [{ $sort: { c: -1 } }, { $skip: 1 }, { $limit: 2 }], [{ $match: { a: 3 } }, { $addFields: { z: 1 } }], [{ $match: { a: { $gt: 3 } } }, { $sort: { t: 1 } }, { $limit: 2 }],
    { find: "t", filter: { a: { $gt: 2 } }, skip: 2, limit: 2 }, { find: "t", filter: {}, sort: { c: 1 }, skip: 3 }, { find: "t", filter: { a: { $gt: 2 } }, sort: { t: 1 }, skip: 2, limit: 2 }, { find: "t", filter: { t: "n5" }, limit: 1 }, { find: "t", filter: { a: 3 }, limit: 1 }, { find: "t", filter: { c: 3 }, limit: 1 },
  ]);
  asked("t unique", [[{ t: 1 }, { unique: true }]], [{ find: "t", filter: { t: "n5" } }, { find: "t", filter: { t: "n5" }, projection: { t: 1 } }, { find: "t", filter: { t: { $in: ["n5"] } } }, { find: "t", filter: { t: "n5", a: 1 } }, { find: "t", filter: { t: "none" } }, { find: "t", filter: { t: null } }]);

  c.steps("index with a collation", async (db) => {
    const u = db.collection("u");
    const same = { locale: "en", strength: 2 };
    const out: Any[] = [await u.createIndex({ e: 1 }, { unique: true, collation: same }), (await u.indexes())[1], await u.createIndex({ e: 1 }, { unique: true, collation: same })];
    const docs: Any[] = [{ _id: 1, e: "Asha" }, { _id: 2, e: "bilal" }, { _id: 3, e: "Chitra" }, { _id: 4, e: "ASHA" }, { _id: 5 }, { _id: 6, e: "BILAL" }, { _id: 7, e: 5 }, { _id: 8, e: ["dev", "Dev"] }];
    // The key itself is told in the library's own bytes there, and as the value here.
    for (const d of docs) out.push((await outcome(u.insertOne(d).then(() => "ok"))).code ?? "ok");
    for (const [q, o] of [[{ e: "asha" }, {}], [{ e: "asha" }, { collation: same }], [{ e: { $gt: "a" } }, { collation: same }], [{ e: "asha" }, { collation: { locale: "en", strength: 1 } }], [{}, { sort: { e: 1 } }], [{}, { sort: { e: 1 }, collation: same }], [{ e: { $in: ["CHITRA", "ASHA"] } }, { collation: same }]] as Any[]) out.push([await u.find(q, o).toArray(), brief(await u.find(q, o).explain("executionStats"))]);
    out.push(await outcome(u.createIndex({ e: 1 }, { name: "plain" })), (await u.indexes()).map((i) => i.name));
    return out;
  });

  const join = { $lookup: { from: "o", localField: "a", foreignField: "_id", as: "j" } };
  const plainJoin = { $lookup: { from: "o", localField: "a", foreignField: "k", as: "j" } };
  const n = { $group: { _id: "$b", n: { $sum: 1 } } };
  for (const p of [[join], [plainJoin], [{ $lookup: { from: "none", localField: "a", foreignField: "k", as: "j" } }], [{ $match: { a: { $gt: 3 } } }, join], [{ $match: { a: 99 } }, plainJoin], [join, plainJoin], [join, { $match: { a: 3 } }], [join, { $match: { "j.k": 1 } }],
    [join, { $sort: { a: 1 } }], [join, { $sort: { a: 1 } }, { $limit: 2 }], [join, { $sort: { "j.k": 1, _id: 1 } }], [join, { $limit: 3 }], [join, { $skip: 20 }], [join, { $unwind: "$j" }], [join, { $unwind: "$l" }], [join, { $set: { z: 1 } }], [join, { $set: { z: { $size: "$j" } } }],
    [join, { $project: { a: 1, j: 1 } }], [join, { $project: { z: { $first: "$j.k" } } }], [join, n], [join, { $group: { _id: "$b", n: { $sum: { $size: "$j" } } } }], [join, { $count: "n" }], [join, { $unset: "j" }], [join, { $replaceWith: { _id: "$_id", a: "$a" } }],
    [{ $sort: { c: 1, _id: 1 } }, join], [{ $match: { a: { $gt: 3 } } }, { $sort: { a: 1, _id: 1 } }, join, { $set: { z: { $ifNull: [{ $first: "$j.k" }, null] } } }], [{ $lookup: { from: "o", localField: "l", foreignField: "_id", as: "j" } }, { $set: { j: { $size: "$j" } } }],
    [n], [n, { $sort: { n: 1 } }], [n, { $sort: { _id: 1 } }, { $limit: 2 }], [n, { $match: { n: 8 } }], [n, { $project: { n: 1 } }], [n, { $set: { z: 1 } }], [n, n], [n, { $limit: 1 }], [n, { $sort: { _id: 1 } }, { $lookup: { from: "o", localField: "n", foreignField: "_id", as: "j" } }],
    [{ $group: { _id: "$b", n: { $sum: { $size: "$l" } } } }], [{ $group: { _id: { $cond: [{ $gt: ["$c", 3] }, "$b", null] }, n: { $avg: "$c" } } }], [{ $sort: { c: 1 } }, n], [{ $limit: 5 }, n], [{ $match: { a: 3 } }, { $count: "n" }], [{ $match: { a: 3 } }, { $set: { z: 1 } }], [{ $unwind: "$l" }, n],
    [join, { $set: { j: { $ifNull: [{ $first: "$j.k" }, null] } } }, { $match: { a: 3 } }, { $sort: { c: 1, _id: 1 } }], [{ $set: { z: 1 } }, { $match: { a: 3 } }], [{ $set: { z: 1 } }, { $sort: { a: 1, _id: 1 } }], [join, { $set: { z: 1 } }, { $match: { a: { $gt: 5 } } }], [{ $set: { a: 3 } }, { $match: { a: 3 } }], [{ $unset: "c" }, { $match: { a: 3 } }],
    [{ $project: { a: 1, b: 1 } }, { $match: { a: 3 } }], [{ $project: { b: 1 } }, { $match: { a: 3 } }], [{ $project: { c: 0 } }, { $match: { a: 3 } }], [{ $project: { a: 0 } }, { $match: { a: 3 } }], [{ $project: { a: 1, z: "$b" } }, { $match: { a: 3 } }], [join, { $match: { a: 3, "j.k": { $gt: 2 } } }], [join, { $match: { $and: [{ a: 3 }, { "j.k": { $gt: 2 } }] } }], [{ $set: { z: 1 } }, { $match: { a: 3, z: 1 } }],
    [join, { $unwind: "$j" }, { $match: { a: 3 } }], [{ $unwind: "$l" }, { $match: { a: 3 } }], [{ $unwind: "$l" }, { $match: { l: 3 } }], [{ $sort: { c: 1, _id: 1 } }, { $match: { a: 3 } }], [{ $set: { z: 1 } }, { $limit: 3 }], [{ $set: { "d.z": 1 } }, { $match: { a: 3, "d.z": 1 } }], [{ $set: { z: 1 } }, { $match: { $expr: { $eq: ["$a", 3] } } }], [{ $set: { z: 1 } }, { $match: { $or: [{ a: 1 }, { a: 7 }] } }], [{ $set: { z: 1 } }, { $match: { $or: [{ a: 1 }, { z: 1 }] } }], [n, { $match: { n: 8, _id: { $gt: "x" } } }],
  ] as Any[][]) {
    more(`explain of ${JSON.stringify(p)}`, async (t) => {
      const o = t.db.collection("o");
      await o.insertMany([1, 2, 3, 4, 5, 6].map((i) => ({ _id: i, k: i % 4 })));
      // Which of the groups, or of the documents that sort alike, a limit keeps is left open; the order of either too.
      const open = p.some((s) => "$group" in s || ("$sort" in s && !("_id" in s.$sort)));
      const chosen = open && p.some((s, i) => "$limit" in s && !p.slice(0, i).some((b) => "$sort" in b && "_id" in b.$sort));
      const all = await t.aggregate([...p, { $sort: { _id: 1, l: 1 } }]).toArray();
      return [brief(await t.aggregate(p).explain("executionStats")), chosen ? all.length : all, await outcome(t.aggregate(p).toArray().then((r: Any[]) => (open ? r.length : r.map((x) => x._id))))];
    });
  }

  more("explain of update, delete and count", async (t) => [await t.find({ a: 3 }).explain("allPlansExecution").then(brief), await t.find({ a: 3 }).explain().then((e: Any) => brief(e).plan)]);
}
