
import { addTo, unitOf, zoneOf } from "./dates.js";
import { MongoError } from "./errors.js";
import { checkFieldPath, compile } from "./expr.js";
import { numberOf } from "./numbers.js";
import { type Context, readSort, setAt, sortDocs, type Stage } from "./stages.js";
import { compare, type Doc, isDoc, isNumber, keyOf, own, show, typeName, type Val } from "./values.js";
import { windowFields } from "./window.js";

// `$densify` puts in the documents a series lacks, and `$fill` the values they lack.

const bad = (code: number, message: string): MongoError => new MongoError(code, message);
const get = (d: Val, path: string[]): Val => {
  let v = d;
  for (const p of path) v = isDoc(v) ? own(v, p) : undefined;
  return v;
};
const MOST = 500_000;

export function densify(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(5733402, "The $densify stage specification must be an object, found " + typeName(spec));
  for (const k of Object.keys(spec)) if (!["field", "partitionByFields", "range"].includes(k)) throw bad(40415, `BSON field '$densify.${k}' is an unknown field.`);
  for (const k of ["field", "range"]) if (!Object.hasOwn(spec, k)) throw bad(40414, `BSON field '$densify.${k}' is missing but a required field`);
  const field = checkFieldPath(spec["field"]);
  const parts: string[][] = (spec["partitionByFields"] ?? []).map((p: string) => checkFieldPath(p));
  const range = spec["range"];
  if (!isDoc(range)) throw bad(14, `BSON field '$densify.range' is the wrong type '${typeName(range)}', expected type 'object'`);
  for (const k of ["step", "bounds"]) if (!Object.hasOwn(range, k)) throw bad(40414, `BSON field '$densify.range.${k}' is missing but a required field`);
  const { step, unit, bounds } = range;
  if (!isNumber(step) || numberOf(step) <= 0) throw bad(5733401, "The step parameter in a range statement must be a strictly positive numeric value");
  if (unit !== undefined) {
    unitOf("$densify", unit);
    if (!Number.isInteger(numberOf(step))) throw bad(6586400, "The step parameter in a range satement must be a whole number when densifying a date range");
  }
  if (Array.isArray(bounds)) {
    if (bounds.length !== 2) throw bad(5733403, "A bounding array in a range statement must have exactly two elements");
    if (compare(bounds[0], bounds[1]) > 0) throw bad(5733402, "A bounding array in a range statement must be ordered");
    if (bounds.some((b) => b instanceof Date) !== (unit !== undefined)) throw bad(5733501, unit === undefined ? "A bounding array must contain either both dates or both numeric types" : "Numeric bounds may not have unit parameter");
  } else if (bounds !== "full" && bounds !== "partition") throw bad(5946802, `Bounds string must either be 'full' or 'partition'`);
  if (bounds === "partition" && !parts.length) throw bad(5733408, "One may not specify the bounds as 'partition' without specifying a non-empty array of partitionByFields. You may have meant to specify 'full' bounds.");
  const next = (from: Val, k: number): Val => (from instanceof Date ? addTo(from, unit, numberOf(step) * k, zoneOf(undefined)) : numberOf(from) + numberOf(step) * k);
  return (docs) => {
    const groups = new Map<string, { key: Val[]; docs: Doc[] }>();
    const values: Val[] = [];
    for (const d of docs) {
      const v = get(d, field);
      if (v !== undefined && v !== null) {
        if (!(v instanceof Date) && !isNumber(v)) throw bad(5733201, "PlanExecutor error during aggregation :: caused by :: Densify field type must be numeric");
        if (v instanceof Date && unit === undefined) throw bad(6053600, "$densify field cannot be a date without a unit");
        if (!(v instanceof Date) && unit !== undefined) throw bad(6053600, "$densify field must be a date if there is a unit");
        values.push(v);
      }
      const key = parts.map((p) => get(d, p));
      const id = key.map((x) => keyOf(x)).join("|");
      const g = groups.get(id);
      if (g) g.docs.push(d);
      else groups.set(id, { key, docs: [d] });
    }
    if (!groups.size && Array.isArray(bounds)) groups.set("", { key: [], docs: [] });
    values.sort((a, b) => compare(a, b));
    const out: Doc[] = [];
    for (const g of [...groups.values()].sort((a, b) => compare(a.key.map((x) => x ?? null), b.key.map((x) => x ?? null)))) {
      const sorted = sortDocs(g.docs, { [spec["field"]]: 1 }, ctx.collated);
      const mine = sorted.map((d) => get(d, field)).filter((v) => v !== undefined && v !== null);
      const [low, high] = Array.isArray(bounds) ? bounds : bounds === "full" ? [values[0], values.at(-1)] : [mine[0], mine.at(-1)];
      const made: Doc[] = [];
      if (low !== undefined) {
        for (let k = 0; ; k++) {
          const v = next(low, k);
          const c = compare(v, high);
          if (Array.isArray(bounds) ? c >= 0 : c > 0) break;
          if (k > MOST) throw bad(5897900, "Generated " + k + " documents in $densify, which is over the limit of " + MOST);
          if (mine.some((m) => compare(m, v) === 0)) continue;
          let d: Doc = {};
          parts.forEach((p, i) => {
            if (g.key[i] !== undefined) d = setAt(d, p, g.key[i]);
          });
          made.push(setAt(d, field, v));
        }
      }
      out.push(...sortDocs([...sorted, ...made], { [spec["field"]]: 1 }, ctx.collated));
    }
    return out;
  };
}

