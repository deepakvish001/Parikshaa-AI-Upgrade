import type { Collated } from "./collation.js";
import { MongoError } from "./errors.js";
import { sortKey } from "./expr.js";
import { type Match, parse, typeSet } from "./match.js";
import { type Collection, type Index, keysOf, makeIndex } from "./store.js";
import { compare, type Doc, isDoc, isNumber, isRegex, keyOf, own, rank, same, typeName, type Val } from "./values.js";

// Which index would serve a query, and the order documents then come in: the real server gives them in the index's order, and a
// learner's test may see it. The documents themselves are found by looking at each: a practice database is small.

/** What a filter asks of one field, as far as an index can tell: of a key, not of a document. */
interface Bound {
  path: string;
  /** Whether a key can be among the answers. */
  has: (key: Val) => boolean;
  /** Fixed values: one for equality, several for `$in`. */
  points?: Val[];
  /** One unbroken run of keys. */
  run: boolean;
  /** It takes missing fields too, which a sparse index does not hold. */
  missing: boolean;
  /** The keys alone cannot settle it: `true` when the document must be read, "key" when the key itself can be asked. */
  more?: boolean | "key";
  /** For "key": whether this key is right. */
  right?: (key: Val) => boolean;
  /** Everything but some values: the scan stops at each of those. */
  holes?: boolean;
}

export interface Ordered {
  /** How the server would read the collection. */
  plan: Plan;
  /** The documents found, in the order it would give them, sorted if a sort was asked. */
  docs: Doc[];
}
export type Plan =
  | { kind: "all"; backward: boolean; sort: boolean; or: boolean }
  | { kind: "id" }
  | { kind: "index"; index: Index; backward: boolean; sort: boolean; merge: number; multi: boolean; bounds: (Bound | undefined)[] };

export interface Ask {
  filter: Doc;
  match: Match;
  sort?: Doc | undefined;
  natural?: "forward" | "backward" | undefined;
  hint?: Val;
  collated?: Collated | undefined;
}

export function read(coll: Collection, ask: Ask): Ordered {
  const { filter, match } = ask;
  if (ask.natural) return scan(coll, ask, ask.natural === "backward", false);
  const hinted = ask.hint === undefined ? undefined : hint(coll, ask.hint);
  if (hinted === "natural") return scan(coll, ask, own(ask.hint, "$natural") < 0, true);
  if (!hinted && !ask.sort) {
    const id = Object.keys(filter).length === 1 ? own(filter, "_id") : undefined;
    const v = isDoc(id) && Object.keys(id).length === 1 && "$eq" in id ? id["$eq"] : id;
    if (v !== undefined && !ask.collated && !Array.isArray(v) && typeName(v) !== "regex" && !(isDoc(v) && Object.keys(v)[0]?.startsWith("$"))) {
      const d = coll.docs.get(keyOf(v));
      return { plan: { kind: "id" }, docs: d && match(d) ? [d] : [] };
    }
  }
  const candidates = hinted ? [use(hinted, ask, true, coll)!] : ask.collated ? [] : coll.indexes.flatMap((i) => use(i, ask, false, coll) ?? []);
  if (!candidates.length) return scan(coll, ask, false, true);
  const found: Doc[] = [];
  const at = new Map<Doc, number>();
  let n = 0;
  for (const d of coll.docs.values()) {
    at.set(d, n++);
    if (match(d)) found.push(d);
  }
  let best = candidates[0]!;
  if (candidates.length > 1) {
    // The server tries them side by side and keeps the one that is done first.
    let least = Infinity;
    for (const c of candidates) {
      const works = count(coll, c, found.length, undefined, match).keys + (c.sort ? found.length + 1 : 0);
      if (works < least) {
        least = works;
        best = c;
      }
    }
  }
  return { plan: best, docs: arrange(found, best, ask, at) };
}

type IndexPlan = Extract<Plan, { kind: "index" }>;

