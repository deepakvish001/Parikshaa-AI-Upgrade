import { MongoError, notHere } from "./errors.js";
import { compileRegex, toRegExp } from "./regex.js";
import { compileSchema } from "./schema.js";
import {
  type Collate, type Doc, type Val, compare, compareNumbers, compareStrings, isBinary, isDoc, isLong, isNumber, isRegex, own, rank, same, show, TYPE_NUMBERS, typeName,
} from "./values.js";

// A filter, as MongoDB reads one: `parse` turns it into a function of a document, or fails with the server's own error.

export interface Seen {
  /** The place, in the first array the path crosses, of the element that matched: what `$` in an update means. */
  position?: number | undefined;
  /** An update that counts as a change though it leaves everything as it was. */
  forced?: boolean;
}
export type Match = (doc: Val, seen?: Seen) => boolean;
export interface MatchOptions {
  collate?: Collate;
  /** Reads `$expr`; without it (a validator of old, an array filter) the operator is refused. */
  expr?: ((e: Val) => (doc: Doc) => Val) | undefined;
}
/** Tells whether one value the path leads to is what is asked. `undefined` stands for a missing field. */
type Test = (v: Val, seen?: Seen) => boolean;
type Visit = (v: Val, index: number | undefined, whole: boolean) => boolean;

const INDEX = /^(0|[1-9]\d*)$/;

/**
 * Every value a path leads to, as the server walks it: into each document of an array, by index too, and at its end into the
 * array's elements (`spread`) and then the array itself. Stops at the first `visit` that says true.
 */
export function walk(root: Val, path: string[], spread: boolean, visit: Visit, from = 0, index?: number): boolean {
  let v = root;
  for (let i = from; i < path.length; i++) {
    v = isDoc(v) ? own(v, path[i]!) : undefined;
    if (Array.isArray(v)) return inArray(v, path, i + 1, spread, visit, index);
  }
  return visit(v, index, true);
}

function inArray(list: Val[], path: string[], next: number, spread: boolean, visit: Visit, index?: number): boolean {
  if (next === path.length) {
    if (spread) for (let i = 0; i < list.length; i++) if (visit(list[i], index ?? i, false)) return true;
    return visit(list, index, true);
  }
  const piece = path[next]!;
  const at = INDEX.test(piece) ? Number(piece) : -1;
  for (let i = 0; i < list.length; i++) {
    const v = list[i];
    if (isDoc(v) && walk(v, path, spread, visit, next, index ?? i)) return true;
    if (i !== at) continue;
    // Asked for by its number: this is not "the element that matched" of an update's `$`.
    if (next + 1 === path.length) {
      if (visit(v, index, false)) return true;
    } else if (isDoc(v)) {
      if (walk(v, path, spread, visit, next + 1, index)) return true;
    } else if (Array.isArray(v) && inArray(v, path, next + 1, spread, visit, index)) return true;
  }
  return false;
}

const bad = (message: string, code = 2): MongoError => new MongoError(code, message);

export function parse(filter: Val, options: MatchOptions = {}): Match {
  if (!isDoc(filter)) throw bad(`Expected field filterto be of type object`, 14);
  const all: Ranked[] = [];
  // `$expr` is asked last: the server too tries the plain conditions first, and an expression may fail on what they leave out.
  for (const key of Object.keys(filter).sort((a, b) => Number(late(filter, a)) - Number(late(filter, b)))) {
    const v = filter[key];
    if (key.startsWith("$")) {
      const m = top(key, v, options);
      if (m) all.push({ m, rank: key === "$expr" ? 99 : (RANKS[key] ?? 40), path: "" });
    } else all.push(...field(key, v, options));
  }
  return inOrder(all);
}

