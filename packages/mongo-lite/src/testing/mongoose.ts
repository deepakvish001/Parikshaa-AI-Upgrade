import mongoose, { type Mongoose, Schema } from "mongoose";

// What a learner does with mongoose, on any server: the same steps on the real one and on ours, compared by mongoose.test.ts.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;

async function tried(f: () => Promise<Any>): Promise<Any> {
  try {
    const v = await f();
    return JSON.parse(JSON.stringify(v ?? null));
  } catch (e) {
    const x = e as Any;
    return { failed: x.name, code: x.code, message: String(x.message), keyValue: x.keyValue, errors: x.errors && Object.fromEntries(Object.entries(x.errors).map(([k, v]: Any) => [k, v.kind])) };
  }
}

const mask = (v: Any): Any => JSON.parse(JSON.stringify(v).replace(/(\\?)"(?!0{16})[0-9a-f]{24}\\?"/g, '$1"id$1"').replace(/"20\d\d-\d\d-\d\dT[\d:.]+Z"/g, '"date"').replace(/mgs\w*\./g, "db."));

export async function runMongoose(url: string): Promise<Record<string, Any>> {
  const m: Mongoose = new mongoose.Mongoose();
  await m.connect(url, { dbName: `mgs${Math.random().toString(36).slice(2, 8)}` });
  const out: Record<string, Any> = {};
  const step = async (name: string, f: () => Promise<Any>): Promise<void> => {
    out[name] = mask(await tried(f));
  };
  try {
    const userSchema = new Schema({
      name: { type: String, required: true, trim: true, minlength: 2 }, email: { type: String, unique: true, lowercase: true, required: true }, age: { type: Number, min: 0, max: 120 }, role: { type: String, enum: ["user", "admin"], default: "user" },
      tags: [String], address: { city: String, pin: Number }, orders: [{ type: Schema.Types.ObjectId, ref: "Order" }], meta: Schema.Types.Mixed, scores: { type: Map, of: Number }, price: Schema.Types.Decimal128, big: Schema.Types.BigInt,
    }, { timestamps: true, toJSON: { virtuals: true } });
    userSchema.virtual("label").get(function () { return `${this.name} <${this.email}>`; });
    userSchema.methods["greet"] = function () { return `Namaste ${this["name"] as string}`; };
    userSchema.statics["adults"] = function () { return this.find({ age: { $gte: 18 } }).sort({ age: 1 }); };
    const hooks: string[] = [];
    userSchema.pre("save", function () { hooks.push(`save ${String(this.name)}`); });
    userSchema.post("findOneAndUpdate", () => { hooks.push("updated"); });
    userSchema.index({ role: 1, age: -1 });
    const orderSchema = new Schema({ user: { type: Schema.Types.ObjectId, ref: "User" }, items: [{ sku: String, qty: { type: Number, min: 1 }, price: Number }], status: { type: String, default: "new" }, total: Number, at: Date });
    const User: Any = m.model("User", userSchema);
    const Order: Any = m.model("Order", orderSchema);

    await step("init makes the indexes", async () => { await User.init(); return (await User.collection.indexes()).map((i: Any) => [i.name, i.unique ?? false]); });
    await step("create", () => User.create({ name: " Asha ", email: "Asha@X.in", age: 31, tags: ["a", "b"], address: { city: "Pune", pin: 411001 }, scores: { maths: 80 }, price: "12.50", big: 9007199254740993n }).then((u: Any) => { const j = u.toJSON({ virtuals: true }); return { ...j, big: String(j.big), price: String(j.price), greet: u.greet() }; }));
    await step("create many", () => User.create([{ name: "Bilal", email: "b@x.in", age: 25 }, { name: "Chitra", email: "c@x.in", age: 16, role: "admin" }]).then((x: Any) => x.length));
    await step("not valid: required", () => User.create({ email: "z@x.in" }));
    await step("not valid: enum, min, length", () => User.create({ name: "x", email: "y@x.in", role: "boss", age: -1 }));
    await step("not a number", () => User.create({ name: "xx", email: "y@x.in", age: "many" }));
    await step("duplicate", () => User.create({ name: "Again", email: "ASHA@x.in" }));
    await step("find", () => User.find({ age: { $gte: 18 } }).sort("-age").select("name age -_id").lean());
    await step("find, chained", () => User.find().where("age").gte(18).lt(30).select("name").lean());
    await step("static", () => User.adults().then((r: Any) => r.map((u: Any) => u.name)));
    await step("findOne", () => User.findOne({ email: "asha@x.in" }).then((u: Any) => [u.name, u.scores.get("maths"), u.address.city, String(u.price), String(u.big), u.label]));
    await step("findById of a wrong id", () => User.findById("nope"));
    await step("findById of nobody", () => User.findById("65a000000000000000000001"));
    await step("orFail", () => User.findOne({ name: "Nobody" }).orFail());
    await step("save changes", async () => { const u = await User.findOne({ name: "Asha" }); u.age = 32; u.tags.push("c"); u.address.city = "Mumbai"; u.scores.set("art", 70); u.meta = { deep: { a: 1 } }; await u.save(); const v = await User.findOne({ name: "Asha" }).lean(); return [v.age, v.tags, v.address, v.scores, v.meta, v.__v]; });
    await step("save of what did not change", async () => { const u = await User.findOne({ name: "Asha" }); await u.save(); return u.isModified(); });
    await step("a list changed in several ways", async () => { const u = await User.findOne({ name: "Asha" }); u.tags.pull("a"); u.tags.addToSet("z"); await u.save(); u.tags.splice(0, 1); await u.save(); return (await User.findOne({ name: "Asha" }).lean()).tags; });
    await step("two who save the same list", async () => { const [a, b] = [await User.findOne({ name: "Asha" }), await User.findOne({ name: "Asha" })]; a.tags = ["one"]; await a.save(); b.tags.set(0, "two"); await b.save(); return "saved"; });
    await step("updateOne", () => User.updateOne({ name: "Bilal" }, { $inc: { age: 1 }, $push: { tags: "x" } }).then((r: Any) => [r.matchedCount, r.modifiedCount]));
    await step("update without operators", () => User.updateOne({ name: "Bilal" }, { role: "admin" }).then((r: Any) => r.modifiedCount));
    await step("update, validated", () => User.updateOne({ name: "Bilal" }, { age: 500 }, { runValidators: true }));
    await step("findOneAndUpdate", () => User.findOneAndUpdate({ name: "Bilal" }, { $set: { "address.city": "Delhi" } }, { returnDocument: "after" }).then((u: Any) => [u.address.city, u.age, u.role]));
    await step("upsert with defaults", () => User.findOneAndUpdate({ email: "new@x.in" }, { $set: { name: "New" } }, { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }).then((u: Any) => [u.name, u.email, u.role, Boolean(u.createdAt)]));
    await step("updateMany", () => User.updateMany({ age: { $lt: 100 } }, { $set: { "meta.seen": true } }).then((r: Any) => r.modifiedCount));
    await step("orders", async () => { const u = await User.findOne({ name: "Asha" }); const o = await Order.create([{ user: u._id, items: [{ sku: "chai", qty: 2, price: 10 }, { sku: "dosa", qty: 1, price: 60.5 }], total: 80.5, at: new Date("2026-01-05T00:00:00Z") }, { user: u._id, items: [{ sku: "chai", qty: 1, price: 10 }], total: 10, status: "paid", at: new Date("2026-02-05T00:00:00Z") }]); u.orders = o.map((x: Any) => x._id); await u.save(); return o.length; });
    await step("populate", () => User.findOne({ name: "Asha" }).populate({ path: "orders", select: "total status", options: { sort: { total: 1 } } }).then((u: Any) => u.orders.map((o: Any) => [o.total, o.status])));
    await step("populate the other way", () => Order.find().sort("total").populate("user", "name").lean().then((r: Any) => r.map((o: Any) => [o.total, o.user.name])));
    await step("subdocuments", async () => { const o = await Order.findOne({ total: 80.5 }); o.items.id(o.items[0]._id).qty = 5; o.items.push({ sku: "vada", qty: 1, price: 15 }); o.items[1].deleteOne(); await o.save(); return (await Order.findById(o._id).lean()).items.map((i: Any) => [i.sku, i.qty]); });
    await step("a subdocument that is not valid", async () => { const o = await Order.findOne({ total: 80.5 }); o.items[0].qty = 0; await o.save(); });
    await step("positional", () => Order.updateOne({ "items.sku": "vada" }, { $set: { "items.$.qty": 9 } }).then((r: Any) => r.modifiedCount));
    await step("array filters", () => Order.findOneAndUpdate({ total: 80.5 }, { $inc: { "items.$[i].qty": 1 } }, { arrayFilters: [{ "i.sku": "chai" }], returnDocument: "after" }).lean().then((o: Any) => o.items.map((i: Any) => i.qty)));
    await step("aggregate", () => Order.aggregate([{ $unwind: "$items" }, { $group: { _id: "$items.sku", n: { $sum: "$items.qty" }, money: { $sum: { $multiply: ["$items.qty", "$items.price"] } } } }, { $sort: { _id: 1 } }]));
    await step("aggregate, chained, with a join", () => User.aggregate().match({ name: "Asha" }).lookup({ from: "orders", localField: "_id", foreignField: "user", as: "o" }).project({ _id: 0, name: 1, n: { $size: "$o" }, sum: { $sum: "$o.total" } }));
    await step("count, distinct, exists", async () => [await User.countDocuments({ role: "admin" }), await User.estimatedDocumentCount(), (await User.distinct("role")).sort(), Boolean(await User.exists({ name: "Asha" })), await User.exists({ name: "No" })]);
    await step("cursor", async () => { const names: string[] = []; for await (const u of User.find().sort("name").cursor({ batchSize: 1 })) names.push(u.name); return names; });
    await step("bulkWrite", () => User.bulkWrite([{ insertOne: { document: { name: "Dev", email: "d@x.in" } } }, { updateOne: { filter: { name: "Dev" }, update: { $set: { age: 40 } } } }, { deleteOne: { filter: { name: "New" } } }]).then((r: Any) => [r.insertedCount, r.modifiedCount, r.deletedCount]));
    await step("insertMany, one of them wrong", () => User.insertMany([{ name: "Eshan", email: "e@x.in" }, { name: "Eshan", email: "e@x.in" }, { name: "Farah", email: "f@x.in" }], { ordered: false }));
    await step("who is there", () => User.find().sort("name").select("name -_id").lean());
    await step("a transaction", async () => { await m.connection.transaction(async (s) => { await User.create([{ name: "Gita", email: "g@x.in" }], { session: s }); await User.updateOne({ name: "Dev" }, { $inc: { age: 1 } }, { session: s }); }); return [await User.countDocuments({ name: "Gita" }), (await User.findOne({ name: "Dev" })).age]; });
    await step("a transaction that fails", async () => { await m.connection.transaction(async (s) => { await User.create([{ name: "Hari", email: "h@x.in" }], { session: s }); throw new Error("stop"); }).catch(() => undefined); return User.countDocuments({ name: "Hari" }); });
    await step("deleteOne of a document, findOneAndDelete, deleteMany", async () => { const u = await User.findOne({ name: "Dev" }); await u.deleteOne(); const d = await User.findOneAndDelete({ name: "Gita" }); return [d.name, (await User.deleteMany({ name: "Farah" })).deletedCount, await User.countDocuments()]; });
    await step("replaceOne and overwrite", async () => { await User.replaceOne({ name: "Eshan" }, { name: "Eshan", email: "e2@x.in" }); const u = await User.findOne({ name: "Eshan" }).lean(); return [u.email, u.role, u.tags]; });
    await step("optimistic concurrency", async () => { const T: Any = m.model("Tick", new Schema({ n: Number }, { optimisticConcurrency: true })); const t = await T.create({ n: 1 }); const [a, b] = [await T.findById(t._id), await T.findById(t._id)]; a.n = 2; await a.save(); b.n = 3; await b.save(); });
    await step("discriminators", async () => { const E: Any = m.model("Event", new Schema({ at: Number }, { discriminatorKey: "kind" })); const C: Any = E.discriminator("Click", new Schema({ url: String })); await C.create({ at: 1, url: "/a" }); await E.create({ at: 2 }); return [(await C.find().lean()).length, (await E.find().sort("at").lean()).map((e: Any) => e.kind ?? null)]; });
    await step("strict drops what the schema lacks", async () => { const u = await User.create({ name: "Isha", email: "i@x.in", extra: 1 }); return (await User.findById(u._id).lean()).extra; });
    await step("collation", () => User.find({ name: "asha" }).collation({ locale: "en", strength: 2 }).select("name -_id").lean());
    await step("a sort, a limit and a skip", () => User.find().sort({ role: 1, name: -1 }).skip(1).limit(2).select("name -_id").lean());
    await step("explain", () => User.find({ email: "asha@x.in" }).explain("queryPlanner").then((e: Any) => JSON.stringify(e.queryPlanner.winningPlan).includes("IXSCAN") || JSON.stringify(e.queryPlanner.winningPlan).includes("EXPRESS")));
    await step("syncIndexes", async () => { await User.collection.createIndex({ extra: 1 }); return User.syncIndexes(); });
    await step("a validator made by hand", async () => { await m.connection.createCollection("strict", { validator: { $jsonSchema: { required: ["a"] } } }); return m.connection.collection("strict").insertOne({ b: 1 }); });
    await step("hooks", async () => hooks);
    await m.connection.dropDatabase();
  } finally {
    await m.disconnect();
  }
  return out;
}