function scan(coll: Collection, ask: Ask, backward: boolean, sorts: boolean): Ordered {
  let docs = [...coll.docs.values()].filter((d) => ask.match(d));
  if (backward) docs.reverse();
  if (sorts && ask.sort) docs = stable(docs, ask.sort, ask.collated);
  const or = !backward && Object.keys(ask.filter).length === 1 && "$or" in ask.filter && coll.indexes.length > 1;
  return { plan: { kind: "all", backward, sort: Boolean(sorts && ask.sort), or }, docs };
}

export function stable(docs: Doc[], sort: Doc, collated?: Collated): Doc[] {
  const paths = Object.keys(sort).map((k) => ({ path: k.split("."), dir: Number(sort[k]) < 0 ? -1 : 1 }));
  const order = (a: Val[], b: Val[]): number => {
    for (let i = 0; i < paths.length; i++) {
      const c = compare(a[i], b[i], collated?.compare);
      if (c) return paths[i]!.dir * c;
    }
    return 0;
  };
  const rows = docs.map((d) => {
    if (paths.length > 1 && noTwoLists(d, paths.map((p) => p.path)) > 1) return { d, k: together(d, sort, order) };
    return { d, k: paths.map((p) => sortKey(d, p.path, p.dir, collated)) };
  });
  rows.sort((a, b) => order(a.k, b.k));
  return rows.map((r) => r.d);
}

/** Several fields of the documents of one list: a document stands at its best element, and all the values are that one's. */
function together(d: Doc, sort: Doc, order: (a: Val[], b: Val[]) => number): Val[] {
  return keysOf(makeIndex({ key: sort, name: "sort" }), d).reduce((best, k) => (order(k, best) < 0 ? k : best));
}

/** Sorting by two lists at once has no meaning, and the server says so. Tells how many of the paths go through a list. */
function noTwoLists(d: Doc, paths: string[][]): number {
  let list: string | undefined;
  let through = 0;
  for (const path of paths) {
    let v: Val = d;
    for (let i = 0; i < path.length; i++) {
      v = isDoc(v) ? own(v, path[i]!) : undefined;
      if (!Array.isArray(v)) continue;
      const at = path.slice(0, i + 1).join(".");
      if (list !== undefined && list !== at) throw new MongoError(2, "cannot sort with keys that are parallel arrays");
      list = at;
      through++;
      break;
    }
  }
  return through;
}

function hint(coll: Collection, h: Val): Index | "natural" {
  if (isDoc(h) && "$natural" in h) return "natural";
  const found = coll.indexes.find((i) => (typeof h === "string" ? i.name === h : isDoc(h) && Object.keys(i.key).join("\n") === Object.keys(h).join("\n") && same(i.key, h)) && !i.spec["hidden"]);
  if (!found) throw new MongoError(2, `error enumerating plans for query: ns=${coll.ns} planner returned error :: caused by :: hint provided does not correspond to an existing index`);
  return found;
}

/** How an index would serve the query, if it would. */
function use(index: Index, ask: Ask, forced: boolean, coll: Collection): IndexPlan | undefined {
  if (!forced && index.spec["hidden"]) return undefined;
  if (!forced && index.partial && !implies(ask.filter, index.partial)) return undefined;
  const fields = Object.keys(index.key);
  const hashed = fields.some((f) => index.key[f] === "hashed");
  const multi = [...coll.docs.values()].some((d) => fields.some((f) => crossesList(d, f.split("."))));
  const all = boundsOf(ask.filter);
  const bounds = fields.map((f) => {
    // "Not null" cannot be told from the keys of a list: another element may be null.
    const mine = all.filter((b) => b.path === f && !(multi && b.holes && !b.has(null)));
    if (!mine.length) return undefined;
    // Over a list each condition may be met by another element: only one of them can narrow the keys.
    return multi ? (mine.find((b) => b.points) ?? mine[0]) : both(mine);
  });
  const lead = bounds[0];
  if (hashed && !(lead?.points && !lead.more)) return undefined;
  const useful = lead && !(index.sparse && lead.missing);
  let sort = Boolean(ask.sort);
  let backward = false;
  let merge = 0;
  if (ask.sort && !hashed && !(index.sparse && !useful)) {
    const way = provides(index, bounds, ask.sort, multi);
    if (way) {
      ({ backward, merge } = way);
      sort = false;
    }
  }
  if (!forced && !useful && (sort || !ask.sort)) return undefined;
  if (!forced && index.sparse && !useful) return undefined;
  return { kind: "index", index, backward, sort, merge, multi, bounds: useful || forced ? bounds : fields.map(() => undefined) };
}

