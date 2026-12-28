import type { Collated } from "./collation.js";
import { MongoError } from "./errors.js";
import { sortKey } from "./expr.js";
import { type Match, parse, typeSet } from "./match.js";
import { type Collection, type Index, keysOf, makeIndex } from "./store.js";
import { compare, type Doc, isDoc, isNumber, isRegex, keyOf, own, rank, same, show, typeName, type Val } from "./values.js";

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
  /** The ends of a run, where they are given, and whether the end itself is in it. */
  lo?: End | undefined;
  hi?: End | undefined;
  /** Several runs of one field, any of which will do. */
  any?: Bound[];
  /** No key can be right: `{$gt: 5, $lt: 2}`. */
  empty?: boolean;
  /** The keys alone cannot settle it: `true` when the document must be read, "key" when the key itself can be asked. */
  more?: boolean | "key";
  /** For "key": whether this key is right. */
  right?: (key: Val) => boolean;
  /** Everything but some values: the scan stops at each of those. */
  holes?: boolean;
}

interface End {
  v: Val;
  in: boolean;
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
  | { kind: "or"; sort: boolean; parts: { plan: IndexPlan; filter: Doc; match: Match }[] }
  | { kind: "index"; index: Index; backward: boolean; sort: boolean; merge: number; multi: boolean; bounds: (Bound | undefined)[]; /** Made of the sides of an `$or`. */ sub?: boolean };

export interface Ask {
  filter: Doc;
  match: Match;
  /** Reads another filter as this one was read. */
  matcher?: ((filter: Doc) => Match) | undefined;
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
    if (v !== undefined && (!ask.collated || (typeof v !== "string" && !isDoc(v))) && !Array.isArray(v) && typeName(v) !== "regex" && !(isDoc(v) && Object.keys(v)[0]?.startsWith("$"))) {
      const d = coll.docs.get(keyOf(v));
      return { plan: { kind: "id" }, docs: d && match(d) ? [d] : [] };
    }
  }
  const either = hinted ? undefined : eachSide(coll, ask);
  if (either) return either;
  const candidates = hinted ? [use(hinted, ask, true, coll)!] : coll.indexes.flatMap((i) => use(i, ask, false, coll) ?? []);
  if (!candidates.length) return scan(coll, ask, false, true);
  const found: Doc[] = [];
  for (const d of coll.docs.values()) if (match(d)) found.push(d);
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
  return { plan: best, docs: arrange(coll, found, best, ask) };
}

type IndexPlan = Extract<Plan, { kind: "index" }>;

/** The sides of a filter that is one `$or` and not just an `$in`, in the order the server puts them. */
function sidesOf(filter: Doc): Doc[] | undefined {
  const sides = Object.keys(filter).length === 1 ? filter["$or"] : undefined;
  if (!Array.isArray(sides) || sides.length < 2 || !sides.every(isDoc) || fromOr(sides, "").length) return undefined;
  const KINDS = ["$and", "$or", "$elemMatch", "$size", "$eq", "$lte", "$lt", "$gt", "$gte", "$regex", "$mod", "$exists", "$in"];
  const kind = (s: Doc): [number, string] => {
    const [k = "", v] = Object.entries(s)[0] ?? [];
    const several = Object.keys(s).length > 1 || (!k.startsWith("$") && isDoc(v) && Object.keys(v).length > 1);
    const op = several ? "$and" : k.startsWith("$") ? k : isRegex(v) ? "$regex" : isDoc(v) && Object.keys(v)[0]?.startsWith("$") ? Object.keys(v)[0]! : "$eq";
    const at = KINDS.indexOf(op);
    return [at < 0 ? KINDS.length : at, several ? "" : k];
  };
  return sides.map((s: Doc) => ({ s, k: kind(s) })).sort((a, b) => a.k[0] - b.k[0] || (a.k[1] < b.k[1] ? -1 : a.k[1] > b.k[1] ? 1 : 0)).map((x) => x.s);
}

/** A filter that is one `$or`: each side is planned by itself, if an index serves every one of them. */
function eachSide(coll: Collection, ask: Ask): Ordered | undefined {
  const sides = sidesOf(ask.filter);
  if (!sides || !ask.matcher) return undefined;
  // In the order asked for, if each side can be read so; or else in any, and sorted.
  return planSides(coll, ask, sides) ?? (ask.sort ? planSides(coll, { ...ask, sort: undefined }, sides, ask.sort) : undefined);
}

