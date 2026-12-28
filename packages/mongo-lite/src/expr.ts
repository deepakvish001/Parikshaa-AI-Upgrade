import { randomInt } from "node:crypto";
import { MongoError, notHere } from "./errors.js";
import { type Collated, compareWith } from "./collation.js";
import {
  addTo, dateFromParts, dateParts, difference, formatDate, parseByFormat, parseDate, PARTS, toDate, truncate, unitOf, weekStart, zoneOf,
} from "./dates.js";
import { deviation, divideDecimal, numberOf, percentiles, roundAt, Sum } from "./numbers.js";
import { toRegExp } from "./regex.js";
import { add, multiply } from "./update.js";
import {
  type Doc, type Val, Binary, compare, compareNumbers, copy, Decimal128, isBinary, isDecimal, isDoc, isLong, isNumber, isObjectId, isRegex, isTimestamp, keyOf,
  Long, ObjectId, own, put, show, TYPE_NUMBERS, typeName,
} from "./values.js";

// The aggregation language: `compile` reads an expression once, with the server's own errors, and gives a function of a document.
// Paths, variables, missing fields, comparison and arithmetic are written here, because the libraries that exist do them a little
// differently from MongoDB: mingo, which we began with, truncated a day in another time zone wrongly and compared lists by sorting them.

export interface Env {
  root: Val;
  vars: Vars | undefined;
}
interface Vars {
  name: string;
  value: Val;
  up: Vars | undefined;
}
export type Fn = (env: Env) => Val;
export interface Scope {
  /** Names of the variables that may be used here. */
  names: ReadonlySet<string>;
  collated?: Collated | undefined;
  now: Date;
  /** Errors of parts that are the same for every document: the server works those out first, and says so. */
  failures?: MongoError[] | undefined;
}
const SYSTEM = new Set(["ROOT", "CURRENT", "REMOVE", "NOW", "CLUSTER_TIME", "DESCEND", "PRUNE", "KEEP", "SEARCH_META", "USER_ROLES"]);

const err = (code: number, message: string): MongoError => new MongoError(code, message);
const nil = (v: Val): boolean => v === undefined || v === null;
export const isTrue = (v: Val): boolean => !(nil(v) || v === false || (isNumber(v) && compareNumbers(v, 0) === 0));
const missingToNull = (v: Val): Val => (v === undefined ? null : v);

export const scopeWith = (s: Scope, ...names: string[]): Scope => ({ ...s, names: new Set([...s.names, ...names]) });
export const bind = (env: Env, name: string, value: Val): Env => ({ root: env.root, vars: { name, value, up: env.vars } });

function variable(env: Env, name: string): Val {
  for (let v = env.vars; v; v = v.up) if (v.name === name) return v.value;
  return undefined;
}

/** A path in an expression: into every document of an array, and never by index. */
export function at(v: Val, path: string[], i = 0): Val {
  for (; i < path.length; i++) {
    if (Array.isArray(v)) {
      const out: Val[] = [];
      for (const x of v) {
        if (!isDoc(x)) continue;
        const got = at(x, path, i);
        if (got !== undefined) out.push(got);
      }
      return out;
    }
    if (!isDoc(v)) return undefined;
    v = own(v, path[i]!);
  }
  return v;
}

export const CONSIDER = "Consider using $getField or $setField for a field path with '.' or '$'. :: caused by :: ";
export function checkFieldPath(path: string): string[] {
  if (path === "") throw err(40352, "FieldPath cannot be constructed with empty string");
  const parts = path.split(".");
  if (path.endsWith(".")) throw err(40353, "FieldPath must not end with a '.'.");
  for (const p of parts) {
    if (p === "") throw err(15998, `${CONSIDER}FieldPath field names may not be empty strings.`);
    if (p.startsWith("$")) throw err(16410, `${CONSIDER}FieldPath field names may not start with '$', given '${p}'.`);
    if (p.includes("\0")) throw err(16411, "FieldPath field names may not contain '\\0'.");
  }
  return parts;
}

export function compile(e: Val, scope: Scope): Fn {
  if (typeof e === "string" && e.startsWith("$")) return pathOf(e, scope);
  if (Array.isArray(e)) {
    const all = e.map((x) => compile(x, scope));
    return (env) => all.map((f) => missingToNull(f(env)));
  }
  if (!isDoc(e)) return () => e;
  const keys = Object.keys(e);
  const first = keys.find((k) => k.startsWith("$"));
  if (first === undefined) {
    const fields = keys.map((k): [string, Fn] => {
      if (k.includes(".")) throw err(16412, `FieldPath field names may not contain '.'. Consider using $getField or $setField.`);
      return [k, compile(e[k], scope)];
    });
    return (env) => {
      const out: Doc = {};
      for (const [k, f] of fields) {
        const v = f(env);
        if (v !== undefined) put(out, k, v);
      }
      return out;
    };
  }
  if (keys.length > 1) {
    if (!keys[0]!.startsWith("$")) throw err(16410, `${CONSIDER}FieldPath field names may not start with '$', given '${first}'.`);
    throw err(15983, `an expression specification must contain exactly one field, the name of the expression. Found ${keys.length} fields in ${show(e)}, while parsing object ${show(e)}`);
  }
  const f = operator(first, e[first], scope);
  if (!scope.failures || !fixed(e)) return f;
  try {
    const v = f({ root: {}, vars: undefined });
    return () => v;
  } catch (x) {
    if (!(x instanceof MongoError)) throw x;
    scope.failures.push(x.code === 238 ? x : new MongoError(x.code, `Failed to optimize pipeline :: caused by :: ${x.message}`));
    return f;
  }
}

/** Operators the server does not work out ahead, whatever they are given. */
const NEVER_AHEAD = new Set(["$rand", "$map", "$filter", "$reduce", "$zip", "$sortArray", "$let", "$firstN", "$lastN", "$maxN", "$minN", "$getField", "$setField", "$unsetField", "$replaceOne", "$replaceAll", "$regexMatch", "$regexFind", "$regexFindAll", "$function", "$median", "$percentile"]);
function fixed(e: Val): boolean {
  if (typeof e === "string") return !e.startsWith("$");
  if (Array.isArray(e)) return e.every(fixed);
  if (!isDoc(e)) return true;
  return Object.keys(e).every((k) => k === "$literal" || k === "$const" || (!NEVER_AHEAD.has(k) && fixed(e[k])));
}

function pathOf(e: string, scope: Scope): Fn {
  if (!e.startsWith("$$")) {
    if (e === "$") throw err(16872, `'$' by itself is not a valid FieldPath`);
    const path = checkFieldPath(e.slice(1));
    return scope.names.has("CURRENT") ? (env) => at(variable(env, "CURRENT"), path) : (env) => at(env.root, path);
  }
  const [name, ...rest] = e.slice(2).split(".") as [string, ...string[]];
  if (name === "") throw err(9, "empty variable names are not allowed");
  const path = rest.length ? checkFieldPath(rest.join(".")) : [];
  if (scope.names.has(name)) return (env) => at(variable(env, name), path);
  if (!SYSTEM.has(name)) {
    if (!/^[a-z\u0080-\uffff]/.test(name)) throw err(17276, `Use of undefined variable: ${name}`);
    throw err(17276, `Use of undefined variable: ${name}`);
  }
  switch (name) {
    case "ROOT": case "CURRENT": return (env) => at(env.root, path);
    case "REMOVE": return () => undefined;
    case "NOW": return () => (path.length ? undefined : scope.now);
    case "DESCEND": case "PRUNE": case "KEEP": throw err(17276, `Use of undefined variable: ${name}`);
  }
  throw notHere(`the variable $$${name}`);
}

type Body = (args: Val[], scope: Scope, env: Env) => Val;
interface Op {
  min: number;
  max: number;
  body: Body;
}
const OPS: Record<string, Op> = {};
const op = (name: string, min: number, max: number, body: Body): void => {
  OPS[name] = { min, max, body };
};
const SPECIAL: Record<string, (arg: Val, scope: Scope, name: string) => Fn> = {};

function operator(name: string, arg: Val, scope: Scope): Fn {
  const special = own(SPECIAL, name);
  if (special) return special(arg, scope, name);
  const o = own(OPS, name) as Op | undefined;
  if (!o) throw err(168, `Unrecognized expression '${name}'`);
  const list = Array.isArray(arg) ? arg : [arg];
  if (name === "$setEquals" && list.length < 2) throw err(17045, `$setEquals needs at least two arguments had: ${list.length}`);
  if (name in TARGETS && list.length !== 1) throw err(50723, `${name} requires a single argument, got ${list.length}`);
  if (list.length < o.min || list.length > o.max) {
    throw err(16020, o.min === o.max
      ? `Expression ${name} takes exactly ${o.min} arguments. ${list.length} were passed in.`
      : `Expression ${name} takes at least ${o.min} arguments, and at most ${o.max}, but ${list.length} were passed in.`);
  }
  const args = list.map((x) => compile(x, scope));
  // These stop at the first null, and never look at what comes after it.
  // The parts that never change are worked out together beforehand: all of them, or, where the order counts, those side by side.
  const runs = COMMUTES.has(name) ? [list.filter(fixed)] : name === "$concat" || name === "$concatArrays" ? besides(list) : [];
  for (const same of runs) {
    if (!scope.failures || same.length < 2 || same.length === list.length) continue;
    try {
      o.body(same.map((x) => compile(x, scope)({ root: {}, vars: undefined })), scope, { root: {}, vars: undefined });
    } catch (e) {
      if (!(e instanceof MongoError)) throw e;
      scope.failures.push(e.code === 238 ? e : err(e.code, `Failed to optimize pipeline :: caused by :: ${e.message}`));
    }
  }
  if (IN_TURN.has(name)) return (env) => o.body(inTurn(args, env) as unknown as Val[], scope, env);
  return (env) => o.body(args.map((f) => f(env)), scope, env);
}
function besides(list: Val[]): Val[][] {
  const out: Val[][] = [[]];
  for (const x of list) {
    if (fixed(x)) out.at(-1)!.push(x);
    else out.push([]);
  }
  return out;
}
const COMMUTES = new Set(["$add", "$multiply", "$setUnion", "$setIntersection"]);
const IN_TURN = new Set(["$add", "$multiply", "$concat", "$concatArrays", "$setUnion", "$setIntersection", "$bitAnd", "$bitOr", "$bitXor"]);
function* inTurn(args: Fn[], env: Env): Generator<Val> {
  for (const f of args) yield f(env);
}