function crossesList(d: Val, path: string[]): boolean {
  let v = d;
  for (const p of path) {
    v = isDoc(v) ? own(v, p) : undefined;
    if (Array.isArray(v)) return true;
  }
  return false;
}

/** Whether the index's own order is the one asked, forwards or backwards; fields fixed to one value do not count. */
function provides(index: Index, bounds: (Bound | undefined)[], sort: Doc, multi: boolean): { backward: boolean; merge: number } | undefined {
  const fields = Object.keys(index.key);
  const want = Object.keys(sort);
  let k = 0;
  let merge = 0;
  let way = 0;
  for (let i = 0; i < fields.length && k < want.length; i++) {
    const f = fields[i]!;
    const b = bounds[i];
    const dir = Number(index.key[f]) < 0 ? -1 : 1;
    if (f === want[k]) {
      if (multi && b) return undefined;
      const w = dir * (Number(sort[f]) < 0 ? -1 : 1);
      if (way && w !== way) return undefined;
      way = w;
      k++;
    } else if (b?.points && !b.more && !way) {
      if (b.points.length > 1) merge = (merge || 1) * b.points.length;
    } else return undefined;
  }
  // A field fixed to one value may be asked for anywhere: it orders nothing.
  while (k < want.length && bounds[fields.indexOf(want[k]!)]?.points?.length === 1) k++;
  return k === want.length ? { backward: way < 0, merge } : undefined;
}

interface Entry {
  d: Doc;
  key: Val[];
  at: number;
}

function order(p: IndexPlan): (a: Entry, b: Entry) => number {
  const dirs = Object.keys(p.index.key).map((f) => (Number(p.index.key[f]) < 0 ? -1 : 1));
  const way = p.backward ? -1 : 1;
  return (a, b) => {
    if (p.index.key[Object.keys(p.index.key)[0]!] !== "hashed") {
      for (let i = 0; i < dirs.length; i++) {
        const c = compare(a.key[i], b.key[i]);
        if (c) return way * dirs[i]! * c;
      }
    }
    return way * (a.at - b.at);
  };
}

const right = (p: IndexPlan, key: Val[]): boolean => p.bounds.every((b, i) => !b?.right || b.right(key[i]));
const inside = (p: IndexPlan, key: Val[]): boolean => p.bounds.every((b, i) => !b || b.has(key[i]));

/** The found documents as the scan meets them: each at the first of its keys. */
function arrange(found: Doc[], p: IndexPlan, ask: Ask, at: Map<Doc, number>): Doc[] {
  const by = order(p);
  const entries: Entry[] = [];
  for (const d of found) {
    let first: Entry | undefined;
    const keys = keysOf(p.index, d);
    if (!keys.length) continue; // Not in the index: a hint for a sparse or partial one leaves such documents out.
    const met = keys.filter((k) => inside(p, k) && right(p, k));
    for (const key of met.length ? met : keys) {
      const e = { d, key, at: at.get(d)! };
      if (!first || by(e, first) < 0) first = e;
    }
    entries.push(first!);
  }
  const docs = entries.sort(by).map((e) => e.d);
  return ask.sort && (p.sort || p.merge) ? stable(docs, ask.sort, ask.collated) : docs;
}