function planSides(coll: Collection, ask: Ask, sides: Doc[], sorted?: Doc): Ordered | undefined {
  const parts: { plan: IndexPlan; filter: Doc; match: Match }[] = [];
  for (const filter of sides) {
    const match = ask.matcher!(filter);
    const plans = coll.indexes.flatMap((i) => use(i, { ...ask, filter, match }, false, coll) ?? []).filter((p) => !p.sort && p.bounds[0]);
    const works = plans.map((p) => (plans.length > 1 ? count(coll, p, 0, undefined, match).keys : 0));
    const plan = plans[works.indexOf(Math.min(...works))];
    if (!plan) return undefined;
    parts.push({ plan, filter, match });
  }
  const { index, backward, multi } = parts[0]!.plan;
  const lead = Object.keys(index.key)[0]!;
  if (!multi && parts.every((p) => p.plan.index === index && !p.plan.merge && Object.keys(p.filter).join() === lead && !p.plan.bounds[0]!.more)) {
    // All of them ask one field: it is one scan of several runs.
    const any = parts.map((p) => p.plan.bounds[0]!);
    const bound: Bound = { path: lead, run: false, missing: any.some((b) => b.missing), any, has: (key) => any.some((b) => b.has(key)) };
    const plan: IndexPlan = { kind: "index", index, backward, sort: Boolean(sorted), merge: 0, multi, bounds: [bound, ...parts[0]!.plan.bounds.slice(1)], sub: true };
    return { plan, docs: arrange(coll, [...coll.docs.values()].filter((d) => ask.match(d)), plan, sorted ? { ...ask, sort: sorted } : ask) };
  }
  const found = new Set<Doc>();
  for (const p of parts) for (const d of arrange(coll, [...coll.docs.values()].filter((d) => p.match(d)), p.plan, { ...ask, sort: undefined })) found.add(d);
  const by = ask.sort ?? sorted;
  return { plan: { kind: "or", sort: Boolean(sorted), parts }, docs: by ? stable([...found], by, ask.collated) : [...found] };
}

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
  const kept = keptOf(coll, index);
  const multi = (kept.multi ??= [...coll.docs.values()].some((d) => fields.some((f) => crossesList(d, f.split(".")))));
  // Text is in the index by the index's own collation: a query with another one can use it only for what is not text.
  const alike = same(index.collated?.full ?? {}, ask.collated?.full ?? {});
  const all = boundsOf(ask.filter, "", index.collated).filter((b) => alike || (b.points !== undefined && !b.more && b.points.every((v) => typeof v !== "string" && !isDoc(v))));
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
  if (ask.sort && alike && !hashed && !(index.sparse && !useful)) {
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
        const c = compare(a.key[i], b.key[i], p.index.collated?.compare);
        if (c) return way * dirs[i]! * c;
      }
    }
    return way * (a.at - b.at);
  };
}

const right = (p: IndexPlan, key: Val[]): boolean => p.bounds.every((b, i) => !b?.right || b.right(key[i]));
const inside = (p: IndexPlan, key: Val[]): boolean => p.bounds.every((b, i) => !b || b.has(key[i]));

/** What was made of an index, good until a document changes. */
interface Kept {
  docs: Collection["docs"];
  version: number;
  /** All its keys, in its own order. */
  entries?: Entry[];
  /** One of its fields goes through a list in some document. */
  multi?: boolean;
}
const keptFor = new WeakMap<Index, Kept>();
function keptOf(coll: Collection, index: Index): Kept {
  let kept = keptFor.get(index);
  if (kept?.docs !== coll.docs || kept.version !== coll.docs.version) keptFor.set(index, (kept = { docs: coll.docs, version: coll.docs.version }));
  return kept;
}

/** All keys of the index, in the order the scan goes. */
function entriesOf(coll: Collection, p: IndexPlan): Entry[] {
  const kept = keptOf(coll, p.index);
  if (!kept.entries) {
    const entries: Entry[] = [];
    let at = 0;
    for (const d of coll.docs.values()) {
      for (const key of keysOf(p.index, d)) entries.push({ d, key, at });
      at++;
    }
    kept.entries = entries.sort(order({ ...p, backward: false }));
  }
  return p.backward ? [...kept.entries].reverse() : kept.entries;
}

/** The found documents as the scan meets them: each at the first of its keys that the bounds take. */
function arrange(coll: Collection, found: Doc[], p: IndexPlan, ask: Ask): Doc[] {
  // To put all keys in order pays only if they are kept, or if most of them are asked for anyway.
  const docs = keptOf(coll, p.index).entries || found.length * 4 > coll.docs.size ? walked(coll, found, p) : sorted(coll, found, p);
  return ask.sort && (p.sort || p.merge) ? stable(docs, ask.sort, ask.collated) : docs;
}

function walked(coll: Collection, found: Doc[], p: IndexPlan): Doc[] {
  const wanted = new Set(found);
  const entries = entriesOf(coll, p).filter((e) => wanted.has(e.d));
  const met = entries.map((e) => inside(p, e.key) && right(p, e.key));
  const some = new Set(entries.filter((_, i) => met[i]).map((e) => e.d));
  return entries.filter((e, i) => (met[i] || !some.has(e.d)) && wanted.delete(e.d)).map((e) => e.d);
}