/** An operator that takes a document of named parts. */
function named(arg: Val, name: string, scope: Scope, need: string[], may: string[], codes: { notObject?: [number, string]; unknown?: (k: string) => MongoError; missing?: (k: string) => MongoError } = {}): Record<string, Fn | undefined> {
  if (!isDoc(arg)) throw err(codes.notObject?.[0] ?? 40065, codes.notObject?.[1] ?? `${name} only supports an object as its argument`);
  const out: Record<string, Fn | undefined> = {};
  for (const k of Object.keys(arg)) {
    if (!need.includes(k) && !may.includes(k)) throw codes.unknown?.(k) ?? err(40415, `Unrecognized argument to ${name}: ${k}`);
    out[k] = compile(arg[k], scope);
  }
  for (const k of need) if (!out[k]) throw codes.missing?.(k) ?? err(40414, `Missing '${k}' parameter to ${name}`);
  return out;
}

const cmp = (scope: Scope, a: Val, b: Val): number => compareWith(scope.collated, a, b);

// ---- Arithmetic

const numeric = (name: string, v: Val, code = 28765): void => {
  if (!isNumber(v)) throw err(code, `${name} only supports numeric types, not ${typeName(v)}`);
};

op("$add", 0, Infinity, (args) => {
  let date: number | undefined;
  let sum: Val = 0;
  for (const v of args) {
    if (nil(v)) return null;
    if (v instanceof Date) {
      if (date !== undefined) throw err(16612, "only one date allowed in an $add expression");
      date = v.getTime();
    } else if (isNumber(v)) sum = add(sum, v);
    else throw err(14, `$add only supports numeric or date types, not ${typeName(v)}`);
  }
  return date === undefined ? sum : new Date(date + Number(roundAt(numberOf(sum), 0, false)));
});
op("$multiply", 0, Infinity, (args) => {
  let out: Val = 1;
  for (const v of args) {
    if (nil(v)) return null;
    if (!isNumber(v)) throw err(14, `$multiply only supports numeric types, not ${typeName(v)}`);
    out = multiply(out, v);
  }
  return out;
});
op("$subtract", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (a instanceof Date) {
    if (b instanceof Date) return a.getTime() - b.getTime();
    if (isNumber(b)) return new Date(a.getTime() - Number(roundAt(numberOf(b), 0, false)));
  }
  if (!isNumber(a) || !isNumber(b)) throw err(14, `can't $subtract ${typeName(b)} from ${typeName(a)}`);
  return add(a, multiply(b, -1));
});
op("$divide", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (!isNumber(a) || !isNumber(b)) throw err(14, `$divide only supports numeric types, not ${typeName(a)} and ${typeName(b)}`);
  if (compareNumbers(b, 0) === 0) throw err(2, "can't $divide by zero");
  if (isDecimal(a) || isDecimal(b)) return divideDecimal(a, b);
  return Number(a) / Number(b);
});
op("$mod", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (!isNumber(a) || !isNumber(b)) throw err(16611, `$mod only supports numeric types, not ${typeName(a)} and ${typeName(b)}`);
  if (compareNumbers(b, 0) === 0) throw err(16610, "can't $mod by zero");
  if (isDecimal(a) || isDecimal(b)) {
    const q = roundAt(divideDecimal(a, b), 0, true);
    return add(a, multiply(multiply(q, b), -1));
  }
  if (isLong(a) || isLong(b)) return add(Long.fromBigInt(BigInt(String(a)) % BigInt(String(b))), 0);
  const r = a % b;
  return Object.is(r, -0) && Number.isInteger(a) && Number.isInteger(b) ? 0 : r;
});
const one = (name: string, f: (n: number) => number, check?: (v: Val) => void, wholeStays = false): void =>
  op(name, 1, 1, ([v]) => {
    if (nil(v)) return null;
    numeric(name, v);
    check?.(v);
    if (isDecimal(v)) {
      if (name === "$ceil" || name === "$floor") {
        const cut = roundAt(v, 0, true);
        const c = compareNumbers(cut, v);
        return c === 0 ? cut : name === "$ceil" && c < 0 ? add(cut, 1) : name === "$floor" && c > 0 ? add(cut, -1) : cut;
      }
      if (name === "$abs") return compareNumbers(v, 0) < 0 ? multiply(v, -1) : v;
      return Decimal128.fromString(String(f(numberOf(v))));
    }
    if (wholeStays && isLong(v)) return name === "$abs" && v.isNegative() ? v.negate() : v;
    return f(numberOf(v));
  });
const within = (name: string, lo: number, hi: number,) => (v: Val): void => {
  const n = numberOf(v);
  if (!Number.isNaN(n) && (n < lo || n > hi)) throw err(50989, `cannot apply ${name} to ${showNumber(v)}, value must be in [${lo === -Infinity ? "-inf" : lo},${hi === Infinity ? "inf" : hi}]`);
};
one("$abs", Math.abs, undefined, true);
one("$ceil", Math.ceil, undefined, true);
one("$floor", Math.floor, undefined, true);
one("$exp", Math.exp);
one("$ln", Math.log, (v) => {
  if (!(numberOf(v) > 0) && !Number.isNaN(numberOf(v))) throw err(28766, `$ln's argument must be a positive number, but is ${showNumber(v)}`);
});
one("$log10", Math.log10, (v) => {
  if (!(numberOf(v) > 0) && !Number.isNaN(numberOf(v))) throw err(28761, `$log10's argument must be a positive number, but is ${showNumber(v)}`);
});
one("$sqrt", Math.sqrt, (v) => {
  if (numberOf(v) < 0) throw err(28714, "$sqrt's argument must be greater than or equal to 0");
});
one("$sigmoid", (x) => 1 / (1 + Math.exp(-x)));
const showNumber = (v: Val): string => String(v);
op("$log", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (!isNumber(a)) throw err(28756, `$log's argument must be numeric, not ${typeName(a)}`);
  if (!isNumber(b)) throw err(28757, `$log's base must be numeric, not ${typeName(b)}`);
  if (!(numberOf(a) > 0)) throw err(28758, `$log's argument must be a positive number, but is ${showNumber(a)}`);
  if (!(numberOf(b) > 0) || numberOf(b) === 1) throw err(28759, `$log's base must be a positive number not equal to 1, but is ${showNumber(b)}`);
  return Math.log(numberOf(a)) / Math.log(numberOf(b));
});
op("$pow", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (!isNumber(a)) throw err(28762, `$pow's base must be numeric, not ${typeName(a)}`);
  if (!isNumber(b)) throw err(28763, `$pow's exponent must be numeric, not ${typeName(b)}`);
  if (compareNumbers(a, 0) === 0 && compareNumbers(b, 0) < 0) throw err(28764, "$pow cannot take a base of 0 and a negative exponent");
  if (isDecimal(a) || isDecimal(b)) {
    if (Number.isInteger(numberOf(b)) && numberOf(b) >= 0 && numberOf(b) < 1000) {
      let out: Val = Decimal128.fromString("1");
      for (let i = 0; i < numberOf(b); i++) out = multiply(out, a);
      return out;
    }
    throw notHere("$pow of decimals with this exponent");
  }
  return Math.pow(numberOf(a), numberOf(b));
});
for (const name of ["$round", "$trunc"]) {
  op(name, 1, 2, ([v, p]) => {
    if (nil(v)) return null;
    if (p === null) return null;
    if (!isNumber(v)) throw err(51081, `${name} only supports numeric types, not ${typeName(v)}`);
    const place = p === undefined ? 0 : numberOf(p);
    if (!isNumber(p ?? 0) || !Number.isInteger(place)) throw err(51082, `precision argument to  ${name} must be a integral value`);
    if (place < -20 || place > 100) throw err(51083, `cannot apply ${name} with precision value ${place} value must be in [-20, 100]`);
    return roundAt(v, place, name === "$trunc");
  });
}

for (const [name, f] of Object.entries({
  $sin: Math.sin, $cos: Math.cos, $tan: Math.tan, $asin: Math.asin, $acos: Math.acos, $atan: Math.atan, $sinh: Math.sinh, $cosh: Math.cosh, $tanh: Math.tanh,
  $asinh: Math.asinh, $acosh: Math.acosh, $atanh: Math.atanh, $degreesToRadians: (x: number) => x * (Math.PI / 180), $radiansToDegrees: (x: number) => x * (180 / Math.PI),
})) one(name, f, { $acos: within(name, -1, 1), $asin: within(name, -1, 1), $atanh: within(name, -1, 1), $acosh: within(name, 1, Infinity) }[name]);
op("$atan2", 2, 2, ([a, b]) => {
  if (nil(a) || nil(b)) return null;
  if (!isNumber(a)) throw err(51044, `$atan2 only supports numeric types, not ${typeName(a)}`);
  if (!isNumber(b)) throw err(51045, `$atan2 only supports numeric types, not ${typeName(b)}`);
  return Math.atan2(numberOf(a), numberOf(b));
});
op("$rand", 0, 1, () => randomInt(2 ** 47) / 2 ** 47);

for (const [name, f, start] of [["$bitAnd", (a: bigint, b: bigint) => a & b, -1n], ["$bitOr", (a: bigint, b: bigint) => a | b, 0n], ["$bitXor", (a: bigint, b: bigint) => a ^ b, 0n]] as const) {
  op(name, 0, Infinity, (args) => {
    let n: bigint = start;
    for (const v of args) {
      if (nil(v)) return null;
      if (typeName(v) !== "int" && !isLong(v)) throw err(14, `${name} only supports int and long operands.`);
      n = f(n, BigInt(String(v)));
    }
    return add(Long.fromBigInt(n), 0);
  });
}
op("$bitNot", 1, 1, ([v]) => {
  if (nil(v)) return null;
  if (typeName(v) !== "int" && !isLong(v)) throw err(28765, isNumber(v) ? `$bitNot only supports int and long, not: ${typeName(v)}.` : `$bitNot only supports numeric types, not ${typeName(v)}`);
  return add(Long.fromBigInt(~BigInt(String(v))), 0);
});

// ---- Comparison, logic, choice

for (const [name, f] of Object.entries({
  $eq: (c: number) => c === 0, $ne: (c: number) => c !== 0, $gt: (c: number) => c > 0, $gte: (c: number) => c >= 0, $lt: (c: number) => c < 0,
  $lte: (c: number) => c <= 0, $cmp: (c: number) => c,
})) op(name, 2, 2, ([a, b], scope) => f(cmp(scope, a, b)));