/** How many keys and documents the scan would look at, until it has given `limit` of them. */
export function count(coll: Collection, p: IndexPlan, _found: number, limit: number | undefined, match: Match): { keys: number; docs: number } {
  const by = order(p);
  let n = 0;
  const entries: Entry[] = [];
  for (const d of coll.docs.values()) {
    const at = n++;
    for (const key of keysOf(p.index, d)) entries.push({ d, key, at });
  }
  entries.sort(by);
  // One run of keys has its end set beforehand; several are walked, with a look at the key after each.
  const real = p.bounds.map((b, i) => ({ b, i })).filter((x) => x.b);
  const last = real.at(-1);
  const single = !last || (last.b!.run && real.every((x, k) => x.i === k && (k === real.length - 1 || x.b!.points?.length === 1)));
  const askKey = p.bounds.map((b, i) => (b?.more === "key" ? { path: Object.keys(p.index.key)[i]!, i } : undefined)).filter((x) => x !== undefined);
  let keys = 0;
  let given = 0;
  const seen = new Set<Doc>();
  let started = false;
  let out = false;
  let gap: string | undefined;
  for (const e of entries) {
    if (!inside(p, e.key)) {
      const id = keyOf(e.key[0]);
      if (started && !single && !p.merge && (!out || (p.bounds[0]?.holes && id !== gap))) keys++;
      gap = id;
      out = true;
      continue;
    }
    started = true;
    out = false;
    keys++;
    if (seen.has(e.d)) continue;
    if (askKey.length && !p.multi && !match(e.d)) continue;
    seen.add(e.d);
    if (match(e.d) && limit !== undefined && !p.sort && ++given >= limit) break;
  }
  return { keys, docs: seen.size };
}

// ---- What a filter asks of each field

function boundsOf(filter: Doc, under = ""): Bound[] {
  const out: Bound[] = [];
  for (const k of Object.keys(filter)) {
    const v = filter[k];
    if (k === "$and" && Array.isArray(v)) out.push(...v.flatMap((x) => (isDoc(x) ? boundsOf(x, under) : [])));
    else if (k === "$or" && Array.isArray(v)) out.push(...fromOr(v, under));
    else if (k === "$nor" && Array.isArray(v)) {
      for (const x of v) {
        const k1 = isDoc(x) && Object.keys(x).length === 1 ? Object.keys(x)[0]! : "$";
        if (!k1.startsWith("$")) out.push(...ofField(`${under}${k1}`, { $not: isDoc(x[k1]) && Object.keys(x[k1])[0]?.startsWith("$") ? x[k1] : { $eq: x[k1] } }));
      }
    } else if (k === "$expr") out.push(...fromExpr(v));
    else if (!k.startsWith("$")) out.push(...ofField(`${under}${k}`, v));
  }
  return out;
}

/** `$or` of equalities on one field is `$in`. */
function fromOr(list: Val[], under: string): Bound[] {
  if (list.length === 1 && isDoc(list[0])) return boundsOf(list[0], under);
  const each = list.map((x) => (isDoc(x) && Object.keys(x).length === 1 ? boundsOf(x, under) : []));
  const path = each[0]?.[0]?.path;
  if (!path || !each.every((b) => b.length === 1 && b[0]!.path === path && b[0]!.points && !b[0]!.more)) return [];
  return [points(path, each.flatMap((b) => b[0]!.points!))];
}

function fromExpr(e: Val): Bound[] {
  if (!isDoc(e)) return [];
  const op = Object.keys(e)[0]!;
  if (op === "$and" && Array.isArray(e[op])) return e[op].flatMap(fromExpr);
  if (!["$eq", "$gt", "$gte", "$lt", "$lte"].includes(op) || !Array.isArray(e[op]) || e[op].length !== 2) return [];
  const [a, b] = e[op];
  if (typeof a !== "string" || !a.startsWith("$") || a.startsWith("$$") || isDoc(b) || Array.isArray(b) || (typeof b === "string" && b.startsWith("$")) || b === null) return [];
  return ofField(a.slice(1), { [op]: b });
}