function sorted(coll: Collection, found: Doc[], p: IndexPlan): Doc[] {
  if (!found.length) return found;
  const by = order(p);
  const at = new Map<Doc, number>();
  for (const d of coll.docs.values()) at.set(d, at.size);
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
  return entries.sort(by).map((e) => e.d);
}

/**
 * Where a scan of several runs goes on from a key that is out of its bounds: the place of the first key, from `from` on, that is
 * not before the next one that could be right. The server looks at that key too, whether or not it is.
 */
function jumps(p: IndexPlan, entries: Entry[]): (key: Val[] | undefined, from: number) => number {
  const fields = Object.keys(p.index.key);
  const way = fields.map((f) => (Number(p.index.key[f]) < 0 ? -1 : 1) * (p.backward ? -1 : 1));
  const order = (i: number, a: Val, b: Val): number => way[i]! * compare(a, b, p.index.collated?.compare);
  const points = p.bounds.map((b) => (b?.holes ? undefined : b?.points?.flatMap((v) => (Array.isArray(v) ? [v[0], v] : [v])).filter((v) => b.has(v))));
  /** Whether something right still comes after this value. */
  const comes = (i: number, v: Val, b: Bound = p.bounds[i]!): boolean => {
    if (b.any) return b.any.some((x) => comes(i, v, x));
    if (b.points && !b.holes) return (b === p.bounds[i] ? points[i]! : b.points).some((x) => order(i, x, v) > 0);
    if (b.holes) return true;
    return !b.has(v) && way[i]! * (b.lo && compare(v, b.lo.v) <= 0 ? 1 : b.hi && compare(v, b.hi.v) >= 0 ? -1 : b.lo ? -1 : 1) > 0;
  };
  /** Whether a value is the last right one of its field. */
  const final = (i: number, v: Val): boolean => {
    const b = p.bounds[i];
    if (!b || b.holes || b.any) return false;
    if (points[i]) return !comes(i, v);
    const end = way[i]! > 0 ? b.hi : b.lo;
    return end !== undefined && end.in && compare(end.v, v) === 0;
  };
  /** Whether a key stands before the first right place, from this field on. */
  const early = (key: Val[], i: number): boolean => {
    const b = p.bounds[i];
    if (!b || b.holes) return false;
    const start = points[i]?.reduce((m, x) => (order(i, x, m) < 0 ? x : m));
    if (start !== undefined) {
      const c = order(i, key[i], start);
      return c < 0 || (c === 0 && i + 1 < fields.length && early(key, i + 1));
    }
    if (b.any) return b.any.every((x) => !x.holes && !x.has(key[i]) && comes(i, key[i], x));
    if (!b.has(key[i])) return comes(i, key[i]);
    const end = way[i]! > 0 ? b.lo : b.hi;
    return end !== undefined && end.in && compare(end.v, key[i]) === 0 && i + 1 < fields.length && early(key, i + 1);
  };
  const alike = (a: Val[], b: Val[], n: number): boolean => a.slice(0, n).every((v, i) => order(i, v, b[i]) === 0);
  return (key, from) => {
    let i = from;
    if (!key) {
      while (i < entries.length && early(entries[i]!.key, 0)) i++;
      return i;
    }
    const at = p.bounds.findIndex((b, n) => b && !b.has(key[n]));
    if (!comes(at, key[at])) {
      // Nothing more with these values before it: past them, unless they were the last that could be right.
      if (key.slice(0, at).every((v, n) => final(n, v))) return entries.length;
      while (i < entries.length && alike(entries[i]!.key, key, at)) i++;
      return i;
    }
    const next = points[at]?.filter((x) => order(at, x, key[at]) > 0).reduce((m, x) => (order(at, x, m) < 0 ? x : m));
    const { holes, any } = p.bounds[at]!;
    for (; i < entries.length; i++) {
      const k = entries[i]!.key;
      if (!alike(k, key, at)) break;
      if (next !== undefined) {
        const c = order(at, k[at], next);
        if (c > 0 || (c === 0 && !(at + 1 < fields.length && early(k, at + 1)))) break;
      } else if (holes ? order(at, k[at], key[at]) > 0 : any ? p.bounds[at]!.has(k[at]) || !comes(at, k[at]) || any.some((x) => comes(at, key[at], x) && !comes(at, k[at], x)) : !early(k, at)) break;
    }
    return i;
  };
}

interface Looked {
  keys: number;
  docs: number;
  single: boolean;
}