const lazy = (name: string, f: (args: Fn[], env: Env) => Val, min = 0, max = Infinity): void => {
  SPECIAL[name] = (arg, scope) => {
    const list = Array.isArray(arg) ? arg : [arg];
    if (list.length < min) throw err(1257300, `${name} needs at least two arguments, had: ${list.length}`);
    if (list.length > max) throw err(16020, `Expression ${name} takes exactly ${max} arguments. ${list.length} were passed in.`);
    const args = list.map((x) => compile(x, scope));
    return (env) => f(args, env);
  };
};
for (const [name, stops] of [["$and", false], ["$or", true]] as const) {
  SPECIAL[name] = (arg, scope) => {
    const list = Array.isArray(arg) ? arg : [arg];
    const args = list.map((x) => compile(x, scope));
    // One part that never changes may settle it for every document: then the others are not looked at.
    if (list.some((x, i) => fixed(x) && (!isDoc(x) || "$literal" in x) && isTrue(args[i]!({ root: {}, vars: undefined })) === stops)) return () => stops;
    return (env) => args.some((f) => isTrue(f(env)) === stops) === stops;
  };
}
lazy("$ifNull", (args, env) => {
  for (const f of args.slice(0, -1)) {
    const v = f(env);
    if (!nil(v)) return v;
  }
  return args.at(-1)!(env);
}, 2);
op("$not", 1, 1, ([v]) => !isTrue(v));

SPECIAL["$cond"] = (arg, scope) => {
  let list: Val[];
  if (isDoc(arg)) {
    for (const k of Object.keys(arg)) if (!["if", "then", "else"].includes(k)) throw err(17083, `Unrecognized parameter to $cond: ${k}`);
    for (const [k, code] of [["if", 17080], ["then", 17081], ["else", 17082]] as const) if (!Object.hasOwn(arg, k)) throw err(code, `Missing '${k}' parameter to $cond`);
    list = [arg["if"], arg["then"], arg["else"]];
  } else list = Array.isArray(arg) ? arg : [arg];
  if (list.length !== 3) throw err(16020, `Expression $cond takes exactly 3 arguments. ${list.length} were passed in.`);
  const [test, yes, no] = list.map((x) => compile(x, scope)) as [Fn, Fn, Fn];
  return (env) => (isTrue(test(env)) ? yes(env) : no(env));
};
SPECIAL["$switch"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(40060, `$switch requires an object as an argument, found: ${typeName(arg)}`);
  for (const k of Object.keys(arg)) if (k !== "branches" && k !== "default") throw err(40067, `$switch found an unknown argument: ${k}`);
  const branches = arg["branches"];
  if (branches !== undefined && !Array.isArray(branches)) throw err(40061, `$switch expected an array for 'branches', found: ${typeName(branches)}`);
  if (!branches?.length) throw err(40068, "$switch requires at least one branch");
  const all = branches.map((b: Val): [Fn, Fn] => {
    if (!isDoc(b)) throw err(40062, `$switch expected each branch to be an object, found: ${typeName(b)}`);
    for (const k of Object.keys(b)) if (k !== "case" && k !== "then") throw err(40063, `$switch found an unknown argument to a branch: ${k}`);
    if (!Object.hasOwn(b, "case")) throw err(40064, "$switch requires each branch have a 'case' expression");
    if (!Object.hasOwn(b, "then")) throw err(40065, "$switch requires each branch have a 'then' expression.");
    return [compile(b["case"], scope), compile(b["then"], scope)];
  });
  const otherwise = Object.hasOwn(arg, "default") ? compile(arg["default"], scope) : undefined;
  if (!otherwise && scope.failures && branches.every((b: Doc) => fixed(b["case"])) && !all.some(([test]: [Fn, Fn]) => isTrue(test({ root: {}, vars: undefined })))) {
    scope.failures.push(err(40069, "Failed to optimize pipeline :: caused by :: Cannot execute a switch statement where all the cases evaluate to false without a default"));
  }
  return (env) => {
    for (const [test, then] of all) if (isTrue(test(env))) return then(env);
    if (!otherwise) throw err(7158303, "$switch could not find a matching branch for an input, and no default was specified.");
    return otherwise(env);
  };
};
SPECIAL["$literal"] = (arg) => () => arg;
SPECIAL["$const"] = SPECIAL["$literal"]!;
SPECIAL["$expr"] = (arg, scope) => compile(arg, scope);

export function userName(name: string): string {
  if (name === "") throw err(9, "empty variable names are not allowed");
  if (!/^[a-z\u0080-\uffff]/.test(name) && name !== "CURRENT") throw err(9, `'${name}' starts with an invalid character for a user variable name`);
  if (/[^a-zA-Z0-9_\u0080-\uffff]/.test(name)) throw err(9, `'${name}' contains an invalid character for a variable name: '${/[^a-zA-Z0-9_\u0080-\uffff]/.exec(name)![0]}'`);
  return name;
}

SPECIAL["$let"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(16874, "$let only supports an object as its argument");
  for (const k of Object.keys(arg)) if (k !== "vars" && k !== "in") throw err(16875, `Unrecognized parameter to $let: ${k}`);
  if (!Object.hasOwn(arg, "vars")) throw err(16876, "Missing 'vars' parameter to $let");
  if (!Object.hasOwn(arg, "in")) throw err(16877, "Missing 'in' parameter to $let");
  if (!isDoc(arg["vars"])) throw err(10065, "invalid parameter: expected an object (vars)");
  const vars = Object.keys(arg["vars"]).map((k): [string, Fn] => [userName(k), compile(arg["vars"][k], scope)]);
  const body = compile(arg["in"], scopeWith(scope, ...vars.map(([k]) => k)));
  return (env) => {
    let inner = env;
    for (const [k, f] of vars) inner = bind(inner, k, f(env));
    return body(inner);
  };
};

// ---- Arrays

SPECIAL["$map"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(16878, "$map only supports an object as its argument");
  for (const k of Object.keys(arg)) if (!["input", "as", "in", "arrayIndexAs"].includes(k)) throw err(16879, `Unrecognized parameter to $map: ${k}`);
  if (!Object.hasOwn(arg, "input")) throw err(16880, "Missing 'input' parameter to $map");
  if (!Object.hasOwn(arg, "in")) throw err(16882, "Missing 'in' parameter to $map");
  const as = arg["as"] === undefined ? "this" : userName(String(arg["as"]));
  const index = arg["arrayIndexAs"] === undefined ? undefined : userName(String(arg["arrayIndexAs"]));
  const input = compile(arg["input"], scope);
  const body = compile(arg["in"], scopeWith(scope, as, index ?? "IDX"));
  return (env) => {
    const list = input(env);
    if (nil(list)) return null;
    if (!Array.isArray(list)) throw err(16883, `input to $map must be an array not ${typeName(list)}`);
    return list.map((x, i) => missingToNull(body(bind(bind(env, index ?? "IDX", i), as, x))));
  };
};
SPECIAL["$filter"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(28646, "$filter only supports an object as its argument");
  for (const k of Object.keys(arg)) if (!["input", "as", "cond", "limit", "arrayIndexAs"].includes(k)) throw err(28647, `Unrecognized parameter to $filter: ${k}`);
  if (!Object.hasOwn(arg, "input")) throw err(28648, "Missing 'input' parameter to $filter");
  if (!Object.hasOwn(arg, "cond")) throw err(28650, "Missing 'cond' parameter to $filter");
  const as = arg["as"] === undefined ? "this" : userName(String(arg["as"]));
  const index = arg["arrayIndexAs"] === undefined ? undefined : userName(String(arg["arrayIndexAs"]));
  const input = compile(arg["input"], scope);
  const cond = compile(arg["cond"], scopeWith(scope, as, index ?? "IDX"));
  const limit = Object.hasOwn(arg, "limit") ? compile(arg["limit"], scope) : undefined;
  return (env) => {
    const list = input(env);
    if (nil(list)) return null;
    if (!Array.isArray(list)) throw err(28651, `input to $filter must be an array not ${typeName(list)}`);
    let most = Infinity;
    if (limit) {
      const n = limit(env);
      if (!nil(n)) {
        if (!isNumber(n) || !Number.isInteger(numberOf(n))) throw err(327391, `$filter: limit must be represented as a 32-bit integral value: ${typeName(n) === "missing" ? "missing" : show(n)}`);
        if (numberOf(n) < 1) throw err(327392, `$filter: limit must be greater than 0: ${showNumber(n)}`);
        most = numberOf(n);
      }
    }
    const out: Val[] = [];
    for (const [i, x] of list.entries()) {
      if (out.length >= most) break;
      if (isTrue(cond(bind(bind(env, index ?? "IDX", i), as, x)))) out.push(x);
    }
    return out;
  };
};
SPECIAL["$reduce"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(40075, `$reduce requires an object as an argument, found: ${typeName(arg)}`);
  for (const k of Object.keys(arg)) if (!["input", "initialValue", "in", "as", "valueAs", "arrayIndexAs"].includes(k)) throw err(40076, `$reduce found an unknown argument: ${k}`);
  for (const [k, code] of [["input", 40077], ["initialValue", 40078], ["in", 40079]] as const) if (!Object.hasOwn(arg, k)) throw err(code, `$reduce requires '${k}' to be specified`);
  const as = arg["as"] === undefined ? "this" : userName(String(arg["as"]));
  const valueAs = arg["valueAs"] === undefined ? "value" : userName(String(arg["valueAs"]));
  const index = arg["arrayIndexAs"] === undefined ? undefined : userName(String(arg["arrayIndexAs"]));
  const input = compile(arg["input"], scope);
  const start = compile(arg["initialValue"], scope);
  const body = compile(arg["in"], scopeWith(scope, as, valueAs, index ?? "IDX"));
  return (env) => {
    const list = input(env);
    if (nil(list)) return null;
    if (!Array.isArray(list)) throw err(40080, `$reduce requires that 'input' be an array, found: ${show(list)}`);
    let value = start(env);
    list.forEach((x, i) => {
      value = body(bind(bind(bind(env, index ?? "IDX", i), as, x), valueAs, value));
    });
    return value;
  };
};

