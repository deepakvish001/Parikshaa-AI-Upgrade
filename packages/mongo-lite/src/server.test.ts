import { execFile, spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { MongoClient, ObjectId } from "mongodb";
import { afterEach, describe, expect, it } from "vitest";
import { control } from "./control.js";
import { type MongoLite, start } from "./server.js";

const open: { close(): Promise<void> }[] = [];
afterEach(async () => {
  for (const x of open.splice(0).reverse()) await x.close();
});
async function connect(seed?: object): Promise<{ s: MongoLite; c: MongoClient }> {
  const s = await start({ seed });
  open.push(s);
  const c = await MongoClient.connect(s.url);
  open.push(c);
  return { s, c };
}
const MAIN = fileURLToPath(new URL("../dist/main.js", import.meta.url));

describe("the server", () => {
  it("talks to the official driver, and starts from an EJSON seed", async () => {
    const { c } = await connect({
      orders: { docs: [{ _id: { $oid: "65a000000000000000000001" }, at: { $date: "2026-01-02T00:00:00Z" }, n: 1 }], indexes: [{ key: { n: 1 }, unique: true }] },
      users: [{ _id: 1 }, { _id: 2 }],
    });
    const orders = c.db().collection("orders");
    const one = await orders.findOne({ _id: new ObjectId("65a000000000000000000001") });
    expect(one?.["at"]).toEqual(new Date("2026-01-02T00:00:00Z"));
    await expect(orders.insertOne({ n: 1 })).rejects.toMatchObject({ code: 11000, keyPattern: { n: 1 }, keyValue: { n: 1 } });
    expect(await c.db().collection("users").countDocuments()).toBe(2);
  });

  it("hands out long results a batch at a time", async () => {
    const { c } = await connect();
    const all = c.db().collection<{ _id: number }>("all");
    await all.insertMany(Array.from({ length: 1000 }, (_, i) => ({ _id: i })));
    expect((await all.find().batchSize(7).toArray()).length).toBe(1000);
    const cursor = all.find().batchSize(2);
    expect(await cursor.next()).toEqual({ _id: 0 });
    await cursor.close();
  });

  it("names what it does not have, and never answers quietly", async () => {
    const { c } = await connect({ places: [{ _id: 1 }] });
    const places = c.db().collection("places");
    await expect(places.find({ $text: { $search: "x" } }).toArray()).rejects.toThrow(/does not have text search/);
    await expect(places.createIndex({ at: "2dsphere" })).rejects.toThrow(/does not have location indexes/);
    await expect(c.db().command({ mapReduce: "places" })).rejects.toThrow(/does not have mapReduce/);
  });

  it("refuses a seed it cannot load", async () => {
    await expect(start({ seed: { a: [{ _id: 1 }, { _id: 1 }] } })).rejects.toThrow(/documents of "a" was refused: E11000/);
    await expect(start({ seed: { a: { doc: [] } } })).rejects.toThrow(/unknown field "doc"/);
  });

  it("takes away what is past its time (TTL), and nothing else", async () => {
    const { s, c } = await connect();
    const t = c.db().collection<{ _id: number; at?: unknown }>("t");
    await t.createIndex({ at: 1 }, { expireAfterSeconds: 60 });
    const now = Date.parse("2026-01-01T00:10:00Z");
    await t.insertMany([{ _id: 1, at: new Date(now - 61_000) }, { _id: 2, at: new Date(now - 59_000) }, { _id: 3 }, { _id: 4, at: "long ago" }, { _id: 5, at: [new Date(now), new Date(0)] }]);
    expect(s.engine.expire(new Date(now))).toBe(2);
    expect((await t.find().toArray()).map((d) => d._id)).toEqual([2, 3, 4]);
  });

  it("makes a write outside wait for the transaction that holds the document", async () => {
    const { c } = await connect({ t: [{ _id: 1, n: 0 }] });
    const t = c.db().collection<{ _id: number; n: number }>("t");
    const s = c.startSession();
    s.startTransaction();
    await t.updateOne({ _id: 1 }, { $inc: { n: 1 } }, { session: s });
    let done = false;
    const outside = t.updateMany({}, { $inc: { n: 10 } }).then(() => (done = true));
    await new Promise((r) => setTimeout(r, 50));
    expect(done).toBe(false);
    await s.commitTransaction();
    await outside;
    await s.endSession();
    expect(await t.findOne()).toEqual({ _id: 1, n: 11 });
  });

  it("keeps a name like __proto__ or constructor as a field like any other", async () => {
    const { c } = await connect({ t: [{ _id: 1 }] });
    const t = c.db().collection("t");
    await t.updateOne({}, { $set: { "__proto__.x": 1, constructor: 2 } });
    expect(await t.countDocuments({ "__proto__.x": 1, constructor: 2 })).toBe(1);
    expect(await t.countDocuments({ toString: { $exists: true } })).toBe(0);
    expect(({} as Record<string, unknown>)["x"]).toBeUndefined();
  });

  it("drops a client that talks nonsense and serves the next one", async () => {
    const { s, c } = await connect({ a: [{ _id: 1 }] });
    const { connect: dial } = await import("node:net");
    await new Promise<void>((done) => {
      const x = dial(s.port, "127.0.0.1", () => x.write(Buffer.alloc(64, 0xff)));
      x.on("close", () => done());
      x.on("error", () => undefined);
    });
    expect(await c.db().collection("a").countDocuments()).toBe(1);
  });
});

describe("the command line", () => {
  it("starts, says where it is, and answers a judge on its standard input", async () => {
    const file = join(mkdtempSync(join(tmpdir(), "mongo-lite-")), "seed.json");
    writeFileSync(file, JSON.stringify({ orders: [{ _id: 1, n: 2 }] }));
    const p = spawn(process.execPath, [MAIN, "--port", "0", "--db", "shop", "--seed", file, "--control"], { stdio: ["pipe", "pipe", "inherit"] });
    const lines = createInterface({ input: p.stdout })[Symbol.asyncIterator]();
    const read = async (): Promise<Record<string, unknown>> => JSON.parse((await lines.next()).value as string) as Record<string, unknown>;
    const ready = await read();
    expect(ready).toMatchObject({ ready: true });
    const c = await MongoClient.connect(ready["url"] as string);
    await c.db().collection("orders").insertOne({ n: 3 });
    await c.close();
    p.stdin.write(`${JSON.stringify({ $db: "shop", count: "orders", query: { n: { $gt: 2 } } })}\n`);
    expect(await read()).toEqual({ n: 1, ok: 1 });
    p.stdin.write("nonsense\n");
    expect(await read()).toMatchObject({ ok: 0 });
    p.stdin.end();
    expect(await new Promise((done) => p.on("exit", done))).toBe(0);
  });

  it("gives a judge outside the sandbox the documents, by the pipe", async () => {
    const run = (...args: string[]) => spawn(process.execPath, [MAIN, "--port", "0", "--control", "--db", "app", ...args], { stdio: "pipe" });
    const file = join(mkdtempSync(join(tmpdir(), "mongo-lite-")), "seed.json");
    writeFileSync(file, JSON.stringify({ orders: [{ _id: { $oid: "65a000000000000000000001" }, n: 2 }] }));
    const child = run("--seed", file);
    const db = await control(child, "app");
    expect(await Promise.all([db.find("orders", { _id: { $oid: "65a000000000000000000001" } }), db.find("orders", { n: 3 })])).toEqual([[{ _id: { $oid: "65a000000000000000000001" }, n: 2 }], []]);
    await expect(db.find("orders", { n: { $what: 1 } })).rejects.toThrow("unknown operator: $what");
    const gone = new Promise((done) => child.once("close", done));
    child.kill();
    await gone;
    await expect(db.find("orders")).rejects.toThrow("stopped");
    writeFileSync(file, "{");
    await expect(control(run("--seed", file))).rejects.toThrow(/^mongo-lite: /);
  });

  it("gives a judge no answer over 4 MB, and goes on", async () => {
    const child = spawn(process.execPath, [MAIN, "--port", "0", "--control", "--db", "app"], { stdio: "pipe" });
    const db = await control(child, "app");
    for (let i = 0; i < 5; i++) await db.command({ insert: "a", documents: [{ i, text: "x".repeat(1_000_000) }] });
    await expect(db.find("a")).rejects.toThrow("the answer is over 4 MB");
    expect(await db.find("a", { i: { $lt: 3 } })).toHaveLength(3);
    expect(await db.command({ count: "a" })).toMatchObject({ n: 5 });
    child.kill();
  });

  it("fails with words when the seed is wrong", async () => {
    const file = join(mkdtempSync(join(tmpdir(), "mongo-lite-")), "seed.json");
    writeFileSync(file, "[1]");
    const err = await new Promise<string>((done) => execFile(process.execPath, [MAIN, "--port", "0", "--seed", file], (_e, _o, stderr) => done(stderr)));
    expect(err).toMatch(/^mongo-lite: a seed is an object/);
  });
});
