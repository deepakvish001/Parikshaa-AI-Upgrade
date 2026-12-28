import { compareWith } from "./collation.js";
import { MongoError, notHere } from "./errors.js";
import { compile, type Env } from "./expr.js";
import { divideDecimal, numberOf } from "./numbers.js";
import { accumulator, type Context, readSort, setAt, sortDocs, type Stage } from "./stages.js";
import { add, decimal, multiply } from "./update.js";
import { type Doc, isDecimal, isDoc, isNumber, keyOf, own, show, typeName, type Val } from "./values.js";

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
const NEVER = ["$minMaxScaler"];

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
  const special = own(SPECIAL, op) as Special | undefined;
  if (special) return special(arg, by, ctx, spec);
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

type Special = (arg: Val, by: Doc | undefined, ctx: Context, spec: Doc) => Compute;
const oneSort = (op: string, by: Doc | undefined, code: number): string => {
  if (!by || Object.keys(by).length !== 1) throw bad(code, `${op} must be specified with a top level sortBy expression with exactly one element`);
  return Object.keys(by)[0]!;
};
const num = (v: Val): number => (v instanceof Date ? v.getTime() : numberOf(v));

/** Those that look at the sort's own values, or at what came before. */
const SPECIAL: Record<string, Special> = {
  $expMovingAvg(arg, by, ctx) {
    if (!by) throw bad(9, "$expMovingAvg requires an explicit 'sortBy'");
    if (!isDoc(arg) || !Object.hasOwn(arg, "input") || ("N" in arg) === ("alpha" in arg)) throw bad(9, `$expMovingAvg sub-object must have exactly two fields: An 'input' field, and either an 'N' field or an 'alpha' field, got ${show({ $expMovingAvg: arg })}`);
    if ("N" in arg && (!isNumber(arg["N"]) || !Number.isInteger(numberOf(arg["N"])) || numberOf(arg["N"]) <= 0)) throw bad(9, `'N' field must be a positive integer, but found ${show(arg["N"])}`);
    if ("alpha" in arg && (!isNumber(arg["alpha"]) || !(numberOf(arg["alpha"]) > 0 && numberOf(arg["alpha"]) < 1))) throw bad(9, `'alpha' must be between 0 and 1 (exclusive), found alpha: ${show(arg["alpha"])}`);
    const n = "N" in arg ? numberOf(arg["N"]) : undefined;
    const alpha = numberOf(arg["alpha"] ?? 0);
    // With `N` the server reckons in decimals, all the way along.
    const share = n === undefined ? alpha : divideDecimal(2, n + 1);
    const rest = n === undefined ? 1 - alpha : decimal(1, decimal(share, -1, "*"), "+");
    const step = (v: Val, now: Val): Val => add(multiply(v, share), multiply(now, rest));
    const f = compile(arg["input"], ctx.scope);
    return (rows, i) => {
      let now: Val = null;
      for (let k = 0; k <= i; k++) {
        const v = f(rows[k]!.env);
        if (isNumber(v)) now = now === null ? v : step(v, now);
        else if (k === i) return null;
      }
      return isDecimal(f(rows[i]!.env)) ? now : numberOf(now);
    };
  },
  $derivative: (arg, by, ctx, spec) => slope("$derivative", arg, by, ctx, spec, (points, unit) => {
    const [a, b] = [points[0], points.at(-1)];
    if (!a || !b || a === b || a.y === null || b.y === null || b.x === a.x) return null;
    return (b.y - a.y) / ((b.x - a.x) / unit);
  }),
  $integral: (arg, by, ctx, spec) => slope("$integral", arg, by, ctx, spec, (points, unit) => {
    let sum = 0;
    for (let k = 1; k < points.length; k++) sum += ((points[k]!.y! + points[k - 1]!.y!) * (points[k]!.x - points[k - 1]!.x)) / 2;
    return points.length ? sum / unit : null;
  }),
  $covariancePop: (arg, by, ctx, spec) => covariance(arg, by, ctx, spec, false),
  $covarianceSamp: (arg, by, ctx, spec) => covariance(arg, by, ctx, spec, true),
  $locf(arg, _by, ctx) {
    const f = compile(arg, ctx.scope);
    return (rows, i) => {
      for (let k = i; k >= 0; k--) {
        const v = f(rows[k]!.env);
        if (v !== undefined && v !== null) return v;
      }
      return null;
    };
  },
  $linearFill(arg, by, ctx) {
    oneSort("$linearFill", by, 605001);
    const f = compile(arg, ctx.scope);
    return (rows, i, key) => {
      const v = f(rows[i]!.env);
      if (v !== undefined && v !== null) {
        if (!isNumber(v)) throw bad(605003, `Value to be filled must be numeric or nullish`);
        return v;
      }
      const near = (step: number): number => {
        for (let k = i + step; k >= 0 && k < rows.length; k += step) if (isNumber(f(rows[k]!.env))) return k;
        return -1;
      };
      const [a, b] = [near(-1), near(1)];
      if (a < 0 || b < 0) return null;
      const [ya, yb] = [numberOf(f(rows[a]!.env)), numberOf(f(rows[b]!.env))];
      const [xa, xb, x] = [num(key[a]), num(key[b]), num(key[i])];
      return ya + (x - xa) * ((yb - ya) / (xb - xa));
    };
  },
};