const listIn = (name: string, v: Val, code: number, what = `${name}'s argument must be an array, but is ${typeName(v)}`): void => {
  if (!Array.isArray(v)) throw err(code, what);
};
op("$size", 1, 1, ([v]) => {
  listIn("$size", v, 17124, `The argument to $size must be an array, but was of type: ${typeName(v)}`);
  return v.length;
});
op("$isArray", 1, 1, ([v]) => Array.isArray(v));
op("$arrayElemAt", 2, 2, ([list, i]) => {
  if (nil(list) || nil(i)) return null;
  listIn("$arrayElemAt", list, 28689, `$arrayElemAt's first argument must be an array, but is ${typeName(list)}`);
  if (!isNumber(i)) throw err(28690, `$arrayElemAt's second argument must be a numeric value, but is ${typeName(i)}`);
  const n = numberOf(i);
  if (!Number.isInteger(n)) throw err(28691, `$arrayElemAt's second argument must be representable as a 32-bit integer: ${showNumber(i)}`);
  return list[n < 0 ? list.length + n : n];
});
op("$first", 1, 1, ([v]) => (nil(v) ? null : (listIn("$first", v, 28689), v[0])));
op("$last", 1, 1, ([v]) => (nil(v) ? null : (listIn("$last", v, 28689), v.at(-1))));
op("$concatArrays", 0, Infinity, (args) => {
  const out: Val[] = [];
  for (const v of args) {
    if (nil(v)) return null;
    listIn("$concatArrays", v, 28664, `$concatArrays only supports arrays, not ${typeName(v)}`);
    out.push(...v);
  }
  return out;
});
op("$in", 2, 2, ([x, list], scope) => {
  listIn("$in", list, 40081, `$in requires an array as a second argument, found: ${typeName(list)}`);
  return list.some((y: Val) => cmp(scope, x, y) === 0);
});
op("$indexOfArray", 2, 4, ([list, x, from, to], scope) => {
  if (nil(list)) return null;
  listIn("$indexOfArray", list, 40090, `$indexOfArray requires an array as a first argument, found: ${typeName(list)}`);
  const [a, b] = bounds("$indexOfArray", from, to, list.length);
  for (let i = a; i < b; i++) if (cmp(scope, list[i], x) === 0) return i;
  return -1;
});
function bounds(name: string, from: Val, to: Val, length: number): [number, number] {
  const read = (v: Val, what: string, whenMissing: number): number => {
    if (v === undefined) return whenMissing;
    if (!isNumber(v) || !Number.isInteger(numberOf(v))) throw err(9711600, `${name}requires an integral ${what} index, found a value of type: ${typeName(v)}, with value: ${show(v)}`);
    if (numberOf(v) < 0) throw err(9711601, `${name} requires a nonnegative ${what} index, found: ${numberOf(v)}`);
    return numberOf(v);
  };
  return [read(from, "starting", 0), Math.min(read(to, "ending", length), length)];
}
op("$range", 2, 3, ([a, b, s = 1]) => {
  const read = (v: Val, what: string, code: number): number => {
    if (!isNumber(v)) throw err(code, `$range requires a numeric ${what}, found value of type:${what === "step value" ? "" : " "}${typeName(v)}`);
    if (!Number.isInteger(numberOf(v))) throw err(code + 1, `$range requires a${what === "starting value" ? "" : "n"} ${what} that can be represented as a 32-bit integer, found value: ${show(v)}`);
    return numberOf(v);
  };
  const from = read(a, "starting value", 34443);
  const to = read(b, "ending value", 34445);
  const by = read(s, "step value", 34447);
  if (by === 0) throw err(34449, "$range requires a non-zero step value");
  const out: number[] = [];
  for (let i = from; by > 0 ? i < to : i > to; i += by) out.push(i);
  return out;
});
op("$reverseArray", 1, 1, ([v]) => {
  if (nil(v)) return null;
  listIn("$reverseArray", v, 34435, `The argument to $reverseArray must be an array, but was of type: ${typeName(v)}`);
  return [...v].reverse();
});
op("$slice", 2, 3, ([list, a, b]) => {
  if (nil(list) || nil(a) || b === null) return null;
  listIn("$slice", list, 28724, `First argument to $slice must be an array, but is of type: ${typeName(list)}`);
  if (!isNumber(a)) throw err(28725, `Second argument to $slice must be a numeric value, but is of type: ${typeName(a)}`);
  if (!Number.isInteger(numberOf(a))) throw err(28726, `Second argument to $slice can't be represented as a 32-bit integer: ${showNumber(a)}`);
  let n = numberOf(a);
  if (b === undefined) return n >= 0 ? list.slice(0, n) : list.slice(n);
  if (!isNumber(b)) throw err(28727, `Third argument to $slice must be numeric, but is of type: ${typeName(b)}`);
  if (!Number.isInteger(numberOf(b))) throw err(28728, `Third argument to $slice can't be represented as a 32-bit integer: ${showNumber(b)}`);
  if (numberOf(b) <= 0) throw err(28729, `Third argument to $slice must be positive: ${showNumber(b)}`);
  n = n < 0 ? Math.max(0, list.length + n) : n;
  return list.slice(n, n + numberOf(b));
});
op("$arrayToObject", 1, 1, ([list]) => {
  if (nil(list)) return null;
  listIn("$arrayToObject", list, 40386, `$arrayToObject requires an array input, found: ${typeName(list)}`);
  const out: Doc = {};
  let pairs: boolean | undefined;
  for (const x of list) {
    const isPair = Array.isArray(x);
    if (!isPair && !isDoc(x)) throw err(40398, `Unrecognised input type format for $arrayToObject: ${typeName(x)}`);
    if (pairs !== undefined && pairs !== isPair) {
      throw isPair ? err(40391, "$arrayToObject requires a consistent input format. Elements mustall be arrays or all be objects. Object was detected, now found: array") : err(40396, "$arrayToObject requires a consistent input format. Elements mustall be arrays or all be objects. Array was detected, now found: object");
    }
    pairs = isPair;
    let k: Val;
    let v: Val;
    if (isPair) {
      if (x.length !== 2) throw err(40397, `$arrayToObject requires an array of size 2 arrays,found array of size: ${x.length}`);
      [k, v] = x;
      if (typeof k !== "string") throw err(40395, `$arrayToObject requires an array of key-value pairs, where the key must be of type string. Found key type: ${typeName(k)}`);
    } else {
      if (Object.keys(x).length !== 2) throw err(40392, `$arrayToObject requires an object keys of 'k' and 'v'. Found incorrect number of keys:${Object.keys(x).length}`);
      if (!Object.hasOwn(x, "k") || !Object.hasOwn(x, "v")) throw err(40393, `$arrayToObject requires an object with keys 'k' and 'v'. Missing either or both keys from: ${show(x).replace(/^\{ | \}$/g, (b) => b.trim())}`);
      k = x["k"];
      v = x["v"];
      if (typeof k !== "string") throw err(40394, `$arrayToObject requires an object with keys 'k' and 'v', where the value of 'k' must be of type string. Found type: ${typeName(k)}`);
    }
    put(out, k, v);
  }
  return out;
});
op("$objectToArray", 1, 1, ([v]) => {
  if (nil(v)) return null;
  if (!isDoc(v)) throw err(40390, `$objectToArray requires a document input, found: ${typeName(v)}`);
  return Object.keys(v).map((k) => ({ k, v: v[k] }));
});
SPECIAL["$zip"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(34460, `$zip only supports an object as an argument, found ${typeName(arg)}`);
  for (const k of Object.keys(arg)) if (!["inputs", "useLongestLength", "defaults"].includes(k)) throw err(34464, `$zip found an unknown argument: ${k}`);
  if (arg["useLongestLength"] !== undefined && typeof arg["useLongestLength"] !== "boolean") throw err(34463, `useLongestLength must be a bool, found ${typeName(arg["useLongestLength"])}`);
  if (!Array.isArray(arg["inputs"])) throw err(34461, `inputs must be an array of expressions, found ${typeName(arg["inputs"])}`);
  if (!arg["inputs"].length) throw err(34465, "$zip requires at least one input array");
  if (arg["defaults"] !== undefined && !Array.isArray(arg["defaults"])) throw err(34462, `defaults must be an array of expressions, found ${typeName(arg["defaults"])}`);
  if (arg["defaults"] && !arg["useLongestLength"]) throw err(34466, "cannot specify defaults unless useLongestLength is true");
  if (arg["defaults"] && arg["defaults"].length !== arg["inputs"].length) throw err(34467, "defaults and inputs must have the same length");
  const inputs: Fn[] = arg["inputs"].map((x: Val) => compile(x, scope));
  const defaults: Fn[] | undefined = arg["defaults"]?.map((x: Val) => compile(x, scope));
  return (env) => {
    const lists: Val[] = [];
    for (const f of inputs) {
      const l = f(env);
      lists.push(l);
      if (nil(l)) return null;
      if (!Array.isArray(l)) throw err(34468, `$zip found a non-array expression in input: ${show(l)}`);
    }
    const n = arg["useLongestLength"] ? Math.max(...lists.map((l) => l.length)) : Math.min(...lists.map((l) => l.length));
    return Array.from({ length: n }, (_, i) => lists.map((l, k) => (i < l.length ? l[i] : missingToNull(defaults?.[k]?.(env)))));
  };
};
SPECIAL["$sortArray"] = (arg, scope) => {
  const f = named({ input: isDoc(arg) ? arg["input"] : undefined }, "$sortArray", scope, ["input"], []);
  if (!isDoc(arg)) throw err(2942500, `$sortArray requires an object as an argument, found: ${typeName(arg)}`);
  for (const k of Object.keys(arg)) if (k !== "input" && k !== "sortBy") throw err(2942501, `$sortArray found an unknown argument: ${k}`);
  if (arg["input"] === undefined) throw err(2942502, "$sortArray requires 'input' to be specified");
  if (arg["sortBy"] === undefined) throw err(2942503, "$sortArray requires 'sortBy' to be specified");
  const by = arg["sortBy"];
  if (isNumber(by) && Math.abs(numberOf(by)) !== 1) throw err(2942506, "The $sort element value must be either 1 or -1");
  const order = isDoc(by) ? sorter(by, scope.collated) : isNumber(by) ? (a: Val, b: Val) => numberOf(by) * cmp(scope, a, b) : undefined;
  if (!order) throw err(2942507, "The $sort is invalid: use 1/-1 to sort the whole element, or {field:1/-1} to sort embedded fields");
  return (env) => {
    const list = f["input"]!(env);
    if (nil(list)) return null;
    if (!Array.isArray(list)) throw err(2942504, `The input argument to $sortArray must be an array, but was of type: ${typeName(list)}`);
    return [...list].sort(order);
  };
};