/** The scan, stopping at each document it finds: how many keys and documents it has looked at by then. */
function* walk(coll: Collection, p: IndexPlan, match: Match): Generator<Looked & { d: Doc }, Looked> {
  if (p.bounds.some((b) => b?.empty)) return { keys: 0, docs: 0, single: true };
  const entries = entriesOf(coll, p);
  // One run of keys has its end set beforehand; several are walked, with a look at the key after each.
  const real = p.bounds.map((b, i) => ({ b, i })).filter((x) => x.b);
  const last = real.at(-1);
  const single = !last || (last.b!.run && real.every((x, k) => x.i === k && (k === real.length - 1 || x.b!.points?.length === 1)));
  const askKey = p.bounds.map((b, i) => (b?.more === "key" ? { path: Object.keys(p.index.key)[i]!, i } : undefined)).filter((x) => x !== undefined);
  let keys = 0;
  const seen = new Set<Doc>();
  const land = single || p.merge ? undefined : jumps(p, entries);
  let i = land ? land(undefined, 0) : 0;
  while (i < entries.length) {
    const e = entries[i]!;
    if (!inside(p, e.key)) {
      if (!land) {
        i++;
        continue;
      }
      keys++;
      i = land(e.key, i + 1);
      continue;
    }
    i++;
    keys++;
    if (seen.has(e.d)) continue;
    if (askKey.length && !p.multi && !match(e.d)) continue;
    seen.add(e.d);
    if (match(e.d)) yield { d: e.d, keys, docs: seen.size, single };
  }
  return { keys, docs: seen.size, single };
}

/** How many keys and documents the scan would look at, until it has given `limit` of them. */
export function count(coll: Collection, p: IndexPlan, _found: number, limit: number | undefined, match: Match): Looked {
  const steps = walk(coll, p, match);
  let given = 0;
  for (let step = steps.next(); ; step = steps.next()) {
    if (step.done) return step.value;
    if (limit !== undefined && !p.sort && ++given >= limit) return step.value;
  }
}

/** What the sides of an `$or` would look at together: one after the other, or in step if they are merged into an order. */
function countSides(coll: Collection, plan: Extract<Plan, { kind: "or" }>, ask: Ask, limit = Infinity): { keys: number; docs: number[]; given: number } {
  const scans = plan.parts.map((p) => ({ steps: walk(coll, p.plan, p.match), at: undefined as Doc | undefined, keys: 0, docs: 0, over: false }));
  const pull = (s: (typeof scans)[number]): void => {
    const { value, done } = s.steps.next();
    [s.keys, s.docs, s.over, s.at] = [value.keys, value.docs, Boolean(done), "d" in value ? (value.d as Doc) : undefined];
  };
  const place = new Map(ask.sort ? stable([...coll.docs.values()].filter((d) => ask.match(d)), ask.sort, ask.collated).map((d, i) => [d, i]) : []);
  const given = new Set<Doc>();
  if (ask.sort) for (const s of scans) pull(s);
  while (given.size < limit) {
    if (ask.sort) {
      const next = scans.filter((s) => !s.over).reduce<(typeof scans)[number] | undefined>((m, s) => (!m || place.get(s.at!)! < place.get(m.at!)! ? s : m), undefined);
      if (!next) break;
      given.add(next.at!);
      if (given.size < limit) pull(next);
    } else {
      const next = scans.find((s) => !s.over);
      if (!next) break;
      pull(next);
      if (!next.over) given.add(next.at!);
    }
  }
  return { keys: scans.reduce((n, s) => n + s.keys, 0), docs: scans.map((s) => s.docs), given: given.size };
}

// ---- What a filter asks of each field

function boundsOf(filter: Doc, under = "", by?: Collated): Bound[] {
  const out: Bound[] = [];
  for (const k of Object.keys(filter)) {
    const v = filter[k];
    if (k === "$and" && Array.isArray(v)) out.push(...v.flatMap((x) => (isDoc(x) ? boundsOf(x, under, by) : [])));
    else if (k === "$or" && Array.isArray(v)) out.push(...fromOr(v, under, by));
    else if (k === "$nor" && Array.isArray(v)) {
      for (const x of v) {
        const k1 = isDoc(x) && Object.keys(x).length === 1 ? Object.keys(x)[0]! : "$";
        if (!k1.startsWith("$")) out.push(...ofField(`${under}${k1}`, { $not: isDoc(x[k1]) && Object.keys(x[k1])[0]?.startsWith("$") ? x[k1] : { $eq: x[k1] } }, by));
      }
    } else if (k === "$expr") out.push(...fromExpr(v));
    else if (!k.startsWith("$")) out.push(...ofField(`${under}${k}`, v, by));
  }
  return out;
}

