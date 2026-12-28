import { type Collated, compareWith } from "./collation.js";
import { MongoError, notHere } from "./errors.js";
import {
  at, bind, checkFieldPath, compile, type Env, extreme, type Fn, mergeObjects, readN, readPercentile, type Scope, scopeWith, sorter, takeN, userName,
} from "./expr.js";
import { type MatchOptions, parse } from "./match.js";
import { deviation, numberOf, percentiles, Sum } from "./numbers.js";
import { stable } from "./plan.js";
import { parseAddFields, parseProjection, type Project } from "./project.js";
import { compare, type Doc, isDecimal, isDoc, isNumber, keyOf, ObjectId, own, put, same, show, typeName, type Val } from "./values.js";
import { densify, fill } from "./fill.js";
import { windowFields } from "./window.js";
import { type Places, readMerge, readOut } from "./write-out.js";

// The aggregation pipeline: each stage is read once and turns a list of documents into the next.

export interface Context {
  db: string;
  scope: Scope;
  collated: Collated | undefined;
  /** The documents of another collection of the same database. */
  read: (collection: string) => Doc[];
  /** Where `$out` and `$merge` write. */
  places: Places;
  /** The variables around this pipeline: `let` of a `$lookup`, or of the command. */
  vars: Env["vars"];
}
export type Stage = (docs: Doc[], vars: Env["vars"]) => Doc[];

const bad = (code: number, message: string): MongoError => new MongoError(code, message);
const env = (root: Val, vars: Env["vars"]): Env => ({ root, vars });

export function matchOptions(ctx: { scope: Scope; collated: Collated | undefined }, vars: () => Env["vars"]): MatchOptions {
  return {
    collate: ctx.collated?.compare,
    expr: (e) => {
      const f = compile(e, ctx.scope);
      return (d) => f(env(d, vars()));
    },
  };
}

/** Whether a filter or a sort uses one of these fields, or may use any. */
function touches(v: Val, roots: (root: string) => boolean): boolean {
  if (typeof v === "string") return v.startsWith("$") && (v.startsWith("$$") || roots(v.slice(1).split(".")[0]!));
  if (Array.isArray(v)) return v.some((x) => touches(x, roots));
  return isDoc(v) && Object.keys(v).some((k) => k === "$jsonSchema" || k === "$meta" || k === "$text" || (!k.startsWith("$") && !/^\d+$/.test(k) && roots(k.split(".")[0]!)) || touches(v[k], roots));
}

const kept = (v: Val): boolean => v === true || (isNumber(v) && Number(v) !== 0);

/** The fields a stage gives new values or takes away; `undefined` when a filter cannot pass it at all. */
function changes(stage: Doc): ((root: string) => boolean) | undefined {
  const [name, spec] = Object.entries(stage)[0]!;
  const among = (paths: string[]): ((root: string) => boolean) => {
    const roots = new Set(paths.map((p) => p.split(".")[0]!));
    return (r) => roots.has(r);
  };
  if (name === "$sort") return () => false;
  if (name === "$lookup" && isDoc(spec) && typeof spec["as"] === "string") return among([spec["as"]]);
  if ((name === "$set" || name === "$addFields") && isDoc(spec)) return among(Object.keys(spec));
  if (name === "$unset") return among([spec].flat().filter((x) => typeof x === "string"));
  if (name === "$unwind") {
    const path = typeof spec === "string" ? spec : isDoc(spec) ? spec["path"] : undefined;
    const index = isDoc(spec) ? spec["includeArrayIndex"] : undefined;
    return typeof path === "string" ? among([path.slice(1), ...(typeof index === "string" ? [index] : [])]) : undefined;
  }
  if (name === "$project" && isDoc(spec)) {
    const fields = Object.keys(spec);
    if (fields.some((f) => f !== "_id" && !kept(spec[f]) && !(spec[f] === false || isNumber(spec[f])))) {
      return (r) => !(r === "_id" ? spec["_id"] === undefined || kept(spec["_id"]) : kept(spec[r]));
    }
    if (fields.some((f) => f !== "_id" && kept(spec[f]))) return (r) => !(r === "_id" ? spec["_id"] === undefined || kept(spec["_id"]) : kept(spec[r]));
    return among(fields.filter((f) => !kept(spec[f])));
  }
  return undefined;
}

/** The conditions of a filter that all must hold, one by one. */
const conditions = (filter: Doc): Doc[] =>
  Object.keys(filter).flatMap((k) => (k === "$and" && Array.isArray(filter[k]) && filter[k].every(isDoc) ? filter[k].flatMap(conditions) : [{ [k]: filter[k] }]));
const allOf = (list: Doc[]): Doc => {
  const names = list.flatMap((c) => Object.keys(c));
  return new Set(names).size === names.length ? Object.assign({}, ...list) : { $and: list };
};

/** As the server does before it begins: matches side by side are one, a sort is undone by the next, and what can goes to the front. */
export function joined(stages: Doc[]): Doc[] {
  const out: Doc[] = [];
  for (const s of stages) {
    const last = out.at(-1);
    const before = (moved: Doc, ...rest: Doc[]): void => {
      const front = joined([...out.slice(0, -1), moved]);
      out.splice(0, out.length, ...front, last!, ...rest);
    };
    if (!last) out.push(s);
    else if (isDoc(s["$match"]) && !("$match" in last)) {
      const by = changes(last);
      const all = by ? conditions(s["$match"]) : [];
      const free = all.filter((c) => !touches(c, by!));
      if (!free.length) out.push(s);
      else before({ $match: allOf(free) }, ...(free.length < all.length ? [{ $match: allOf(all.filter((c) => !free.includes(c))) }] : []));
    } else if ("$lookup" in last && ("$limit" in s || "$skip" in s || (isDoc(s["$sort"]) && !touches(s["$sort"], changes(last) ?? (() => true))))) before(s);
    else if (("$limit" in s || "$skip" in s) && ["$set", "$addFields", "$unset", "$project"].some((n) => n in last)) before(s);
    else if ("$match" in s && "$match" in last) out[out.length - 1] = { $match: { $and: [last["$match"], s["$match"]] } };
    else if ("$sort" in s && "$sort" in last) out[out.length - 1] = s;
    else out.push(s);
  }
  return out;
}