/** The order of a sort: `{a: 1, "b.c": -1}`. A list stands at its least element going up, at its greatest going down. */
export function sorter(spec: Doc, collated?: Collated): (a: Val, b: Val) => number {
  const keys = Object.keys(spec).map((k) => ({ path: k.split("."), dir: numberOf(spec[k]) < 0 ? -1 : 1 }));
  return (a, b) => {
    for (const { path, dir } of keys) {
      const c = compareWith(collated, sortKey(a, path, dir, collated), sortKey(b, path, dir, collated));
      if (c) return dir * c;
    }
    return 0;
  };
}

export function sortKey(doc: Val, path: string[], dir: number, collated?: Collated): Val {
  const all = sortValues(doc, path, 0);
  if (!all.length) return null;
  let best = all[0];
  for (let i = 1; i < all.length; i++) if (dir * compareWith(collated, all[i], best) < 0) best = all[i];
  return best;
}

/** The values a document is sorted by. An empty list is `undefined`, which comes before null; nothing there is null. */
function sortValues(v: Val, path: string[], i: number): Val[] {
  for (; i < path.length; i++) {
    v = isDoc(v) ? own(v, path[i]!) : undefined;
    if (!Array.isArray(v)) continue;
    if (i === path.length - 1) return v.length ? v : [undefined];
    const next = path[i + 1]!;
    if (/^\d+$/.test(next) && Number(next) < v.length) {
      const x = v[Number(next)];
      // The element at a place counts whole, though it be a list.
      if (i + 2 === path.length) return [Array.isArray(x) && !x.length ? undefined : x];
      return sortValues({ x }, ["x", ...path.slice(i + 2)], 0);
    }
    const out = v.flatMap((x) => (isDoc(x) ? sortValues(x, path, i + 1) : [null]));
    return out.length ? out : [null];
  }
  return [v === undefined ? null : v];
}

// ---- Sets

const setOf = (list: Val[], scope: Scope): Map<string, Val> => {
  const m = new Map<string, Val>();
  for (const x of list) {
    const k = keyOf(x, scope.collated?.key);
    if (!m.has(k)) m.set(k, x);
  }
  return m;
};
const ordered = (m: Iterable<Val>, scope: Scope): Val[] => [...m].sort((a, b) => cmp(scope, a, b));
op("$setUnion", 0, Infinity, (args, scope) => {
  const all: Val[] = [];
  for (const v of args) {
    if (nil(v)) return null;
    if (!Array.isArray(v)) throw err(17043, `All operands of $setUnion must be arrays. One argument is of type: ${typeName(v)}`);
    all.push(...v);
  }
  return ordered(setOf(all, scope).values(), scope);
});
op("$setIntersection", 0, Infinity, (args, scope) => {
  let now: Map<string, Val> | undefined;
  for (const v of args) {
    if (nil(v)) return null;
    if (!Array.isArray(v)) throw err(17047, `All operands of $setIntersection must be arrays. One argument is of type: ${typeName(v)}`);
    const m = setOf(v, scope);
    now = now ? new Map([...now].filter(([k]) => m.has(k))) : m;
  }
  return ordered((now ?? new Map()).values(), scope);
});
op("$setDifference", 2, 2, ([a, b], scope) => {
  if (nil(a) || nil(b)) return null;
  if (!Array.isArray(a)) throw err(17048, `both operands of $setDifference must be arrays. First argument is of type: ${typeName(a)}`);
  if (!Array.isArray(b)) throw err(17049, `both operands of $setDifference must be arrays. Second argument is of type: ${typeName(b)}`);
  const gone = setOf(b, scope);
  return [...setOf(a, scope)].filter(([k]) => !gone.has(k)).map(([, v]) => v);
});
op("$setEquals", 2, Infinity, (args, scope) => {
  const keys = args.map((v, i) => {
    if (!Array.isArray(v)) throw err(5887502, `All operands of $setEquals must be arrays. ${i + 1}-th argument is of type: ${typeName(v)}`);
    return setOf(v, scope);
  });
  return keys.every((m) => m.size === keys[0]!.size && [...m.keys()].every((k) => keys[0]!.has(k)));
});
op("$setIsSubset", 2, 2, ([a, b], scope) => {
  if (!Array.isArray(a)) throw err(17046, `both operands of $setIsSubset must be arrays. First argument is of type: ${typeName(a)}`);
  if (!Array.isArray(b)) throw err(17042, `both operands of $setIsSubset must be arrays. Second argument is of type: ${typeName(b)}`);
  const all = setOf(b, scope);
  return [...setOf(a, scope).keys()].every((k) => all.has(k));
});
op("$anyElementTrue", 1, 1, ([v]) => {
  if (!Array.isArray(v)) throw err(17041, `$anyElementTrue's argument must be an array, but is ${typeName(v)}`);
  return v.some(isTrue);
});
op("$allElementsTrue", 1, 1, ([v]) => {
  if (!Array.isArray(v)) throw err(17040, `$allElementsTrue's argument must be an array, but is ${typeName(v)}`);
  return v.every(isTrue);
});

// ---- Documents

op("$mergeObjects", 0, Infinity, (args) => mergeObjects(args.length === 1 && Array.isArray(args[0]) ? args[0] : args));
export function mergeObjects(list: Val[]): Doc {
  const out: Doc = {};
  for (const v of list) {
    if (nil(v)) continue;
    if (!isDoc(v)) throw err(40400, `$mergeObjects requires object inputs, but input ${show(v)} is of type ${typeName(v)}`);
    for (const k of Object.keys(v)) put(out, k, v[k]);
  }
  return out;
}
SPECIAL["$getField"] = (arg, scope) => {
  const spec = isDoc(arg) && !Object.keys(arg)[0]?.startsWith("$") ? arg : { field: arg };
  for (const k of Object.keys(spec)) if (k !== "field" && k !== "input") throw err(3041701, `$getField found an unknown argument: ${k}`);
  if (!Object.hasOwn(spec, "field")) throw err(3041702, "$getField requires 'field' to be specified");
  if (spec !== arg || Object.hasOwn(spec, "input")) void 0;
  else throw err(3041703, "$getField requires 'input' to be specified");
  const field = compile(spec["field"], scope);
  if (typeof spec["field"] === "string" && spec["field"].startsWith("$")) {
    // A path here is an expression like any other: its value must be a name.
  }
  const input = Object.hasOwn(spec, "input") ? compile(spec["input"], scope) : (env: Env) => env.root;
  return (env) => {
    const name = field(env);
    if (typeof name !== "string") throw err(3041704, `$getField requires 'field' to evaluate to type String, but got ${typeName(name)}`);
    const v = input(env);
    if (nil(v)) return v;
    return isDoc(v) ? own(v, name) : undefined;
  };
};
for (const name of ["$setField", "$unsetField"]) {
  SPECIAL[name] = (arg, scope) => {
    if (!isDoc(arg)) throw err(4161100, `${name} only supports an object as its argument`);
    for (const k of Object.keys(arg)) if (!["field", "input", ...(name === "$setField" ? ["value"] : [])].includes(k)) throw err(4161101, `${name} found an unknown argument: ${k}`);
    for (const [k, code] of [["field", 4161102], ["value", 4161103], ["input", 4161109]] as const) if ((k !== "value" || name === "$setField") && !Object.hasOwn(arg, k)) throw err(code, `${name} requires '${k}' to be specified`);
    const f = arg["field"];
    if (typeof f === "string" && f.startsWith("$")) throw err(4161108, `'$CURRENT.${f.slice(1)}' is a field path reference which is not allowed in this context. Did you mean {$literal: '$CURRENT.${f.slice(1)}'}?`);
    const field = compile(f, scope)({ root: {}, vars: undefined });
    if (typeof field !== "string") throw err(4161107, `${name} requires 'field' to evaluate to type String, but got ${typeName(field)}`);
    const input = compile(arg["input"], scope);
    const value = name === "$setField" ? compile(arg["value"], scope) : () => undefined;
    return (env) => {
      const v = input(env);
      if (nil(v)) return null;
      if (!isDoc(v)) throw err(4161105, `${name} requires 'input' to evaluate to type Object`);
      const out: Doc = {};
      const x = value(env);
      let done = false;
      for (const k of Object.keys(v)) {
        if (k !== field) put(out, k, v[k]);
        else if (x !== undefined) {
          put(out, k, x);
          done = true;
        }
      }
      if (!done && x !== undefined) put(out, field, x);
      return out;
    };
  };
}

// ---- Strings

