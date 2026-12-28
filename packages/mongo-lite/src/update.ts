import { MongoError } from "./errors.js";
import { isFieldOperator, type MatchOptions, type Seen, parse, walk } from "./match.js";
import {
  type Doc, type Val, compare, compareNumbers, copy, Decimal128, isDecimal, isDoc, isLong, isNumber, keyOf, Long, own, put, same, show, Timestamp,
  typeName,
} from "./values.js";

// An update, as MongoDB applies one: every operator's paths are put in order first, so new fields appear in the server's order.

export interface UpdateOptions extends MatchOptions {
  arrayFilters?: Doc[] | undefined;
}
/** Changes a copy of the document. `inserting` is an upsert that found nothing. */
export type Update = (doc: Doc, seen: Seen, inserting: boolean) => Doc;

const INDEX = /^(0|[1-9]\d*)$/;
const bad = (code: number, message: string): MongoError => new MongoError(code, message);

type Change = (now: Val, inserting: boolean) => Val;
const REMOVE = Symbol("remove");
const LEAVE = Symbol("leave");

interface Step {
  path: string[];
  name: string;
  op: string;
  change: Change;
  /** The path as it was walked last: with the place in the list where the update says `$` or `$[]`. */
  walked: string[];
  /** Whether a missing path is made (`$set`) or left alone (`$pull`, `$unset`). */
  makes: boolean;
}

const OPERATORS = new Set([
  "$set", "$setOnInsert", "$unset", "$inc", "$mul", "$min", "$max", "$push", "$addToSet", "$pop", "$pull", "$pullAll", "$rename", "$currentDate", "$bit",
]);

export function parseUpdate(spec: Doc, options: UpdateOptions = {}): Update {
  const steps: Step[] = [];
  const renames: { from: string; to: string }[] = [];
  const claimed: string[] = [];
  const claim = (path: string): void => {
    for (const p of claimed) {
      if (p === path || path.startsWith(`${p}.`) || p.startsWith(`${path}.`)) {
        throw bad(40, `Updating the path '${path}' would create a conflict at '${p.length < path.length ? p : path}'`);
      }
    }
    // `a.$[]` and `a.b`: every element, and one field, of the same thing.
    const parts = path.split(".");
    for (const p of claimed) {
      const other = p.split(".");
      const k = parts.findIndex((x, j) => x !== other[j]);
      if (k > 0 && parts[k]!.startsWith("$[") !== other[k]!.startsWith("$[")) throw bad(40, `Updating the path '${path}' would create a conflict at '${parts.slice(0, k).join(".")}'`);
    }
    claimed.push(path);
  };
  const now = new Date();
  for (const op of Object.keys(spec)) {
    if (!OPERATORS.has(op)) {
      throw bad(9, `Unknown modifier: ${op}. Expected a valid update modifier or pipeline-style update specified as an array`);
    }
    const fields = spec[op];
    if (!isDoc(fields)) {
      throw bad(9, `Modifiers operate on fields but we found type ${typeName(fields)} instead. For example: {$mod: {<field>: ...}} not {${op}: ${show(fields)}}`);
    }
    for (const name of Object.keys(fields)) {
      checkPath(name);
      if (op === "$rename") {
        claim(name);
        const to = fields[name];
        if (typeof to !== "string") throw bad(2, `The 'to' field for $rename must be a string: ${name}: ${show(to)}`);
        checkPath(to);
        if (name === to) throw bad(2, `The source and target field for $rename must differ: ${name}: ${show(to)}`);
        if (to.startsWith(`${name}.`) || name.startsWith(`${to}.`)) throw bad(2, `The source and target field for $rename must not be on the same path: ${name}: ${show(to)}`);
        if (/(^|\.)\$/.test(name)) throw bad(2, `The source field for $rename may not be dynamic: ${name}`);
        if (/(^|\.)\$/.test(to)) throw bad(2, `The destination field for $rename may not be dynamic: ${to}`);
        claim(to);
        renames.push({ from: name, to });
        continue;
      }
      claim(name);
      steps.push({ path: name.split("."), walked: [], name, op, ...changeOf(op, name, fields[name], now, options) });
    }
  }
  steps.sort((a, b) => comparePaths(a.path, b.path));
  const filters = arrayFilters(options, steps);
  const positional = steps.some((s) => s.path.includes("$"));
  return (doc, seen, inserting) => {
    const out = copy(doc);
    if (positional && seen.position === undefined) throw bad(2, "The positional operator did not find the match needed from the query.");
    for (const r of renames) rename(out, r.from, r.to);
    for (const s of steps) apply(out, s, 0, out, seen, inserting, filters);
    return out;
  };
}

