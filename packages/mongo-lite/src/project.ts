import { MongoError, notHere } from "./errors.js";
import { checkFieldPath, compile, CONSIDER, type Env, type Fn, isOperatorKnown, type Scope } from "./expr.js";
import { type Match, type MatchOptions, type Seen, parse } from "./match.js";
import { type Doc, type Val, compareNumbers, isDoc, isNumber, own, put, show, typeName } from "./values.js";

// What a query gives back of each document: `find`'s projection, `$project`, `$addFields`, `$unset`.

const bad = (code: number, message: string): MongoError => new MongoError(code, message);

type Node =
  | { kind: "in" | "out" }
  | { kind: "value"; f: Fn }
  | { kind: "slice"; skip: number | undefined; limit: number }
  | { kind: "elem"; test: Match }
  | { kind: "tree"; kids: Map<string, Node> };
type Tree = Extract<Node, { kind: "tree" }>;
const tree = (): Tree => ({ kind: "tree", kids: new Map() });

export type Project = (doc: Doc, seen?: Seen, env?: Env) => Doc;

function addTo(root: Tree, path: string[], node: Node, name: string): void {
  let at = root;
  for (const [i, p] of path.entries()) {
    const now = at.kids.get(p);
    if (i === path.length - 1) {
      if (now) throw bad(31250, `Path collision at ${name}`);
      at.kids.set(p, node);
      return;
    }
    if (now && now.kind !== "tree") throw bad(31249, `Path collision at ${name} remaining portion ${path.slice(i + 1).join(".")}`);
    if (now) at = now as Tree;
    else {
      const next = tree();
      at.kids.set(p, next);
      at = next;
    }
  }
}


export interface ProjectOptions {
  scope: Scope;
  /** Only `find` has `$slice`, `$elemMatch` and `field.$`. */
  find?: { match: MatchOptions } | undefined;
}