/** A value where a string is wanted: numbers and dates become text, nothing becomes "". */
function text(name: string, v: Val, code = 16007): string {
  if (nil(v)) return "";
  if (typeof v === "string") return v;
  if (isNumber(v) || typeName(v) === "symbol") return String(v);
  if (v instanceof Date) return v.toISOString();
  if (isTimestamp(v)) return show(v);
  void name;
  throw err(code, `can't convert from BSON type ${typeName(v)} to String`);
}
op("$concat", 0, Infinity, (args) => {
  let out = "";
  for (const v of args) {
    if (nil(v)) return null;
    if (typeof v !== "string") throw err(16702, `$concat only supports strings, not ${typeName(v)}`);
    out += v;
  }
  return out;
});
op("$toLower", 1, 1, ([v]) => text("$toLower", v).replace(/[A-Z]+/g, (s) => s.toLowerCase()));
op("$toUpper", 1, 1, ([v]) => text("$toUpper", v).replace(/[a-z]+/g, (s) => s.toUpperCase()));
op("$strcasecmp", 2, 2, ([a, b]) => {
  const x = text("$strcasecmp", a).replace(/[a-z]+/g, (s) => s.toUpperCase());
  const y = text("$strcasecmp", b).replace(/[a-z]+/g, (s) => s.toUpperCase());
  return compare(x, y);
});
op("$strLenCP", 1, 1, ([v]) => {
  if (typeof v !== "string") throw err(34471, `$strLenCP requires a string argument, found: ${typeName(v)}`);
  return [...v].length;
});
op("$strLenBytes", 1, 1, ([v]) => {
  if (typeof v !== "string") throw err(34473, `$strLenBytes requires a string argument, found: ${typeName(v)}`);
  return Buffer.byteLength(v);
});
const substrCP = ([s, a, n]: Val[]): Val => {
  const str = text("$substrCP", s);
  if (!isNumber(a)) throw err(34450, `$substrCP: starting index must be a numeric type (is BSON type ${typeName(a)})`);
  if (!Number.isInteger(numberOf(a))) throw err(34451, `$substrCP: starting index cannot be represented as a 32-bit integral value: ${showNumber(a)}`);
  if (!isNumber(n)) throw err(34452, `$substrCP: length must be a numeric type (is BSON type ${typeName(n)})`);
  if (!Number.isInteger(numberOf(n))) throw err(34453, `$substrCP: length cannot be represented as a 32-bit integral value: ${showNumber(n)}`);
  if (numberOf(n) < 0) throw err(34454, "$substrCP: length must be a nonnegative integer.");
  if (numberOf(a) < 0) throw err(34455, "$substrCP: the starting index must be nonnegative integer.");
  return [...str].slice(numberOf(a), numberOf(a) + numberOf(n)).join("");
};
op("$substrCP", 3, 3, substrCP);
const substrBytes = ([s, a, n]: Val[]): Val => {
  const bytes = Buffer.from(text("$substrBytes", s));
  if (!isNumber(a)) throw err(16034, `$substrBytes:  starting index must be a numeric type (is BSON type ${typeName(a)})`);
  if (!isNumber(n)) throw err(16035, `$substrBytes:  length must be a numeric type (is BSON type ${typeName(n)})`);
  const from = Math.trunc(numberOf(a));
  if (from < 0) throw err(50752, `$substrBytes:  starting index must be non-negative (got: ${from})`);
  const len = Math.trunc(numberOf(n));
  const to = len < 0 ? bytes.length : Math.min(bytes.length, from + len);
  if (from < bytes.length && (bytes[from]! & 0xc0) === 0x80) throw err(28656, "$substrBytes:  Invalid range, starting index is a UTF-8 continuation byte.");
  if (to < bytes.length && (bytes[to]! & 0xc0) === 0x80) throw err(28657, "$substrBytes:  Invalid range, ending index is in the middle of a UTF-8 character.");
  return bytes.subarray(from, to).toString("utf8");
};
op("$substrBytes", 3, 3, substrBytes);
op("$substr", 3, 3, substrBytes);
op("$split", 2, 2, ([s, by]) => {
  if (nil(s) || nil(by)) return null;
  if (typeof s !== "string") throw err(40085, `$split requires an expression that evaluates to a string as a first argument, found: ${typeName(s)}`);
  if (typeof by !== "string" && !isRegex(by)) throw err(40086, `$split requires an expression that evaluates to a string or regular expression as a second argument, found: ${typeName(by)}`);
  if (isRegex(by)) throw notHere("$split by a regular expression");
  if (by === "") throw err(40087, "$split requires a non-empty separator");
  return s.split(by);
});
for (const [name, units] of [["$indexOfCP", (s: string) => [...s]], ["$indexOfBytes", (s: string) => [...Buffer.from(s)]]] as const) {
  op(name, 2, 4, ([s, x, from, to]) => {
    if (nil(s)) return null;
    if (typeof s !== "string") throw err(name === "$indexOfCP" ? 40093 : 40091, `${name} requires a string as the first argument, found: ${typeName(s)}`);
    if (typeof x !== "string") throw err(name === "$indexOfCP" ? 40094 : 40092, `${name} requires a string as the second argument, found: ${typeName(x)}`);
    const hay = units(s) as unknown[];
    const needle = units(x) as unknown[];
    const [a, b] = bounds(name, from, to, hay.length);
    for (let i = a; i + needle.length <= b; i++) if (needle.every((u, k) => hay[i + k] === u)) return i;
    return -1;
  });
}
const SPACE = "\0 \t\n\v\f\r\u00a0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a";
for (const name of ["$trim", "$ltrim", "$rtrim"]) {
  SPECIAL[name] = (arg, scope) => {
    if (!isDoc(arg)) throw err(50696, `${name} only supports an object as an argument, found ${typeName(arg)}`);
    for (const k of Object.keys(arg)) if (k !== "input" && k !== "chars") throw err(50694, `${name} found an unknown argument: ${k}`);
    if (!Object.hasOwn(arg, "input")) throw err(50695, `${name} requires an 'input' field`);
    const input = compile(arg["input"], scope);
    const chars = Object.hasOwn(arg, "chars") ? compile(arg["chars"], scope) : undefined;
    return (env) => {
      const s = input(env);
      if (nil(s)) return null;
      if (typeof s !== "string") throw err(50699, `${name} requires its input to be a string, got ${show(s)} (of type ${typeName(s)}) instead.`);
      let set = SPACE;
      if (chars) {
        set = chars(env);
        if (nil(set)) return null;
        if (typeof set !== "string") throw err(50700, `${name} requires 'chars' to be a string, got ${show(set)} (of type ${typeName(set)}) instead.`);
      }
      const cut = new Set(set);
      const all = [...s];
      let a = 0;
      let b = all.length;
      if (name !== "$rtrim") while (a < b && cut.has(all[a]!)) a++;
      if (name !== "$ltrim") while (b > a && cut.has(all[b - 1]!)) b--;
      return all.slice(a, b).join("");
    };
  };
}
for (const name of ["$replaceOne", "$replaceAll"]) {
  SPECIAL[name] = (arg, scope) => {
    if (!isDoc(arg)) throw err(51751, `${name} requires an object as an argument, found: ${typeName(arg)}`);
    for (const k of Object.keys(arg)) if (!["input", "find", "replacement"].includes(k)) throw err(51750, `${name} found an unknown argument: ${k}`);
    for (const [k, code] of [["input", 51749], ["find", 51748], ["replacement", 51747]] as const) if (!Object.hasOwn(arg, k)) throw err(code, `${name} requires '${k}' to be specified`);
    const fs = ["input", "find", "replacement"].map((k): [string, Fn] => [k, compile(arg[k], scope)]);
    return (env) => {
      const got = fs.map(([k, f]) => {
        const v = f(env);
        if (!nil(v) && typeof v !== "string" && !(k === "find" && isRegex(v))) throw err({ input: 10503904, find: 10503903, replacement: 10503902 }[k]!, `${name} requires that '${k}' be a string${k === "find" ? " or regular expression" : ""}, found: ${show(v)}`);
        return v;
      });
      if (got.some(nil)) return null;
      const [s, find, by] = got as [string, Val, string];
      if (isRegex(find)) throw notHere(`${name} with a regular expression`);
      return name === "$replaceOne" ? s.replace(find, () => by) : s.replaceAll(find, () => by);
    };
  };
}
for (const name of ["$regexMatch", "$regexFind", "$regexFindAll"]) {
  SPECIAL[name] = (arg, scope) => {
    if (!isDoc(arg)) throw err(51103, `${name} expects an object of named arguments but found: ${typeName(arg)}`);
    for (const k of Object.keys(arg)) if (!["input", "regex", "options"].includes(k)) throw err(31024, `${name} found an unknown argument: ${k}`);
    if (!Object.hasOwn(arg, "input")) throw err(31022, `${name} requires 'input' parameter`);
    if (!Object.hasOwn(arg, "regex")) throw err(31023, `${name} requires 'regex' parameter`);
    const input = compile(arg["input"], scope);
    const regex = compile(arg["regex"], scope);
    const options = Object.hasOwn(arg, "options") ? compile(arg["options"], scope) : undefined;
    // The pattern itself is read ahead of the documents, when it is the same for all.
    if (scope.failures && fixed(arg["regex"]) && fixed(arg["options"] ?? "")) {
      const nothing = { root: {}, vars: undefined };
      try {
        find(name, "", regex(nothing), options?.(nothing));
      } catch (e) {
        if (!(e instanceof MongoError)) throw e;
        scope.failures.push(e.code === 238 ? e : err(e.code, `Failed to optimize pipeline :: caused by :: ${e.message}`));
      }
    }
    return (env) => {
      return find(name, input(env), regex(env), options?.(env));
    };
  };
}
function find(name: string, s: Val, r: Val, o: Val): Val {
  if (!nil(s) && typeof s !== "string") throw err(51104, `${name} needs 'input' to be of type string`);
  if (!nil(r) && typeof r !== "string" && !isRegex(r)) throw err(51105, `${name} needs 'regex' to be of type string or regex`);
  if (!nil(o) && typeof o !== "string") throw err(51106, `${name} needs 'options' to be of type string`);
  if (isRegex(r) && r.options && o) throw err(51107, `${name}: found regex option(s) specified in both 'regex' and 'option' fields`);
  const none = name === "$regexMatch" ? false : name === "$regexFind" ? null : [];
  if (nil(s) || nil(r)) return none;
  let re: RegExp;
  try {
    re = isRegex(r) ? toRegExp(r.pattern, r.options || (o ?? "")) : toRegExp(r, o ?? "");
  } catch (e) {
    if (e instanceof MongoError && e.code === 51091) throw err(51111, `Invalid Regex in ${name}: ${e.message.replace("Regular expression is invalid: ", "")}`);
    throw e;
  }
  if (name === "$regexMatch") return re.test(s);
  const tell = (m: RegExpExecArray | RegExpMatchArray): Doc => ({ match: m[0], idx: [...s.slice(0, m.index)].length, captures: [...m].slice(1).map(missingToNull) });
  if (name === "$regexFind") {
    const m = re.exec(s);
    return m ? tell(m) : null;
  }
  return [...s.matchAll(new RegExp(re.source, `${re.flags}g`))].filter((m) => m[0] !== "" || m.index < s.length || s === "").map(tell);
}

// ---- Types