function checkPath(name: string): void {
  if (name === "") throw bad(56, "An empty update path is not valid.");
  const parts = name.split(".");
  if (parts.includes("")) throw bad(56, `The update path '${name}' contains an empty field name, which is not allowed.`);
  if (parts[0]!.startsWith("$") && /^\$(\[.*\])?$/.test(parts[0]!)) throw bad(2, `Cannot have ${parts[0]!.includes("[") ? "array filter identifier (i.e. '$[<id>]')" : "positional (i.e. '$')"} element in the first position in path '${name}'`);
  if (parts.filter((p) => p === "$").length > 1) throw bad(2, `Too many positional (i.e. '$') elements found in path '${name}'`);
}

function comparePaths(a: string[], b: string[]): number {
  for (let i = 0; i < a.length && i < b.length; i++) {
    if (a[i] === b[i]) continue;
    if (INDEX.test(a[i]!) && INDEX.test(b[i]!)) return Number(a[i]) - Number(b[i]);
    return a[i]! < b[i]! ? -1 : 1;
  }
  return a.length - b.length;
}

function arrayFilters(options: UpdateOptions, steps: Step[]): Map<string, (v: Val) => boolean> {
  const out = new Map<string, (v: Val) => boolean>();
  for (const f of options.arrayFilters ?? []) {
    const names = new Set<string>();
    const strip = (d: Doc): Doc => {
      const o: Doc = {};
      for (const k of Object.keys(d)) {
        if (k === "$and" || k === "$or" || k === "$nor") put(o, k, Array.isArray(d[k]) ? d[k].map((x: Val) => (isDoc(x) ? strip(x) : x)) : d[k]);
        else if (k.startsWith("$")) put(o, k, d[k]);
        else {
          const dot = k.indexOf(".");
          names.add(dot < 0 ? k : k.slice(0, dot));
          put(o, dot < 0 ? "v" : `v${k.slice(dot)}`, d[k]);
        }
      }
      return o;
    };
    if (!isDoc(f)) throw bad(14, "BSON field 'update.updates.arrayFilters.0' is the wrong type, expected type 'object'");
    const inner = strip(f);
    if (!names.size) throw bad(9, "Cannot use an expression without a top-level field name in arrayFilters");
    if (names.size > 1) {
      const [x, y] = [...names];
      throw bad(9, `Error parsing array filter :: caused by :: Expected a single top-level field name, found '${x}' and '${y}'`);
    }
    const [name] = names as unknown as [string];
    if (!/^[a-z][a-zA-Z0-9]*$/.test(name)) throw bad(2, `Error parsing array filter :: caused by :: The top-level field name must be an alphanumeric string beginning with a lowercase letter, found '${name}'`);
    if (out.has(name)) throw bad(9, `Found multiple array filters with the same top-level field name ${name}`);
    const m = parse(inner, options);
    out.set(name, (v) => m({ v }));
  }
  const used = new Set<string>();
  for (const s of steps) {
    for (const p of s.path) {
      const id = /^\$\[(.*)\]$/.exec(p)?.[1];
      if (!id) continue;
      used.add(id);
      if (!out.has(id)) throw bad(2, `No array filter found for identifier '${id}' in path '${s.name}'`);
    }
  }
  for (const id of out.keys()) if (!used.has(id)) throw bad(9, `The array filter for identifier '${id}' was not used in the update ${show(specOf(steps))}`);
  return out;
}