function read(stages: Val[], ctx: Context, inside?: string): Stage[] {
  return stages.map((s, i): Stage => {
    if (!isDoc(s)) throw bad(14, "Each element of the 'pipeline' array must be an object");
    const names = Object.keys(s);
    if (names.length !== 1) throw bad(40323, "A pipeline stage specification object must contain exactly one field.");
    const name = names[0]!;
    const make = Object.hasOwn(STAGES, name) ? STAGES[name] : undefined;
    if (!make) throw NOT_HERE[name] ? notHere(NOT_HERE[name]) : bad(40324, `Unrecognized pipeline stage name: '${name}'`);
    if (name === "$out" || name === "$merge") {
      if (inside === "$facet") throw bad(40600, `${name} is not allowed to be used within a $facet stage`);
      if (inside) throw bad(51047, `${name} is not allowed within a ${inside}`);
      if (i !== stages.length - 1) throw bad(40601, `${name} can only be the final stage in the pipeline`);
    }
    if (inside === "$facet" && ["$facet", "$geoNear", "$indexStats", "$collStats", "$documents"].includes(name)) throw bad(40600, `${name} is not allowed to be used within a $facet stage`);
    if (name === "$documents" && i > 0) throw bad(40602, "$documents is only valid as the first stage in a pipeline");
    return make(s[name], ctx, name);
  });
}

export function pipeline(given: Val, ctx: Context, inside?: string): Stage {
  if (!Array.isArray(given)) throw bad(14, "'pipeline' option must be specified as an array");
  read(given, ctx, inside);
  // Read twice: once as it is written, for its faults, and once as it is run.
  const failures = ctx.scope.failures?.length;
  const stages = joined(given);
  const all = read(stages, ctx, inside);
  if (failures !== undefined) ctx.scope.failures!.length = failures;
  // A limit or a skip goes before the stages that only change each document: what is cut off is never looked at.
  const names = stages.map((s: Doc) => Object.keys(s)[0]!);
  for (let i = 1; i < all.length; i++) {
    for (let k = i; k > 0 && (names[k] === "$limit" || names[k] === "$skip") && ONE_TO_ONE.has(names[k - 1]!); k--) {
      [all[k - 1], all[k]] = [all[k]!, all[k - 1]!];
      [names[k - 1], names[k]] = [names[k]!, names[k - 1]!];
    }
  }
  return (docs, vars) => {
    let now = docs;
    for (const s of all) now = s(now, vars);
    return now;
  };
}

const ONE_TO_ONE = new Set(["$project", "$addFields", "$set", "$unset", "$replaceRoot", "$replaceWith"]);
const NOT_HERE: Record<string, string> = {
  $geoNear: "location queries ($geoNear)", $search: "Atlas Search ($search)", $searchMeta: "Atlas Search ($searchMeta)", $vectorSearch: "vector search ($vectorSearch)",
  $changeStream: "change streams (watch)", $collStats: "$collStats", $indexStats: "$indexStats", $currentOp: "$currentOp", $listSessions: "$listSessions",
  $planCacheStats: "$planCacheStats", $rankFusion: "$rankFusion", $scoreFusion: "$scoreFusion", $score: "$score",
};

/** Refuses a list with a stage that is none. */
export function checkStages(list: Val[]): void {
  for (const s of list) {
    const name = isDoc(s) ? Object.keys(s)[0] : undefined;
    if (name !== undefined && !Object.hasOwn(STAGES, name) && !NOT_HERE[name]) throw bad(40324, `Unrecognized pipeline stage name: '${name}'`);
  }
}

type Make = (spec: Val, ctx: Context, name: string) => Stage;
const each = (f: (d: Doc, e: Env) => Val): Stage => (docs, vars) => docs.map((d) => f(d, env(d, vars)));

function whole(name: string, v: Val): number {
  if (!isNumber(v)) throw name === "$limit" ? bad(5107201, `invalid argument to $limit stage: Expected a number in: $limit: ${show(v)}`) : bad(5107200, `invalid argument to $skip stage: Expected a number in: $skip: ${show(v)}`);
  const n = numberOf(v);
  const code = name === "$limit" ? 5107201 : 5107200;
  if (!Number.isInteger(n)) throw bad(code, `invalid argument to ${name} stage: Expected an integer: ${name}: ${show(v)}`);
  if (n < 0) throw bad(code, `invalid argument to ${name} stage: Expected a non-negative number in: ${name}: ${show(v)}`);
  return n;
}

export function readSort(spec: Val, stage = true): Doc {
  if (!isDoc(spec)) throw bad(15973, "the $sort key specification must be an object");
  const keys = Object.keys(spec);
  if (stage && !keys.length) throw bad(15976, "$sort stage must have at least one sort key");
  if (keys.length > 32) throw bad(13103, "too many compound keys");
  for (const k of keys) {
    const v = spec[k];
    if (isDoc(v)) {
      if ("$meta" in v) throw notHere("sorting by $meta");
      throw bad(17312, `$meta is the only expression supported by $sort right now`);
    }
    if (!isNumber(v)) throw bad(15974, `Illegal key in $sort specification: ${k}: ${show(v)}`);
    if (numberOf(v) !== 1 && numberOf(v) !== -1) throw bad(15975, "$sort key ordering must be 1 (for ascending) or -1 (for descending)");
    checkFieldPath(k);
  }
  return spec;
}

export function sortDocs(docs: Doc[], spec: Doc, collated?: Collated): Doc[] {
  return stable(docs, spec, collated);
}