op("$type", 1, 1, ([v]) => typeName(v));
op("$isNumber", 1, 1, ([v]) => isNumber(v));
const TARGETS: Record<string, string> = {
  $toString: "string", $toInt: "int", $toLong: "long", $toDouble: "double", $toDecimal: "decimal", $toBool: "bool", $toDate: "date", $toObjectId: "objectId",
};
for (const [name, to] of Object.entries(TARGETS)) op(name, 1, 1, ([v]) => (nil(v) ? null : convert(v, to)));
op("$toUUID", 1, 1, ([v]) => {
  if (nil(v)) return null;
  throw notHere("$toUUID");
});
SPECIAL["$convert"] = (arg, scope) => {
  if (!isDoc(arg)) throw err(9, `$convert expects an object of named arguments but found: ${typeName(arg)}`);
  for (const k of Object.keys(arg)) {
    if (k === "format" || k === "byteOrder" || k === "base") throw notHere(`$convert's '${k}'`);
    if (!["input", "to", "onError", "onNull"].includes(k)) throw err(9, `$convert found an unknown argument: ${k}`);
  }
  for (const k of ["input", "to"]) if (!Object.hasOwn(arg, k)) throw err(9, `Missing '${k}' parameter to $convert`);
  const f = Object.fromEntries(Object.keys(arg).map((k) => [k, compile(arg[k], scope)])) as Record<string, Fn>;
  return (env) => {
    const v = f["input"]!(env);
    let to = f["to"]!(env);
    if (isDoc(to)) to = to["type"];
    if (isNumber(to)) {
      const code = to;
      to = Object.keys(TYPE_NUMBERS).find((k) => TYPE_NUMBERS[k] === numberOf(code));
      if (!to) throw err(9, `In $convert, numeric value for 'to' does not correspond to a BSON type: ${showNumber(code)}`);
    }
    if (!nil(to) && (typeof to !== "string" || !(to in TYPE_NUMBERS))) throw typeof to === "string" ? err(2, `Unknown type name: ${to}`) : err(9, `$convert's 'to' argument must be a string or number, but is ${typeName(to)}`);
    if (nil(v)) return f["onNull"] ? f["onNull"](env) : null;
    if (nil(to)) return null;
    try {
      return convert(v, to);
    } catch (e) {
      if (f["onError"] && e instanceof MongoError && e.code === 241) return f["onError"](env);
      throw e;
    }
  };
};

export function convert(v: Val, to: string): Val {
  const from = typeName(v);
  const fail = (why: string): MongoError => err(241, `${why} in $convert with no onError value`);
  const cannot = (): MongoError => fail(`Unsupported conversion from ${from} to ${to}`);
  if (from === to) return v;
  switch (to) {
    case "string":
      if (isNumber(v)) return typeof v === "number" ? (Number.isNaN(v) ? "NaN" : v === Infinity ? "Infinity" : v === -Infinity ? "-Infinity" : numberText(v)) : v.toString();
      if (from === "bool") return v ? "true" : "false";
      if (from === "date") return v.toISOString();
      if (from === "objectId") return v.toHexString();
      if (isBinary(v)) return v.sub_type === 4 ? v.toUUID().toString() : v.toString("base64");
      if (from === "object" || from === "array") throw notHere("$toString of a document or a list");
      throw cannot();
    case "bool":
      if (isNumber(v)) return compareNumbers(v, 0) !== 0;
      return true;
    case "int": case "long": case "double": case "decimal": {
      if (from === "bool") return to === "decimal" ? Decimal128.fromString(v ? "1" : "0") : v ? 1 : 0;
      if (from === "date") {
        if (to === "int") throw cannot();
        return to === "decimal" ? Decimal128.fromString(String(v.getTime())) : v.getTime();
      }
      if (typeof v === "string") return parseNumber(v, to);
      if (!isNumber(v)) throw cannot();
      if (to === "double") return numberOf(v);
      if (to === "decimal") return Decimal128.fromStringWithRounding(from !== "double" ? v.toString() : Number.isInteger(v) ? v.toPrecision(15) : v.toPrecision(15).replace(/\.?0+$/, (z: string) => (z.startsWith(".") ? "" : z)));
      if (!Number.isFinite(numberOf(v))) throw fail(`Attempt to convert ${Number.isNaN(numberOf(v)) ? "NaN" : "infinity"} value to integer type`);
      const cut = roundAt(v, 0, true);
      const n = numberOf(cut);
      if (to === "int" ? n < -(2 ** 31) || n >= 2 ** 31 : n < -(2 ** 63) || n >= 2 ** 63) throw err(241, `Conversion would overflow target type in $convert with no onError value: ${short6(numberOf(v))}`);
      return n === 0 ? 0 : isDecimal(cut) ? n : cut;
    }
    case "date":
      if (typeof v === "string") return parseDate(v);
      if (isObjectId(v)) return v.getTimestamp();
      if (isTimestamp(v)) return new Date(v.t * 1000);
      if (isNumber(v) && from !== "int") {
        const n = numberOf(v);
        if (!Number.isFinite(n)) throw fail(`Attempt to convert ${Number.isNaN(n) ? "NaN" : "infinity"} value to integer type`);
        if (Math.abs(n) > 8.64e15) throw notHere("dates this far away");
        return new Date(Math.trunc(n));
      }
      throw cannot();
    case "objectId":
      if (typeof v === "string") {
        if (v.length !== 24) throw err(241, `Failed to parse objectId '${v}' in $convert with no onError value: Invalid string length for parsing to OID, expected 24 but found ${v.length}`);
        if (!/^[0-9a-f]{24}$/i.test(v)) throw err(241, `Failed to parse objectId '${v}' in $convert with no onError value: Invalid character found in hex string: ${/[^0-9a-f]/i.exec(v)![0]}`);
        return new ObjectId(v);
      }
      throw cannot();
  }
  throw cannot();
}

/** A number with six digits, as C++ streams write it. */
function short6(v: number): string {
  if (v !== 0 && (Math.abs(v) >= 1e6 || Math.abs(v) < 1e-4)) return v.toExponential(5).replace(/\.?0+e/, "e").replace(/e([+-])(\d)$/, "e$10$2");
  return String(Number(v.toPrecision(6)));
}

function numberText(v: number): string {
  if (v === 0) return Object.is(v, -0) ? "-0" : "0";
  // The shortest digits that mean this number, and an exponent from 1e16 up and below 1e-4.
  const short = v.toExponential();
  const e = Number(short.slice(short.indexOf("e") + 1));
  return e < -4 || e >= 16 ? short.replace(/e([+-])(\d)$/, "e$10$2") : String(v).includes("e") ? v.toFixed(20).replace(/0+$/, "") : String(v);
}

function parseNumber(s: string, to: string): Val {
  const fail = (why: string): MongoError => err(241, `Failed to parse number '${s}' in $convert with no onError value: ${why}`);
  if (to === "int" || to === "long") {
    if (!/^[+-]?\d+$/.test(s)) throw fail(s === "" ? "No digits" : "Did not consume whole string.");
    const n = BigInt(s);
    const [lo, hi] = to === "int" ? [-(2n ** 31n), 2n ** 31n - 1n] : [-(2n ** 63n), 2n ** 63n - 1n];
    if (n < lo || n > hi) throw fail("Overflow");
    return add(Long.fromBigInt(n), 0);
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) && !/^[+-]?(inf|infinity|nan)$/i.test(s)) throw fail(to === "decimal" ? "Failed to parse string to decimal" : s === "" ? "Empty string" : /^[+-]?\.?\d/.test(s) ? "Did not consume whole string" : /^\s/.test(s) ? "Leading whitespace" : "Invalid number");
  if (to === "decimal") return Decimal128.fromStringWithRounding(s);
  if (/nan$/i.test(s)) return NaN;
  if (/inf/i.test(s)) return s.startsWith("-") ? -Infinity : Infinity;
  return Number(s);
}

// ---- Dates

const dateOf = (v: Val): Date => {
  const d = toDate(v);
  if (!d) throw err(16006, `can't convert from BSON type ${typeName(v)} to Date`);
  return d;
};
for (const [name, part] of Object.entries(PARTS)) {
  SPECIAL[name] = (arg, scope) => {
    let date: Fn;
    let zone: Fn | undefined;
    if (isDoc(arg) && !Object.keys(arg)[0]?.startsWith("$")) {
      for (const k of Object.keys(arg)) if (k !== "date" && k !== "timezone") throw err(40535, `unrecognized option to ${name}: "${k}"`);
      if (!Object.hasOwn(arg, "date")) throw err(40539, `missing 'date' argument to ${name}, provided: ${name}: ${show(arg)}`);
      date = compile(arg["date"], scope);
      zone = Object.hasOwn(arg, "timezone") ? compile(arg["timezone"], scope) : undefined;
    } else {
      const list = Array.isArray(arg) ? arg : [arg];
      if (list.length !== 1) throw err(40536, `${name} accepts exactly one argument if given an array, but was given ${list.length}`);
      date = compile(list[0], scope);
    }
    return (env) => {
      const v = date(env);
      const tz = zone?.(env);
      if (nil(v) || (zone && nil(tz))) return null;
      const t = dateOf(v).getTime();
      return part(t + zoneOf(tz).offset(t));
    };
  };
}