const nothing = (v: Val): boolean => v === null || v === undefined;

function points(path: string, values: Val[]): Bound {
  const all = values.filter((v, i) => values.findIndex((w) => same(v, w)) === i);
  const holdsNull = all.some((v) => v === null);
  const lists = all.some(Array.isArray);
  return {
    path, points: all, run: all.length === 1 && !lists, missing: holdsNull, ...(lists ? { more: true } : {}),
    has: (key) => all.some((v) => (v === null ? key === null : same(key, v) || (Array.isArray(v) && same(key, v[0])))),
  };
}

/** What an index can still serve when it is turned round by `$not` or `$nor`. */
const DENIED = new Set(["$eq", "$gt", "$gte", "$lt", "$lte", "$in", "$exists"]);

function ofField(path: string, v: Val): Bound[] {
  if (isRegex(v)) return [regex(path, v.pattern, v.options)];
  if (!isDoc(v) || !Object.keys(v)[0]?.startsWith("$")) return [points(path, [v])];
  const out: Bound[] = [];
  for (const op of Object.keys(v)) {
    const x = v[op];
    switch (op) {
      case "$eq": out.push(points(path, [x])); break;
      case "$in": if (x.some(isRegex)) return []; out.push(points(path, x)); break;
      case "$gt": case "$gte": case "$lt": case "$lte": {
        if (nothing(x)) {
          out.push(op === "$gte" || op === "$lte" ? points(path, [null]) : { path, run: true, missing: false, has: () => false });
          break;
        }
        const r = rank(x);
        const holds = op === "$gt" ? (c: number) => c > 0 : op === "$gte" ? (c: number) => c >= 0 : op === "$lt" ? (c: number) => c < 0 : (c: number) => c <= 0;
        out.push({ path, run: true, missing: false, has: (key) => rank(key) === r && !(Number.isNaN(key) && !Number.isNaN(x)) && holds(compare(key, x)), ...(Array.isArray(x) ? { more: true } : {}) });
        break;
      }
      case "$ne": if (!Array.isArray(x)) out.push(not(points(path, [x]))); break;
      case "$nin": if (!x.length || x.some((y: Val) => isRegex(y) || Array.isArray(y))) return []; out.push(not(points(path, x))); break;
      case "$not": {
        const inner = isRegex(x) || Object.keys(x).length !== 1 || !DENIED.has(Object.keys(x)[0]!) ? [] : ofField(path, x);
        if (inner.length === 1 && !inner[0]!.more) out.push(not(inner[0]!));
        break;
      }
      case "$exists": out.push(x ? { path, run: true, missing: false, has: () => true, more: true } : { ...points(path, [null]), more: true }); break;
      case "$type": {
        const types = typeSet(x);
        if (types.has("array")) return [];
        out.push({ path, run: true, missing: false, has: (key) => types.has(typeName(key)) || (types.has("number") && isNumber(key)) });
        break;
      }
      case "$regex": out.push(isRegex(x) ? regex(path, x.pattern, x.options) : regex(path, x, v["$options"] ?? "")); break;
      case "$mod": out.push({ path, run: true, missing: false, has: () => true, more: "key", right: keyTest({ $mod: x }) }); break;
      case "$all": if (x.length && !isDoc(x[0]) && !isRegex(x[0])) out.push({ ...points(path, [x[0]]), more: true }); break;
      case "$elemMatch":
        if (Object.keys(x)[0]?.startsWith("$") && !["$and", "$or", "$nor"].includes(Object.keys(x)[0]!)) {
          // All of one element: here they do narrow the keys together.
          const all = ofField(path, x);
          if (all.length) out.push(both(all));
        }
        else out.push(...boundsOf(x, `${path}.`));
        break;
    }
  }
  return out;
}