const specOf = (steps: Step[]): Doc => {
  const out: Doc = {};
  for (const s of steps) (out[s.op] ??= {})[s.name] = (s as Step & { arg?: Val }).arg;
  return out;
};

/** Goes down one path and changes what is at its end. */
/** `$setOnInsert` changes nothing here, but a list its path speaks of must still be one. */
function wantsList(root: Val, s: Step, seen: Seen): void {
  let v = root;
  for (const [i, p] of s.path.entries()) {
    if (p.startsWith("$[")) {
      if (v === undefined) throw bad(2, `The path '${s.path.slice(0, i).join(".")}' must exist in the document in order to apply array updates.`);
      if (!Array.isArray(v)) throw bad(2, `Cannot apply array updates to non-array element ${s.path[i - 1]}: ${show(v)}`);
      return;
    }
    v = Array.isArray(v) ? v[p === "$" ? seen.position! : Number(p)] : isDoc(v) ? own(v, p) : undefined;
  }
}

function apply(at: Val, s: Step, i: number, root: Doc, seen: Seen, inserting: boolean, filters: Map<string, (v: Val) => boolean>): void {
  if (s.op === "$setOnInsert" && !inserting) return wantsList(at, s, seen);
  let part = s.path[i]!;
  const last = i === s.path.length - 1;
  if (part === "$") {
    if (seen.position === undefined) {
      throw bad(2, "The positional operator did not find the match needed from the query.");
    }
    part = String(seen.position);
  } else if (part.startsWith("$[")) {
    const before = s.path.slice(0, i).join(".");
    if (!Array.isArray(at)) {
      throw bad(2, `Cannot apply array updates to non-array element ${s.path[i - 1]}: ${show(at)}`);
    }
    void before;
    const id = part.slice(2, -1);
    const test = id ? filters.get(id)! : () => true;
    for (let k = 0; k < at.length; k++) if (test(at[k])) step(at, String(k), s, i, last, root, seen, inserting, filters);
    return;
  }
  step(at, part, s, i, last, root, seen, inserting, filters);
}

function step(
  at: Val, part: string, s: Step, i: number, last: boolean, root: Doc, seen: Seen, inserting: boolean, filters: Map<string, (v: Val) => boolean>,
): void {
  s.walked[i] = part;
  const list = Array.isArray(at);
  if (list && !INDEX.test(part)) {
    if (s.op === "$unset") return;
    if (!s.makes) throw notWalked(s, i - 1, at);
    throw bad(28, `Cannot create field '${part}' in element {${s.walked[i - 1]}: ${show(at)}}`);
  }
  const value: Val = list ? at[Number(part)] : own(at, part);
  if (last) {
    if (value === undefined && !s.makes) return;
    let next: Val;
    try {
      next = s.change(value, inserting);
    } catch (e) {
      if (e instanceof NeedsId) [e.field, e.path] = [part, s.walked.slice(0, i + 1).join(".")];
      throw e;
    }
    if (next === LEAVE) return;
    if (s.op === "$push") seen.forced = true;
    if (next === REMOVE) {
      if (list) at[Number(part)] = null;
      else delete at[part];
      return;
    }
    if (list) fill(at, Number(part), next);
    else put(at, part, next);
    return;
  }
  if (value === undefined || value === null || typeof value !== "object" || !(isDoc(value) || Array.isArray(value))) {
    if (value === undefined) {
      const next = s.path[i + 1]!;
      if (next.startsWith("$[")) throw bad(2, `The path '${s.path.slice(0, i + 1).join(".")}' must exist in the document in order to apply array updates.`);
      if (!s.makes) return;
      const made: Doc = {};
      if (list) fill(at, Number(part), made);
      else put(at, part, made);
      apply(made, s, i + 1, root, seen, inserting, filters);
      return;
    }
    const next = s.path[i + 1]!;
    if (next.startsWith("$[")) throw bad(2, `Cannot apply array updates to non-array element ${part}: ${show(value)}`);
    if (s.op === "$unset") return;
    if (!s.makes) throw notWalked(s, i, value);
    throw bad(28, `Cannot create field '${next === "$" ? seen.position : next}' in element {${part}: ${show(value)}}`);
  }
  apply(value, s, i + 1, root, seen, inserting, filters);
}