export function parseProjection(spec: Doc, options: ProjectOptions): Project {
  const root = tree();
  let mode: "in" | "out" | undefined;
  let idNode: Node | undefined;
  let positional: string | undefined;
  let computed = false;
  let element = false;
  if (!options.find && !Object.keys(spec).length) throw bad(51272, "Invalid $project :: caused by :: projection specification must have at least one field");
  const visit = (v: Val, path: string[], name: string, top: boolean): void => {
    if (isNumber(v) || typeof v === "boolean") {
      const yes = v === true || (v !== false && compareNumbers(v, 0) !== 0);
      if (path.length === 1 && path[0] === "_id") {
        idNode = { kind: yes ? "in" : "out" };
        return;
      }
      const want = yes ? "in" : "out";
      if (mode === undefined) {
        if (want === "out" && computed) throw bad(31254, `Cannot do exclusion on field ${name} in inclusion projection`);
        mode = want;
      } else if (mode !== want) {
        throw want === "in" ? bad(31253, `Cannot do inclusion on field ${name} in exclusion projection`) : bad(31254, `Cannot do exclusion on field ${name} in inclusion projection`);
      }
      addTo(root, path, { kind: want }, name);
      return;
    }
    const first = isDoc(v) ? Object.keys(v)[0] : undefined;
    if (options.find && isDoc(v) && first === "$slice" && !(Array.isArray(v["$slice"]) && !v["$slice"].every(isNumber))) {
      const s = v["$slice"];
      if (root.kids.has(path[0]!) && (path.length === 1 || root.kids.get(path[0]!)!.kind !== "tree")) {
        const why = `Invalid $slice syntax. The given syntax { $slice: ${show(s)} } did not match the find() syntax because :: Location31250: Path collision at ${name} :: The given syntax did not match the expression $slice syntax. :: caused by :: `;
        if (mode === "out") throw bad(31252, `${why}Cannot use expression other than $meta in exclusion projection`);
        if (isNumber(s)) throw bad(28667, `${why}Expression $slice takes at least 2 arguments, and at most 3, but 1 were passed in.`);
      }
      if (isNumber(s)) addTo(root, path, { kind: "slice", skip: undefined, limit: Number(s) }, name);
      else if (Array.isArray(s) && s.length === 2) {
        if (Number(s[1]) <= 0) throw bad(28724, `First argument to $slice must be an array, but is of type: ${typeName(s[0])}`);
        addTo(root, path, { kind: "slice", skip: Number(s[0]), limit: Number(s[1]) }, name);
      } else throw bad(28667, `Invalid $slice syntax. The given syntax { $slice: ${show(s)} } did not match the find() syntax because :: Location31273: $slice only supports numbers and [skip, limit] arrays :: The given syntax did not match the expression $slice syntax. :: caused by :: Expression $slice takes at least 2 arguments, and at most 3, but 1 were passed in.`);
      return;
    }
    if (options.find && isDoc(v) && first === "$elemMatch") {
      if (!isDoc(v["$elemMatch"])) throw bad(31274, `elemMatch: Invalid argument, object required, but got ${typeName(v["$elemMatch"])}`);
      if (!top || path.length > 1) throw bad(31275, "Cannot use $elemMatch projection on a nested field.");
      const m = parse({ v: v }, options.find.match);
      addTo(root, path, { kind: "elem", test: m }, name);
      element = true;
      return;
    }
    if (isDoc(v) && first !== undefined && (!first.startsWith("$") || Object.keys(v).length > 1)) {
      const op = Object.keys(v).find((k) => k.startsWith("$"));
      if (op) throw bad(16410, `${CONSIDER}FieldPath field names may not start with '$', given '${op}'.`);
      for (const k of Object.keys(v)) {
        visit(v[k], [...path, ...checkFieldPath(k)], `${name}.${k}`, false);
      }
      return;
    }
    if (isDoc(v) && first === undefined) throw bad(51270, `Invalid empty sub-projection: ${name}`);
    if (isDoc(v) && first === "$meta") throw notHere("$meta");
    if (isDoc(v) && !isOperatorKnown(first!)) throw bad(31325, `Unknown expression ${first}`);
    if (mode === "out") throw bad(31310, `Cannot use an expression ${name}: ${show(v)} in an exclusion projection`);
    computed = true;
    addTo(root, path, { kind: "value", f: compile(v, options.scope) }, name);
    mode ??= "in";
  };
  for (const name of Object.keys(spec)) {
    let path: string[];
    if (!options.find && name.endsWith(".$")) throw bad(31324, "Cannot use positional projection in aggregation projection");
    if (options.find && name.endsWith(".$")) {
      if (spec[name] === false || (isNumber(spec[name]) && Number(spec[name]) === 0)) throw bad(31395, "positional projection cannot be used with exclusion");
      if (positional !== undefined) throw bad(31276, "Cannot specify more than one positional projection per query.");
      positional = name.slice(0, -2);
      path = checkFieldPath(positional);
      if (mode === "out") throw bad(31395, "positional projection cannot be used with exclusion");
      mode = "in";
      addTo(root, path, { kind: "in" }, name);
      continue;
    }
    path = checkFieldPath(name);
    visit(spec[name], path, name, true);
  }
  // `{_id: 0}` alone takes one field away; `{_id: 1}` alone gives one.
  const only = mode ?? (element || idNode?.kind === "in" ? "in" : "out");
  const id = idNode ?? { kind: "in" };
  if (only === "in" && !root.kids.has("_id")) {
    if (id.kind === "in") root.kids = new Map([["_id", id as Node], ...root.kids]);
  } else if (only === "out" && id.kind === "out" && !root.kids.has("_id")) root.kids.set("_id", { kind: "out" });
  const place = positional;
  return (doc, seen, env) => {
    const e = env ?? { root: doc, vars: undefined };
    let from = doc;
    if (place !== undefined) from = atPlace(doc, place.split("."), seen);
    return only === "in" ? include(from, root, e) : exclude(from, root, e);
  };
}

function atPlace(doc: Doc, path: string[], seen: Seen | undefined): Doc {
  const down = (v: Val, i: number): Val => {
    if (Array.isArray(v)) {
      if (seen?.position === undefined) throw bad(51246, "positional operator '.$' couldn't find a matching element in the array");
      if (seen.position >= v.length) throw bad(51247, "positional operator '.$' element mismatch");
      return [v[seen.position]];
    }
    if (i === path.length || !isDoc(v)) return v;
    const x = own(v, path[i]!);
    return x === undefined ? v : { ...v, [path[i]!]: down(x, i + 1) };
  };
  return down(doc, 0) as Doc;
}

function cutList(v: Val, n: Extract<Node, { kind: "slice" }>): Val {
  if (!Array.isArray(v)) return v;
  if (n.skip === undefined) return n.limit >= 0 ? v.slice(0, n.limit) : v.slice(n.limit);
  const from = n.skip < 0 ? Math.max(0, v.length + n.skip) : n.skip;
  return v.slice(from, from + n.limit);
}