const not = (b: Bound): Bound => ({ path: b.path, run: false, ...(b.points ? { holes: true } : {}), missing: !b.has(null), has: (key) => !b.has(key) });

const keyTest = (ops: Doc): ((key: Val) => boolean) => {
  const m = parse({ x: ops });
  return (key) => m({ x: key });
};

function regex(path: string, pattern: string, options: string): Bound {
  const prefix = options === "" ? /^\^((?:\\[^a-zA-Z0-9]|[^\\^$.*+?()[\]{}|])+)/.exec(pattern) : null;
  let text = prefix?.[1] ?? "";
  // The last letter may be repeated or left out: `^ab*`.
  const next = pattern[1 + text.length];
  if (next !== undefined && "*?{".includes(next)) text = text.slice(0, -1);
  if (pattern.includes("|")) text = "";
  const start = text.replace(/\\(.)/g, "$1");
  const exact = start !== "" && pattern.length === 1 + text.length;
  return { path, run: false, missing: false, has: (key) => (typeof key === "string" ? key.startsWith(start) : isRegex(key) && key.pattern === pattern), ...(exact ? {} : { more: "key", right: keyTest({ $regex: pattern, $options: options }) }) };
}

function both(list: Bound[]): Bound {
  if (list.length === 1) return list[0]!;
  const fixed = list.find((b) => b.points);
  const more = list.find((b) => b.more)?.more;
  return {
    path: list[0]!.path, run: list.every((b) => b.run), missing: list.every((b) => b.missing), has: (key) => list.every((b) => b.has(key)),
    ...(fixed ? { points: fixed.points! } : {}), ...(more ? { more } : {}), right: (key) => list.every((b) => !b.right || b.right(key)),
  };
}

/** Whether every document the filter finds is one the partial index holds. */
function implies(filter: Doc, partial: Doc): boolean {
  const asked = flat(filter);
  return flat(partial).every(([k, want]) => asked.some(([f, v]) => {
    if (f !== k) return false;
    if (same(v, want)) return true;
    const value = isDoc(v) && Object.keys(v)[0]?.startsWith("$") ? ("$eq" in v ? v["$eq"] : undefined) : v;
    const test = parse({ x: want });
    if (value !== undefined) return test({ x: value });
    if (!isDoc(v)) return false;
    if ("$in" in v) return v["$in"].every((x: Val) => test({ x }));
    if (!isDoc(want)) return false;
    return Object.keys(want).every((o) => {
      if (o === "$exists") return Object.keys(v).some((x) => ["$gt", "$gte", "$lt", "$lte", "$type", "$regex"].includes(x) && v[x] !== null) || v["$exists"] === true;
      const [low, high] = [v["$gt"] ?? v["$gte"], v["$lt"] ?? v["$lte"]];
      if (o === "$gt" || o === "$gte") return low !== undefined && rank(low) === rank(want[o]) && (compare(low, want[o]) > 0 || (compare(low, want[o]) === 0 && (o === "$gte" || "$gt" in v)));
      if (o === "$lt" || o === "$lte") return high !== undefined && rank(high) === rank(want[o]) && (compare(high, want[o]) < 0 || (compare(high, want[o]) === 0 && (o === "$lte" || "$lt" in v)));
      return false;
    });
  }));
}
const flat = (f: Doc): [string, Val][] => Object.keys(f).flatMap((k): [string, Val][] => (k === "$and" ? f[k].flatMap(flat) : [[k, f[k]]]));

// ---- explain

export interface Told {
  plan: Plan;
  coll: Collection;
  ask: Ask;
  given: number;
  /** All that the filter finds. */
  found: number;
  skip: number;
  limit: number;
  projection?: Doc | undefined;
}