interface Point {
  x: number;
  y: number | null;
}
function slope(op: string, arg: Val, by: Doc | undefined, ctx: Context, spec: Doc, finish: (points: Point[], unit: number) => number | null): Compute {
  oneSort(op, by, 5624900);
  if (!isDoc(arg) || !Object.hasOwn(arg, "input")) throw bad(9, `${op} requires an 'input' expression`);
  for (const k of Object.keys(arg)) if (k !== "input" && k !== "unit") throw bad(9, `${op} got unexpected argument: ${k}`);
  if (arg["unit"] !== undefined && !UNIT_MS[arg["unit"]]) throw bad(5490710, "unit must be 'week' or smaller");
  if (spec["window"] === undefined && op === "$derivative") throw bad(5371100, "$derivative requires explicit window bounds");
  const unit = arg["unit"] === undefined ? 1 : UNIT_MS[arg["unit"]]!;
  const f = compile(arg["input"], ctx.scope);
  const bounds = window(spec["window"], by);
  return (rows, i, key) => {
    const [from, to] = bounds(rows.length, i, key);
    const points: Point[] = [];
    for (let k = Math.max(0, from); k <= Math.min(rows.length - 1, to); k++) {
      const x = key[k];
      if (arg["unit"] !== undefined && !(x instanceof Date)) throw bad(5624900, `${op} with 'unit' expects the sortBy field to be a Date`);
      if (arg["unit"] === undefined && x instanceof Date) throw bad(5624901, `${op} where the sortBy is a Date requires a 'unit'`);
      const y = f(rows[k]!.env);
      if (op === "$integral" && !isNumber(y)) continue;
      points.push({ x: num(x), y: isNumber(y) ? numberOf(y) : null });
    }
    return finish(points, unit);
  };
}

function covariance(arg: Val, by: Doc | undefined, ctx: Context, spec: Doc, sample: boolean): Compute {
  if (!Array.isArray(arg) || arg.length !== 2) throw bad(9, "Must supply two expressions to covariance");
  const [fx, fy] = arg.map((x) => compile(x, ctx.scope)) as [ReturnType<typeof compile>, ReturnType<typeof compile>];
  const bounds = window(spec["window"], by);
  return (rows, i, key) => {
    const [from, to] = bounds(rows.length, i, key);
    let n = 0;
    let mx = 0;
    let my = 0;
    let c = 0;
    for (let k = Math.max(0, from); k <= Math.min(rows.length - 1, to); k++) {
      const [x, y] = [fx(rows[k]!.env), fy(rows[k]!.env)];
      if (!isNumber(x) || !isNumber(y)) continue;
      n++;
      const dx = numberOf(x) - mx;
      mx += dx / n;
      my += (numberOf(y) - my) / n;
      c += dx * (numberOf(y) - my);
    }
    if (n === 0 || (sample && n < 2)) return null;
    return c / (sample ? n - 1 : n);
  };
}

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
