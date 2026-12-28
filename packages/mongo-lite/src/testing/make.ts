import { BSON, type Db } from "mongodb";
import type { Case } from "./run.js";

// Short ways to write a compared operation. Its name is the operation itself, so a failure says what was asked.

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Any = any;
const { EJSON } = BSON;
const show = (...a: Any[]): string => a.filter((x) => x !== undefined).map((x) => (typeof x === "string" ? x : x instanceof RegExp ? String(x) : EJSON.stringify(x, (_k, v) => (v instanceof RegExp ? String(v) : v)))).join(" ");

export class Cases {
  readonly all: Case[] = [];
  private readonly names = new Set<string>();
  add(name: string, run: Case["run"], how: { writes?: boolean; anyOrder?: boolean } = {}): void {
    // Two values may read alike (1 and 1.0): the second is told apart.
    if (this.names.has(name)) name = `${name} (another)`;
    if (this.names.has(name)) throw new Error(`the same operation twice: ${name}`);
    this.names.add(name);
    this.all.push({ name, run, writes: how.writes === true, anyOrder: how.anyOrder === true });
  }

  find(coll: string, ...filters: Any[]): void {
    for (const f of filters) this.add(show(coll, "find", f), (db) => db.collection(coll).find(f).toArray());
  }
  findWith(coll: string, filter: Any, ...options: Any[]): void {
    for (const o of options) this.add(show(coll, "find", filter, o), (db) => db.collection(coll).find(filter, o).toArray());
  }
  project(coll: string, ...projections: Any[]): void {
    for (const p of projections) this.add(show(coll, "projection", p), (db) => db.collection(coll).find({}, { projection: p }).toArray());
  }
  agg(coll: string, ...pipelines: Any[][]): void {
    for (const p of pipelines) this.add(show(coll, "aggregate", p), (db) => db.collection(coll).aggregate(p).toArray());
  }
  aggAny(coll: string, ...pipelines: Any[][]): void {
    for (const p of pipelines) this.add(show(coll, "aggregate", p), (db) => db.collection(coll).aggregate(p).toArray(), { anyOrder: true });
  }
  /** An expression on nothing: what it is worth, or its error. */
  expr(...expressions: Any[]): void {
    for (const e of expressions) this.add(show("expression", e), async (db) => (await db.aggregate([{ $documents: [{ x: 1 }] }, { $project: { _id: 0, v: e } }]).toArray())[0]);
  }
  /** An expression on every document of a collection. */
  exprOn(coll: string, ...expressions: Any[]): void {
    for (const e of expressions) this.add(show(coll, "expression", e), (db) => db.collection(coll).aggregate([{ $project: { v: e } }]).toArray());
  }
  private async after(db: Db, coll: string, r: Any): Promise<Any> {
    return { r, after: await db.collection(coll).find().sort({ _id: 1 }).toArray() };
  }
  update(coll: string, filter: Any, ...updates: Any[]): void {
    for (const u of updates) this.updateWith(coll, filter, u, {});
  }
  updateWith(coll: string, filter: Any, u: Any, o: Any, many = false): void {
    this.add(show(coll, many ? "updateMany" : "updateOne", filter, u, Object.keys(o).length ? o : undefined), async (db) => {
      const c = db.collection(coll);
      const { modifiedCount, matchedCount, upsertedCount, upsertedId } = many ? await c.updateMany(filter, u, o) : await c.updateOne(filter, u, o);
      return this.after(db, coll, { modifiedCount, matchedCount, upsertedCount, upsertedId });
    }, { writes: true });
  }
  updateMany(coll: string, filter: Any, ...updates: Any[]): void {
    for (const u of updates) this.updateWith(coll, filter, u, {}, true);
  }
  /** The same update on a document made for it. */
  updateDoc(doc: Any, ...updates: Any[]): void {
    for (const u of updates) {
      this.add(show("update of", doc, "with", u), async (db) => {
        const c = db.collection("one");
        await c.insertOne({ _id: 1, ...doc });
        const r = await c.updateOne({ _id: 1 as Any }, u);
        return { n: r.modifiedCount, after: await c.findOne() };
      }, { writes: true });
    }
  }
  /** Several steps, told by hand. */
  steps(name: string, run: Case["run"], anyOrder = false): void {
    this.add(name, run, { writes: true, anyOrder });
  }
}

/** What an operation gives, or its error, so that the steps after it still run. */
export async function outcome(p: Promise<Any>): Promise<Any> {
  try {
    return await p;
  } catch (e) {
    const x = e as Any;
    return { failed: x.message, code: x.code };
  }
}