/** The order the server asks conditions in. It shows in one place: `$` means the element that the last of them matched. */
const RANKS: Record<string, number> = {
  $and: 1, $or: 2, $elemMatch: 3, $size: 5, $eq: 6, $all: 6, $lte: 7, $lt: 8, $gt: 9, $gte: 10, $regex: 11, $mod: 12, $exists: 13, $in: 14, $ne: 20, $nin: 20, $not: 20, $nor: 21, $type: 22,
};
interface Ranked {
  m: Match;
  rank: number;
  path: string;
}
const inOrder = (all: Ranked[]): Match => allOf(all.map((x, i) => ({ ...x, i })).sort((a, b) => a.rank - b.rank || compareStrings(a.path, b.path) || a.i - b.i).map((x) => x.m));

/** Whether a part of a filter has an expression in it. */
const late = (f: Doc, k: string): boolean => k === "$expr" || ((k === "$and" || k === "$or" || k === "$nor") && Array.isArray(f[k]) && f[k].some((x: Val) => isDoc(x) && Object.keys(x).some((y) => late(x, y))));

const allOf = (all: Match[]): Match => (all.length === 1 ? all[0]! : (d, seen) => all.every((m) => m(d, seen)));

function clauses(name: string, v: Val, options: MatchOptions): Match[] {
  if (!Array.isArray(v)) throw bad(`${name} argument must be an array`);
  if (!v.length) throw bad(`${name} argument must be a non-empty array`);
  return v.map((x) => {
    if (!isDoc(x)) throw bad(`${name} argument's entries must be objects`);
    return parse(x, options);
  });
}

function top(key: string, v: Val, options: MatchOptions): Match | undefined {
  switch (key) {
    case "$and": {
      const all = clauses(key, v, options).map((m, i) => ({ m, last: Object.keys(v[i]).some((k) => late(v[i], k)) }));
      return allOf([...all.filter((x) => !x.last), ...all.filter((x) => x.last)].map((x) => x.m));
    }
    case "$or": {
      const any = clauses(key, v, options);
      return (d, seen) => any.some((m) => m(d, seen));
    }
    case "$nor": {
      const none = clauses(key, v, options);
      return (d) => !none.some((m) => m(d));
    }
    case "$expr": {
      if (!options.expr) throw bad("$expr is not allowed in this context", 224);
      const value = options.expr(v);
      return (d) => truthy(value(d));
    }
    case "$comment":
      return undefined;
    case "$alwaysTrue":
      return () => true;
    case "$alwaysFalse":
      return () => false;
    case "$jsonSchema":
      if (!isDoc(v)) throw bad("$jsonSchema must be an object", 14);
      {
        const broken = compileSchema(v);
        return (d) => !broken(d).length;
      }
    case "$sampleRate": {
      if (!isNumber(v)) throw bad("argument to $sampleRate must be a numeric type");
      return () => Math.random() < Number(v);
    }
    case "$text":
      throw notHere("text search ($text)");
    case "$where":
      throw notHere("$where: write the condition with query operators or $expr");
  }
  if (key === "$not") throw bad("unknown top level operator: $not. If you are trying to negate an entire expression, use $nor.");
  throw bad(`unknown top level operator: ${key}. If you have a field name that starts with a '$' symbol, consider using $getField or $setField.`);
}

export const truthy = (v: Val): boolean => !(v === undefined || v === null || v === false || (isNumber(v) && compareNumbers(v, 0) === 0));

const isOperators = (v: Val): v is Doc => {
  if (!isDoc(v)) return false;
  const first = Object.keys(v)[0];
  return first !== undefined && first.startsWith("$") && first !== "$ref" && first !== "$id" && first !== "$db";
};

function field(name: string, v: Val, options: MatchOptions): Ranked[] {
  const path = name.split(".");
  if (!isOperators(v)) return [{ m: onPath(path, true, equals(v, options.collate, true)), rank: RANKS[isRegex(v) ? "$regex" : "$eq"]!, path: name }];
  // `$options` belongs to `$regex` and makes no condition of its own.
  return Object.keys(v).flatMap((op) => operators(path, op === "$regex" && "$options" in v ? { $regex: v["$regex"], $options: v["$options"] } : op === "$options" && "$regex" in v ? {} : { [op]: v[op] }, options).map((m) => ({ m, rank: RANKS[op] ?? 30, path: name })));
}