/** `$pull` and `$pop` do not make a path, but they do not pass over one that cannot be walked either. */
const notWalked = (s: Step, i: number, v: Val): MongoError =>
  bad(28, `Cannot use the part (${s.path[i + 1]}) of (${s.name}) to traverse the element ({${s.path[i]}: ${show(v)}})`);

function fill(list: Val[], index: number, value: Val): void {
  if (index - list.length > 1_500_000) throw bad(34, `can't backfill more than 1500000 elements`);
  while (list.length < index) list.push(null);
  list[index] = value;
}

function rename(doc: Doc, from: string, to: string): void {
  const src = from.split(".");
  let at: Val = doc;
  let list: string | undefined;
  for (const [k, p] of src.slice(0, -1).entries()) {
    const next = isDoc(at) ? own(at, p) : at[Number(p)];
    if (next === undefined) return;
    if (Array.isArray(next)) {
      if (!INDEX.test(src[k + 1]!)) throw notThrough(from, src, k, next);
      list ??= p;
    } else if (!isDoc(next)) throw list === undefined ? notThrough(from, src, k, next) : inList(from, doc, list);
    at = next;
  }
  const leaf = src.at(-1)!;
  const value = isDoc(at) ? own(at, leaf) : at[Number(leaf)];
  if (value === undefined) return;
  if (list !== undefined) throw inList(from, doc, list);
  delete at[leaf];
  let into: Val = doc;
  const dst = to.split(".");
  for (const [k, p] of dst.entries()) {
    if (Array.isArray(into)) throw bad(2, `The destination field cannot be an array element, '${to}' in doc with ${idText(doc)} has an array field called '${dst[k - 1]}'`);
    if (!isDoc(into)) throw bad(28, `Cannot create field '${p}' in element {${dst[k - 1]}: ${show(into)}}`);
    if (k === dst.length - 1) put(into, p, value);
    else {
      if (own(into, p) === undefined) put(into, p, {});
      into = into[p];
    }
  }
}

const inList = (from: string, doc: Doc, list: string): MongoError =>
  bad(2, `The source field cannot be an array element, '${from}' in doc with ${idText(doc)} has an array field called '${list}'`);
const notThrough = (from: string, path: string[], i: number, at: Val): MongoError =>
  bad(28, `cannot use the part (${path[i]} of ${from}) to traverse the element ({${path[i]}: ${show(at)}})`);
const idText = (doc: Doc): string => `_id: ${show(doc["_id"])}`;