function include(doc: Doc, t: Tree, env: Env): Doc {
  const out: Doc = {};
  for (const k of Object.keys(doc)) {
    const n = t.kids.get(k);
    if (!n) continue;
    if (n.kind === "in") put(out, k, doc[k]);
    else if (n.kind === "slice") put(out, k, cutList(doc[k], n));
    else if (n.kind === "tree") {
      const v = under(doc[k], n, env, include);
      if (v !== undefined) put(out, k, v);
    }
  }
  return addComputed(out, t, env, doc);
}

function under(v: Val, n: Tree, env: Env, f: typeof include): Val {
  if (Array.isArray(v)) return v.map((x) => under(x, n, env, f)).filter((x) => x !== undefined);
  if (isDoc(v)) return f(v, n, env);
  if (f === exclude) return v;
  // What is made inside a field makes the field a document, whatever it was.
  return hasValues(n) ? addComputed({}, n, env, {}) : undefined;
}

function exclude(doc: Doc, t: Tree, env: Env): Doc {
  const out: Doc = {};
  for (const k of Object.keys(doc)) {
    const n = t.kids.get(k);
    if (n?.kind === "elem") {
      const got = Array.isArray(doc[k]) ? doc[k].find((x: Val) => n.test({ v: [x] })) : undefined;
      if (got !== undefined) put(out, k, [got]);
    } else if (!n || n.kind === "in" || n.kind === "value") put(out, k, doc[k]);
    else if (n.kind === "slice") put(out, k, cutList(doc[k], n));
    else if (n.kind === "tree") put(out, k, under(doc[k], n, env, exclude));
  }
  return out;
}

const hasValues = (t: Tree): boolean => [...t.kids.values()].some((n) => n.kind === "value" || n.kind === "elem" || (n.kind === "tree" && hasValues(n)));

function addComputed(out: Doc, t: Tree, env: Env, source: Doc): Doc {
  for (const [k, n] of t.kids) {
    if (n.kind === "value") {
      const v = n.f(env);
      if (v === undefined) delete out[k];
      else put(out, k, v);
    } else if (n.kind === "elem") {
      const list = own(source, k);
      const got = Array.isArray(list) ? list.find((x) => n.test({ v: [x] })) : undefined;
      if (got !== undefined) put(out, k, [got]);
    } else if (n.kind === "tree" && hasValues(n) && own(out, k) === undefined) put(out, k, addComputed({}, n, env, {}));
  }
  return out;
}

/** `$addFields` and `$set`: what is there stays, in its place. */
export function parseAddFields(spec: Val, scope: Scope, stage: string): Project {
  if (!isDoc(spec)) throw bad(40272, `${stage} specification stage must be an object, got ${typeName(spec)}`);
  const root = tree();
  const visit = (v: Val, path: string[], name: string): void => {
    const keys = isDoc(v) ? Object.keys(v) : [];
    if (isDoc(v) && keys.length && !keys[0]!.startsWith("$")) {
      for (const k of keys) {
        if (k.includes(".")) throw bad(16412, `Invalid ${stage} :: caused by :: FieldPath field names may not contain '.'. Consider using $getField or $setField.`);
        visit(v[k], [...path, k], `${name}.${k}`);
      }
      return;
    }
    addTo(root, path, { kind: "value", f: compile(v, scope) }, name);
  };
  const names = Object.keys(spec);
  for (const name of names) {
    const path = checkFieldPath(name);
    const other = names.find((n) => n !== name && name.startsWith(`${n}.`));
    if (other) throw bad(40176, `specification contains two conflicting paths. Cannot specify both '${name}' and '${other}': ${show(spec)}`);
    visit(spec[name], path, name);
  }
  const apply = (v: Val, t: Tree, env: Env): Val => {
    if (Array.isArray(v)) return v.map((x) => apply(x, t, env));
    const out: Doc = isDoc(v) ? { ...v } : {};
    for (const [k, n] of t.kids) {
      const x = n.kind === "value" ? n.f(env) : apply(own(out, k), n as Tree, env);
      if (x === undefined) delete out[k];
      else put(out, k, x);
    }
    return out;
  };
  return (doc, _seen, env) => apply(doc, root, env ?? { root: doc, vars: undefined }) as Doc;
}
