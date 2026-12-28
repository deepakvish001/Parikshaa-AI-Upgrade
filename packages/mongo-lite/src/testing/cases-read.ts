import { Binary, BSONRegExp, Decimal128, Long, ObjectId, Timestamp } from "mongodb";
import { oid } from "./data.js";
import type { Cases } from "./make.js";

export function reads(c: Cases): void {
  // ---- Filters: equality and what a value is
  const values = [5, 5.5, "5", null, true, false, [], {}, [1, 5, 9], { a: 1, b: 2 }, { b: 2, a: 1 }, [1, 2], [[1, 2], [3]], [null], new Date("2026-01-01T00:00:00Z"), oid(7), "abc", NaN, 0, "",
    new Binary(Buffer.from("hey"), 0), Decimal128.fromString("5"), Long.fromString("9007199254740993"), 9007199254740992, new Timestamp({ t: 100, i: 2 }), { a: 1 }, [[]], [{ a: 1 }, { a: 2, b: 3 }, 4]];
  for (const v of values) c.find("mixed", { v });
  for (const op of ["$gt", "$gte", "$lt", "$lte", "$ne"]) {
    for (const v of [5, "abc", null, true, [1, 5, 9], [], { a: 1, b: 2 }, new Date("2026-01-01T00:00:00Z"), NaN, oid(7), 0, Decimal128.fromString("5.5"), ""]) c.find("mixed", { v: { [op]: v } });
  }
  c.find("mixed",
    { v: { $eq: null } }, { v: { $in: [5, null] } }, { v: { $in: ["abc", /^A/] } }, { v: { $nin: [5, null, "abc"] } }, { v: { $in: [] } }, { v: { $nin: [] } }, { v: { $in: [[1, 5, 9]] } },
    { v: { $in: 5 } }, { v: { $nin: 5 } }, { v: { $in: [{ $gt: 1 }] } }, { v: { $exists: true } }, { v: { $exists: false } }, { v: { $exists: 0 } }, { v: { $exists: 1 } }, { v: { $exists: null } },
    { v: /b/ }, { v: /B/i }, { v: { $regex: "^a" } }, { v: { $regex: "^a", $options: "i" } }, { v: { $regex: /^a/i } }, { v: { $regex: /b/, $options: "i" } }, { v: { $regex: /b/i, $options: "m" } }, { v: { $regex: 5 } },
    { v: { $options: "i" } }, { v: { $regex: "(" } }, { v: { $regex: "a b", $options: "x" } }, { v: { $regex: "(?i)^AB" } }, { v: { $regex: "a", $options: "g" } }, { v: /ab+c/i }, { v: { $eq: new BSONRegExp("ab+c", "i") } }, { v: { $ne: /a/ } }, { v: { $gt: /a/ } },
    { v: { $not: { $gt: 5 } } }, { v: { $not: /b/ } }, { v: { $not: { $gt: 1, $lt: 6 } } }, { v: { $not: 5 } }, { v: { $not: {} } }, { v: { $not: { a: 1 } } }, { v: { $gt: 1, $lt: 6 } }, { v: { $not: { $regex: "b" } } }, { v: { $not: { $not: { $gt: 5 } } } },
    { v: { $size: 3 } }, { v: { $size: 0 } }, { v: { $size: 1 } }, { v: { $size: -1 } }, { v: { $size: 1.5 } }, { v: { $size: "3" } }, { v: { $size: 2 } },
    { v: { $all: [1, 5] } }, { v: { $all: [5] } }, { v: { $all: [] } }, { v: { $all: 5 } }, { v: { $all: [[1, 5, 9]] } }, { v: { $all: [null] } }, { v: { $all: [/a/, "abc"] } }, { v: { $all: [{ $gt: 1 }] } }, { v: { $all: [{ $elemMatch: { a: 1 } }, { $elemMatch: { b: 3 } }] } }, { v: { $all: [{ $elemMatch: { a: 1 } }, 5] } }, { v: { $all: [5, { $elemMatch: { a: 1 } }] } },
    { v: { $elemMatch: { $gt: 4, $lt: 6 } } }, { v: { $elemMatch: { a: 1 } } }, { v: { $elemMatch: { a: 2, b: 3 } } }, { v: { $elemMatch: { a: 1, b: 3 } } }, { v: { $elemMatch: {} } }, { v: { $elemMatch: 5 } }, { v: { $elemMatch: { $exists: true } } }, { v: { $elemMatch: { $elemMatch: { $gt: 1 } } } }, { v: { $elemMatch: { $ne: 5 } } }, { v: { $elemMatch: { $or: [{ a: 1 }, { b: 3 }] } } }, { v: { $elemMatch: { $eq: null } } }, { v: { $elemMatch: { 0: 1 } } }, { v: { $elemMatch: { $in: [1, 4] } } }, { v: { $elemMatch: { $size: 2 } } }, { v: { $not: { $elemMatch: { $gt: 4 } } } },
    { v: { $mod: [2, 1] } }, { v: { $mod: [5, 0] } }, { v: { $mod: [2] } }, { v: { $mod: [2, 1, 0] } }, { v: { $mod: [0, 1] } }, { v: { $mod: ["2", 1] } }, { v: { $mod: 2 } }, { v: { $mod: [2, -1] } }, { v: { $mod: [2.5, 1] } }, { v: { $mod: [] } }, { v: { $mod: [NaN, 1] } },
    { v: { $foo: 1 } }, { $foo: 1 }, { v: { $gt: 1, x: 1 } }, { v: { x: 1, $gt: 1 } }, { v: { $and: [{ $gt: 1 }] } }, { v: undefined }, { "v.": 1 }, { $and: [] }, { $or: 5 }, { $or: [5] }, { $nor: [] }, { $and: [{ v: 5 }, { _id: 1 }] }, { $or: [{ v: 5 }, { _id: 2 }] }, { $nor: [{ v: { $exists: true } }, { _id: 9 }] },
    { $or: [{ v: { $bad: 1 } }] }, { $comment: "why", v: 5 }, { v: { $comment: "why" } }, { v: { $eq: 5, $exists: true } }, {},
    { "v.0": 1 }, { "v.0": [1, 2] }, { "v.0.0": 1 }, { "v.1": 5 }, { "v.a": 1 }, { "v.a": null }, { "v.a": { $exists: false } }, { "v.a": { $exists: true } }, { "v.a.c": 3 }, { "v.a.2.c": 3 }, { "v.a": 2 }, { "v.b": { $ne: 3 } }, { "v.a": [1, 2, { c: 3 }] }, { "v.0": { $exists: true } }, { "v.0.a": 1 }, { "v.0": null }, { "v.5": null }, { "v.a": { $gt: 1 } }, { "v.a": { $in: [2, null] } }, { "v.0": { $size: 2 } }, { "v.0": { $type: "array" } }, { "v.a": { $size: 3 } }, { "v.a.b": null }, { "v.a.b.c": { $exists: false } }, { "v.a.0": 1 },
    { v: { $bitsAllSet: 5 } }, { v: { $bitsAnySet: [0, 1] } }, { v: { $bitsAllClear: [1] } }, { v: { $bitsAnyClear: 5 } }, { v: { $bitsAllSet: -1 } }, { v: { $bitsAllSet: "x" } }, { v: { $bitsAnySet: [-1] } }, { v: { $bitsAllSet: 1.5 } },
  );
  for (const t of ["double", "string", "object", "array", "binData", "objectId", "bool", "date", "null", "regex", "int", "timestamp", "long", "decimal", "minKey", "maxKey", "number", "nope", 1, 2, 16, 99, -1, ["int", "string"], [], true, "undefined"]) c.find("mixed", { v: { $type: t } });

  c.find("people",
    { "scores.v": { $gt: 80 } }, { "scores.s": "math", "scores.v": 91 }, { scores: { $elemMatch: { s: "math", v: { $gte: 80 } } } }, { scores: { $elemMatch: { s: "sci", v: { $gt: 90 } } } }, { "scores.v": { $gt: 60, $lt: 70 } }, { scores: { $size: 3 } }, { "scores.1.v": 70 }, { "scores.v": null }, { "scores.v": { $exists: false } }, { "scores.v": { $ne: 91 } }, { "scores.v": { $nin: [45, 80] } },
    { tags: "a" }, { tags: ["a", "b"] }, { tags: ["b", "a"] }, { tags: { $all: ["a", "b"] } }, { tags: { $in: ["c"] } }, { tags: { $ne: "a" } }, { tags: { $nin: ["a", "c"] } }, { tags: { $size: 1 } }, { "tags.0": "b" }, { "tags.0.1": "b" }, { "address.area": null }, { "address.area": { $exists: true } }, { address: null }, { address: { pin: 110001 } }, { address: { area: "Kothrud", pin: 411001 } }, { address: { $exists: false } },
    { name: { $gt: "D" } }, { name: { $regex: "^[A-C]" } }, { age: { $gte: 25, $lte: 31 } }, { age: { $not: { $gte: 30 } } }, { $or: [{ age: { $lt: 26 } }, { city: "Pune" }], active: { $ne: true } }, { $and: [{ $or: [{ city: "Pune" }, { city: "Delhi" }] }, { $nor: [{ active: false }] }] },
    { $expr: { $gt: ["$age", 30] } }, { $expr: { $eq: ["$city", "Pune"] } }, { $expr: { $and: [{ $isArray: "$tags" }, { $gte: [{ $size: { $cond: [{ $isArray: "$tags" }, "$tags", []] } }, 2] }] } }, { $expr: "$active" }, { $expr: { $lt: ["$nope", -5] } }, { $expr: { $eq: ["$nope", "$nor"] } }, { $nor: [{ $jsonSchema: { required: ["name", "age"], properties: { age: { bsonType: "int" } } } }] }, { $expr: { $foo: 1 } }, { $expr: { $gt: ["$age"] } }, { $expr: { $size: "$tags" } }, { age: { $expr: 1 } },
    { _id: { $in: [5, 1, 3] } }, { _id: { $gt: 2, $lt: 5 } }, { _id: "1" }, { _id: 1.0 }, { _id: { $ne: 1 } }, { _id: null }, { _id: Long.fromNumber(2) }, { _id: Decimal128.fromString("3") }, { _id: 3, name: "x" },
    { $where: "this.age > 30" }, { $text: { $search: "x" } }, { address: { $near: [1, 2] } },
  );
  c.findWith("people", {},
    { sort: { age: 1, _id: 1 } }, { sort: { age: -1, _id: 1 } }, { sort: { city: 1, age: -1 } }, { sort: { "address.pin": -1, _id: 1 } }, { sort: { tags: 1, _id: 1 } }, { sort: { tags: -1, _id: 1 } }, { sort: { "scores.v": 1, _id: 1 } }, { sort: { "scores.s": 1, "scores.v": -1, _id: 1 } }, { sort: { "scores.v": -1, "scores.s": 1, _id: 1 } }, { sort: { "scores.v": -1, _id: 1 } }, { sort: { name: 1 }, skip: 2, limit: 2 }, { skip: 4 }, { limit: 0 }, { limit: -2 }, { skip: -1 }, { sort: { name: 2 } }, { sort: { name: "x" } }, { sort: { name: "asc" } }, { sort: [["city", "desc"], ["name", 1]] }, { sort: { name: 1 }, limit: 100 }, { sort: {} }, { sort: { active: 1, _id: 1 } }, { sort: { "scores.0.v": 1, _id: 1 } }, { sort: { missing: 1, _id: -1 } }, { sort: { $natural: -1 } }, { sort: { $bad: 1 } }, { sort: { "": 1 } }, { sort: { name: 0 } },
    { sort: { name: 1 }, collation: { locale: "en" } }, { sort: { name: 1 }, collation: { locale: "en", strength: 2 } }, { sort: { name: 1 }, collation: { locale: "nope" } }, { sort: { name: 1 }, collation: { strength: 2 } }, { hint: { age: 1 } }, { hint: "nope" }, { hint: { _id: 1 } }, { batchSize: 1 }, { limit: 3, batchSize: 2 }, { sort: { name: { $meta: "textScore" } } },
  );
  c.findWith("mixed", {}, { sort: { v: 1, _id: 1 } }, { sort: { v: -1, _id: 1 } }, { sort: { "v.a": 1, _id: -1 } }, { sort: { "v.0": 1, _id: 1 } }, { sort: { "v.0": -1, _id: 1 } });
  c.findWith("people", { city: "delhi" }, { collation: { locale: "en", strength: 2 } }, { collation: { locale: "en", strength: 1 } }, { collation: { locale: "simple" } }, { collation: { locale: "en" } });
  c.findWith("people", { city: { $in: ["DELHI", "pune"] } }, { collation: { locale: "en", strength: 2 } });
  c.findWith("people", { name: { $gt: "dev" } }, { collation: { locale: "en", strength: 2 } });
  c.findWith("people", { $expr: { $eq: ["$name", "$$who"] } }, { let: { who: "Dev" } }, {}, { let: { Who: 1 } }, { let: 5 as never });

  // ---- Projections
  c.project("people",
    { name: 1 }, { name: 1, _id: 0 }, { name: 0 }, { _id: 0 }, { _id: 1 }, { name: 1, age: 0 }, { name: 0, age: 1 }, { "address.pin": 1 }, { "address.pin": 0 }, { address: { pin: 1 } }, { "scores.v": 1 }, { "scores.v": 0 }, { tags: { $slice: 1 } }, { tags: { $slice: -1 } }, { tags: { $slice: [1, 1] }, name: 1 }, { tags: { $slice: [-2, 1] } }, { tags: { $slice: "x" } }, { tags: { $slice: [1, 0] } }, { tags: { $slice: 1 }, name: 0 }, { tags: { $slice: 1 }, _id: 0 },
    { scores: { $elemMatch: { v: { $gt: 60 } } } }, { scores: { $elemMatch: { s: "math" } }, name: 1 }, { scores: { $elemMatch: { s: "math" } }, name: 0 }, { tags: { $elemMatch: { $eq: "b" } } }, { "scores.v": { $elemMatch: { $gt: 1 } } },
    { up: { $toUpper: "$name" } }, { name: "$city" }, { name: 1, n: { $size: { $ifNull: ["$scores", []] } } }, { name: "text" }, { name: { $literal: 1 } }, { name: true, age: true }, { name: false }, { name: 1, "name.x": 1 }, { "a.b": 1, a: 1 }, { name: "" }, { name: null }, { name: [] }, { name: {} }, { "": 1 }, { "a.": 1 }, { ".a": 1 }, { $a: 1 }, { "address.x": "$name" }, { "scores.x": "$name", name: 1 }, { "address.pin": 1, "address.area": 1 }, { address: { pin: 1, x: "$name" } }, { name: 0, x: "$city" }, { x: "$city", name: 0 }, { name: 1, x: { $foo: 1 } }, { x: "$nope" }, { x: ["$name", "$nope"] }, { name: 2.5 }, { age: 1, name: 1, _id: 1 }, { _id: 0, name: 0 }, { _id: 1, name: 0 }, { x: { $meta: "nope" } }, { x: { $slice: ["$tags", 1] } },
  );
  for (const [f, p] of [[{ tags: "b" }, { "tags.$": 1 }], [{ "scores.v": { $gt: 60 } }, { "scores.$": 1 }], [{ scores: { $elemMatch: { v: 91 } } }, { "scores.$": 1, name: 1 }], [{ tags: { $in: ["c", "b"] } }, { "tags.$": 1 }], [{}, { "tags.$": 1 }], [{ tags: "b" }, { "tags.$": 0 }], [{ tags: "b" }, { "tags.$": 1, "scores.$": 1 }], [{ name: "Asha" }, { "tags.$": 1 }]] as const) {
    c.findWith("people", f, { projection: p });
  }

  // ---- distinct, count
  for (const [k, q] of [["city", {}], ["tags", {}], ["scores.v", {}], ["address.area", {}], ["age", { city: "Pune" }], ["nope", {}], ["scores.0.v", {}], ["tags.0", {}], ["v", {}]] as const) {
    c.add(`people distinct ${k} ${JSON.stringify(q)}`, (db) => db.collection(k === "v" ? "mixed" : "people").distinct(k, q), { anyOrder: true });
  }
  c.add("people distinct in one case", (db) => db.collection("people").distinct("city", {}, { collation: { locale: "en", strength: 2 } }), { anyOrder: true });
  c.add("count all, some, with skip and limit", async (db) => {
    const p = db.collection("people");
    return [await p.countDocuments(), await p.countDocuments({ city: "Pune" }), await p.countDocuments({}, { skip: 2 }), await p.countDocuments({}, { limit: 3 }), await p.estimatedDocumentCount(), await db.collection("none").countDocuments(), await db.collection("none").estimatedDocumentCount()];
  });
  c.add("a collection that is not there reads as empty", async (db) => [await db.collection("none").find().toArray(), await db.collection("none").findOne(), await db.collection("none").distinct("a"), await db.collection("none").aggregate([{ $count: "n" }]).toArray()]);
  c.add("findOne by a string that is an id's text", (db) => db.collection("mixed").findOne({ v: String(oid(7)) }));
  c.add("findOne by an id", (db) => db.collection("mixed").findOne({ v: new ObjectId(String(oid(7))) }));
  c.add("an unknown command", (db) => db.command({ fooBar: 1 }));
  c.add("an unknown option of find", (db) => db.command({ find: "people", filtre: {} }));
  c.add("a filter that is a list", (db) => db.command({ find: "people", filter: [] }));
  c.add("an unknown option of aggregate", (db) => db.command({ aggregate: "people", pipeline: [], cursor: {}, foo: 1 }));
  c.add("aggregate without a cursor", (db) => db.command({ aggregate: "people", pipeline: [] }));
  c.add("getMore of a cursor that is not there", (db) => db.command({ getMore: Long.fromNumber(12345), collection: "people" }));
  c.add("a bad collection name", (db) => db.command({ find: "a$b".slice(1), filter: {} }));
  c.add("an empty collection name", (db) => db.command({ find: "", filter: {} }));
}