interface DateOp {
  need: string[];
  may: string[];
  unknown: (k: string) => MongoError;
  missing: (k: string) => MongoError;
  /** Arguments that make the whole null when they are. `onNull` and `onError` are never among them. */
  run: (v: Record<string, Val>, given: Set<string>) => Val;
}
const badDate = (name: string, k: string, v: Val): MongoError => err(5166307, `${name} requires '${k}' to be a date, but got ${typeName(v)}`);
const DATES: Record<string, DateOp> = {
  $dateToString: {
    need: ["date"], may: ["format", "timezone", "onNull"],
    unknown: (k) => err(18534, `Unrecognized argument to $dateToString: ${k}`), missing: (k) => err(18628, `Missing '${k}' parameter to $dateToString`),
    run: (v, given) => {
      if (v["format"] !== undefined && typeof v["format"] !== "string") throw err(18533, `$dateToString requires that 'format' be a string, found: ${typeName(v["format"])} with value ${show(v["format"])}`);
      return formatDate(dateOf(v["date"]), v["format"], zoneOf(v["timezone"]), given.has("timezone"));
    },
  },
  $dateToParts: {
    need: ["date"], may: ["timezone", "iso8601"],
    unknown: (k) => err(40520, `Unrecognized argument to $dateToParts: ${k}`), missing: (k) => err(40522, `Missing '${k}' parameter to $dateToParts`),
    run: (v) => {
      if (v["iso8601"] !== undefined && typeof v["iso8601"] !== "boolean") throw err(40521, `iso8601 must evaluate to a bool, found ${typeName(v["iso8601"])}`);
      return dateParts(dateOf(v["date"]), zoneOf(v["timezone"]), v["iso8601"] === true);
    },
  },
  $dateFromParts: {
    need: [], may: ["year", "month", "day", "hour", "minute", "second", "millisecond", "isoWeekYear", "isoWeek", "isoDayOfWeek", "timezone"],
    unknown: (k) => err(40518, `Unrecognized argument to $dateFromParts: ${k}`), missing: (k) => err(40516, k),
    run: (v) => dateFromParts(v, zoneOf(v["timezone"])),
  },
  $dateFromString: {
    need: ["dateString"], may: ["format", "timezone", "onError", "onNull"],
    unknown: (k) => err(40541, `Unrecognized argument to $dateFromString: ${k}`), missing: (k) => err(40542, `Missing '${k}' parameter to $dateFromString`),
    run: (v, given) => {
      const s = v["dateString"];
      if (typeof s !== "string") throw err(241, `$dateFromString requires that 'dateString' be a string, found: ${typeName(s)} with value ${show(s)}`);
      if (v["format"] !== undefined && typeof v["format"] !== "string") throw err(40684, `$dateFromString requires that 'format' be a string, found: ${typeName(v["format"])} with value ${show(v["format"])}`);
      const zone = zoneOf(v["timezone"]);
      return v["format"] === undefined ? parseDate(s, zone, given.has("timezone")) : parseByFormat(s, v["format"], zone, given.has("timezone"));
    },
  },
  $dateDiff: {
    need: ["startDate", "endDate", "unit"], may: ["timezone", "startOfWeek"],
    unknown: (k) => err(5166302, `Unrecognized argument to $dateDiff: ${k}`), missing: (k) => err({ startDate: 5166303, endDate: 5166304, unit: 5166305 }[k]!, `Missing '${k}' parameter to $dateDiff`),
    run: (v) => {
      const [a, b] = ["startDate", "endDate"].map((k) => {
        const d = toDate(v[k]);
        if (!d) throw badDate("$dateDiff", k, v[k]);
        return d;
      }) as [Date, Date];
      const unit = unitOf("$dateDiff", v["unit"]);
      return difference(a, b, unit, zoneOf(v["timezone"]), unit === "week" ? weekStart("$dateDiff", v["startOfWeek"]) : 0);
    },
  },
  $dateTrunc: {
    need: ["date", "unit"], may: ["binSize", "timezone", "startOfWeek"],
    unknown: (k) => err(5439008, `Unrecognized argument to $dateTrunc: ${k}`), missing: (k) => err(k === "date" ? 5439009 : 5439010, `Missing '${k}' parameter to $dateTrunc`),
    run: (v) => {
      const d = toDate(v["date"]);
      if (!d) throw badDate("$dateTrunc", "date", v["date"]);
      const size = v["binSize"] ?? 1;
      if (!isNumber(size) || !Number.isInteger(numberOf(size))) throw err(5439017, `$dateTrunc requires 'binSize' to be a 64-bit integer, but got value '${showNumber(size)}' of type ${typeName(size)}`);
      if (numberOf(size) <= 0) throw err(5439018, `$dateTrunc requires 'binSize' to be greater than 0, but got value ${showNumber(size)}`);
      const unit = unitOf("$dateTrunc", v["unit"]);
      return truncate(d, unit, numberOf(size), zoneOf(v["timezone"]), unit === "week" ? weekStart("$dateTrunc", v["startOfWeek"]) : 0);
    },
  },
};
for (const name of ["$dateAdd", "$dateSubtract"]) {
  DATES[name] = {
    need: ["startDate", "unit", "amount"], may: ["timezone"],
    unknown: (k) => err(5166401, `Unrecognized argument to ${name}: ${k}. Expected arguments are startDate, unit, amount, and optionally timezone.`),
    missing: () => err(5166402, `${name} requires startDate, unit, and amount to be present`),
    run: (v) => {
      const unit = unitOf(name, v["unit"]);
      const d = toDate(v["startDate"]);
      if (!d) throw err(5166403, `${name} requires startDate to be convertible to a date`);
      const n = v["amount"];
      if (!isNumber(n) || !Number.isInteger(numberOf(n))) throw err(5166405, `${name} expects integer amount of time units`);
      return addTo(d, unit, name === "$dateAdd" ? numberOf(n) : -numberOf(n), zoneOf(v["timezone"]));
    },
  };
}
for (const [name, o] of Object.entries(DATES)) {
  SPECIAL[name] = (arg, scope) => {
    const f = named(arg, name, scope, o.need, o.may, { notObject: [{ $dateFromParts: 40519, $dateFromString: 40540, $dateToParts: 40524, $dateDiff: 5166301, $dateTrunc: 5439007 }[name] ?? (name === "$dateToString" ? 18629 : 5166400), `${name} only supports an object as its argument`], unknown: o.unknown, missing: o.missing });
    if (name === "$dateFromParts") {
      const [y, iso] = [f["year"] ?? f["month"] ?? f["day"], f["isoWeekYear"] ?? f["isoWeek"] ?? f["isoDayOfWeek"]];
      if (!f["year"] && !f["isoWeekYear"]) throw err(40516, "$dateFromParts requires either 'year' or 'isoWeekYear' to be present");
      if (y && iso) throw err(40489, "$dateFromParts does not allow mixing natural dates with ISO dates");
    }
    const given = new Set(Object.keys(f));
    return (env) => {
      const got: Record<string, Val> = {};
      for (const k of given) if (k !== "onNull" && k !== "onError") got[k] = f[k]!(env);
      const main = name === "$dateToString" ? "date" : name === "$dateFromString" ? "dateString" : undefined;
      if (main && nil(got[main])) return f["onNull"] ? f["onNull"](env) : null;
      for (const k of Object.keys(got)) if (nil(got[k])) return null;
      if (!f["onError"]) return o.run(got, given);
      try {
        return o.run(got, given);
      } catch (e) {
        if (e instanceof MongoError && e.code === 241) return f["onError"](env);
        throw e;
      }
    };
  };
}

// ---- Accumulators used as expressions: over their arguments, or over the one list given

const spread = (args: Val[]): Val[] => (args.length === 1 && Array.isArray(args[0]) ? args[0] : args);
op("$sum", 0, Infinity, (args) => {
  const s = new Sum();
  for (const v of spread(args)) if (isNumber(v)) s.add(v);
  return s.total;
});
op("$avg", 0, Infinity, (args) => {
  const s = new Sum();
  for (const v of spread(args)) if (isNumber(v)) s.add(v);
  return s.average;
});
op("$max", 0, Infinity, (args, scope) => extreme(spread(args), 1, scope));
op("$min", 0, Infinity, (args, scope) => extreme(spread(args), -1, scope));
export function extreme(list: Val[], dir: number, scope: Scope): Val {
  let best: Val = null;
  let any = false;
  for (const v of list) {
    if (nil(v)) continue;
    if (!any || dir * cmp(scope, v, best) > 0) best = v;
    any = true;
  }
  return best;
}
op("$stdDevPop", 0, Infinity, (args) => deviation(spread(args).filter(isNumber), false));
op("$stdDevSamp", 0, Infinity, (args) => deviation(spread(args).filter(isNumber), true));
for (const name of ["$median", "$percentile"]) {
  SPECIAL[name] = (arg, scope) => {
    const ps = readPercentile(name, arg);
    const input = compile(arg["input"], scope);
    return (env) => {
      const v = input(env);
      const got = percentiles((Array.isArray(v) ? v : [v]).filter(isNumber), ps);
      return name === "$median" ? got[0] : got;
    };
  };
}
export function readPercentile(name: string, arg: Val): number[] {
  if (!isDoc(arg)) throw err(7436201, `specification must be an object; found ${show(arg)}`);
  for (const k of Object.keys(arg)) if (!["input", "method", ...(name === "$percentile" ? ["p"] : [])].includes(k)) throw err(40415, `BSON field '${name}.${k}' is an unknown field.`);
  for (const k of ["input", "method", ...(name === "$percentile" ? ["p"] : [])]) if (!Object.hasOwn(arg, k)) throw err(40414, `BSON field '${name}.${k}' is missing but a required field`);
  if (!["approximate", "discrete", "continuous"].includes(arg["method"])) throw err(2, `Currently only 'approximate', 'discrete', and 'continuous' can be used as percentile 'method'.`);
  if (arg["method"] === "continuous") throw notHere("the 'continuous' percentile method");
  if (name === "$median") return [0.5];
  if (!Array.isArray(arg["p"]) || !arg["p"].length) throw err(7750301, `The $percentile 'p' field must be an array of numbers from [0.0, 1.0], but found: ${show(arg["p"])}`);
  for (const p of arg["p"]) if (!isNumber(p) || numberOf(p) < 0 || numberOf(p) > 1) throw err(7750303, `The $percentile 'p' field must be an array of numbers from [0.0, 1.0], but found: ${show(p)}`);
  return arg["p"].map(numberOf);
}
for (const name of ["$firstN", "$lastN", "$maxN", "$minN"]) {
  SPECIAL[name] = (arg, scope) => {
    const f = named(arg, name, scope, ["n", "input"], [], {
      notObject: [5787900, `specification must be an object; found ${name}: ${show(arg)}`], unknown: (k) => err(5787901, `Unknown argument for 'n' operator: ${k}`),
      missing: (k) => err(k === "n" ? 5787906 : 5787907, `Missing value for '${k}'`),
    });
    return (env) => {
      const n = readN(name, f["n"]!(env));
      const list = f["input"]!(env);
      if (nil(list)) return null;
      if (!Array.isArray(list)) throw err(5788200, `Input must be an array`);
      return takeN(name, list, n, scope);
    };
  };
}
export function readN(name: string, n: Val): number {
  void name;
  if (!isNumber(n) || !Number.isInteger(numberOf(n))) throw err(5787902, `Value for 'n' must be of integral type, but found ${n === undefined ? "missing" : show(n)}`);
  if (numberOf(n) <= 0) throw err(5787908, `'n' must be greater than 0, found ${numberOf(n)}`);
  return numberOf(n);
}
export function takeN(name: string, list: Val[], n: number, scope: Scope): Val[] {
  if (name === "$firstN") return list.slice(0, n).map(missingToNull);
  if (name === "$lastN") return list.slice(-n).map(missingToNull);
  const dir = name === "$maxN" ? -1 : 1;
  return list.filter((v) => !nil(v)).sort((a, b) => dir * cmp(scope, a, b)).slice(0, n);
}

for (const name of ["$function", "$accumulator"]) SPECIAL[name] = () => {
  throw notHere(`${name} (your own JavaScript inside the database)`);
};
for (const name of ["$meta", "$toHashedIndexKey", "$binarySize", "$bsonSize", "$tsSecond", "$tsIncrement", "$encStrStartsWith", "$rankFusion"]) SPECIAL[name] = () => {
  throw notHere(name);
};

export const isOperatorKnown = (name: string): boolean => name in OPS || name in SPECIAL;
export const EMPTY: Scope = { names: new Set(), now: new Date(0) };
export { Binary, copy };