const STAGES: Record<string, Make> = {
  $match(spec, ctx) {
    if (!isDoc(spec)) throw bad(15959, "the match filter must be an expression in an object");
    let now: Env["vars"];
    const m = parse(spec, matchOptions(ctx, () => now));
    return (docs, vars) => {
      now = vars;
      return docs.filter((d) => m(d));
    };
  },
  $project(spec, ctx) {
    if (!isDoc(spec)) throw bad(15969, "$project specification must be an object");
    let p;
    try {
      p = parseProjection(spec, { scope: ctx.scope });
    } catch (e) {
      if (e instanceof MongoError && e.code !== 238 && !e.message.startsWith("Invalid $project")) throw new MongoError(e.code, `Invalid $project :: caused by :: ${e.message}`);
      throw e;
    }
    return each((d, e) => p(d, undefined, e));
  },
  $addFields(spec, ctx, name) {
    let p;
    try {
      p = parseAddFields(spec, ctx.scope, name);
    } catch (e) {
      if (e instanceof MongoError && e.code !== 238 && !e.message.startsWith("Invalid ") && isDoc(spec)) throw new MongoError(e.code, `Invalid ${name} :: caused by :: ${e.message}`);
      throw e;
    }
    return each((d, e) => p(d, undefined, e));
  },
  $unset(spec, ctx) {
    const list = Array.isArray(spec) ? spec : [spec];
    if (!Array.isArray(spec) && typeof spec !== "string") throw bad(31002, "$unset specification must be a string or an array");
    if (!list.length) throw bad(31119, "$unset specification must be a string or an array with at least one field");
    if (list.some((x) => typeof x !== "string")) throw bad(31120, "$unset specification must be a string or an array containing only string values");
    let p: Project;
    try {
      p = parseProjection(Object.fromEntries(list.map((x) => [x, 0])), { scope: ctx.scope });
    } catch (e) {
      throw e instanceof MongoError ? bad(e.code, `Invalid $unset :: caused by :: ${e.message}`) : e;
    }
    return each((d) => p(d));
  },
  $limit(spec, _ctx, name) {
    const n = whole(name, spec);
    if (n === 0) throw bad(15958, "the limit must be positive");
    return (docs) => docs.slice(0, n);
  },
  $skip(spec, _ctx, name) {
    const n = whole(name, spec);
    return (docs) => docs.slice(n);
  },
  $sort(spec, ctx) {
    const by = readSort(spec);
    return (docs) => sortDocs(docs, by, ctx.collated);
  },
  $count(spec) {
    if (typeof spec !== "string") throw bad(40156, `the count field must be a non-empty string`);
    if (spec === "") throw bad(40157, "the count field must be a non-empty string");
    if (spec.startsWith("$")) throw bad(40158, "the count field cannot be a $-prefixed path");
    if (spec.includes(".")) throw bad(40160, "the count field cannot contain '.'");
    return (docs) => (docs.length ? [{ [spec]: docs.length }] : []);
  },
  $unwind(spec) {
    let path = spec;
    let index: string | undefined;
    let keep = false;
    if (isDoc(spec)) {
      path = spec["path"];
      for (const k of Object.keys(spec)) {
        const v = spec[k];
        if (k === "path") {
          if (typeof v !== "string") throw bad(28808, `expected a string as the path for $unwind stage, got ${typeName(v)}`);
        } else if (k === "preserveNullAndEmptyArrays") {
          if (typeof v !== "boolean") throw bad(28809, `expected a boolean for the preserveNullAndEmptyArrays option to $unwind stage, got ${typeName(v)}`);
          keep = v;
        } else if (k === "includeArrayIndex") {
          if (typeof v !== "string" || v === "") throw bad(28810, `expected a non-empty string for the includeArrayIndex  option to $unwind stage, got ${typeName(v)}`);
          if (v.startsWith("$")) throw bad(28822, `includeArrayIndex option to $unwind stage should not be prefixed with a '$': ${v}`);
          index = v;
        } else throw bad(28811, `unrecognized option to $unwind stage: ${k}`);
      }
      if (path === undefined) throw bad(28812, "no path specified to $unwind stage");
    } else if (typeof spec !== "string") throw bad(15981, `expected either a string or an object as specification for $unwind stage, got ${typeName(spec)}`);
    if (!path.startsWith("$")) throw bad(28818, `path option to $unwind stage should be prefixed with a '$': ${path}`);
    const parts = checkFieldPath(path.slice(1));
    const indexPath = index === undefined ? undefined : checkFieldPath(index);
    const get = (d: Val): Val => {
      let v = d;
      for (const p of parts) v = isDoc(v) ? own(v, p) : undefined;
      return v;
    };
    return (docs) => {
      const out: Doc[] = [];
      const emit = (d: Doc, i: number | null): void => {
        out.push(indexPath ? setAt(d, indexPath, i) : d);
      };
      for (const d of docs) {
        const v = get(d);
        if (Array.isArray(v)) {
          if (!v.length && keep) emit(unsetAt(d, parts), null);
          v.forEach((x, i) => emit(setAt(d, parts, x), i));
        } else if (v === undefined || v === null) {
          if (keep) emit(d, null);
        } else emit(d, null);
      }
      return out;
    };
  },
  $replaceRoot(spec, ctx, name) {
    let of = spec;
    if (name === "$replaceRoot") {
      if (!isDoc(spec)) throw bad(40229, `expected an object as specification for $replaceRoot stage, got ${typeName(spec)}`);
      for (const k of Object.keys(spec)) if (k !== "newRoot") throw bad(40415, `BSON field '$replaceRoot.${k}' is an unknown field.`);
      if (!Object.hasOwn(spec, "newRoot")) throw bad(40414, "BSON field '$replaceRoot.newRoot' is missing but a required field");
      of = spec["newRoot"];
    }
    const f = compile(of, ctx.scope);
    return each((d, e) => {
      const v = f(e);
      if (!isDoc(v)) {
        throw bad(40228, `'${name === "$replaceRoot" ? "newRoot' expression " : "replacement document' "} must evaluate to an object, but resulting value was: ${show(v)}. Type of resulting value: '${typeName(v)}'. Input document: ${used(of, d)}`);
      }
      return v;
    });
  },
  $sample(spec) {
    if (!isDoc(spec)) throw bad(28745, "the $sample stage specification must be an object");
    for (const k of Object.keys(spec)) if (k !== "size") throw bad(28748, `unrecognized option to $sample: ${k}`);
    if (!Object.hasOwn(spec, "size")) throw bad(28749, "$sample stage must specify a size");
    if (!isNumber(spec["size"])) throw bad(28746, "size argument to $sample must be a number");
    const n = Math.trunc(numberOf(spec["size"]));
    if (n <= 0) throw bad(28747, "size argument to $sample must be a positive integer");
    return (docs) => {
      const all = [...docs];
      for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [all[i], all[j]] = [all[j]!, all[i]!];
      }
      return all.slice(0, n);
    };
  },
  $group(spec, ctx) {
    return group(spec, ctx);
  },
  $sortByCount(spec, ctx) {
    if (!(typeof spec === "string" && spec.startsWith("$")) && !(isDoc(spec) && Object.keys(spec)[0]?.startsWith("$"))) {
      throw typeof spec === "string" ? bad(40148, "the sortByCount field must be defined as a $-prefixed path or an expression inside an object") : isDoc(spec) ? bad(40147, "the sortByCount field must be defined as a $-prefixed path or an expression inside an object") : bad(40149, "the sortByCount field must be specified as a string or as an object");
    }
    const g = group({ _id: spec, count: { $sum: 1 } }, ctx);
    return (docs, vars) => sortDocs(g(docs, vars), { count: -1 });
  },
  $bucket(spec, ctx) {
    if (!isDoc(spec)) throw bad(40201, `Argument to $bucket stage must be an object, but found type: ${typeName(spec)}.`);
    for (const k of Object.keys(spec)) if (!["groupBy", "boundaries", "default", "output"].includes(k)) throw bad(40197, `Unrecognized option to $bucket: ${k}.`);
    if (!Object.hasOwn(spec, "groupBy") || !Object.hasOwn(spec, "boundaries")) throw bad(40198, "$bucket requires 'groupBy' and 'boundaries' to be specified.");
    const by = spec["groupBy"];
    if (!(typeof by === "string" && by.startsWith("$")) && !(isDoc(by) && Object.keys(by)[0]?.startsWith("$"))) throw bad(40202, `The $bucket 'groupBy' field must be defined as a $-prefixed path or an expression, but found: ${show(by)}.`);
    if (!Array.isArray(spec["boundaries"])) throw bad(40200, `The $bucket 'boundaries' field must be an array, but found type: ${typeName(spec["boundaries"])}.`);
    const edges: Val[] = spec["boundaries"].map((b: Val) => compile(b, ctx.scope)({ root: {}, vars: undefined }));
    if (edges.length < 2) throw bad(40192, `The $bucket 'boundaries' field must have at least 2 values, but found ${edges.length} value(s).`);
    for (let i = 1; i < edges.length; i++) {
      const [a, b] = [edges[i - 1], edges[i]];
      if (typeClass(a) !== typeClass(b)) throw bad(40193, `All values in the the 'boundaries' option to $bucket must have the same type. Found conflicting types ${typeName(a)} and ${typeName(b)}.`);
      if (compare(a, b) >= 0) throw bad(40194, `The 'boundaries' option to $bucket must be sorted, but elements ${i - 1} and ${i} are not in ascending order (${show(a)} is not less than ${show(b)}).`);
    }
    const hasDefault = Object.hasOwn(spec, "default");
    const other = hasDefault ? compile(spec["default"], ctx.scope)({ root: {}, vars: undefined }) : undefined;
    if (hasDefault && compare(other, edges[0]) >= 0 && compare(other, edges.at(-1)) < 0) throw bad(40199, "The $bucket 'default' field must be less than the lowest boundary or greater than or equal to the highest boundary.");
    const f = compile(by, ctx.scope);
    const g = groupBy((_d, e) => {
      const v = f(e);
      if (compareWith(ctx.collated, v, edges[0]) >= 0 && compareWith(ctx.collated, v, edges.at(-1)) < 0) {
        for (let i = edges.length - 2; i >= 0; i--) if (compareWith(ctx.collated, v, edges[i]) >= 0) return edges[i];
      }
      if (!hasDefault) throw bad(7158303, "$switch could not find a matching branch for an input, and no default was specified.");
      return other;
    }, accumulators(spec["output"] ?? { count: { $sum: 1 } }, ctx, "$bucket"), ctx);
    return (docs, vars) => sortDocs(g(docs, vars), { _id: 1 });
  },
  $bucketAuto(spec, ctx) {
    if (!isDoc(spec)) throw bad(40240, `The argument to $bucketAuto must be an object, but found type: ${typeName(spec)}.`);
    for (const k of Object.keys(spec)) if (!["groupBy", "buckets", "output", "granularity"].includes(k)) throw bad(40245, `Unrecognized option to $bucketAuto: ${k}.`);
    if (spec["granularity"] !== undefined) throw notHere("$bucketAuto's granularity");
    if (!Object.hasOwn(spec, "groupBy") || !Object.hasOwn(spec, "buckets")) throw bad(40246, "$bucketAuto requires 'groupBy' and 'buckets' to be specified");
    const n = numberOf(spec["buckets"]);
    if (!isNumber(spec["buckets"])) throw bad(40241, `The $bucketAuto 'buckets' field must be a numeric value, but found type: ${typeName(spec["buckets"])}.`);
    if (!Number.isInteger(n)) throw bad(40242, `The $bucketAuto 'buckets' field must be representable as a 32-bit integer, but found ${show(spec["buckets"])}.`);
    if (n <= 0) throw bad(40243, `The $bucketAuto 'buckets' field must be greater than 0, but found: ${n}`);
    const f = compile(spec["groupBy"], ctx.scope);
    const acc = accumulators(spec["output"] ?? { count: { $sum: 1 } }, ctx, "$bucketAuto");
    return (docs, vars) => {
      const rows = docs.map((d) => ({ d, k: f(env(d, vars)) ?? null })).sort((a, b) => compareWith(ctx.collated, a.k, b.k));
      const out: Doc[] = [];
      let size = Math.round(rows.length / n);
      if (size < 1) size = 1;
      let i = 0;
      while (i < rows.length && out.length < n) {
        const from = i;
        let to = out.length === n - 1 ? rows.length : Math.min(rows.length, i + size);
        while (to < rows.length && compareWith(ctx.collated, rows[to - 1]!.k, rows[to]!.k) === 0) to++;
        const o: Doc = { _id: { min: rows[from]!.k, max: to < rows.length ? rows[to]!.k : rows.at(-1)!.k } };
        const states = acc.map((a) => a.make());
        for (const r of rows.slice(from, to)) states.forEach((s) => s.add(env(r.d, vars)));
        acc.forEach((a, k) => put(o, a.name, states[k]!.result() ?? null));
        out.push(o);
        i = to;
      }
      return out;
    };
  },
  $facet(spec, ctx) {
    if (!isDoc(spec)) throw bad(40169, `the $facet specification must be a non-empty object, but found: $facet: ${show(spec)}`);
    if (!Object.keys(spec).length) throw bad(40169, "the $facet specification must be a non-empty object, but found: $facet: {}");
    const all = Object.keys(spec).map((k): [string, Stage] => {
      if (k.startsWith("$") || k.includes(".")) throw bad(k.includes(".") ? 16412 : 16410, `$facet pipeline names must follow the naming rules of field path expressions. :: caused by :: ${k.includes(".") ? "FieldPath field names may not contain '.'." : `FieldPath field names may not start with '$', given '${k}'.`}`);
      if (!Array.isArray(spec[k])) throw bad(40170, `arguments to $facet must be arrays, ${k} is type ${typeName(spec[k])}`);
      return [k, pipeline(spec[k], ctx, "$facet")];
    });
    return (docs, vars) => [Object.fromEntries(all.map(([k, s]) => [k, s(docs, vars)]))];
  },
  $lookup(spec, ctx) {
    return lookup(spec, ctx);
  },
  $graphLookup(spec, ctx) {
    return graphLookup(spec, ctx);
  },
  $unionWith(spec, ctx) {
    let from: Val = spec;
    let stages: Val = [];
    if (isDoc(spec)) {
      for (const k of Object.keys(spec)) if (k !== "coll" && k !== "pipeline") throw bad(40415, `BSON field '$unionWith.${k}' is an unknown field.`);
      from = spec["coll"];
      stages = spec["pipeline"] ?? [];
      if (from === undefined && Object.keys(stages[0] ?? {})[0] !== "$documents") throw bad(9, "$unionWith stage without explicit collection must have a pipeline with $documents as first stage");
    } else if (typeof spec !== "string") throw bad(9, `the $unionWith stage specification must be an object or string, but found ${typeName(spec)}`);
    const p = pipeline(stages, { ...ctx, scope: { ...ctx.scope, names: new Set() } }, "$unionWith's sub-pipeline");
    return (docs) => [...docs, ...p(from === undefined ? [] : ctx.read(from), undefined)];
  },
  $documents(spec, ctx) {
    const f = compile(spec, ctx.scope);
    return (_docs, vars) => {
      const list = f(env({}, vars));
      if (!Array.isArray(list) || !list.every(isDoc)) throw bad(5858203, "an array is expected");
      return list;
    };
  },
  $redact(spec, ctx) {
    const KEEP = Symbol("keep");
    const PRUNE = Symbol("prune");
    const DESCEND = Symbol("descend");
    const f = compile(spec, scopeWith(ctx.scope, "CURRENT", "KEEP", "PRUNE", "DESCEND"));
    const go = (d: Doc, e: Env): Doc | undefined => {
      const v = f(bind(e, "CURRENT", d));
      if (v === KEEP) return d;
      if (v === PRUNE) return undefined;
      if (v !== DESCEND) throw bad(17053, `$redact's expression should not return anything aside from the variables $$KEEP, $$DESCEND, and $$PRUNE, but returned ${show(v)}`);
      const out: Doc = {};
      const inside = (x: Val): Val => {
        if (Array.isArray(x)) return x.map(inside).filter((y) => y !== undefined);
        return isDoc(x) ? go(x, e) : x;
      };
      for (const k of Object.keys(d)) {
        const x = inside(d[k]);
        if (x !== undefined) put(out, k, x);
      }
      return out;
    };
    return (docs, vars) => docs.flatMap((d) => go(d, bind(bind(bind(env(d, vars), "KEEP", KEEP), "PRUNE", PRUNE), "DESCEND", DESCEND)) ?? []);
  },
  $setWindowFields(spec, ctx) {
    return windowFields(spec, ctx);
  },
  $densify(spec, ctx) {
    return densify(spec, ctx);
  },
  $fill(spec, ctx) {
    return fill(spec, ctx);
  },
  $out(spec, ctx) {
    const write = readOut(spec, ctx.db);
    return (docs, vars) => {
      write(docs, ctx.places, vars);
      return [];
    };
  },
  $merge(spec, ctx) {
    const write = readMerge(spec, ctx);
    return (docs, vars) => {
      write(docs, ctx.places, vars);
      return [];
    };
  },
};
STAGES["$set"] = STAGES["$addFields"]!;
STAGES["$replaceWith"] = STAGES["$replaceRoot"]!;

