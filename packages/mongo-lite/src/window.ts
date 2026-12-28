import { compareWith } from "./collation.js";
import { MongoError, notHere } from "./errors.js";
import { compile, type Env } from "./expr.js";
import { numberOf, Sum } from "./numbers.js";
import { accumulator, type Context, readSort, setAt, sortDocs, type Stage } from "./stages.js";
import { type Doc, isDoc, isNumber, keyOf, own, show, typeName, type Val } from "./values.js";

const bad = (code: number, message: string): MongoError => new MongoError(code, message);
const UNIT_MS: Record<string, number> = { week: 6048e5, day: 864e5, hour: 36e5, minute: 6e4, second: 1e3, millisecond: 1 };

interface Row {
  doc: Doc;
  env: Env;
}
type Compute = (rows: Row[], i: number, key: Val[]) => Val;

/** `$setWindowFields`: groups the documents, sorts each group, and works each output out over a window around every one. */
export function windowFields(spec: Val, ctx: Context): Stage {
  if (!isDoc(spec)) throw bad(9, `the $setWindowFields stage specification must be an object, found ${typeName(spec)}`);
  for (const k of Object.keys(spec)) if (!["partitionBy", "sortBy", "output"].includes(k)) throw bad(40415, `BSON field '$setWindowFields.${k}' is an unknown field.`);
  if (!isDoc(spec["output"])) throw bad(40414, "BSON field '$setWindowFields.output' is missing but a required field");
  const by = spec["sortBy"] === undefined ? undefined : readSort(spec["sortBy"]);
  const part = spec["partitionBy"] === undefined ? undefined : compile(spec["partitionBy"], ctx.scope);
  const outs = Object.keys(spec["output"]).map((name): { path: string[]; f: Compute } => ({ path: name.split("."), f: output(name, spec["output"][name], by, ctx) }));
  return (docs, vars) => {
    const groups = new Map<string, { id: Val; docs: Doc[] }>();
    for (const d of docs) {
      const id = part ? (part({ root: d, vars }) ?? null) : null;
      if (Array.isArray(id)) throw bad(14, "An expression used to partition cannot evaluate to value of type array");
      const k = keyOf(id, ctx.collated?.key);
      const g = groups.get(k);
      if (g) g.docs.push(d);
      else groups.set(k, { id, docs: [d] });
    }
    const out: Doc[] = [];
    for (const g of [...groups.values()].sort((a, b) => compareWith(ctx.collated, a.id, b.id))) {
      const rows = (by ? sortDocs(g.docs, by, ctx.collated) : g.docs).map((doc): Row => ({ doc, env: { root: doc, vars } }));
      const key = by ? rows.map((r) => at1(r.doc, Object.keys(by)[0]!)) : [];
      rows.forEach((r, i) => {
        let d = r.doc;
        for (const o of outs) {
          const v = o.f(rows, i, key);
          d = setAt(d, o.path, v === undefined ? null : v);
        }
        out.push(d);
      });
    }
    return out;
  };
}

function at1(d: Val, path: string): Val {
  let v = d;
  for (const p of path.split(".")) v = isDoc(v) ? own(v, p) : undefined;
  return v;
}

const RANKS = ["$rank", "$denseRank", "$documentNumber"];
const WINDOWED = new Set([
  "$sum", "$avg", "$min", "$max", "$first", "$last", "$push", "$addToSet", "$stdDevPop", "$stdDevSamp", "$count", "$median", "$percentile", "$firstN", "$lastN", "$maxN", "$minN",
  "$top", "$bottom", "$topN", "$bottomN", "$concatArrays", "$setUnion", "$mergeObjects",
]);
const NEVER = ["$expMovingAvg", "$derivative", "$integral", "$linearFill", "$locf", "$covariancePop", "$covarianceSamp", "$minMaxScaler"];