const onPath = (path: string[], spread: boolean, test: Test): Match => (d, seen) =>
  walk(d, path, spread, (v, index) => {
    if (!test(v, seen)) return false;
    if (seen && index !== undefined) seen.position = index;
    return true;
  });
const never = (m: Match): Match => (d) => !m(d);

/** `{$gt: 1, $lt: 5}` on a path. */
function operators(path: string[], spec: Doc, options: MatchOptions): Match[] {
  const out: Match[] = [];
  for (const op of Object.keys(spec)) {
    const v = spec[op];
    switch (op) {
      case "$not": {
        if (isRegex(v)) out.push(never(onPath(path, true, equals(v, options.collate, true))));
        else {
          if (!isDoc(v)) throw bad("$not argument must be a regex or an object");
          if (!Object.keys(v).length) throw bad("$not argument must be a non-empty object");
          for (const k of Object.keys(v)) if (!k.startsWith("$")) throw bad(`unknown operator: ${k}`);
          out.push(never(allOf(operators(path, v, options))));
        }
        break;
      }
      case "$ne":
        if (isRegex(v)) throw bad("Can't have regex as arg to $ne.");
        out.push(never(onPath(path, true, equals(v, options.collate, false))));
        break;
      case "$nin":
        out.push(never(onPath(path, true, oneOf(op, v, options.collate))));
        break;
      case "$exists": {
        const there = onPath(path, true, (x) => x !== undefined);
        out.push(truthy(v) ? there : never(there));
        break;
      }
      case "$all":
        out.push(allMatch(path, v, options));
        break;
      case "$size": {
        const n = Number(v);
        if (!isNumber(v)) throw bad(`Failed to parse $size. Expected a number in: $size: ${show(v)}`);
        if (!Number.isInteger(n)) throw bad(`Failed to parse $size. Expected an integer: $size: ${show(v)}`);
        if (n < 0) throw bad(`Failed to parse $size. Expected a non-negative number in: $size: ${show(v)}`);
        out.push(onPath(path, false, (x) => Array.isArray(x) && x.length === n));
        break;
      }
      case "$elemMatch": {
        const test = elemMatch(v, options);
        // Its own place is the one `$` means, whatever array is around it.
        out.push((d, seen) => walk(d, path, false, (x) => Array.isArray(x) && test(x, seen)));
        break;
      }
      case "$type": {
        const types = typeSet(v, path.join("."));
        out.push(onPath(path, true, (x) => types.has(typeName(x)) || (types.has("number") && isNumber(x))));
        break;
      }
      case "$comment":
        throw bad("unknown operator: $comment");
      case "$options":
        if (!("$regex" in spec)) throw bad("$options needs a $regex");
        break;
      default: {
        out.push(onPath(path, true, leaf(op, v, spec, options, path.join("."))));
      }
    }
  }
  return out;
}

const FIELD_OPERATORS = new Set([
  "$eq", "$ne", "$gt", "$gte", "$lt", "$lte", "$in", "$nin", "$exists", "$type", "$regex", "$options", "$mod", "$all", "$size", "$elemMatch", "$bitsAllSet", "$bitsAnySet",
  "$bitsAllClear", "$bitsAnyClear",
]);
export const isFieldOperator = (name: string): boolean => FIELD_OPERATORS.has(name);

const ALIASES = new Set(["number", ...Object.keys(TYPE_NUMBERS)]);
export function typeSet(v: Val, what = "$type"): Set<string> {
  const out = new Set<string>();
  const list = Array.isArray(v) ? v : [v];
  if (!list.length) throw bad(`${what} must match at least one type`, 9);
  for (const t of list) {
    if (typeof t === "string") {
      if (!ALIASES.has(t)) throw bad(`Unknown type name alias: ${t}`);
      out.add(t);
    } else if (isNumber(t)) {
      const name = Object.keys(TYPE_NUMBERS).find((k) => TYPE_NUMBERS[k] === Number(t));
      if (!name) throw bad(`Invalid numerical type code: ${t}`);
      out.add(name);
    } else throw bad("type must be represented as a number or a string", 14);
  }
  return out;
}