const typeClass = (v: Val): string => (isNumber(v) ? "number" : typeName(v));

/** The part of a document that an expression reads, as the server shows it in an error. */
function used(e: Val, d: Doc): string {
  const names = new Set<string>();
  const visit = (x: Val): void => {
    if (typeof x === "string" && /^\$[^$]/.test(x)) names.add(x.slice(1).split(".")[0]!);
    else if (Array.isArray(x)) x.forEach(visit);
    else if (isDoc(x)) Object.values(x).forEach(visit);
  };
  visit(e);
  return `{${Object.keys(d).filter((k) => names.has(k)).map((k) => `${k}: ${show(d[k])}`).join(", ")}}`;
}

export function setAt(d: Doc, path: string[], v: Val, i = 0): Doc {
  const out: Doc = { ...d };
  const k = path[i]!;
  if (i === path.length - 1) put(out, k, v);
  else put(out, k, setAt(isDoc(own(d, k)) ? d[k] : {}, path, v, i + 1));
  return out;
}
function unsetAt(d: Doc, path: string[], i = 0): Doc {
  const out: Doc = { ...d };
  const k = path[i]!;
  if (i === path.length - 1) delete out[k];
  else if (isDoc(own(d, k))) out[k] = unsetAt(d[k], path, i + 1);
  return out;
}