export function fill(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(6050200, `the $fill stage specification must be an object, found ${typeName(spec)}`);
  for (const k of Object.keys(spec)) if (!["partitionBy", "partitionByFields", "sortBy", "output"].includes(k)) throw bad(40415, `BSON field '$fill.${k}' is an unknown field.`);
  if (!isDoc(spec["output"])) throw bad(40414, "BSON field '$fill.output' is missing but a required field");
  if (!Object.keys(spec["output"]).length) throw bad(6050203, "$fill must have at least one element in 'output'");
  if (spec["partitionBy"] !== undefined && spec["partitionByFields"] !== undefined) throw bad(6050204, "Maximum one of 'partitionBy' and 'partitionByFields can be specified in '$fill'");
  const by = spec["partitionByFields"] ? Object.fromEntries(spec["partitionByFields"].map((f: string) => [f.replaceAll(".", "_"), `$${f}`])) : spec["partitionBy"];
  const methods: Doc = {};
  const values: { path: string[]; value: Val }[] = [];
  for (const name of Object.keys(spec["output"])) {
    const o = spec["output"][name];
    if (!isDoc(o) || (("method" in o) === ("value" in o))) throw bad(6050202, `Each fill output must have exactly one of 'method' or 'value': ${show(o)}`);
    if ("value" in o) values.push({ path: checkFieldPath(name), value: o["value"] });
    else {
      if (o["method"] !== "linear" && o["method"] !== "locf") throw bad(6050202, "Method must be either locf or linear");
      if (o["method"] === "linear" && spec["sortBy"] === undefined) throw bad(605001, "$linearFill must be specified with a top level sortBy expression with exactly one element");
      methods[name] = { [o["method"] === "linear" ? "$linearFill" : "$locf"]: `$${name}` };
    }
  }
  const run = Object.keys(methods).length ? windowFields({ ...(by === undefined ? {} : { partitionBy: by }), ...(spec["sortBy"] === undefined ? {} : { sortBy: readSort(spec["sortBy"]) }), output: methods }, ctx) : undefined;
  const fs = values.map((v) => ({ path: v.path, f: compile(v.value, ctx.scope) }));
  return (docs, vars) => (run ? run(docs, vars) : docs).map((d) => {
    let out = d;
    for (const { path, f } of fs) {
      const now = get(d, path);
      if (now === undefined || now === null) out = setAt(out, path, f({ root: d, vars }) ?? null);
    }
    return out;
  });
}

