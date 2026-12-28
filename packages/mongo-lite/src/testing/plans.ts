import { MongoClient } from "mongodb";
import { start } from "../server.js";
import { Maker } from "./fuzz.js";

// Random questions of indexes of three fields, on a real server and on ours: the plan, the order of the documents, and how many
// keys and documents `explain` says were looked at.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const INDEXES: Record<string, 1 | -1>[] = [{ a: 1, b: 1, c: 1 }, { a: 1, b: -1, c: 1 }, { a: -1, b: 1, c: -1 }];

export async function plans(url: string, seed: number, rounds: number): Promise<{ asked: number; differences: string[] }> {
  const m = new Maker(seed);
  const ours = await start();
  const clients = await Promise.all([url, ours.url].map((u) => new MongoClient(u).connect()));
  const tables = clients.map((c) => c.db(`plans_${seed}`).collection<Any>("t"));
  const docs = Array.from({ length: 300 }, (_, i) => ({ _id: i, a: m.int(6), b: m.int(8), c: m.int(12) }));
  const ask = (n: number): Any => m.one<() => Any>([() => m.int(n), () => ({ $in: m.some(3, () => m.int(n)) }), () => ({ $gt: m.int(n) }), () => ({ $lte: m.int(n) }), () => ({ $gte: m.int(n), $lt: m.int(n) }), () => ({ $ne: m.int(n) })])();
  const differences: string[] = [];
  let asked = 0;
  try {
    for (const t of tables) await t.insertMany(docs);
    for (const index of INDEXES) {
      for (const t of tables) await t.createIndex(index);
      for (let i = 0; i < rounds; i++) {
        const side = (): Any => ({ a: ask(6), ...(m.chance(0.5) ? { b: ask(8) } : {}), ...(m.chance(0.5) ? { c: ask(12) } : {}) });
        const either = m.chance(0.25);
        const filter: Any = either ? { $or: [side(), side()] } : side();
        const way = m.one([1, -1]);
        const options: Any = { ...(m.chance(0.25) ? { limit: 1 + m.int(6) } : {}), ...(m.chance(0.25) ? { sort: { a: way * index["a"]!, b: way * index["b"]!, c: way * index["c"]! } } : {}) };
        const [real, mine] = await Promise.all(tables.map(async (t) => {
          if (either) {
            // Which side comes first is the server's own affair: held are the documents, and their order if it is asked for.
            const all = (await t.find(filter, { ...(options.sort ? { sort: { ...options.sort, _id: 1 }, limit: options.limit ?? 0 } : {}) }).toArray()).map((d) => d._id as number);
            return JSON.stringify(options.sort ? all : all.sort((x, y) => x - y));
          }
          const e: Any = await t.find(filter, options).explain("executionStats");
          const stages = (p: Any): string => (p ? `${p.stage} ${p.inputStages ? `(${p.inputStages.map(stages).join(", ")})` : stages(p.inputStage)}` : "");
          return JSON.stringify([stages(e.queryPlanner.winningPlan), e.executionStats.totalKeysExamined, e.executionStats.totalDocsExamined, (await t.find(filter, options).toArray()).map((d) => d._id)]);
        }));
        asked++;
        if (real !== mine) differences.push(JSON.stringify({ index, filter, options, real, mine }).slice(0, 1200));
      }
      for (const t of tables) await t.dropIndexes();
    }
  } finally {
    await clients[0]!.db(`plans_${seed}`).dropDatabase();
    await Promise.all(clients.map((c) => c.close()));
    await ours.close();
  }
  return { asked, differences };
}