// ---- $group

export interface State {
  add(e: Env): void;
  result(): Val;
}
export interface Accumulator {
  name: string;
  op: string;
  arg: Val;
  make: () => State;
}

const over = (f: Fn, finish: (all: Val[]) => Val): (() => State) => () => {
  const all: Val[] = [];
  return { add: (e) => void all.push(f(e)), result: () => finish(all) };
};
const orNull = (v: Val): Val => (v === undefined ? null : v);

export function accumulator(name: string, op: string, arg: Val, ctx: Context): Accumulator {
  const scope = ctx.scope;
  const simple = (finish: (all: Val[]) => Val): Accumulator => {
    if (Array.isArray(arg)) throw bad(40237, `The ${op} accumulator is a unary operator`);
    return { name, op, arg, make: over(compile(arg, scope), finish) };
  };
  switch (op) {
    case "$sum": case "$avg":
      return simple((all) => {
        const s = new Sum();
        for (const v of all) if (isNumber(v)) s.add(v);
        return op === "$sum" ? s.total : s.average;
      });
    case "$min": return simple((all) => extreme(all, -1, scope));
    case "$max": return simple((all) => extreme(all, 1, scope));
    case "$first": return simple((all) => orNull(all[0]));
    case "$last": return simple((all) => orNull(all.at(-1)));
    case "$push": return simple((all) => all.filter((v) => v !== undefined));
    case "$addToSet":
      return simple((all) => {
        const m = new Map<string, Val>();
        for (const v of all) if (v !== undefined && !m.has(keyOf(v, ctx.collated?.key))) m.set(keyOf(v, ctx.collated?.key), v);
        return [...m.values()];
      });
    case "$stdDevPop": return simple((all) => deviation(all.filter(isNumber), false));
    case "$stdDevSamp": return simple((all) => deviation(all.filter(isNumber), true));
    case "$mergeObjects":
      return simple((all) => {
        if (all.some((v) => v !== undefined && v !== null && !isDoc(v))) throw bad(5911200, "$mergeObjects only supports objects");
        return mergeObjects(all);
      });
    case "$count":
      if (!isDoc(arg) || Object.keys(arg).length) throw bad(14, "$count takes no arguments, i.e. $count:{}");
      return { name, op, arg, make: over(() => 1, (all) => all.length) };
    case "$median": case "$percentile": {
      const ps = readPercentile(op, arg);
      return { name, op, arg, make: over(compile(arg["input"], scope), (all) => {
        const got = percentiles(all.filter(isNumber), ps);
        return op === "$median" ? got[0] : got;
      }) };
    }
    case "$firstN": case "$lastN": case "$maxN": case "$minN": {
      if (!isDoc(arg)) throw bad(5787900, `specification must be an object; found ${op}: ${show(arg)}`);
      for (const k of Object.keys(arg)) if (k !== "n" && k !== "input") throw bad(5787901, `Unknown argument for 'n' operator: ${k}`);
      if (!Object.hasOwn(arg, "input")) throw bad(5787907, "Missing value for 'input'");
      if (!Object.hasOwn(arg, "n")) throw bad(5787906, "Missing value for 'n'");
      const f = compile(arg["input"], scope);
      const size = compile(arg["n"], scope);
      if (isNumber(arg["n"]) && !(numberOf(arg["n"]) > 0 && Number.isInteger(numberOf(arg["n"])))) throw bad(7548606, "parameter 'n' must be coercible to a positive 64-bit integer");
      return { name, op, arg, make: () => {
        const all: Val[] = [];
        let n: number | undefined;
        return { add: (e) => {
          n ??= readN(op, size(e));
          all.push(f(e));
        }, result: () => takeN(op, all, n ?? 0, scope) };
      } };
    }
    case "$top": case "$bottom": case "$topN": case "$bottomN": {
      if (!isDoc(arg)) throw bad(5788001, `specification must be an object; found ${op}: ${show(arg)}`);
      const many = op.endsWith("N");
      for (const k of Object.keys(arg)) if (!["sortBy", "output", ...(many ? ["n"] : [])].includes(k)) throw bad(5788002, `Unknown argument to ${op} '${k}'`);
      if (many && !Object.hasOwn(arg, "n")) throw bad(5788003, "Missing value for 'n'");
      if (!Object.hasOwn(arg, "output")) throw bad(5788004, "Missing value for 'output'");
      if (!Object.hasOwn(arg, "sortBy")) throw bad(5788005, "Missing value for 'sortBy'");
      if (!isDoc(arg["sortBy"])) throw bad(10065, `invalid parameter: expected an object (sortBy)`);
      const by = readSort(arg["sortBy"]);
      const order = sorter(by, ctx.collated);
      const f = compile(arg["output"], scope);
      const size = many ? compile(arg["n"], scope) : undefined;
      return { name, op, arg, make: () => {
        const all: { d: Val; v: Val }[] = [];
        let n: number | undefined;
        return { add: (e) => {
          if (size) n ??= readN(op, size(e));
          all.push({ d: e.root, v: orNull(f(e)) });
        }, result: () => {
          const sorted = all.sort((a, b) => order(a.d, b.d)).map((x) => x.v);
          if (op === "$top") return sorted[0];
          if (op === "$bottom") return sorted.at(-1);
          return op === "$topN" ? sorted.slice(0, n) : sorted.slice(-n!);
        } };
      } };
    }
    case "$concatArrays": case "$setUnion":
      return simple((all) => {
        const lists = all.filter((v) => v !== undefined);
        for (const l of lists) if (!Array.isArray(l)) throw bad(14, `${op} requires array inputs, but input ${show(l)} is of type ${typeName(l)}`);
        const flat = lists.flat();
        return op === "$concatArrays" ? flat : flat.filter((v, i) => flat.findIndex((w) => same(v, w, ctx.collated?.compare)) === i);
      });
    case "$accumulator":
      throw notHere("$accumulator (your own JavaScript inside the database)");
  }
  throw bad(15952, `unknown group operator '${op}'`);
}