/** `$or` of equalities on one field is `$in`. */
function fromOr(list: Val[], under: string, by?: Collated): Bound[] {
  if (list.length === 1 && isDoc(list[0])) return boundsOf(list[0], under, by);
  const each = list.map((x) => (isDoc(x) && Object.keys(x).length === 1 ? boundsOf(x, under, by) : []));
  const path = each[0]?.[0]?.path;
  if (!path || !each.every((b) => b.length === 1 && b[0]!.path === path && b[0]!.points && !b[0]!.more)) return [];
  return [points(path, each.flatMap((b) => b[0]!.points!), by)];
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

function points(path: string, values: Val[], by?: Collated): Bound {
  const all = values.filter((v, i) => values.findIndex((w) => same(v, w, by?.compare)) === i);
  const holdsNull = all.some((v) => v === null);
  const lists = all.some(Array.isArray);
  return {
    path, points: all, run: all.length === 1 && !lists, missing: holdsNull, ...(lists ? { more: true } : {}),
    has: (key) => all.some((v) => (v === null ? key === null : same(key, v, by?.compare) || (Array.isArray(v) && same(key, v[0], by?.compare)))),
  };
}

/** What an index can still serve when it is turned round by `$not` or `$nor`. */
const DENIED = new Set(["$eq", "$gt", "$gte", "$lt", "$lte", "$in", "$exists"]);

function ofField(path: string, v: Val, by?: Collated): Bound[] {
  if (isRegex(v)) return [regex(path, v.pattern, v.options)];
  if (!isDoc(v) || !Object.keys(v)[0]?.startsWith("$")) return [points(path, [v], by)];
  const out: Bound[] = [];
  for (const op of Object.keys(v)) {
    const x = v[op];
    switch (op) {
      case "$eq": out.push(points(path, [x], by)); break;
      case "$in": if (x.some(isRegex)) return []; out.push(points(path, x, by)); break;
      case "$gt": case "$gte": case "$lt": case "$lte": {
        if (nothing(x)) {
          out.push(op === "$gte" || op === "$lte" ? points(path, [null], by) : { path, run: true, missing: false, has: () => false, empty: true });
          break;
        }
        const r = rank(x);
        const holds = op === "$gt" ? (c: number) => c > 0 : op === "$gte" ? (c: number) => c >= 0 : op === "$lt" ? (c: number) => c < 0 : (c: number) => c <= 0;
        out.push({ path, run: true, missing: false, has: (key) => rank(key) === r && !(Number.isNaN(key) && !Number.isNaN(x)) && holds(compare(key, x, by?.compare)), ...(Array.isArray(x) ? { more: true } : {}), [op.startsWith("$g") ? "lo" : "hi"]: { v: x, in: op.length === 4 } });
        break;
      }
      case "$ne": if (!Array.isArray(x)) out.push(not(points(path, [x], by))); break;
      case "$nin": if (!x.length || x.some((y: Val) => isRegex(y) || Array.isArray(y))) return []; out.push(not(points(path, x, by))); break;
      case "$not": {
        const inner = isRegex(x) || Object.keys(x).length !== 1 || !DENIED.has(Object.keys(x)[0]!) ? [] : ofField(path, x, by);
        if (inner.length === 1 && !inner[0]!.more) out.push(not(inner[0]!));
        break;
      }
      case "$exists": out.push(x ? { path, run: true, missing: false, has: () => true, more: true } : { ...points(path, [null], by), more: true }); break;
      case "$type": {
        const types = typeSet(x);
        if (types.has("array")) return [];
        out.push({ path, run: true, missing: false, has: (key) => types.has(typeName(key)) || (types.has("number") && isNumber(key)) });
        break;
      }
      case "$regex": out.push(isRegex(x) ? regex(path, x.pattern, x.options) : regex(path, x, v["$options"] ?? "")); break;
      case "$mod": out.push({ path, run: true, missing: false, has: () => true, more: "key", right: keyTest({ $mod: x }) }); break;
      case "$all": if (x.length && !isDoc(x[0]) && !isRegex(x[0])) out.push({ ...points(path, [x[0]], by), more: true }); break;
      case "$elemMatch":
        if (Object.keys(x)[0]?.startsWith("$") && !["$and", "$or", "$nor"].includes(Object.keys(x)[0]!)) {
          // All of one element: here they do narrow the keys together.
          const all = ofField(path, x, by);
          if (all.length) out.push(both(all));
        }
        else out.push(...boundsOf(x, `${path}.`, by));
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
  const end = (side: "lo" | "hi", way: number): End | undefined =>
    list.map((b) => b[side]).reduce((m, e) => (!m || (e && (way * compare(e.v, m.v) > 0 || (compare(e.v, m.v) === 0 && !e.in))) ? e : m), undefined);
  const [lo, hi] = [end("lo", 1), end("hi", -1)];
  const has = (key: Val): boolean => list.every((b) => b.has(key));
  const gap = lo && hi ? compare(lo.v, hi.v) : -1;
  return {
    ...(lo ? { lo } : {}), ...(hi ? { hi } : {}), ...(gap > 0 || (gap === 0 && !(lo!.in && hi!.in)) || list.some((b) => b.empty) || (fixed && !fixed.points!.some(has)) ? { empty: true } : {}),
    path: list[0]!.path, run: list.every((b) => b.run), missing: list.every((b) => b.missing), has,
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
  /** How many documents the filter finds. */
  found: number;
  skip: number;
  limit: number;
  /** A projection of plain fields, or one with values worked out. */
  projection?: { stage: "PROJECTION_SIMPLE" | "PROJECTION_DEFAULT" | "" } | undefined;
  /** The only fields that are asked for; `undefined` when it is the whole document. */
  needs?: string[] | undefined;
  /** Only their number is asked: by `count`, or by a `$group` of all. */
  count?: "command" | "group" | undefined;
  distinct?: string | undefined;
}
interface Explained {
  winningPlan: Doc;
  keys: number;
  docs: number;
}

/** What `explain` answers: the stages the real server would run, and what they would look at. Small, and true as far as it goes. */
export function explainRead(t: Told): Explained {
  if (t.distinct !== undefined) {
    const d = explainDistinct(t, t.distinct);
    if (d) return d;
  }
  if (t.count === "command" && !Object.keys(t.ask.filter).length) return { winningPlan: { stage: "RECORD_STORE_FAST_COUNT" }, keys: 0, docs: 0 };
  const { plan, coll } = t;
  const upTo = t.limit ? t.skip + t.limit : undefined;
  const express = expressed(t);
  if (express) {
    const n = t.found ? 1 : 0;
    return { winningPlan: { stage: "EXPRESS_IXSCAN", keyPattern: show(express.key), indexName: express.name }, keys: n, docs: n };
  }
  let top: Doc;
  let keys = 0;
  let docs = 0;
  let skipped = false;
  let sorted = plan.kind !== "id" && plan.sort;
  const sort = (inputStage: Doc): Doc => ({ stage: "SORT", sortPattern: t.ask.sort, inputStage });
  const skip = (inputStage: Doc): Doc => ((skipped = true), { stage: "SKIP", skipAmount: t.skip, inputStage });
  if (plan.kind === "id") {
    keys = docs = t.found ? 1 : 0;
    top = { stage: "FETCH", inputStage: { stage: "IXSCAN", ...about(coll.indexes[0]!, false, false) } };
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
  } else if (plan.kind === "or") {
    const seen = countSides(coll, plan, plan.sort ? { ...t.ask, sort: undefined } : t.ask, plan.sort ? undefined : upTo);
    ({ keys } = seen);
    // A side whose filter the keys cannot settle reads its documents itself.
    const reads = plan.parts.map((p) => !settled(p.plan, p.filter));
    const sides = plan.parts.flatMap((p, i) => {
      const scan: Doc = { stage: "IXSCAN", ...about(p.plan.index, p.plan.backward, p.plan.multi) };
      return Array.from({ length: p.plan.merge || 1 }, () => (reads[i] ? { stage: "FETCH", inputStage: scan } : scan));
    });
    docs = seen.docs.reduce((n, d, i) => n + (reads[i] ? d : 0), 0);
    top = { stage: t.ask.sort && !plan.sort ? "SORT_MERGE" : "OR", inputStages: sides };
    if (!reads.every(Boolean)) {
      docs += seen.given;
      top = { stage: "FETCH", inputStage: top };
    }
    if (plan.sort) top = sort(top);
  } else {
    let one_run: boolean;
    ({ keys, docs, single: one_run } = count(coll, plan, t.found, upTo, t.ask.match));
    const enough = settled(plan, t.ask.filter);
    const scan: Doc = { stage: "IXSCAN", ...about(plan.index, plan.backward, plan.multi) };
    if (t.count && enough && !plan.sort) {
      // Counted on the keys alone. The command also looks at the key after the last.
      const { direction: _, ...plain } = scan;
      const top = one_run ? { ...plain, stage: "COUNT_SCAN" } : scan;
      return { winningPlan: t.count === "command" ? { stage: "COUNT", inputStage: top } : top, keys: keys + (t.count === "command" && one_run ? 1 : 0), docs: 0 };
    }
    top = plan.merge ? { stage: "SORT_MERGE", inputStages: Array.from({ length: plan.merge }, () => scan) } : scan;
    const covered = enough && !plan.multi && t.needs !== undefined && t.needs.every((f) => f in plan.index.key) && plan.index.key[Object.keys(plan.index.key)[0]!] !== "hashed" && Object.keys(t.ask.sort ?? {}).every((f) => f in plan.index.key);
    // What it sorts by is in the keys: then it sorts before it reads the documents.
    const early = plan.sort && !covered && !plan.multi && enough && Object.keys(t.ask.sort ?? {}).every((f) => f in plan.index.key);
    if (early) {
      top = sort(top);
      sorted = true;
      if (upTo !== undefined) docs = Math.min(docs, upTo);
    }
    if (covered) docs = 0;
    else {
      if (t.skip && enough && (!plan.sort || early)) {
        // What is skipped need not be read either.
        top = skip(top);
        docs = Math.max(0, docs - t.skip);
      }
      top = { stage: "FETCH", inputStage: top };
    }
    if (plan.sort && !early) top = sort(top);
    if (covered) {
      top = { stage: t.projection?.stage === "PROJECTION_DEFAULT" ? "PROJECTION_DEFAULT" : "PROJECTION_COVERED", inputStage: top };
      return finish(top);
    }
  }
  if (plan.kind === "all" && plan.sort) top = sort(top);
  if (t.projection?.stage) top = { stage: t.projection.stage, inputStage: top };
  return finish(top);

  function finish(inner: Doc): Explained {
    let out = inner;
    if (t.skip && !skipped) out = skip(out);
    if (t.limit && !sorted) out = { stage: "LIMIT", limitAmount: t.limit, inputStage: out };
    if (sidesOf(t.ask.filter) && t.ask.hint === undefined && (plan.kind !== "all" || plan.or)) out = { stage: "SUBPLAN", inputStage: out };
    if (t.count === "command") out = { stage: "COUNT", inputStage: out };
    return { winningPlan: out, keys, docs };
  }
}

/** One document by one value of an index: the server's short way, which leaves the planner out. */
function expressed(t: Told): Index | undefined {
  const { plan, ask } = t;
  if (t.skip || t.count || t.distinct !== undefined || ask.sort || ask.hint !== undefined || t.projection?.stage === "PROJECTION_DEFAULT") return undefined;
  if (plan.kind === "id") return t.coll.indexes[0]!;
  if (plan.kind !== "index" || Object.keys(ask.filter).length !== 1 || !(Object.keys(plan.index.key)[0]! in ask.filter)) return undefined;
  const b = plan.bounds[0];
  if (plan.index.sparse || plan.index.partial || b?.points?.length !== 1 || b.more || b.points[0] === null || isDoc(b.points[0])) return undefined;
  return (plan.index.unique && !plan.index.several) || t.limit === 1 ? plan.index : undefined;
}

/** `distinct` steps from value to value of an index, where there is one that begins with the field, or with fields fixed by the filter. */
function explainDistinct(t: Told, key: string): Explained | undefined {
  const { ask, coll } = t;
  for (const index of coll.indexes) {
    if (index.partial || index.sparse || index.spec["hidden"] || !(key in index.key) || index.key[key] === "hashed") continue;
    const fields = Object.keys(index.key);
    const before = fields.slice(0, fields.indexOf(key));
    const p = use(index, { ...ask, sort: undefined, hint: undefined }, true, coll)!;
    if (p.multi || !settled(p, ask.filter) || !before.every((_, i) => p.bounds[i]?.points?.length === 1)) continue;
    const values = new Set<string>();
    for (const d of coll.docs.values()) if (ask.match(d)) for (const k of keysOf(index, d)) values.add(keyOf(k[before.length]));
    return { winningPlan: { stage: "PROJECTION_COVERED", inputStage: { stage: "DISTINCT_SCAN", ...about(index, false, false) } }, keys: values.size + before.length, docs: 0 };
  }
  return undefined;
}

const about = (i: Index, backward: boolean, multi: boolean): Doc => ({
  keyPattern: i.key, indexName: i.name, isMultiKey: multi, isUnique: i.unique || i.name === "_id_", isSparse: i.sparse, isPartial: i.partial !== undefined, direction: backward ? "backward" : "forward",
});

/** Whether the filter asks only what the keys can answer. */
const settled = (p: IndexPlan, filter: Doc): boolean => p.sub || Object.keys(filter).every((k) => k in p.index.key) && p.bounds.every((b) => !b || b.more !== true);

/** What a stage takes of the documents: the fields by name, or `undefined` for all; and what the server calls the stage. */
export function needsOf(op: string, spec: Val): { needs: string[] | undefined; stage: "PROJECTION_SIMPLE" | "PROJECTION_DEFAULT" | "" } {
  const names = new Set<string>();
  let all = false;
  const visit = (x: Val): void => {
    if (typeof x === "string" && x.startsWith("$")) {
      if (x.startsWith("$$")) all ||= /^\$\$(ROOT|CURRENT)/.test(x);
      else names.add(x.slice(1));
    } else if (Array.isArray(x)) x.forEach(visit);
    else if (isDoc(x) && !("$literal" in x)) Object.values(x).forEach(visit);
  };
  let stage: "PROJECTION_SIMPLE" | "PROJECTION_DEFAULT" | "" = "";
  if (op === "$group") visit(spec);
  else {
    stage = "PROJECTION_SIMPLE";
    let gives = false;
    for (const k of Object.keys(spec)) {
      const v = spec[k];
      if (typeof v === "boolean" || isNumber(v)) {
        if (Number(v) === 0) {
          if (k !== "_id") all = true;
        } else {
          gives = true;
          names.add(k);
        }
      } else {
        stage = "PROJECTION_DEFAULT";
        gives = true;
        if (isDoc(v) && !Object.keys(v)[0]?.startsWith("$")) all = true;
        else visit(v);
      }
    }
    if (!gives) all = true;
    if (!("_id" in spec) || Number(spec["_id"]) !== 0) names.add("_id");
  }
  return { needs: all ? undefined : [...names], stage };
}

/** What a `$lookup` by one field would look at in the other collection, for these documents. */
/** The operators with which an expression can stand in a plan of the newer kind; with any other the stage is left out of it. */
const INSIDE = new Set(`add subtract multiply divide mod abs ceil floor round trunc sqrt pow exp ln eq ne gt gte lt lte cmp and or not cond ifNull switch concat toUpper toLower substrCP strLenCP
  trim ltrim rtrim indexOfCP regexMatch dateToString year month dayOfMonth dayOfWeek dayOfYear hour minute second dateTrunc dateDiff dateAdd dateSubtract in concatArrays setUnion isArray objectToArray literal
  sortArray range reverseArray let`.split(/\s+/).map((o) => `$${o}`));
export function plain(v: Val): boolean {
  if (Array.isArray(v)) return v.every(plain);
  if (!isDoc(v)) return true;
  if ("$literal" in v) return true;
  return Object.keys(v).every((k) => (!k.startsWith("$") || INSIDE.has(k)) && plain(v[k]));
}
/** A `$group` whose accumulators are given nothing but such expressions. */
export const plainGroup = (spec: Doc): boolean =>
  plain(spec["_id"]) && Object.keys(spec).every((k) => k === "_id" || (isDoc(spec[k]) && Object.values(spec[k]).every((x) => plain(x))));

/** A join by two fields, inside the reading of the collection: the plan of the other side, and what is looked at there. */
export function joinPlan(from: Collection | undefined, spec: Doc, docs: Doc[]): { strategy: string; other: Doc; keys: number; docs: number } {
  if (!from) return { strategy: "NonExistentForeignCollection", other: { stage: "EOF" }, keys: 0, docs: 0 };
  const s = lookupStats(from, spec, docs)!;
  const index = from.indexes.find((i) => i.name === s["indexesUsed"][0]);
  if (!index) return { strategy: "HashJoin", other: { stage: "COLLSCAN", direction: "forward" }, keys: 0, docs: from.docs.size };
  return { strategy: "IndexedLoopJoin", other: { stage: "FETCH", inputStage: { stage: "IXSCAN", ...about(index, false, false) } }, keys: s["totalKeysExamined"], docs: s["totalDocsExamined"] };
}

export function lookupStats(from: Collection | undefined, spec: Doc, docs: Doc[]): Doc | undefined {
  let [local, foreign] = [spec["localField"], spec["foreignField"]] as (string | undefined)[];
  if (spec["pipeline"] !== undefined) {
    // The other way to write the same: `{$match: {$expr: {$eq: ["$field", "$$name"]}}}`.
    const eq = spec["pipeline"][0]?.["$match"]?.["$expr"]?.["$eq"];
    if (local !== undefined || !Array.isArray(eq)) return undefined;
    foreign = eq.find((x) => typeof x === "string" && /^\$[^$]/.test(x))?.slice(1);
    const name = eq.find((x) => typeof x === "string" && x.startsWith("$$"))?.slice(2);
    const given = name && spec["let"]?.[name];
    local = typeof given === "string" ? given.slice(1) : undefined;
  }
  if (!foreign || !local) return undefined;
  const others = from ? [...from.docs.values()] : [];
  const index = from?.indexes.find((i) => Object.keys(i.key)[0] === foreign && !i.sparse && !i.partial && !i.collated && !i.spec["hidden"]);
  if (!index) return { totalDocsExamined: docs.length * others.length, totalKeysExamined: 0, collectionScans: docs.length, indexesUsed: [] };
  const path = local.split(".");
  let hits = 0;
  for (const d of docs) {
    const v = path.reduce((x: Val, p) => (isDoc(x) ? own(x, p) : undefined), d) ?? null;
    const m = parse({ [foreign]: { $in: Array.isArray(v) ? v : [v] } });
    hits += others.filter((o) => m(o)).length;
  }
  return { totalDocsExamined: hits, totalKeysExamined: hits, collectionScans: 0, indexesUsed: [index.name] };
}
