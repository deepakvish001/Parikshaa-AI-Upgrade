import { Decimal128, Double, Long, ObjectId } from "mongodb";
import type { Any, Cases } from "./make.js";
import { outcome } from "./make.js";

const plain = (r: Any): Any => ({ inserted: r.insertedCount, matched: r.matchedCount, modified: r.modifiedCount, deleted: r.deletedCount, upserted: r.upsertedCount, ids: r.upsertedIds ?? r.upsertedId });

export function writes(c: Cases): void {
  // ---- One operator on one document
  const doc = { n: 5, s: "text", f: 1.5, z: null, list: [1, 2, 3, 2], o: { a: 1, b: { c: 2 } }, docs: [{ k: 1, v: 10 }, { k: 2, v: 20 }, { k: 1, v: 30 }], d: new Date("2026-01-01T00:00:00Z"), nest: [[1, 2], [3]] };
  c.updateDoc(doc,
    { $set: { n: 6 } }, { $set: { n: 5 } }, { $set: { "o.a": 9, x: 1, b: 2, a: 3 } }, { $set: { "o.x.y": 1 } }, { $set: { "n.x": 1 } }, { $set: { "z.x": 1 } }, { $set: { "list.1": 9 } }, { $set: { "list.6": 9 } }, { $set: { "list.x": 9 } }, { $set: { "docs.0.v": 11 } }, { $set: { "docs.5.v": 11 } }, { $set: { "new.0.a": 1 } }, { $set: { o: { b: 1 } } }, { $set: { _id: 2 } }, { $set: { _id: 1 } }, { $set: { "": 1 } }, { $set: { "a.": 1 } }, { $set: { "a..b": 1 } }, { $set: { $x: 1 } }, { $set: { "a.$x": 1 } }, { $set: 5 }, { $set: {} }, { $set: { a: 1, "a.b": 2 } }, { $set: { "a.b": 1, a: 2 } }, { $set: { n: 1 }, $inc: { n: 1 } }, { $foo: { a: 1 } }, { $set: { a: 1 }, b: 1 }, { $set: { o: { b: { c: 2 }, a: 1 } } }, { $set: { a: { $b: 1 } } },
    { $unset: { n: "" } }, { $unset: { nope: 1 } }, { $unset: { "o.a": 1, "list.1": 1 } }, { $unset: { "docs.0.k": 1 } }, { $unset: { "docs.k": 1 } }, { $unset: { o: 1, "o.a": 1 } }, { $unset: { _id: 1 } },
    { $inc: { n: 2 } }, { $inc: { n: -1.5 } }, { $inc: { nope: 3 } }, { $inc: { s: 1 } }, { $inc: { n: "1" } }, { $inc: { z: 1 } }, { $inc: { "o.a": 1, "o.q.r": 2 } }, { $inc: { f: 0.1 } }, { $inc: { n: 0 } }, { $inc: { n: null } }, { $inc: { n: Decimal128.fromString("0.10") } }, { $inc: { list: 1 } }, { $inc: { n: 2147483647 } }, { $inc: { n: Long.fromString("9223372036854775807") } }, { $inc: { "docs.0.v": 5 } }, { $inc: { "s.x": 5 } },
    { $mul: { n: 3 } }, { $mul: { nope: 3 } }, { $mul: { f: 2 } }, { $mul: { s: 2 } }, { $mul: { n: "a" } }, { $min: { n: 3 } }, { $min: { n: 9 } }, { $min: { nope: 9 } }, { $min: { s: 1 } }, { $max: { n: 9 } }, { $max: { n: 3 } }, { $max: { s: 1 } }, { $max: { z: 1 } }, { $max: { d: new Date("2027-01-01T00:00:00Z") } }, { $min: { list: 0 } },
    { $rename: { n: "m" } }, { $rename: { nope: "m" } }, { $rename: { n: "s" } }, { $rename: { "o.a": "top" } }, { $rename: { n: "o.deep.x" } }, { $rename: { n: "n" } }, { $rename: { n: 5 } }, { $rename: { "list.0": "x" } }, { $rename: { n: "list.0" } }, { $rename: { n: "" } }, { $rename: { n: "s.x" } }, { $rename: { o: "o.a" } }, { $rename: { _id: "x" } }, { $rename: { n: "a" }, $set: { a: 1 } }, { $rename: { "docs.k": "x" } },
    { $push: { list: 4 } }, { $push: { nope: 4 } }, { $push: { n: 4 } }, { $push: { list: [4, 5] } }, { $push: { list: { $each: [4, 5] } } }, { $push: { list: { $each: [0], $position: 0 } } }, { $push: { list: { $each: [9], $position: -1 } } }, { $push: { list: { $each: [5, 0], $sort: 1 } } }, { $push: { list: { $each: [], $sort: -1 } } }, { $push: { list: { $each: [7, 8], $slice: 3 } } }, { $push: { list: { $each: [7, 8], $slice: -3 } } }, { $push: { list: { $each: [7], $slice: 0 } } }, { $push: { docs: { $each: [{ k: 0, v: 5 }], $sort: { v: -1 }, $slice: 2 } } }, { $push: { list: { $each: 5 } } }, { $push: { list: { $each: [1], $foo: 1 } } }, { $push: { list: { $each: [1], $sort: 2 } } }, { $push: { list: { $each: [1], $slice: "a" } } }, { $push: { list: { $slice: 2 } } }, { $push: { "o.new": 1 } }, { $push: { "docs.0.t": 1 } }, { $push: { z: 1 } }, { $push: { list: { $each: [1], $position: "a" } } }, { $push: { docs: { $each: [], $sort: { k: 1, v: -1 } } } }, { $push: { nest: { $each: [], $sort: 1 } } }, { $push: { list: { $each: [1], $sort: "a" } } }, { $push: { list: { a: 1 } } }, { $push: { list: { $each: [1], $sort: {} } } },
    { $addToSet: { list: 2 } }, { $addToSet: { list: 9 } }, { $addToSet: { list: { $each: [1, 9, 9] } } }, { $addToSet: { nope: 1 } }, { $addToSet: { n: 1 } }, { $addToSet: { docs: { k: 1, v: 10 } } }, { $addToSet: { docs: { v: 10, k: 1 } } }, { $addToSet: { list: [1] } }, { $addToSet: { list: { $each: 5 } } }, { $addToSet: { list: { $each: [1], $slice: 1 } } }, { $addToSet: { nope: { $each: [1, 1] } } },
    { $pop: { list: 1 } }, { $pop: { list: -1 } }, { $pop: { list: 0 } }, { $pop: { list: 2 } }, { $pop: { n: 1 } }, { $pop: { nope: 1 } }, { $pop: { list: "a" } }, { $pop: { "nest.0": 1 } },
    { $pull: { list: 2 } }, { $pull: { list: { $gt: 1 } } }, { $pull: { list: { $in: [1, 3] } } }, { $pull: { docs: { k: 1 } } }, { $pull: { docs: { k: 1, v: { $gt: 10 } } } }, { $pull: { docs: { v: 10, k: 1 } } }, { $pull: { n: 1 } }, { $pull: { nope: 1 } }, { $pull: { nest: [1, 2] } }, { $pull: { nest: 1 } }, { $pull: { docs: { $or: [{ k: 2 }, { v: 30 }] } } }, { $pull: { list: { $foo: 1 } } }, { $pull: { "o.a": 1 } }, { $pull: { docs: {} } }, { $pull: { list: null } }, { $pull: { docs: { $elemMatch: { k: 1 } } } }, { $pullAll: { list: [1, 2] } }, { $pullAll: { list: 1 } }, { $pullAll: { docs: [{ k: 1, v: 10 }] } }, { $pullAll: { n: [1] } }, { $pull: { list: { $ne: 2 } } }, { $pull: { list: { $not: { $gt: 2 } } } },
    { $bit: { n: { and: 4 } } }, { $bit: { n: { or: 2, xor: 1 } } }, { $bit: { n: { foo: 1 } } }, { $bit: { f: { and: 1 } } }, { $bit: { nope: { or: 5 } } }, { $bit: { n: { and: 1.5 } } }, { $bit: { n: 1 } }, { $bit: { n: {} } },
    { $currentDate: { x: "a" } }, { $currentDate: { x: { $type: "nope" } } }, { $currentDate: { x: 1 } }, { $setOnInsert: { q: 1 } },
    { $set: { "docs.$[].v": 0 } }, { $inc: { "list.$[]": 10 } }, { $set: { "nest.$[].$[]": 0 } }, { $set: { "n.$[]": 0 } }, { $set: { "nope.$[]": 0 } }, { $set: { "docs.$[x].v": 0 } }, { $set: { "docs.$.v": 0 } }, { $set: { "$[].v": 0 } }, { $unset: { "docs.$[].v": 1 } }, { $push: { "nest.$[]": 9 } }, { $set: { "docs.$[].w.x": 1 } },
    [{ $set: { n: { $add: ["$n", 1] }, t: "$s" } }], [{ $unset: "n" }], [{ $replaceWith: { a: "$n" } }], [{ $match: {} }], [{ $project: { n: 1 } }], [{ $set: { _id: 5 } }], [{ $addFields: { big: { $gt: ["$n", 3] } } }, { $unset: ["list", "docs"] }], [], [{ $foo: 1 }], [{ $set: { "docs.v": 0 } }], [{ $set: { n: "$n" } }], [{ $replaceRoot: { newRoot: "$o" } }], [{ $set: { n: "$$NOPE" } }], [{ $group: { _id: 1 } }],
  );
  c.updateDoc({ list: [{ a: [1, 2] }, { a: [3] }], big: 2147483647 }, { $push: { "list.$[].a": 9 } }, { $inc: { big: 1 } }, { $set: { "list.0.a.1": 7 } }, { $pull: { "list.$[].a": { $lt: 3 } } }, { $pull: { list: { a: 3 } } });

  c.updateDoc({ n: 5, price: 7 }, { $set: { price: { $min: [5, 9] } } }, { $set: { old: "$price" } }, [{ $set: { old: "$price" } }]);

  // ---- Updates that find what to change
  c.updateWith("people", { "scores.s": "math" }, { $set: { "scores.$.v": 1 } }, {}, true);
  c.updateWith("people", { scores: { $elemMatch: { s: "sci", v: { $gt: 60 } } } }, { $inc: { "scores.$.v": 1 } }, {}, true);
  c.updateWith("people", { tags: "b" }, { $set: { "tags.$": "B" } }, {}, true);
  c.updateWith("people", { tags: { $in: ["c", "b"] } }, { $set: { "tags.$": "X" } }, {}, true);
  c.updateWith("people", { "scores.v": { $gte: 65, $lt: 80 } }, { $set: { "scores.$.v": 0 } }, {}, true);
  c.updateWith("people", { "scores.s": "sci", "scores.v": { $gt: 75 } }, { $set: { "scores.$.v": 0 } }, {}, true);
  c.updateWith("people", { "scores.0.s": "math" }, { $set: { "scores.$.v": 0 } }, {});
  c.updateWith("people", { tags: { $all: ["b"] }, "scores.v": { $gt: 0 } }, { $set: { "tags.$": "X" } }, {}, true);
  c.updateWith("people", { tags: { $ne: "a" } }, { $set: { "tags.$": "X" } }, {});
  c.updateWith("people", { _id: 1 }, { $set: { "scores.$[x].v": 0 } }, { arrayFilters: [{ "x.v": { $lt: 70 } }] });
  c.updateWith("people", { _id: 4 }, { $inc: { "scores.$[x].v": 5 } }, { arrayFilters: [{ "x.v": { $gte: 90 }, "x.s": "math" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{ t: { $in: ["a", "b"] } }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{ t: "a" }, { u: "b" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{ t: "a", u: "b" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{ T: "a" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{ t: "a" }, { t: "b" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "tags.$[t]": "Z" } }, { arrayFilters: [{}] });
  c.updateWith("people", { _id: 4 }, { $set: { x: 1 } }, { arrayFilters: [{ t: "a" }] });
  c.updateWith("people", { _id: 4 }, { $set: { "scores.$[x].v": 0 } }, { arrayFilters: [{ $or: [{ "x.s": "sci" }, { "x.s": "eng" }] }] });
  c.updateWith("people", { _id: 4 }, [{ $set: { a: 1 } }], { arrayFilters: [{ t: "a" }] });
  c.updateMany("people", {}, { $inc: { age: 1 } });
  c.updateMany("people", { city: "Pune" }, { $set: { zone: "west" }, $inc: { visits: 1 } }, [{ $set: { full: { $concat: ["$name", ", ", "$city"] } } }], { $mul: { age: 2 } }, { $unset: { address: 1, tags: 1 } });
  c.updateMany("people", { _id: 99 }, { $set: { a: 1 } });
  c.updateWith("people", { city: "Pune" }, { $set: { first: true } }, { sort: { age: -1 } });
  c.updateWith("people", { city: "delhi" }, { $set: { ok: 1 } }, { collation: { locale: "en", strength: 2 } }, true);
  c.updateWith("people", { _id: 1 }, { $set: { ok: 1 } }, { hint: "nope" });
  c.updateWith("people", { $foo: 1 }, { $set: { ok: 1 } }, {});
  c.updateWith("people", { _id: 1 }, [{ $set: { ok: "$$v" } }], { let: { v: 7 } });

  // ---- Upserts
  const up = { upsert: true };
  for (const [f, u] of [
    [{ _id: 50 }, { $set: { a: 1 } }], [{ _id: 51, x: 1, "y.z": 2 }, { $inc: { n: 1 } }], [{ _id: 52, n: { $gt: 5 } }, { $set: { a: 1 } }], [{ _id: 53, n: { $eq: 5 } }, { $setOnInsert: { b: 2 }, $set: { a: 1 } }], [{ _id: 54, $and: [{ p: 1 }, { q: 2 }] }, { $set: { a: 1 } }], [{ _id: 55, n: { $in: [7] } }, { $set: { a: 1 } }], [{ _id: 56, n: 1 }, { $set: { n: 2 } }], [{ _id: 57, n: 1 }, { $inc: { n: 2 } }], [{ _id: 58 }, { $push: { l: 1 } }], [{ _id: 59, $or: [{ a: 1 }, { a: 2 }] }, { $set: { b: 1 } }], [{ _id: 60 }, { $set: { _id: 61 } }], [{ _id: 62, a: 1 }, [{ $set: { b: "$a" } }]], [{ _id: 63, a: /x/ }, { $set: { b: 1 } }], [{ _id: 64, "a.b": 1, "a.c": 2 }, { $set: { d: 1 } }], [{ _id: 65, a: 1, "a.b": 2 }, { $set: { d: 1 } }], [{ _id: { $gt: 70 } }, { $set: { _id: 71 } }], [{ _id: 1, name: "nobody" }, { $set: { a: 1 } }], [{ _id: 66, z: null }, { $unset: { z: 1 } }], [{ _id: 67, a: { $all: [5] } }, { $set: { b: 1 } }], [{ _id: 68, l: 1 }, { $push: { l: 2 } }], [{ _id: 69, $or: [{ a: 1 }] }, { $set: { b: 1 } }], [{ _id: 72, a: { $ne: 5 } }, { $min: { a: 3 } }], [{ _id: 73, "l.0": 1 }, { $set: { x: 1 } }], [{ _id: 74, a: 1, $and: [{ a: 1 }] }, { $set: { x: 1 } }],
  ] as [Any, Any][]) c.updateWith("people", f, u, up);
  c.steps("an upsert that makes the id", async (db) => {
    const p = db.collection("people");
    const r = await p.updateOne({ name: "New" }, { $set: { age: 1 } }, up);
    return { r: plain(r), isId: r.upsertedId instanceof ObjectId, doc: await p.findOne({ name: "New" }) };
  });

  // ---- Replace
  const replace = (f: Any, d: Any, o: Any = {}): void => c.steps(`people replaceOne ${JSON.stringify([f, d, o])}`, async (db) => {
    const p = db.collection("people");
    return { r: plain(await p.replaceOne(f, d, o)), after: await p.find({ $or: [{ _id: 1 }, { _id: { $gt: 6 } }] } as Any).toArray() };
  });
  replace({ _id: 1 }, { name: "A" });
  replace({ _id: 1 }, { _id: 1, name: "A" });
  replace({ _id: 1 }, { _id: 2, name: "A" });
  replace({ _id: 1 }, {});
  replace({ _id: 80 }, { name: "N" }, up);
  replace({ _id: 81, x: 1 }, { name: "N" }, up);
  replace({ _id: 82 }, { _id: 83 }, up);
  replace({ _id: 84 }, { name: "N" });
  c.steps("a replacement that changes nothing", async (db) => {
    const p = db.collection<Any>("p");
    const out: Any[] = [];
    for (const [d, r] of [[{ _id: 1, a: 1 }, { a: 1 }], [{ _id: 1, a: 1 }, { _id: 1, a: 1 }], [{ _id: 1, a: 1 }, { a: 1, _id: 1 }], [{ _id: 1 }, {}], [{ _id: 1, a: 1 }, {}], [{ _id: 1, a: 1, b: 2 }, { _id: 1, b: 2, a: 1 }]] as Any[]) {
      for (const by of [r, [{ $replaceWith: Array.isArray(r) ? r : { $literal: r } }]]) {
        await p.deleteMany({});
        await p.insertOne({ ...d });
        out.push(await outcome((Array.isArray(by) ? p.updateOne({ _id: 1 }, by) : p.replaceOne({ _id: 1 }, by)).then((x: Any) => x.modifiedCount)), await p.find().toArray());
      }
    }
    await p.deleteMany({});
    await p.insertOne({ _id: 1, a: 1 });
    out.push((await p.updateOne({ _id: 1 }, [{ $project: { _id: 0, a: 1 } }])).modifiedCount, (await p.updateOne({ _id: 1 }, [{ $unset: "zz" }])).modifiedCount);
    return out;
  });
  c.steps("replace keeps the id first, and no $ at the top", async (db) => [
    await outcome(db.command({ update: "people", updates: [{ q: { _id: 1 }, u: { a: 1, $b: 2 } }] })), await outcome(db.command({ update: "people", updates: [{ q: {}, u: { a: 1 }, multi: true }] })), await outcome(db.command({ update: "people", updates: [{ q: { _id: 1 }, u: 5 }] })), await outcome(db.command({ update: "people", updates: [] })), await outcome(db.command({ update: "people", updates: [{ q: { _id: 1 }, u: { a: 1 }, foo: 1 }] })),
  ].map((r) => ({ n: r.n, nModified: r.nModified, e: r.failed, w: r.writeErrors })));

  // ---- Find one and …
  const one = (name: string, run: (p: Any) => Promise<Any>): void => c.steps(`people ${name}`, async (db) => {
    const p = db.collection("people");
    return { r: await outcome(run(p)), after: await p.find({}, { projection: { name: 1, age: 1, n: 1 } }).sort({ _id: 1 }).toArray() };
  });
  one("findOneAndUpdate before", (p) => p.findOneAndUpdate({ _id: 1 }, { $inc: { age: 1 } }));
  one("findOneAndUpdate after", (p) => p.findOneAndUpdate({ _id: 1 }, { $inc: { age: 1 } }, { returnDocument: "after" }));
  one("findOneAndUpdate sort and projection", (p) => p.findOneAndUpdate({ city: "Pune" }, { $set: { n: 1 } }, { sort: { age: -1 }, projection: { name: 1 }, returnDocument: "after" }));
  one("findOneAndUpdate none", (p) => p.findOneAndUpdate({ _id: 99 }, { $set: { n: 1 } }));
  one("findOneAndUpdate upsert before", (p) => p.findOneAndUpdate({ _id: 99 }, { $set: { n: 1 } }, { upsert: true }));
  one("findOneAndUpdate upsert after", (p) => p.findOneAndUpdate({ _id: 99 }, { $set: { n: 1 } }, { upsert: true, returnDocument: "after", includeResultMetadata: true }));
  one("findOneAndUpdate metadata", (p) => p.findOneAndUpdate({ _id: 1 }, { $set: { n: 1 } }, { includeResultMetadata: true }));
  one("findOneAndUpdate array filter", (p) => p.findOneAndUpdate({ _id: 1 }, { $set: { "scores.$[s].v": 0 } }, { arrayFilters: [{ "s.s": "sci" }], returnDocument: "after" }));
  one("findOneAndUpdate positional", (p) => p.findOneAndUpdate({ _id: 1, tags: "b" }, { $set: { "tags.$": "B" } }, { returnDocument: "after", projection: { tags: 1 } }));
  one("findOneAndUpdate pipeline", (p) => p.findOneAndUpdate({ _id: 1 }, [{ $set: { n: { $size: "$tags" } } }], { returnDocument: "after" }));
  one("findOneAndUpdate bad", (p) => p.findOneAndUpdate({ _id: 1 }, { $inc: { name: 1 } }));
  one("findOneAndUpdate immutable", (p) => p.findOneAndUpdate({ _id: 1 }, { $set: { _id: 9 } }));
  one("findOneAndReplace", (p) => p.findOneAndReplace({ _id: 1 }, { n: 1 }, { returnDocument: "after" }));
  one("findOneAndDelete", (p) => p.findOneAndDelete({ city: "Pune" }, { sort: { age: -1 } }));
  one("findOneAndDelete none", (p) => p.findOneAndDelete({ _id: 99 }));
  one("findOneAndDelete metadata", (p) => p.findOneAndDelete({ _id: 1 }, { includeResultMetadata: true, projection: { name: 1 } }));
  one("deleteOne", (p) => p.deleteOne({ city: "Pune" }));
  one("deleteMany", (p) => p.deleteMany({ city: "Pune" }));
  one("deleteMany all", (p) => p.deleteMany({}));
  one("deleteMany none", (p) => p.deleteMany({ _id: 99 }));
  one("deleteMany bad filter", (p) => p.deleteMany({ a: { $foo: 1 } }));
  one("deleteMany in one case", (p) => p.deleteMany({ city: "DELHI" }, { collation: { locale: "en", strength: 2 } }));

  // ---- Insert
  const insert = (name: string, docs: Any[], o: Any = {}): void => c.steps(`insertMany ${name}`, async (db) => {
    const t = db.collection("t");
    let r: Any;
    try {
      r = { n: (await t.insertMany(docs, o)).insertedCount };
    } catch (e) {
      const x = e as Any;
      r = { message: x.message, code: x.code, n: x.result?.insertedCount, write: [x.writeErrors].flat().map((w: Any) => [w?.index, w?.code, w?.errmsg]) };
    }
    return { r, after: await t.find().toArray() };
  });
  insert("plain", [{ _id: 1, a: 1 }, { _id: 2 }]);
  insert("the same id twice", [{ _id: 1 }, { _id: 1, b: 2 }, { _id: 3 }]);
  insert("the same id twice, unordered", [{ _id: 1 }, { _id: 1, b: 2 }, { _id: 3 }, { _id: 3 }], { ordered: false });
  insert("the same number, written as a double", [{ _id: 1 }, { _id: new Double(1) }]);
  insert("an id in another place", [{ a: 1, _id: 1 }]);
  insert("an id that is a list", [{ _id: [1] }]);
  insert("an id that is a pattern", [{ _id: /a/ }]);
  insert("an id that is a document", [{ _id: { b: 1, a: 1 } }, { _id: { a: 1, b: 1 } }]);
  insert("an id with a $ inside", [{ _id: { $a: 1 } }]);
  insert("an id that is null", [{ _id: null }, { _id: null }]);
  insert("names with a dollar and a dot", [{ _id: 1, $a: 1, "b.c": 2 }]);
  insert("undefined", [{ _id: 1, a: undefined, b: [undefined] }]);
  c.steps("insert of nothing", (db) => db.command({ insert: "t", documents: [] }));
  c.steps("insert without documents", (db) => db.command({ insert: "t" }));
  c.steps("insert with an unknown field", (db) => db.command({ insert: "t", documents: [{ a: 1 }], x: 1 }));
  c.steps("insertOne of an id that is there", (db) => db.collection("people").insertOne({ _id: 1 as Any }));

  // ---- Bulk
  const bulk = (name: string, ops: Any[], o: Any = {}): void => c.steps(`bulkWrite ${name}`, async (db) => {
    const p = db.collection("people");
    let r: Any;
    try {
      r = plain(await p.bulkWrite(ops, o));
    } catch (e) {
      const x = e as Any;
      r = { message: x.message, code: x.code, r: x.result && plain(x.result), write: [x.writeErrors].flat().map((w: Any) => [w?.index, w?.code, w?.errmsg]) };
    }
    return { r, after: await p.find({}, { projection: { name: 1, n: 1 } }).sort({ _id: 1 }).toArray() };
  });
  const mix = [{ insertOne: { document: { _id: 10, n: 1 } } }, { updateOne: { filter: { _id: 1 }, update: { $set: { n: 2 } } } }, { updateMany: { filter: { city: "Pune" }, update: { $inc: { n: 1 } } } }, { deleteOne: { filter: { _id: 2 } } }, { replaceOne: { filter: { _id: 3 }, replacement: { n: 9 } } }, { updateOne: { filter: { _id: 11 }, update: { $set: { n: 1 } }, upsert: true } }, { deleteMany: { filter: { _id: { $in: [4, 5] } } } }];
  bulk("of every kind", mix);
  bulk("stops at an error", [mix[0], mix[0], mix[1]]);
  bulk("goes on, unordered", [mix[0], mix[0], mix[1], { updateOne: { filter: { _id: 1 }, update: { $inc: { name: 1 } } } }], { ordered: false });
  bulk("a bad operator", [mix[1], { updateOne: { filter: { _id: 1 }, update: { $foo: { a: 1 } } } }, mix[3]]);

  // ---- Unique and other indexes
  const index = (name: string, run: (t: Any, db: Any) => Promise<Any>): void => c.steps(`index: ${name}`, (db) => run(db.collection("t"), db));
  const tries = async (t: Any, docs: Any[]): Promise<Any[]> => {
    const out = [];
    for (const d of docs) {
      const r = await outcome(t.insertOne(d));
      out.push(r.failed ?? "ok");
    }
    return out;
  };
  index("unique", async (t) => [await t.createIndex({ a: 1 }, { unique: true }), await tries(t, [{ _id: 1, a: 1 }, { _id: 2, a: 1 }, { _id: 3 }, { _id: 4, a: null }, { _id: 5, a: "x" }, { _id: 6, a: "x" }, { _id: 7, a: new Double(1) }, { _id: 8, a: { b: 1 } }, { _id: 9, a: { b: 1 } }]), await t.indexes()]);
  index("unique, over a list", async (t) => [await t.createIndex({ a: 1 }, { unique: true }), await tries(t, [{ _id: 1, a: [1, 2, 1] }, { _id: 2, a: 2 }, { _id: 3, a: [3] }, { _id: 4, a: [] }, { _id: 5, a: [] }, { _id: 6, a: [[7]] }, { _id: 7, a: [7] }])]);
  index("unique, compound", async (t) => [await t.createIndex({ a: 1, b: -1 }, { unique: true }), await tries(t, [{ _id: 1, a: 1, b: 1 }, { _id: 2, a: 1, b: 2 }, { _id: 3, a: 1, b: 1 }, { _id: 4, a: 1 }, { _id: 5, a: 1, b: null }, { _id: 6, a: [1, 2], b: 1 }, { _id: 7, a: [5, 6], b: [1, 2] }])]);
  index("unique, inside", async (t) => [await t.createIndex({ "a.b": 1 }, { unique: true }), await tries(t, [{ _id: 1, a: { b: 1 } }, { _id: 2, a: [{ b: 2 }, { b: 3 }] }, { _id: 3, a: { b: 3 } }, { _id: 4, a: 5 }, { _id: 5 }, { _id: 6, a: [{ b: 9 }, {}] }])]);
  index("unique and sparse", async (t) => [await t.createIndex({ a: 1 }, { unique: true, sparse: true }), await tries(t, [{ _id: 1 }, { _id: 2 }, { _id: 3, a: null }, { _id: 4, a: null }]), await t.indexes()]);
  index("unique and partial", async (t) => [await t.createIndex({ email: 1 }, { unique: true, partialFilterExpression: { live: true } }), await tries(t, [{ _id: 1, email: "a", live: true }, { _id: 2, email: "a", live: false }, { _id: 3, email: "a", live: true }, { _id: 4, email: "a" }]), await outcome(t.updateOne({ _id: 2 }, { $set: { live: true } })), await t.indexes()]);
  index("unique on data that is not", async (t) => {
    await t.insertMany([{ _id: 1, a: 1 }, { _id: 2, a: 1 }]);
    return [await outcome(t.createIndex({ a: 1 }, { unique: true })), (await t.indexes()).length];
  });
  index("an update into a value that is taken", async (t) => {
    await t.createIndex({ a: 1 }, { unique: true, name: "only" });
    await t.insertMany([{ _id: 1, a: 1 }, { _id: 2, a: 2 }, { _id: 3, a: 3 }]);
    return [await outcome(t.updateOne({ _id: 1 }, { $set: { a: 2 } })), await outcome(t.updateMany({}, { $inc: { a: 1 } })), await outcome(t.updateOne({ _id: 1 }, { $set: { a: 1 } })), await outcome(t.findOneAndUpdate({ _id: 1 }, { $set: { a: 3 } })), await outcome(t.updateOne({ a: 9 }, { $set: { a: 1 } }, { upsert: true })), await outcome(t.replaceOne({ _id: 1 }, { a: 3 })), await t.find().toArray()];
  });
  index("a value is free again after a delete", async (t) => {
    await t.createIndex({ a: 1 }, { unique: true });
    await t.insertOne({ _id: 1, a: 1 });
    await t.deleteOne({ _id: 1 });
    return tries(t, [{ _id: 2, a: 1 }, { _id: 3, a: 1 }]);
  });
  index("names, twice, and clashes", async (t) => [
    await t.createIndex({ a: 1 }), await t.createIndex({ a: 1 }), await outcome(t.createIndex({ a: 1 }, { unique: true })), await outcome(t.createIndex({ a: 1 }, { name: "other" })), await outcome(t.createIndex({ b: 1 }, { name: "a_1" })), await t.createIndex({ a: -1, "b.c": 1 }), await t.createIndex("d"), await t.createIndex([["e", 1], ["f", -1]]), await t.createIndexes([{ key: { g: 1 } }, { key: { h: 1 }, name: "H", expireAfterSeconds: 60 }]), await t.createIndex({ i: "hashed" }), await t.indexes(), await t.indexExists("H"),
  ]);
  index("specifications that are refused", async (t) => {
    const out = [];
    for (const [k, o] of [[{}, {}], [{ a: 0 }, {}], [{ a: "x" }, {}], [{ a: true }, {}], [{ a: 1, b: 1 }, { expireAfterSeconds: 1 }], [{ a: 1 }, { expireAfterSeconds: -1 }], [{ a: 1 }, { expireAfterSeconds: "x" }], [{ a: 1 }, { partialFilterExpression: { a: { $ne: 1 } } }], [{ a: 1 }, { partialFilterExpression: { a: { $exists: false } } }], [{ a: 1 }, { sparse: true, partialFilterExpression: { a: 1 } }], [{ "": 1 }, {}], [{ _id: 1 }, { unique: true }], [{ a: 1 }, { partialFilterExpression: 5 }], [{ _id: 1 }, {}], [{ a: "" }, {}]] as [Any, Any][]) out.push(await outcome(t.createIndex(k, o)));
    return out;
  });
  index("dropped", async (t) => {
    await t.createIndex({ a: 1 }, { unique: true });
    await t.createIndex({ b: 1 });
    return [await outcome(t.dropIndex("nope")), await outcome(t.dropIndex("_id_")), await t.dropIndex("a_1"), await tries(t, [{ _id: 1, a: 1 }, { _id: 2, a: 1 }]), await t.dropIndexes(), (await t.indexes()).length];
  });
  index("of a collection that is not there", (_t, db) => db.collection("none").indexes());
  index("a hint", async (t) => {
    await t.insertMany([{ _id: 1, a: 2 }, { _id: 2, a: 1 }]);
    await t.createIndex({ a: 1 });
    return [await t.find({}, { hint: "a_1" }).toArray(), await t.find({}, { hint: { a: 1 } }).toArray(), await outcome(t.find({}, { hint: { b: 1 } }).toArray()), await outcome(t.aggregate([{ $match: {} }], { hint: "x" }).toArray()), await t.find({ a: { $gt: 0 } }).toArray(), await t.find({ _id: { $in: [2, 1] } }).toArray()];
  });

  // ---- Collections
  c.steps("collections: made, listed, renamed, dropped", async (db) => {
    const out: Any[] = [];
    out.push(await outcome(db.createCollection("a").then(() => "made")), await outcome(db.createCollection("a").then(() => "again")), await outcome(db.createCollection("a", { validator: { x: 1 } }).then(() => "again")));
    out.push((await db.listCollections({ name: "a" }).toArray()).map((x: Any) => ({ name: x.name, type: x.type, options: x.options, idIndex: x.idIndex })));
    await db.collection("a").insertOne({ _id: 1 as Any });
    out.push(await outcome(db.collection("a").rename("b").then((x) => x.collectionName)), await outcome(db.collection("a").rename("c")), await outcome(db.collection("b").rename("people")), await db.collection("b").find().toArray());
    out.push(await db.dropCollection("b"), await outcome(db.dropCollection("b")), (await db.listCollections({}, { nameOnly: true }).toArray()).map((x) => x.name).sort());
    return out;
  });
  c.steps("an insert makes its collection, a read does not", async (db) => {
    await db.collection("r").find().toArray();
    const before = (await db.listCollections({ name: { $in: ["r", "w", "u"] } }).toArray()).length;
    await db.collection("u").updateOne({ a: 1 }, { $set: { a: 2 } });
    await db.collection("w").insertOne({ a: 1 });
    return [before, (await db.listCollections({ name: { $in: ["r", "w", "u"] } }).toArray()).map((x) => x.name)];
  });

  // ---- Validators
  const valid = (name: string, options: Any, docs: Any[], then?: (t: Any, db: Any) => Promise<Any>): void => c.steps(`validator: ${name}`, async (db) => {
    const made = await outcome(db.createCollection("v", options).then(() => "made"));
    if (made !== "made") return made;
    const t = db.collection("v");
    const out: Any[] = [];
    for (const d of docs) {
      try {
        await t.insertOne(d);
        out.push("ok");
      } catch (e) {
        const x = e as Any;
        out.push({ message: x.message, code: x.code, info: x.errInfo });
      }
    }
    if (then) out.push(await then(t, db));
    return out;
  });
  const schema = (s: Any): Any => ({ validator: { $jsonSchema: s } });
  const person = schema({ bsonType: "object", required: ["name", "age"], properties: { name: { bsonType: "string", description: "must be a string and is required" }, age: { bsonType: "int", minimum: 0, maximum: 120 }, email: { bsonType: "string", pattern: "^.+@.+$" }, tags: { bsonType: "array", items: { bsonType: "string" }, maxItems: 2, uniqueItems: true }, level: { enum: ["a", "b", null] }, address: { bsonType: "object", required: ["pin"], properties: { pin: { bsonType: "int" } }, additionalProperties: false } } });
  valid("a schema", person, [{ _id: 1, name: "A", age: 5 }, { _id: 2, name: "A" }, { _id: 3 }, { _id: 4, name: 5, age: 5 }, { _id: 5, name: "A", age: 5.5 }, { _id: 6, name: "A", age: -1 }, { _id: 7, name: "A", age: 121 }, { _id: 8, name: "A", age: 5, email: "x" }, { _id: 9, name: "A", age: 5, tags: ["a", 1] }, { _id: 10, name: "A", age: 5, tags: ["a", "b", "c"] }, { _id: 11, name: "A", age: 5, tags: ["a", "a"] }, { _id: 12, name: "A", age: 5, level: "z" }, { _id: 13, name: "A", age: 5, level: null }, { _id: 14, name: "A", age: 5, address: { pin: "x" } }, { _id: 15, name: "A", age: 5, address: { pin: 1, x: 1 } }, { _id: 16, name: "A", age: 5, address: {} }, { _id: 17, name: "A", age: 5, tags: "a" }, { _id: 18, name: 5, age: "x", email: 1 }], async (t) => [
    await outcome(t.updateOne({ _id: 1 }, { $set: { age: 200 } })), await outcome(t.updateOne({ _id: 1 }, { $set: { age: 20 } }).then((r: Any) => r.modifiedCount)), await outcome(t.updateOne({ _id: 99 }, { $set: { name: "A" } }, { upsert: true })), await outcome(t.findOneAndUpdate({ _id: 1 }, { $unset: { name: 1 } })), await outcome(t.replaceOne({ _id: 1 }, {})), await outcome(t.insertOne({ _id: 100 }, { bypassDocumentValidation: true }).then(() => "bypassed")), await outcome(t.insertMany([{ _id: 101, name: "A", age: 1 }, { _id: 102 }])), await t.countDocuments(),
  ]);
  for (const [name, s, vals] of [
    ["numbers", { properties: { v: { minimum: 3, exclusiveMaximum: true, maximum: 10, multipleOf: 2 } } }, [4, 2, 10, 5, "x"]], ["strings", { properties: { v: { minLength: 2, maxLength: 3, pattern: "a" } } }, ["ab", "a", "abcd", "xyz", 5]], ["types", { properties: { v: { type: "number" } } }, [1, 1.5, "1", null]], ["several types", { properties: { v: { bsonType: ["int", "null"] } } }, [1, 1.5, null, "a"]], ["date", { properties: { v: { bsonType: "date" } } }, [new Date(0), "2026-01-01"]], ["double", { properties: { v: { bsonType: "double" } } }, [5, 5.5]], ["number", { properties: { v: { bsonType: "number" } } }, [5, "5"]], ["decimal", { properties: { v: { bsonType: "decimal" } } }, [Decimal128.fromString("1.5"), 1.5]], ["objectId", { properties: { v: { bsonType: "objectId" } } }, [new ObjectId("000000000000000000000001"), "x"]], ["bool", { properties: { v: { bsonType: "bool" } } }, [true, 1]],
    ["list items", { properties: { v: { items: { minimum: 1 }, minItems: 1 } } }, [[1, 2], [0], [], "x"]], ["list items by place", { properties: { v: { items: [{ bsonType: "string" }, { bsonType: "int" }], additionalItems: false } } }, [["a", 1], [1], ["a", 1, 2]]], ["allOf", { properties: { v: { allOf: [{ minimum: 1 }, { maximum: 5 }] } } }, [3, 9]], ["anyOf", { properties: { v: { anyOf: [{ bsonType: "string" }, { minimum: 5 }] } } }, ["a", 9, 1]], ["oneOf", { properties: { v: { oneOf: [{ minimum: 1 }, { minimum: 5 }] } } }, [3, 9, 0]], ["not", { properties: { v: { not: { bsonType: "string" } } } }, [1, "a"]], ["no more fields", { properties: { _id: {}, v: {} }, additionalProperties: false }, [1]], ["more fields, of a kind", { properties: { _id: {} }, additionalProperties: { bsonType: "int" } }, [1, "a"]], ["by pattern", { patternProperties: { "^v": { bsonType: "int" } } }, [1, "a"]], ["counts of fields", { minProperties: 2, maxProperties: 2 }, [1]], ["depends", { dependencies: { v: ["w"] } }, [1]], ["enum", { properties: { v: { enum: [1, "a", { b: 1 }] } } }, [1, "a", { b: 1 }, 2]], ["uniqueItems", { properties: { v: { uniqueItems: true } } }, [[1, 2], [1, 1]]], ["title", { title: "t", description: "d", properties: { v: { title: "V", description: "a V", bsonType: "int" } } }, ["x"]], ["inside a list", { properties: { v: { bsonType: "array", items: { bsonType: "object", required: ["n"], properties: { n: { bsonType: "int" } } } } } }, [[{ n: 1 }], [{ n: "x" }], [{}], [1]]],
  ] as [string, Any, Any[]][]) valid(`schema, ${name}`, schema(s), vals.map((v, i) => ({ _id: i, v })));
  for (const s of [{ type: "integer" }, { bsonType: "nope" }, { foo: 1 }, { required: [] }, { required: "a" }, { minimum: "a" }, { properties: 5 }, { enum: [] }, { $ref: "x" }, { exclusiveMinimum: true }, { format: "email" }, { default: 1 }, { minLength: -1 }, { bsonType: "int", type: "number" }, { items: 5 }, { required: ["a", "a"] }]) valid(`a schema that is refused ${JSON.stringify(s)}`, schema(s), []);
  valid("with query operators", { validator: { age: { $gte: 18 }, $or: [{ phone: { $type: "string" } }, { email: { $regex: "@" } }] } }, [{ _id: 1, age: 20, phone: "1" }, { _id: 2, age: 10, phone: "1" }, { _id: 3, age: 20 }, { _id: 4 }]);
  valid("with $expr", { validator: { $expr: { $lt: ["$from", "$to"] } } }, [{ _id: 1, from: 1, to: 2 }, { _id: 2, from: 3, to: 2 }]);
  for (const f of [{ v: 1 }, { v: { $ne: 1 } }, { v: { $in: [1, 2] } }, { v: { $nin: [1, 2] } }, { v: { $exists: true } }, { v: { $exists: false } }, { v: { $type: "int" } }, { v: { $mod: [2, 0] } }, { v: { $size: 2 } }, { v: { $all: [1, 2] } }, { v: { $elemMatch: { $gt: 5 } } }, { v: { $elemMatch: { a: 1 } } }, { v: { $gt: 1, $lt: 5 } }, { v: { $not: { $gt: 1 } } }, { $or: [{ v: 7 }, { v: 8 }] }, { $nor: [{ v: 1 }, { w: 1 }] }, { $and: [{ v: 7 }, { w: 1 }] }, { v: /^a/ }, { "v.a": 1 }, { v: { $regex: "^a", $options: "i" } }, { v: null }, { v: { $not: /b/ } }, { $jsonSchema: { required: ["w"] }, v: 7 }, { v: { $lt: 5 }, w: { $gt: 1 } }, { v: { $eq: 7 } }, { v: { $not: { $gt: 1, $lt: 99 } } }]) {
    valid(`a filter ${JSON.stringify(f, (_k, x) => (x instanceof RegExp ? String(x) : x))}`, { validator: f }, [{ _id: 1, v: 1 }, { _id: 2 }, { _id: 3, v: [1, 9] }, { _id: 4, v: "b" }, { _id: 5, v: { a: 2 } }, { _id: 6, v: 9, w: 1 }]);
  }
  for (const s of [
    { required: ["z"], properties: { v: { bsonType: "string", enum: ["a"] }, w: { minimum: 5 } }, minProperties: 9 }, { properties: { v: { bsonType: "int", minimum: 5, multipleOf: 4, enum: [3], not: { maximum: 2 } } }, required: ["q"], additionalProperties: false }, { properties: { v: { allOf: [{ minimum: 9 }], maximum: 0, bsonType: "string" } }, title: "all" }, { properties: { v: { bsonType: "array", minItems: 3, uniqueItems: true, items: { bsonType: "string" } } }, maxProperties: 1 }, { required: ["b", "a"], dependencies: { v: { required: ["w"] } }, patternProperties: { v: { bsonType: "bool" } }, properties: { v: { bsonType: "string" } } },
  ] as Any[]) valid(`a schema with several faults ${JSON.stringify(s)}`, schema(s), [{ _id: 1, v: 1 }, { _id: 2, v: [1, 1], w: 1 }, { _id: 3 }]);
  valid("that only warns", { ...person, validationAction: "warn" }, [{ _id: 1 }]);
  valid("off", { ...person, validationLevel: "off" }, [{ _id: 1 }]);
  valid("moderate, on a document that was wrong before", { validator: { a: 1 }, validationLevel: "moderate" }, [{ _id: 1, a: 1 }, { _id: 2, a: 2 }], async (t, db) => {
    await t.insertOne({ _id: 3, a: 3 }, { bypassDocumentValidation: true });
    return [await outcome(t.updateOne({ _id: 3 }, { $set: { b: 1 } }).then(() => "ok")), await outcome(t.updateOne({ _id: 1 }, { $set: { a: 5 } })), await db.command({ collMod: "v", validator: { a: { $gt: 0 } }, validationLevel: "strict" }).then((r: Any) => r.ok), await outcome(t.updateOne({ _id: 3 }, { $set: { a: -1 } })), (await db.listCollections({ name: "v" }).toArray())[0].options];
  });
  valid("find with $jsonSchema", {}, [{ _id: 1, a: 1 }, { _id: 2, a: "x" }, { _id: 3 }], (t) => t.find({ $jsonSchema: { required: ["a"], properties: { a: { bsonType: "int" } } } }).toArray());

  // ---- Transactions
  const txn = (name: string, run: (client: Any, p: Any, db: Any) => Promise<Any>): void => c.steps(`transaction: ${name}`, (db, client) => run(client, db.collection("people"), db));
  txn("commits together", async (client, p) => {
    await client.withSession((s: Any) => s.withTransaction(async () => {
      await p.insertOne({ _id: 20 }, { session: s });
      await p.updateOne({ _id: 1 }, { $set: { n: 1 } }, { session: s });
    }));
    return p.find({ $or: [{ _id: 20 }, { n: 1 }] }, { projection: { n: 1 } }).sort({ _id: 1 }).toArray();
  });
  txn("is seen inside, and not outside, until it commits", async (client, p) => {
    const s = client.startSession();
    s.startTransaction();
    await p.insertOne({ _id: 21 }, { session: s });
    const during = [await p.countDocuments({}, { session: s }), await p.countDocuments()];
    await s.commitTransaction();
    await s.endSession();
    return [during, await p.countDocuments()];
  });
  txn("leaves nothing when it aborts", async (client, p) => {
    const s = client.startSession();
    s.startTransaction();
    await p.deleteMany({}, { session: s });
    const during = await p.countDocuments({}, { session: s });
    await s.abortTransaction();
    await s.endSession();
    return [during, await p.countDocuments()];
  });
  txn("two that write one document", async (client, p) => {
    const [a, b] = [client.startSession(), client.startSession()];
    a.startTransaction();
    b.startTransaction();
    await p.updateOne({ _id: 1 }, { $set: { n: "a" } }, { session: a });
    let failed: Any;
    try {
      await p.updateOne({ _id: 1 }, { $set: { n: "b" } }, { session: b });
    } catch (e) {
      failed = { code: (e as Any).code, codeName: (e as Any).codeName, again: (e as Any).hasErrorLabel("TransientTransactionError") };
    }
    await b.abortTransaction();
    await a.commitTransaction();
    await a.endSession();
    await b.endSession();
    return [failed, (await p.findOne({ _id: 1 })).n];
  });
  txn("reads its own picture", async (client, p) => {
    const s = client.startSession();
    s.startTransaction({ readConcern: { level: "snapshot" } });
    const first = await p.countDocuments({}, { session: s });
    await p.insertOne({ _id: 30 });
    const second = await p.countDocuments({}, { session: s });
    await s.commitTransaction();
    await s.endSession();
    return [first, second, await p.countDocuments()];
  });
  txn("a duplicate inside ends it", async (client, p) => {
    const s = client.startSession();
    s.startTransaction();
    const e = await outcome(p.insertOne({ _id: 1 }, { session: s }));
    const then = await outcome(p.insertOne({ _id: 40 }, { session: s }));
    await s.abortTransaction().catch(() => undefined);
    await s.endSession();
    return [e.code, then.code, await p.countDocuments({ _id: 40 })];
  });
  txn("money moves once, however many ask", async (client, _p, db) => {
    const t = db.collection("money");
    await t.insertMany([{ _id: "a", n: 100 }, { _id: "b", n: 0 }]);
    await Promise.all(Array.from({ length: 6 }, () => client.withSession((s: Any) => s.withTransaction(async () => {
      const a = await t.findOne({ _id: "a" }, { session: s });
      if (a.n < 30) return;
      await t.updateOne({ _id: "a" }, { $inc: { n: -30 } }, { session: s });
      await t.updateOne({ _id: "b" }, { $inc: { n: 30 } }, { session: s });
    }))));
    return t.find().sort({ _id: 1 }).toArray();
  });
  c.steps("one document changed by many at once", async (db) => {
    const p = db.collection("people");
    await Promise.all(Array.from({ length: 30 }, () => p.updateOne({ _id: 1 as Any }, { $inc: { n: 1 } })));
    const won = await Promise.all(Array.from({ length: 10 }, () => p.findOneAndUpdate({ _id: 2 as Any, taken: { $exists: false } }, { $set: { taken: true } })));
    return [(await p.findOne({ _id: 1 as Any }))?.["n"], won.filter(Boolean).length];
  });

  // ---- $out and $merge
  const out = (name: string, p: Any[], target: string): void => c.steps(`${name} ${JSON.stringify(p)}`, async (db) => ({ r: await outcome(db.collection("orders").aggregate(p).toArray()), after: await db.collection(target).find().sort({ _id: 1 }).toArray() }));
  // Sorted: `$group` gives its groups in another order at every start of the real server, and the first that fails ends a `$merge`.
  const sums = [{ $group: { _id: "$item", n: { $sum: "$qty" } } }, { $sort: { _id: 1 } }];
  out("out", [...sums, { $out: "sums" }], "sums");
  out("out over a collection", [...sums, { $out: "items" }], "items");
  c.steps("out to a database by name", async (db) => {
    await db.collection("orders").aggregate([...sums, { $out: { db: db.databaseName, coll: "sums" } }]).toArray();
    return db.collection("sums").find().sort({ _id: 1 }).toArray();
  });
  out("merge", [...sums, { $merge: "items" }], "items");
  out("merge into a new one", [...sums, { $merge: { into: "sums" } }], "sums");
  for (const [m, n] of [["replace", "insert"], ["keepExisting", "insert"], ["merge", "discard"], ["merge", "fail"], ["fail", "insert"], [[{ $set: { stock: { $add: ["$stock", "$$new.n"] } } }], "insert"], ["nope", "insert"], ["merge", "nope"], ["fail", "discard"]] as [Any, Any][]) out("merge", [...sums, { $merge: { into: "items", whenMatched: m, whenNotMatched: n } }], "items");
  out("merge on a field", [{ $sort: { _id: 1 } }, { $project: { _id: 0, item: 1 } }, { $merge: { into: "items", on: "item" } }], "items");
  out("out in the middle", [{ $out: "x" }, { $match: {} }], "x");
  out("out of a wrong kind", [{ $out: 5 }], "x");
  out("merge of a wrong kind", [{ $merge: 5 }], "x");
}