export function accumulators(spec: Val, ctx: Context, stage: string): Accumulator[] {
  if (!isDoc(spec)) throw bad(stage === "$bucket" ? 40196 : 40244, `The ${stage} 'output' field must be an object, but found type: ${typeName(spec)}.`);
  return Object.keys(spec).filter((k) => stage !== "$group" || k !== "_id").map((k) => {
    const v = spec[k];
    if (k.includes(".")) throw bad(40235, `The field name '${k}' cannot contain '.'`);
    if (k.startsWith("$")) throw bad(40236, `The field name '${k}' cannot be an operator name`);
    if (!isDoc(v) || !Object.keys(v).length) throw bad(40234, `The field '${k}' must be an accumulator object`);
    const ops = Object.keys(v);
    if (ops.length !== 1) throw bad(40238, `The field '${k}' must specify one accumulator: ${k}: ${show(v)}`);
    return accumulator(k, ops[0]!, v[ops[0]!], ctx);
  });
}

function group(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(15947, "a group's fields must be specified in an object");
  if (!Object.hasOwn(spec, "_id")) throw bad(15955, "a group specification must include an _id");
  const acc = accumulators(spec, ctx, "$group");
  const key = spec["_id"];
  const names = isDoc(key) && !Object.keys(key)[0]?.startsWith("$") ? Object.keys(key) : [];
  for (const k of names) if (isNumber(key[k]) || typeof key[k] === "boolean") throw bad(17390, "$group does not support inclusion-style expressions");
  const id = compile(key, ctx.scope);
  // What a document lacks is left out of a key of several fields, and is null as the only one.
  return groupBy((_d, e) => {
    const v = id(e);
    return names.length === 1 && own(v, names[0]!) === undefined ? { [names[0]!]: null } : v;
  }, acc, ctx);
}