function output(name: string, spec: Val, by: Doc | undefined, ctx: Context): Compute {
  if (!isDoc(spec)) throw bad(9, `The field '${name}' must be an object`);
  const ops = Object.keys(spec).filter((k) => k !== "window");
  if (ops.length !== 1) throw bad(9, ops.length ? `Expected exactly one window function, found '${ops[0]}' and '${ops[1]}'` : "Expected a $-prefixed window function");
  const op = ops[0]!;
  const arg = spec[op];
  if (NEVER.includes(op)) throw notHere(`the window function ${op} yet`);
  if (RANKS.includes(op)) {
    if (!isDoc(arg) || Object.keys(arg).length) throw bad(5371603, `${op} must be specified with '{}' as the value`);
    if (spec["window"]) throw bad(5371601, `Rank style window functions take no other arguments`);
    if (!by || Object.keys(by).length !== 1) throw bad(5371602, `${op} must be specified with a top level sortBy expression with exactly one element`);
    return (rows, i, key) => {
      if (op === "$documentNumber") return i + 1;
      let rank = 1;
      let dense = 1;
      for (let k = 1; k <= i; k++) {
        if (compareWith(ctx.collated, key[k] ?? null, key[k - 1] ?? null) !== 0) {
          rank = k + 1;
          dense++;
        }
      }
      void rows;
      return op === "$rank" ? rank : dense;
    };
  }
  if (op === "$shift") {
    if (!by) throw bad(5371100, "$shift requires a sortBy");
    if (!isDoc(arg) || !Object.hasOwn(arg, "output")) throw bad(9, "$shift requires an 'output' expression.");
    if (!isNumber(arg["by"]) || !Number.isInteger(numberOf(arg["by"]))) throw bad(9, `'$shift:by' field must be an integer, but found ${show(arg["by"])}`);
    const f = compile(arg["output"], ctx.scope);
    const other = arg["default"] === undefined ? null : compile(arg["default"], ctx.scope)({ root: {}, vars: undefined });
    return (rows, i) => {
      const r = rows[i + numberOf(arg["by"])];
      return r ? f(r.env) : other;
    };
  }
  if (!WINDOWED.has(op)) throw bad(9, `Unrecognized window function, ${op}`);
  const acc = accumulator(name, op, arg, ctx);
  const bounds = window(spec["window"], by);
  return (rows, i, key) => {
    const [from, to] = bounds(rows.length, i, key);
    const state = acc.make();
    for (let k = Math.max(0, from); k <= Math.min(rows.length - 1, to); k++) state.add(rows[k]!.env);
    return op === "$addToSet" ? (state.result() as Val[]).sort((x, y) => compareWith(ctx.collated, x, y)) : state.result();
  };
}

const order = (x: Val): number => (x === "current" ? 0 : numberOf(x));

function window(w: Val, by: Doc | undefined): (n: number, i: number, key: Val[]) => [number, number] {
  if (w === undefined) return (n) => [0, n - 1];
  if (!isDoc(w)) throw bad(9, "'window' field must be an object");
  for (const k of Object.keys(w)) if (!["documents", "range", "unit"].includes(k)) throw bad(9, `'window' field can only contain 'documents' as the only argument or 'range' with an optional 'unit' field`);
  const { documents, range, unit } = w;
  if (documents !== undefined && range !== undefined) throw bad(9, "Window bounds can specify either 'documents' or 'unit', not both.");
  if (documents === undefined && range === undefined) return (n) => [0, n - 1];
  const b = documents ?? range;
  if (!Array.isArray(b) || b.length !== 2) throw bad(9, `Window bounds must be a 2-element array: ${documents ? "documents" : "range"}: ${show(b)}`);
  for (const x of b) if (x !== "unbounded" && x !== "current" && !isNumber(x)) throw bad(9, `Window bounds must be 'unbounded', 'current', or a number.`);
  if (!by) throw bad(5339901, documents ? "Document-based bounds require a sortBy" : "Range-based bounds require sortBy a single field");
  if (!b.includes("unbounded") && order(b[0]) > order(b[1])) throw bad(5339900, `Lower bound must not exceed upper bound: [${b.join(", ")}]`);
  if (documents) {
    if (unit !== undefined) throw bad(9, "Window bounds can only specify 'unit' with range-based bounds.");
    for (const x of b) if (isNumber(x) && !Number.isInteger(numberOf(x))) throw bad(9, "Numeric document-based bounds must be an integer");
    const place = (x: Val, i: number, edge: number): number => (x === "unbounded" ? edge : x === "current" ? i : i + numberOf(x));
    return (n, i) => [place(b[0], i, 0), place(b[1], i, n - 1)];
  }
  if (Object.keys(by).length !== 1) throw bad(5339902, "Range-based bounds require sortBy a single field");
  if (numberOf(Object.values(by)[0]) !== 1) throw bad(8947401, "Range-based bounds require an ascending sortBy");
  if (unit !== undefined && !UNIT_MS[unit]) throw typeof unit === "string" && ["month", "quarter", "year"].includes(unit) ? notHere(`a window range in the unit '${unit}'`) : bad(9, `Unknown time unit: ${show(unit)}`);
  const step = unit === undefined ? 1 : UNIT_MS[unit]!;
  return (n, i, key) => {
    const here = key[i];
    if (unit !== undefined ? !(here instanceof Date) : !isNumber(here) && !(here === null || here === undefined)) {
      throw bad(5429513, unit !== undefined ? `PartitionIterator: For windows that involve date or time ranges, a unit must be provided.` : `Invalid range: Expected the sortBy field to be a number, but it was ${typeName(here)}`);
    }
    const num = (v: Val): number => (v instanceof Date ? v.getTime() : isNumber(v) ? numberOf(v) : NaN);
    const at = num(here);
    const low = b[0] === "unbounded" ? -Infinity : b[0] === "current" ? at : at + numberOf(b[0]) * step;
    const high = b[1] === "unbounded" ? Infinity : b[1] === "current" ? at : at + numberOf(b[1]) * step;
    let from = n;
    let to = -1;
    for (let k = 0; k < n; k++) {
      const v = num(key[k]);
      if (v >= low && v <= high) {
        from = Math.min(from, k);
        to = k;
      }
    }
    // "current" is this very document, not all that sort like it.
    return [b[0] === "current" ? i : from, b[1] === "current" ? i : to];
  };
}
export { Sum };