function changeOf(op: string, name: string, arg: Val, now: Date, options: UpdateOptions): { change: Change; makes: boolean; arg: Val } {
  const leafName = name.split(".").at(-1)!;
  const make = (change: Change, makes = true): { change: Change; makes: boolean; arg: Val } => ({ change, makes, arg });
  switch (op) {
    case "$set":
      if (name === leafName && leafName.startsWith("$") && !/^\$(\[.*\])?$/.test(leafName)) {
        return make(() => {
          throw bad(52, `The dollar ($) prefixed field '${leafName}' in '${name}' is not allowed in the context of an update's replacement document. Consider using an aggregation pipeline with $replaceWith.`);
        });
      }
      return make(() => copy(arg));
    case "$setOnInsert":
      return make((_, inserting) => (inserting ? copy(arg) : LEAVE));
    case "$unset":
      return make(() => REMOVE, false);
    case "$inc":
    case "$mul": {
      if (!isNumber(arg)) throw bad(14, `Cannot ${op === "$inc" ? "increment" : "multiply"} with non-numeric argument: {${name}: ${show(arg)}}`);
      return make((v) => {
        if (v === undefined) return op === "$inc" ? arg : isDecimal(arg) ? Decimal128.fromString("0") : 0;
        if (!isNumber(v)) throw new NotNumber(op, v);
        return op === "$inc" ? add(v, arg) : multiply(v, arg);
      });
    }
    case "$min":
      return make((v) => (v === undefined || compare(arg, v, options.collate) < 0 ? copy(arg) : LEAVE));
    case "$max":
      return make((v) => (v === undefined || compare(arg, v, options.collate) > 0 ? copy(arg) : LEAVE));
    case "$currentDate": {
      const asked = isDoc(arg) ? arg["$type"] : arg === true || arg === false ? "date" : undefined;
      if (isDoc(arg) && asked !== "date" && asked !== "timestamp") {
        throw bad(2, "The '$type' string field is required to be 'date' or 'timestamp': {$currentDate: {field : {$type: 'date'}}}");
      }
      if (asked === undefined) throw bad(2, `${typeName(arg)} is not valid type for $currentDate. Please use a boolean ('true') or a $type expression ({$type: 'timestamp/date'}).`);
      return make(() => (asked === "date" ? new Date(now) : new Timestamp({ t: Math.floor(now.getTime() / 1000), i: 1 })));
    }
    case "$push":
      return make(push(arg, options));
    case "$addToSet": {
      let adds: Val[] = [arg];
      if (isDoc(arg) && Object.keys(arg)[0] === "$each") {
        if (!Array.isArray(arg["$each"])) throw bad(14, `The argument to $each in $addToSet must be an array but it was of type ${typeName(arg["$each"])}`);
        const other = Object.keys(arg)[1];
        if (other) throw bad(2, `Found unexpected fields after $each in $addToSet: ${show(arg)}`);
        adds = arg["$each"];
      }
      return make((v) => {
        const list = v === undefined ? [] : v;
        if (!Array.isArray(list)) throw new NotArray(op, v);
        const out = [...list];
        for (const a of adds) if (!out.some((x) => same(x, a, options.collate))) out.push(copy(a));
        return out;
      });
    }
    case "$pop": {
      if (!isNumber(arg)) throw bad(9, `Expected a number in: ${name}: ${show(arg)}`);
      if (Number(arg) !== 1 && Number(arg) !== -1) throw bad(9, `$pop expects 1 or -1, found: ${show(arg)}`);
      return make((v) => {
        if (!Array.isArray(v)) throw bad(14, `Path '${name}' contains an element of non-array type '${typeName(v)}'`);
        return Number(arg) === 1 ? v.slice(0, -1) : v.slice(1);
      }, false);
    }
    case "$pull": {
      let gone: (v: Val) => boolean;
      if (isDoc(arg)) {
        const first = Object.keys(arg)[0];
        if (first?.startsWith("$") && !isFieldOperator(first)) parse(arg, options);
        const ofValues = first?.startsWith("$") && !["$and", "$or", "$nor", "$expr"].includes(first);
        const m = parse(ofValues ? { v: arg } : arg, options);
        gone = ofValues ? (v) => m({ v }) : (v) => isDoc(v) && m(v);
      } else if (typeName(arg) === "regex") {
        const m = parse({ v: arg }, options);
        gone = (v) => !Array.isArray(v) && m({ v });
      } else gone = (v) => same(v, arg, options.collate);
      return make((v) => {
        if (!Array.isArray(v)) throw bad(2, "Cannot apply $pull to a non-array value");
        return v.filter((x) => !gone(x));
      }, false);
    }
    case "$pullAll": {
      if (!Array.isArray(arg)) throw bad(2, `$pullAll requires an array argument but was given a ${typeName(arg)}`);
      return make((v) => {
        if (!Array.isArray(v)) throw bad(2, "Cannot apply $pull to a non-array value");
        return v.filter((x) => !arg.some((a) => same(x, a, options.collate)));
      }, false);
    }
    case "$bit": {
      if (!isDoc(arg)) throw bad(2, `The $bit modifier is not compatible with a ${typeName(arg)}. You must pass in an embedded document: {$bit: {field: {and/or/xor: #}}`);
      const ops = Object.entries(arg);
      if (!ops.length) throw bad(2, "You must pass in at least one bitwise operation. The format is: {$bit: {field: {and/or/xor: #}}");
      for (const [k, n] of ops) {
        if (!["and", "or", "xor"].includes(k)) throw bad(2, `The $bit modifier only supports 'and', 'or', and 'xor', not '${k}' which is an unknown operator: {${k}: ${show(n)}}`);
        if (typeName(n) !== "int" && !isLong(n)) throw bad(2, `The $bit modifier field must be an Integer(32/64 bit); a '${typeName(n)}' is not supported here: {${k}: ${show(n)}}`);
      }
      return make((v) => {
        if (v !== undefined && typeName(v) !== "int" && !isLong(v)) {
          throw new NotInteger(v);
        }
        let n = v === undefined ? 0n : BigInt(v.toString());
        for (const [k, x] of ops) {
          const b = BigInt((x as Val).toString());
          n = k === "and" ? n & b : k === "or" ? n | b : n ^ b;
        }
        return whole(n);
      });
    }
  }
  throw bad(9, `Unknown modifier: ${op}`);
}

