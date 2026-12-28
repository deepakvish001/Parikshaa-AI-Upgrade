import { EJSON } from "bson";
import type { Engine } from "./commands.js";
import { type Doc, isDoc, take } from "./values.js";

/**
 * Fills a database. The seed is EJSON: each collection's name, with its documents, or with
 * `{docs, indexes: [{key, unique, …}], validator}`.
 */
export async function loadSeed(engine: Engine, db: string, seed: string | Doc): Promise<void> {
  const all = take(typeof seed === "string" ? EJSON.parse(seed) : EJSON.deserialize(seed)) as Doc;
  if (!isDoc(all)) throw new Error("a seed is an object: each collection's name, with its documents");
  const run = async (what: string, cmd: Doc): Promise<void> => {
    const r = await engine.run({ ...cmd, $db: db });
    const e = r["ok"] ? r["writeErrors"]?.[0] : r;
    if (e) throw new Error(`the seed's ${what} was refused: ${e["errmsg"]}`);
  };
  for (const name of Object.keys(all)) {
    const v = all[name];
    const spec: Doc = Array.isArray(v) ? { docs: v } : v;
    if (!isDoc(spec) || (spec["docs"] !== undefined && !Array.isArray(spec["docs"]))) throw new Error(`the seed's "${name}" is neither a list of documents nor {docs, indexes, validator}`);
    for (const k of Object.keys(spec)) if (!["docs", "indexes", "validator"].includes(k)) throw new Error(`the seed's "${name}" has an unknown field "${k}"`);
    await run(`collection "${name}"`, { create: name, ...(spec["validator"] ? { validator: spec["validator"] } : {}) });
    if (spec["indexes"]?.length) await run(`indexes of "${name}"`, { createIndexes: name, indexes: spec["indexes"] });
    if (spec["docs"]?.length) await run(`documents of "${name}"`, { insert: name, documents: spec["docs"] });
  }
}
