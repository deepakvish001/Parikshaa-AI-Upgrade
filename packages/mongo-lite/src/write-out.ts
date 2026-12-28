import { type Collection, withId } from "./store.js";
import { MongoError, notHere } from "./errors.js";
import { bind, compile, type Env } from "./expr.js";
import { type Context, pipeline } from "./stages.js";
import { type Doc, isDoc, keyOf, own, put, same, show, typeName, type Val } from "./values.js";

// `$out` and `$merge`: a pipeline that ends in a collection.

const bad = (code: number, message: string): MongoError => new MongoError(code, message);

export interface Places {
  get(db: string, name: string): Collection | undefined;
  make(db: string, name: string): Collection;
}
type Write = (docs: Doc[], places: Places, vars: Env["vars"]) => void;

export function readOut(spec: Val, db: string): Write {
  if (isDoc(spec) && "timeseries" in spec) throw notHere("time series collections");
  if (typeof spec !== "string" && !isDoc(spec)) throw bad(16990, `$out only supports a string or object argument, but found ${typeName(spec)}`);
  if (isDoc(spec) && (typeof spec["db"] !== "string" || typeof spec["coll"] !== "string")) throw bad(16994, `If an object is passed to $out it must have exactly 2 fields: 'db' and 'coll'. Missing or invalid: ${show(spec)}`);
  const [to, name] = typeof spec === "string" ? [db, spec] : [spec["db"] as string, spec["coll"] as string];
  return (docs, places) => {
    const now = places.get(to, name);
    // All or nothing: what stood there stays until every document is in the new one.
    const next = places.make(to, name);
    const was = next.fork();
    try {
      for (const d of [...next.docs.values()]) next.remove(d);
      for (const d of docs) {
        const full = withId(d);
        next.admit(full, false);
        next.insert(full);
      }
    } catch (e) {
      for (const d of [...next.docs.values()]) next.remove(d);
      if (now) for (const d of was.docs.values()) next.insert(d);
      throw e;
    }
  };
}

const MATCHED = ["replace", "keepExisting", "merge", "fail", "pipeline"];
export function readMerge(spec: Val, ctx: Context): Write {
  if (typeof spec !== "string" && !isDoc(spec)) throw bad(14, `$merge requires a string or object argument, but found ${typeName(spec)}`);
  const s: Doc = typeof spec === "string" ? { into: spec } : spec;
  for (const k of Object.keys(s)) if (!["into", "on", "let", "whenMatched", "whenNotMatched"].includes(k)) throw bad(40415, `BSON field '$merge.${k}' is an unknown field.`);
  if (s["into"] === undefined) throw bad(40414, "BSON field '$merge.into' is missing but a required field");
  const [db, name] = isDoc(s["into"]) ? [s["into"]["db"] ?? ctx.db, s["into"]["coll"]] : [ctx.db, s["into"]];
  const matched = s["whenMatched"] ?? "merge";
  const missing = s["whenNotMatched"] ?? "insert";
  if (!Array.isArray(matched) && !MATCHED.includes(matched)) throw bad(2, `Enumeration value '${matched}' for field 'whenMatched' is not a valid value.`);
  if (!["insert", "discard", "fail"].includes(missing)) throw bad(2, `Enumeration value '${missing}' for field '$merge.whenNotMatched' is not a valid value.`);
  if ((matched === "fail" && missing !== "insert") || (matched === "keepExisting" && missing !== "insert")) throw bad(51181, `Combination of $merge modes 'whenMatched: ${matched}' and 'whenNotMatched: ${missing}' is not supported`);
  if (s["let"] !== undefined && !Array.isArray(matched)) throw bad(51199, "Cannot use 'let' variables with 'whenMatched: " + matched + "' mode");
  const on: string[] = s["on"] === undefined ? ["_id"] : Array.isArray(s["on"]) ? s["on"] : [s["on"]];
  const lets: Doc = s["let"] ?? { new: "$$ROOT" };
  const names = Object.keys(lets);
  const fs = names.map((k) => compile(lets[k], ctx.scope));
  const change = Array.isArray(matched) ? pipeline(matched, { ...ctx, scope: { ...ctx.scope, names: new Set([...ctx.scope.names, ...names, "new"]) } }) : undefined;
  return (docs, places, vars) => {
    const target = places.get(db, name);
    if (!(on.length === 1 && on[0] === "_id") && !target?.indexes.some((i) => i.unique && !i.partial && Object.keys(i.key).length === on.length && on.every((f) => f in i.key))) {
      throw bad(51183, "Cannot find index to verify that join fields will be unique");
    }
    let failed: MongoError | undefined;
    for (const d of docs) {
      const into = places.make(db, name);
      const key = on.map((f) => at(d, f));
      if (on[0] !== "_id" || on.length > 1) key.forEach((v) => {
        if (v === undefined || v === null || Array.isArray(v)) throw bad(51132, "$merge write error: 'on' field cannot be missing, null, undefined or an array");
      });
      const old = on.length === 1 && on[0] === "_id" ? (key[0] === undefined ? undefined : into.docs.get(keyOf(key[0]))) : [...into.docs.values()].find((x) => on.every((f, i) => same(at(x, f), key[i])));
      try {
        if (!old) {
          if (missing === "discard") continue;
          if (missing === "fail") throw bad(13113, "$merge could not find a matching document in the target collection for at least one document in the source collection");
          const full = withId(d);
          into.admit(full, false);
          into.insert(full);
          continue;
        }
        if (matched === "keepExisting") continue;
        if (matched === "fail") {
          const text = `{ ${on.map((f, i) => `${f}: ${show(key[i])}`).join(", ")} }`;
          const index = on.length === 1 && on[0] === "_id" ? into.indexes[0]! : into.indexes.find((i) => i.unique && on.every((f) => f in i.key))!;
          throw new MongoError(11000, `$merge with whenMatched: fail found an existing document with the same values for the 'on' fields :: caused by :: E11000 duplicate key error collection: ${into.ns} index: ${index.name} dup key: ${text}`, { keyPattern: index.key, keyValue: Object.fromEntries(on.map((f, i) => [f, key[i]])) });
        }
        let next: Doc;
        if (change) {
          let env: Env = { root: old, vars };
          env = bind(env, "new", d);
          fs.forEach((f, i) => (env = bind(env, names[i]!, f({ root: d, vars }))));
          next = change([old], env.vars)[0]!;
        } else if (matched === "replace") next = { ...d };
        else {
          next = { ...old };
          for (const k of Object.keys(d)) put(next, k, d[k]);
        }
        if (own(next, "_id") === undefined) next = { _id: old["_id"], ...next };
        if (!same(next["_id"], old["_id"])) throw bad(66, `$merge failed to update the matching document, did you attempt to modify the _id or the shard key? :: caused by :: Performing an update on the path '_id' would modify the immutable field '_id'`);
        into.free([old]);
        into.admit(next, false, old);
        into.replace(old, next);
      } catch (e) {
        if (!(e instanceof MongoError)) throw e;
        // The rest of the batch is still written, as on the real server.
        failed ??= e;
      }
    }
    if (failed) throw failed;
  };
}

function at(d: Val, path: string): Val {
  let v = d;
  for (const p of path.split(".")) v = isDoc(v) ? own(v, p) : undefined;
  return v;
}