/** Errors that name the document: thrown inside, finished by the caller, who knows its `_id`. */
export class NeedsId extends Error {
  /** The field it happened to, by its name and by its whole path. */
  field = "";
  path = "";
  finish(_id: Val): MongoError {
    return bad(14, String(_id));
  }
}
const idOf = (id: Val): string => (id === undefined ? "{no id}" : `{_id: ${show(id)}}`);
class NotNumber extends NeedsId {
  constructor(private readonly op: string, private readonly v: Val) {
    super();
  }
  override finish(id: Val): MongoError {
    return bad(14, `Cannot apply ${this.op} to a value of non-numeric type. ${idOf(id)} has the field '${this.field}' of non-numeric type ${typeName(this.v)}`);
  }
}
class NotArray extends NeedsId {
  constructor(private readonly op: string, private readonly v: Val) {
    super();
  }
  override finish(id: Val): MongoError {
    if (this.op === "$addToSet") return bad(2, `Cannot apply $addToSet to non-array field. Field named '${this.field}' has non-array type ${typeName(this.v)}`);
    return bad(2, `The field '${this.path}' must be an array but is of type ${typeName(this.v)} in document ${idOf(id)}`);
  }
}
class TooLarge extends NeedsId {
  constructor(private readonly op: string, private readonly v: Val) {
    super();
  }
  override finish(id: Val): MongoError {
    return bad(2, `Failed to apply ${this.op} operations to current value ((${typeName(this.v) === "int" ? "NumberInt" : "NumberLong"})${this.v}) for document ${idOf(id)}`);
  }
}
class NotInteger extends NeedsId {
  constructor(private readonly v: Val) {
    super();
  }
  override finish(id: Val): MongoError {
    return bad(2, `Cannot apply $bit to a value of non-integral type._id: ${show(id)} has the field ${this.field} of non-integer type ${typeName(this.v)}`);
  }
}

function push(arg: Val, options: UpdateOptions): Change {
  let adds: Val[] = [arg];
  let position: number | undefined;
  let slice: number | undefined;
  let sort: ((a: Val, b: Val) => number) | undefined;
  if (isDoc(arg) && Object.hasOwn(arg, "$each")) {
    for (const k of Object.keys(arg)) {
      const v = arg[k];
      if (k === "$each") {
        if (!Array.isArray(v)) throw bad(2, `The argument to $each in $push must be an array but it was of type: ${typeName(v)}`);
        adds = v;
      } else if (k === "$slice") {
        if (!isNumber(v) || !Number.isInteger(Number(v))) throw bad(2, `The value for $slice must be an integer value but was given type: ${typeName(v)}`);
        slice = Number(v);
      } else if (k === "$position") {
        if (!isNumber(v) || !Number.isInteger(Number(v))) throw bad(2, `The value for $position must be an integer value, not of type: ${typeName(v)}`);
        position = Number(v);
      } else if (k === "$sort") sort = pushSort(v, options);
      else throw bad(2, `Unrecognized clause in $push: ${k}`);
    }
  }
  return (v) => {
    if (v !== undefined && !Array.isArray(v)) throw new NotArray("$push", v);
    let out: Val[] = v === undefined ? [] : [...v];
    const fresh = adds.map(copy);
    if (position === undefined) out.push(...fresh);
    else out.splice(position, 0, ...fresh);
    if (sort) out.sort(sort);
    if (slice !== undefined) out = slice >= 0 ? out.slice(0, slice) : out.slice(slice);
    return out;
  };
}