/** A test of one value, for the operators that ask nothing of the path. */
function leaf(op: string, v: Val, spec: Doc, options: MatchOptions, name: string): Test {
  switch (op) {
    case "$eq":
      return equals(v, options.collate, false);
    case "$gt": case "$gte": case "$lt": case "$lte":
      return ordered(op, v, options.collate, name);
    case "$in":
      return oneOf(op, v, options.collate);
    case "$regex": {
      let pattern: string;
      let flags = "";
      if (isRegex(v)) {
        pattern = v.pattern;
        flags = v.options;
        if (v.options && spec["$options"]) throw bad("options set in both $regex and $options", 51075);
      } else if (typeof v === "string") pattern = v;
      else throw bad("$regex has to be a string");
      if ("$options" in spec) {
        if (typeof spec["$options"] !== "string") throw bad("$options has to be a string");
        flags = spec["$options"] || flags;
      }
      const re = toRegExp(pattern, flags);
      return (x) => (typeof x === "string" ? re.test(x) : isRegex(x) && x.pattern === pattern && x.options === flags);
    }
    case "$mod": {
      if (!Array.isArray(v)) throw bad("malformed mod, needs to be an array");
      if (v.length < 2) throw bad("malformed mod, not enough elements");
      if (v.length > 2) throw bad("malformed mod, too many elements");
      if (!isNumber(v[0])) throw bad("malformed mod, divisor not a number");
      if (!isNumber(v[1])) throw bad("malformed mod, remainder not a number");
      const by = Math.trunc(Number(v[0]));
      const left = Math.trunc(Number(v[1]));
      if (!Number.isFinite(by) || !Number.isFinite(left)) throw bad("malformed mod, divisor value is invalid :: caused by :: Unable to coerce NaN/Inf to integral type");
      if (by === 0) throw bad("divisor cannot be 0");
      return (x) => (isLong(x) ? Number(x.toBigInt() % BigInt(by)) === left : isNumber(x) && Number.isFinite(Number(x)) && Math.trunc(Number(x)) % by === left);
    }
    case "$bitsAllSet": case "$bitsAnySet": case "$bitsAllClear": case "$bitsAnyClear":
      return bits(op, v, name);
    case "$near": case "$nearSphere": case "$geoWithin": case "$geoIntersects": case "$within": case "$geoNear": case "$maxDistance": case "$minDistance":
      throw notHere(`location queries (${op})`);
    case "$expr": case "$and": case "$or": case "$nor": case "$where": case "$text": case "$jsonSchema":
      throw bad(`unknown operator: ${op}`);
  }
  throw bad(`unknown operator: ${op}`);
}

function bits(op: string, v: Val, name: string): Test {
  let mask = 0n;
  if (Array.isArray(v)) {
    for (const p of v) {
      if (!isNumber(p) || !Number.isInteger(Number(p))) throw bad(`Failed to parse bit position. Expected an integer: ${v.indexOf(p)}: ${show(p)}`);
      if (Number(p) < 0) throw bad(`Failed to parse bit position. Expected a non-negative number in: ${v.indexOf(p)}: ${show(p)}`);
      mask |= 1n << BigInt(Number(p));
    }
  } else if (isNumber(v)) {
    if (!Number.isInteger(Number(v))) throw bad(`Expected an integer: ${op}: ${show(v)}`, 9);
    if (Number(v) < 0) throw bad(`Expected a non-negative number in: ${op}: ${show(v)}`, 9);
    mask = BigInt(Number(v));
  } else if (isBinary(v)) throw notHere(`${op} with binary data`);
  else throw bad(`${name} takes an Array, a number, or a BinData but received: ${op}: ${show(v)}`);
  return (x) => {
    if (isBinary(x)) throw notHere(`${op} on binary data`);
    if (!isNumber(x) || !Number.isInteger(Number(x)) || !Number.isSafeInteger(Number(x))) return false;
    const n = BigInt.asUintN(64, BigInt(Number(x))) | (Number(x) < 0 ? ~0n << 64n : 0n);
    const set = n & mask;
    if (op === "$bitsAllSet") return set === mask;
    if (op === "$bitsAnySet") return set !== 0n;
    if (op === "$bitsAllClear") return set === 0n;
    return set !== mask;
  };
}