function groupBy(id: (d: Doc, e: Env) => Val, acc: Accumulator[], ctx: Context): Stage {
  return (docs, vars) => {
    const groups = new Map<string, { id: Val; states: State[] }>();
    for (const d of docs) {
      const e = env(d, vars);
      const v = orNull(id(d, e));
      const k = keyOf(v, ctx.collated?.key);
      let g = groups.get(k);
      if (!g) groups.set(k, (g = { id: v, states: acc.map((a) => a.make()) }));
      for (const s of g.states) s.add(e);
    }
    return [...groups.values()].map((g) => {
      const out: Doc = { _id: g.id };
      acc.forEach((a, i) => put(out, a.name, orNull(g.states[i]!.result())));
      return out;
    });
  };
}

// ---- $lookup

function lookup(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(9, `the $lookup stage specification must be an object, but found ${typeName(spec)}`);
  for (const k of Object.keys(spec)) {
    if (!["from", "as", "localField", "foreignField", "let", "pipeline"].includes(k)) throw bad(40415, `BSON field '$lookup.${k}' is an unknown field.`);
    if (["from", "as", "localField", "foreignField"].includes(k) && typeof spec[k] !== "string") {
      if (k === "from" && isDoc(spec[k])) throw notHere("$lookup from another database");
      if (k === "from") throw bad(9, `$lookup 'from' field must be a string or an object, but found ${typeName(spec[k])}`);
      throw bad(9, `$lookup argument '${k}: ${show(spec[k])}' must be a string, is type ${typeName(spec[k])}`);
    }
  }
  const { from, as, localField, foreignField } = spec;
  if (as === undefined) throw bad(40414, "BSON field '$lookup.as' is missing but a required field");
  const stages = spec["pipeline"];
  if (from === undefined && !(Array.isArray(stages) && Object.keys(stages[0] ?? {})[0] === "$documents")) throw bad(9, "must specify 'pipeline' when 'from' is empty");
  if (stages === undefined && (localField === undefined || foreignField === undefined)) throw bad(9, "$lookup requires either 'pipeline' or both 'localField' and 'foreignField' to be specified");
  if ((localField === undefined) !== (foreignField === undefined)) throw bad(9, "$lookup requires both or neither of 'localField' and 'foreignField' to be specified");
  if (stages === undefined && spec["let"] !== undefined) throw bad(9, "$lookup with a 'let' argument must also specify 'pipeline'");
  if (spec["let"] !== undefined && !isDoc(spec["let"])) throw bad(9, `$lookup argument 'let: ${show(spec["let"])}' must be an object, is type ${typeName(spec["let"])}`);
  const asPath = checkFieldPath(as);
  const lets = Object.keys(spec["let"] ?? {}).map((k): [string, Fn] => [userName(k), compile(spec["let"][k], ctx.scope)]);
  const inner = stages === undefined ? undefined : pipeline(stages, { ...ctx, scope: scopeWith(ctx.scope, ...lets.map(([k]) => k)) }, "$lookup's sub-pipeline");
  const local = localField === undefined ? undefined : checkFieldPath(localField);
  const foreign = foreignField === undefined ? undefined : checkFieldPath(foreignField).join(".");
  return (docs, vars) => {
    const others = from === undefined ? [] : ctx.read(from);
    // By value, so a join of two long lists is not the one times the other.
    let index: Map<string, number[]> | undefined;
    if (foreign) {
      index = new Map();
      others.forEach((o, i) => {
        for (const v of joinValues(o, foreign.split("."))) {
          const k = keyOf(v ?? null, ctx.collated?.key);
          const list = index!.get(k);
          if (!list) index!.set(k, [i]);
          else if (list.at(-1) !== i) list.push(i);
        }
      });
    }
    return docs.map((d) => {
      let found = others;
      if (local) {
        const wanted = new Set<string>();
        const v = at(d, local);
        // A list on this side joins by each of its elements.
        for (const x of Array.isArray(v) && v.length ? v : Array.isArray(v) ? [null] : [v ?? null]) wanted.add(keyOf(x ?? null, ctx.collated?.key));
        const hits = new Set<number>();
        for (const k of wanted) for (const i of index!.get(k) ?? []) hits.add(i);
        found = [...hits].sort((a, b) => a - b).map((i) => others[i]!);
      }
      if (inner) {
        let bound: Env = env(d, vars);
        for (const [k, f] of lets) bound = bind(bound, k, f(env(d, vars)));
        found = inner(found, bound.vars);
      }
      return setAt(d, asPath, found);
    });
  };
}