function pushSort(v: Val, options: UpdateOptions): (a: Val, b: Val) => number {
  if (isNumber(v)) {
    const n = Number(v);
    if (n !== 1 && n !== -1) throw bad(2, "The $sort element value must be either 1 or -1");
    return (a, b) => n * compare(a, b, options.collate);
  }
  if (!isDoc(v)) throw bad(2, "The $sort is invalid: use 1/-1 to sort the whole element, or {field:1/-1} to sort embedded fields");
  const keys = Object.entries(v);
  if (!keys.length) throw bad(2, "The sort pattern is empty when it should be a set of fields.");
  for (const [k, n] of keys) {
    if (Number(n) !== 1 && Number(n) !== -1) throw bad(2, "The $sort element value must be either 1 or -1");
    if (k === "") throw bad(2, "The $sort field cannot be empty");
  }
  const at = (d: Val, path: string): Val => {
    let got: Val;
    walk(d, path.split("."), false, (x) => ((got = x), true));
    return got ?? null;
  };
  return (a, b) => {
    for (const [k, n] of keys) {
      const c = compare(at(a, k), at(b, k), options.collate);
      if (c) return Number(n) * c;
    }
    return 0;
  };
}

const LOW = -(2n ** 63n);
const HIGH = 2n ** 63n - 1n;
/** A whole number as this server keeps it, or `undefined` when 64 bits do not hold it. */
function whole(n: bigint): Val {
  if (n < LOW || n > HIGH) return undefined;
  const small = Number(n);
  return Number.isSafeInteger(small) ? small : Long.fromBigInt(n);
}

const isWhole = (v: Val): boolean => isLong(v) || typeName(v) === "int" || (typeof v === "number" && Number.isSafeInteger(v));

export function add(a: Val, b: Val): Val {
  return arithmetic(a, b, (x, y) => x + y, (x, y) => x + y, "+");
}
export function multiply(a: Val, b: Val): Val {
  return arithmetic(a, b, (x, y) => x * y, (x, y) => x * y, "*");
}
function arithmetic(a: Val, b: Val, onDoubles: (x: number, y: number) => number, onWhole: (x: bigint, y: bigint) => bigint, op: "+" | "*"): Val {
  if (isDecimal(a) || isDecimal(b)) return decimal(a, b, op);
  if (isLong(a) || isLong(b)) {
    if (isWhole(a) && isWhole(b)) {
      const n = whole(onWhole(BigInt(a.toString()), BigInt(b.toString())));
      if (n === undefined) throw new TooLarge(op === "+" ? "$inc" : "$mul", a);
      return n;
    }
    return onDoubles(Number(a), Number(b));
  }
  // A whole number has no minus zero.
  const n = onDoubles(a, b) || (Number.isInteger(a) && Number.isInteger(b) ? 0 : onDoubles(a, b));
  if (Number.isInteger(n) && !Number.isSafeInteger(n) && Number.isInteger(a) && Number.isInteger(b)) {
    return whole(onWhole(BigInt(a), BigInt(b))) ?? n;
  }
  return n;
}