/** Equality. A regular expression by itself (`{a: /x/}`) is a search; behind `$eq` it is a value. */
function equals(v: Val, collate: Collate, regexSearches: boolean): Test {
  if (isRegex(v) && regexSearches) {
    const re = compileRegex(v);
    return (x) => (typeof x === "string" ? re.test(x) : isRegex(x) && same(x, v));
  }
  if (v === undefined) throw bad("cannot compare to undefined");
  if (v === null) return (x) => x === null || x === undefined;
  return (x) => x !== undefined && same(x, v, collate);
}

function ordered(op: string, v: Val, collate: Collate, name: string): Test {
  if (isRegex(v)) throw bad(`Can't have RegEx as arg to non-equality predicate over field '${name}'.`);
  const r = rank(v);
  if (r === 5) return op === "$gte" || op === "$lte" ? (x) => x === null || x === undefined : () => false;
  if (Number.isNaN(v)) return op === "$gte" || op === "$lte" ? (x) => Number.isNaN(x) : () => false;
  const holds = op === "$gt" ? (c: number) => c > 0 : op === "$gte" ? (c: number) => c >= 0 : op === "$lt" ? (c: number) => c < 0 : (c: number) => c <= 0;
  const edge = r === -1 || r === 127;
  return (x) => {
    if (x === undefined && !edge) return false;
    if (rank(x) !== r && !edge) return false;
    if (Number.isNaN(x)) return false;
    return holds(compare(x, v, collate));
  };
}

function oneOf(op: string, v: Val, collate: Collate): Test {
  if (!Array.isArray(v)) throw bad(`${op} needs an array`);
  for (const x of v) if (isOperators(x)) throw bad(`cannot nest $ under ${op}`);
  const tests = v.map((x) => equals(x, collate, true));
  return (x) => tests.some((t) => t(x));
}

function elemMatch(v: Val, options: MatchOptions): (list: Val[], seen?: Seen) => boolean {
  if (!isDoc(v)) throw bad("$elemMatch needs an Object");
  // Of values (`{$gt: 1}`) when it holds operators, unless they are the ones that join filters; else of documents.
  const first = Object.keys(v)[0];
  const ofValues = isOperators(v) && !["$and", "$or", "$nor", "$expr", "$where", "$jsonSchema"].includes(first!);
  let test: Match;
  if (ofValues) {
    // Of the element itself: a list in the list is one value here, not the values in it.
    test = allOf(operators([], v, options));
  } else {
    const inner = parse(v, options);
    test = (x) => (isDoc(x) || Array.isArray(x)) && inner(Array.isArray(x) ? { ...x } : x);
  }
  return (list, seen) => {
    const i = list.findIndex((x) => test(x));
    if (i < 0) return false;
    if (seen) seen.position = i;
    return true;
  };
}

function allMatch(path: string[], v: Val, options: MatchOptions): Match {
  if (!Array.isArray(v)) throw bad("$all needs an array");
  if (!v.length) return () => false;
  if (isDoc(v[0]) && "$elemMatch" in v[0]) {
    return allOf(v.map((x) => {
      if (!isDoc(x) || !("$elemMatch" in x)) throw bad("$all/$elemMatch has to be consistent");
      return allOf(operators(path, x, options));
    }));
  }
  return allOf(v.map((x) => {
    if (isDoc(x) && "$elemMatch" in x) throw bad("no $ expressions in $all");
    if (isOperators(x)) throw bad("no $ expressions in $all");
    return onPath(path, true, equals(x, options.collate, true));
  }));
}