/** What `explain` answers: the stages the real server would run, and what they would look at. Small, and true as far as it goes. */
export function explainFind(t: Told): { winningPlan: Doc; keys: number; docs: number } {
  const { plan, coll } = t;
  const simple = t.projection && Object.keys(t.projection).length;
  let top: Doc;
  let keys = 0;
  let docs = 0;
  const upTo = t.limit ? t.skip + t.limit : undefined;
  if (plan.kind === "id") {
    keys = docs = t.found ? 1 : 0;
    top = { stage: "EXPRESS_IXSCAN", keyPattern: "{ _id: 1 }", indexName: "_id_" };
    if (t.limit || t.skip || simple) top = { stage: "FETCH", inputStage: { stage: "IXSCAN", ...about(coll.indexes[0]!, false, false) } };
  } else if (plan.kind === "all") {
    docs = coll.docs.size;
    if (upTo !== undefined && !plan.sort) {
      let left = upTo;
      docs = 0;
      for (const d of plan.backward ? [...coll.docs.values()].reverse() : coll.docs.values()) {
        docs++;
        if (t.ask.match(d) && --left === 0) break;
      }
    }
    top = { stage: "COLLSCAN", direction: plan.backward ? "backward" : "forward" };
    if (plan.or) top = { stage: "SUBPLAN", inputStage: top };
  } else {
    ({ keys, docs } = count(coll, plan, t.found, upTo, t.ask.match));
    const one = { stage: "IXSCAN", ...about(plan.index, plan.backward, plan.multi) };
    const covered = covers(plan, t);
    if (covered) docs = 0;
    top = plan.merge ? { stage: "SORT_MERGE", inputStages: Array.from({ length: plan.merge }, () => one) } : one;
    // The fields to sort by are in the keys: then it sorts before it reads the documents.
    const early = plan.sort && !plan.multi && Object.keys(t.ask.sort ?? {}).every((f) => f in plan.index.key) && settled(plan, t.ask.filter);
    if (early) top = { stage: "SORT", sortPattern: t.ask.sort, inputStage: top };
    if (!covered) top = { stage: "FETCH", inputStage: top };
    if (plan.sort && !early) top = { stage: "SORT", sortPattern: t.ask.sort, inputStage: top };
    if (covered) top = { stage: "PROJECTION_COVERED", inputStage: top };
    else if (simple) top = { stage: "PROJECTION_SIMPLE", inputStage: top };
  }
  if (plan.kind === "all" && plan.sort) top = { stage: "SORT", sortPattern: t.ask.sort, inputStage: top };
  if (plan.kind !== "index" && simple) top = { stage: "PROJECTION_SIMPLE", inputStage: top };
  if (t.skip) top = { stage: "SKIP", skipAmount: t.skip, inputStage: top };
  const sorts = plan.kind !== "id" && plan.sort;
  if (t.limit && !sorts) top = { stage: "LIMIT", limitAmount: t.limit, inputStage: top };
  return { winningPlan: top, keys, docs };
}

const about = (i: Index, backward: boolean, multi: boolean): Doc => ({
  keyPattern: i.key, indexName: i.name, isMultiKey: multi, isUnique: i.unique || i.name === "_id_", isSparse: i.sparse, isPartial: i.partial !== undefined, direction: backward ? "backward" : "forward",
});

/** Whether the filter asks only what the keys can answer. */
const settled = (p: IndexPlan, filter: Doc): boolean => Object.keys(filter).every((k) => k in p.index.key) && p.bounds.every((b) => !b || b.more !== true);

function covers(p: IndexPlan, t: Told): boolean {
  const spec = t.projection;
  if (!spec || p.multi || p.index.key[Object.keys(p.index.key)[0]!] === "hashed" || !settled(p, t.ask.filter)) return false;
  const wanted = Object.keys(spec).filter((k) => spec[k] === 1 || spec[k] === true);
  if (!wanted.length || Object.values(spec).some((v) => typeof v === "object" || typeof v === "string")) return false;
  if (!("_id" in p.index.key) && !(spec["_id"] === 0 || spec["_id"] === false)) return false;
  return wanted.every((k) => k in p.index.key) && Object.keys(t.ask.sort ?? {}).every((k) => k in p.index.key);
}