/** Decimals: exact, within their 34 digits. */
export function decimal(a: Val, b: Val, op: "+" | "*"): Decimal128 {
  const x = digits(a);
  const y = digits(b);
  if (!x || !y) {
    const n = op === "+" ? Number(a) + Number(b) : Number(a) * Number(b);
    return Decimal128.fromString(Number.isNaN(n) ? "NaN" : n > 0 ? "Infinity" : "-Infinity");
  }
  let c: bigint;
  let e: number;
  if (op === "*") {
    c = x.c * y.c;
    e = x.e + y.e;
  } else {
    e = Math.min(x.e, y.e);
    c = x.c * 10n ** BigInt(x.e - e) + y.c * 10n ** BigInt(y.e - e);
  }
  return Decimal128.fromStringWithRounding(`${c}E${e}`);
}
function digits(v: Val): { c: bigint; e: number } | undefined {
  // A double becomes a decimal of 15 digits, as the server makes it.
  const text = typeName(v) === "double" ? Number(v).toPrecision(15) : v.toString();
  const m = /^(-?)(\d*)\.?(\d*)(?:E([+-]?\d+))?$/i.exec(text);
  if (!m) return undefined;
  return { c: BigInt(`${m[1]}${m[2]}${m[3]}`), e: Number(m[4] ?? 0) - m[3]!.length };
}

/** `$in` of nothing: the server sees that no document can match, and takes nothing from the filter. */
const impossible = (f: Doc): boolean => Object.keys(f).some((k) => (k === "$and" ? f[k].some(impossible) : isDoc(f[k]) && Array.isArray(f[k]["$in"]) && !f[k]["$in"].length));

/** The document an upsert starts from: what the filter says a field equals. */
export function fromFilter(filter: Doc): Doc {
  const out: Doc = {};
  const found = new Map<string, Val>();
  const visit = (f: Doc): void => {
    for (const k of Object.keys(f)) {
      const v = f[k];
      if (k === "$and") for (const x of v) visit(x);
      else if (k === "$or") {
        const can = v.filter((x: Doc) => !impossible(x));
        if (can.length === 1) visit(can[0]);
      }
      else if (!k.startsWith("$")) {
        const op = isDoc(v) ? Object.keys(v)[0] : undefined;
        if (op?.startsWith("$") && op !== "$ref") {
          if (Object.hasOwn(v, "$eq")) set(k, v["$eq"]);
          else if (Array.isArray(v["$in"]) && v["$in"].length === 1 && typeName(v["$in"][0]) !== "regex") set(k, v["$in"][0]);
          else if (Array.isArray(v["$all"])) for (const x of v["$all"]) if (!(isDoc(x) && Object.keys(x)[0]?.startsWith("$"))) set(k, x);
        } else if (typeName(v) !== "regex") set(k, v);
      }
    }
  };
  const set = (path: string, v: Val): void => {
    if (found.has(path)) throw bad(54, `cannot infer query fields to set, path '${path}' is matched twice`);
    for (const p of found.keys()) {
      if (p.startsWith(`${path}.`) || path.startsWith(`${p}.`)) {
        const [short, long] = p.length < path.length ? [p, path] : [path, p];
        throw bad(54, `cannot infer query fields to set, both paths '${long}' and '${short}' are matched`);
      }
    }
    found.set(path, v);
  };
  visit(filter);
  if (impossible(filter)) return out;
  for (const [path, v] of found) {
    const parts = path.split(".");
    let at = out;
    for (const p of parts.slice(0, -1)) {
      if (!isDoc(own(at, p))) put(at, p, {});
      at = at[p];
    }
    put(at, parts.at(-1)!, copy(v));
  }
  return out;
}

/** Whether an update left a document as it was, to the byte. */
export const unchanged = (a: Doc, b: Doc): boolean => compareNumbers(Object.keys(a).length, Object.keys(b).length) === 0 && identical(a, b);
function identical(a: Val, b: Val): boolean {
  if (typeName(a) !== typeName(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((x, i) => identical(x, b[i]));
  if (isDoc(a)) {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    return ka.length === kb.length && ka.every((k, i) => k === kb[i] && identical(a[k], b[k]));
  }
  return isDecimal(a) ? a.toString() === b.toString() : keyOf(a) === keyOf(b);
}