/** The values a foreign field can be joined by: each element of a list and the list itself; nothing counts as null. */
function joinValues(o: Val, path: string[], i = 0): Val[] {
  let v = o;
  for (; i < path.length; i++) {
    if (Array.isArray(v)) {
      const got = v.flatMap((x) => (isDoc(x) ? joinValues(x, path, i) : []));
      if (/^\d+$/.test(path[i]!) && Number(path[i]) < v.length) got.push(...joinValues(v[Number(path[i])], path, i + 1));
      return got;
    }
    v = isDoc(v) ? own(v, path[i]!) : undefined;
  }
  return Array.isArray(v) ? [...v, v] : [v];
}

function graphLookup(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(9, `the $graphLookup stage specification must be an object, but found ${typeName(spec)}`);
  let depth = Infinity;
  for (const k of Object.keys(spec)) {
    const v = spec[k];
    if (k === "maxDepth") {
      if (!isNumber(v)) throw bad(40100, `maxDepth requires a numeric argument, found type: ${typeName(v)}`);
      if (numberOf(v) < 0) throw bad(12109308, `$graphLookup 'maxDepth' must be nonnegative, but found: ${numberOf(v)}`);
      if (!Number.isInteger(numberOf(v))) throw bad(40102, `maxDepth could not be represented as a long long: ${numberOf(v)}`);
      depth = numberOf(v);
    } else if (k === "restrictSearchWithMatch") {
      if (!isDoc(v)) throw bad(40185, `restrictSearchWithMatch must be an object, found ${typeName(v)}`);
    } else if (!["from", "as", "connectFromField", "connectToField", "depthField", "startWith"].includes(k)) throw bad(12109312, `unknown argument to $graphLookup: BSON field '$graphLookup.${k}' is an unknown field.`);
    else if (k !== "startWith" && typeof v !== "string") throw bad(40103, `expected string as argument for ${k}, found: ${typeName(v)}`);
  }
  const missing = ["from", "startWith", "as", "connectFromField", "connectToField"].filter((k) => !Object.hasOwn(spec, k));
  if (missing.length) throw bad(12109300, `$graphLookup is missing required field(s): ${missing.map((k) => `'${k}'`).join(", ")}`);
  const start = compile(spec["startWith"], ctx.scope);
  const next = checkFieldPath(spec["connectFromField"]);
  const to = checkFieldPath(spec["connectToField"]);
  const as = checkFieldPath(spec["as"]);
  const depthField = spec["depthField"] ? checkFieldPath(spec["depthField"]) : undefined;
  const only = spec["restrictSearchWithMatch"] ? parse(spec["restrictSearchWithMatch"], matchOptions(ctx, () => undefined)) : undefined;
  return (docs, vars) => {
    const all = ctx.read(spec["from"]).filter((d) => !only || only(d));
    return docs.map((d) => {
      const out = new Map<string, Doc>();
      const tried = new Set<string>();
      const values = (v: Val): Val[] => (Array.isArray(v) ? v : [v]).filter((x) => x !== undefined);
      let front = values(start(env(d, vars)));
      for (let step = 0; step <= depth && front.length; step++) {
        const keys = new Set<string>();
        for (const v of front) {
          const k = keyOf(v, ctx.collated?.key);
          if (!tried.has(k)) keys.add(k);
          tried.add(k);
        }
        if (!keys.size) break;
        front = [];
        for (const o of all) {
          const id = keyOf(o["_id"]);
          if (out.has(id) || !joinValues(o, to).some((v) => v !== undefined && keys.has(keyOf(v, ctx.collated?.key)))) continue;
          out.set(id, depthField ? setAt(o, depthField, step) : o);
          front.push(...values(at(o, next)));
        }
      }
      return setAt(d, as, [...out.values()]);
    });
  };
}
export { ObjectId, isDecimal };
