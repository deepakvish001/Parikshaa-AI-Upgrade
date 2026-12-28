import { type Collated, readCollation } from "./collation.js";
import { MongoError, notHere } from "./errors.js";
import { type Match, parse } from "./match.js";
import { Blocked, type Transaction } from "./transactions.js";
import { validatorOf, type Validate } from "./validate.js";
import { type Doc, type Val, isBinary, isDoc, isNumber, keyOf, ObjectId, own, put, show } from "./values.js";

export interface Index {
  name: string;
  key: Doc;
  unique: boolean;
  /** It has more than one field. */
  several: boolean;
  sparse: boolean;
  partial?: Doc | undefined;
  expireAfterSeconds?: number | undefined;
  /** The index as it was asked for: what `listIndexes` tells. */
  spec: Doc;
  covers: Match | undefined;
  collated: Collated | undefined;
  /** For a unique index: each key held, and the document that holds it. */
  held: Map<string, string>;
}

export interface CollectionOptions {
  validator?: Doc;
  validationLevel?: string;
  validationAction?: string;
  [name: string]: Val;
}

/** The documents by their keys. It counts its changes, so that what was made from them can be kept until the next one. */
export class Docs extends Map<string, Doc> {
  version = 0;
  override set(id: string, doc: Doc): this {
    this.version = (this.version ?? 0) + 1; // The constructor of a map sets before the field is there.
    return super.set(id, doc);
  }
  override delete(id: string): boolean {
    this.version++;
    return super.delete(id);
  }
  override clear(): void {
    this.version++;
    super.clear();
  }
}

/** The documents are never changed in place: an update puts a new one where the old one stood. */
export class Collection {
  readonly uuid = globalThis.crypto.randomUUID();
  docs = new Docs();
  indexes: Index[] = [];
  /** The transactions that hold documents here, by the documents' keys. */
  readonly locks = new Map<string, Transaction>();
  /** In a transaction's own copy: called before each write, with the document's key; and the keys written. */
  guard: ((id: string) => void) | undefined;
  readonly touched = new Set<string>();
  private validate: Validate | undefined;
  constructor(
    readonly db: string,
    public name: string,
    public options: CollectionOptions = {},
  ) {
    this.indexes.push(makeIndex({ v: 2, key: { _id: 1 }, name: "_id_" }));
    this.indexes[0]!.unique = false; // The map of documents holds it.
  }
  get ns(): string {
    return `${this.db}.${this.name}`;
  }

  setValidator(options: CollectionOptions): void {
    const validate = validatorOf(options);
    this.options = options;
    this.validate = validate;
  }

  /** Refuses a document the collection's validator does not take. */
  admit(doc: Doc, bypass: boolean, before?: Doc): void {
    if (!bypass) this.validate?.(doc, before);
  }

  /** Makes sure that nobody else holds these documents, before the first of them is changed. */
  free(docs: Doc[]): void {
    if (!this.locks.size) return;
    for (const d of docs) this.unlocked(keyOf(d["_id"]));
  }
  private unlocked(id: string): void {
    const txn = this.locks.get(id);
    if (txn) throw new Blocked(txn);
  }

  insert(doc: Doc): void {
    const id = keyOf(doc["_id"]);
    this.unlocked(id);
    if (this.docs.has(id)) throw duplicate(this.ns, this.indexes[0]!, [doc["_id"]]);
    this.guard?.(id);
    this.reserve(doc, id);
    this.docs.set(id, doc);
  }

  replace(before: Doc, after: Doc): void {
    const id = keyOf(before["_id"]);
    this.guard?.(id);
    this.release(before, id);
    try {
      this.reserve(after, id);
    } catch (e) {
      this.reserve(before, id);
      throw e;
    }
    this.docs.set(id, after);
  }

  remove(doc: Doc): void {
    const id = keyOf(doc["_id"]);
    this.guard?.(id);
    this.release(doc, id);
    this.docs.delete(id);
  }

  private reserve(doc: Doc, id: string): void {
    const added: [Index, string][] = [];
    for (const index of this.indexes) {
      if (!index.unique) {
        // Two lists side by side cannot be keys of one index: the document is refused.
        if (index.several) keysOf(index, doc);
        continue;
      }
      for (const values of keysOf(index, doc)) {
        const k = values.map((v) => keyOf(v, index.collated?.key)).join("|");
        const holder = index.held.get(k);
        if (holder !== undefined && holder !== id) {
          for (const [i, key] of added) i.held.delete(key);
          throw duplicate(this.ns, index, values);
        }
        if (holder === undefined) {
          index.held.set(k, id);
          added.push([index, k]);
        }
      }
    }
  }

  private release(doc: Doc, id: string): void {
    for (const index of this.indexes) {
      if (!index.unique) continue;
      for (const values of keysOf(index, doc)) {
        const k = values.map((v) => keyOf(v, index.collated?.key)).join("|");
        if (index.held.get(k) === id) index.held.delete(k);
      }
    }
  }

  addIndex(index: Index): void {
    try {
      this.fillIndex(index);
    } catch (e) {
      if (!(e instanceof MongoError)) throw e;
      throw new MongoError(e.code, `Index build failed: ${globalThis.crypto.randomUUID()}: Collection ${this.ns} ( ${this.uuid} ) :: caused by :: ${e.message}`, e.extra);
    }
    this.indexes.push(index);
  }
  private fillIndex(index: Index): void {
    for (const [id, doc] of this.docs) {
      for (const values of keysOf(index, doc)) {
        if (!index.unique) continue;
        const k = values.map((v) => keyOf(v, index.collated?.key)).join("|");
        const holder = index.held.get(k);
        if (holder !== undefined && holder !== id) throw duplicate(this.ns, index, values);
        index.held.set(k, id);
      }
    }
  }

  /** A second collection with the same documents, which changes apart from this one: what a transaction works on. */
  fork(): Collection {
    const c = new Collection(this.db, this.name, this.options);
    c.validate = this.validate;
    c.docs = new Docs(this.docs);
    c.indexes = this.indexes.map((i) => ({ ...i, held: new Map(i.held) }));
    return c;
  }
}

/** The error a learner meets most: E11000. */
function duplicate(ns: string, index: Index, values: Val[]): MongoError {
  const fields = Object.keys(index.key);
  const keyValue: Doc = {};
  fields.forEach((f, i) => put(keyValue, f, values[i] === undefined ? null : values[i]));
  const text = `{ ${fields.map((f, i) => `${f}: ${values[i] === undefined ? "undefined" : show(values[i])}`).join(", ")} }`;
  return new MongoError(11000, `E11000 duplicate key error collection: ${ns} index: ${index.name}${index.collated ? ` collation: ${show(index.spec["collation"])}` : ""} dup key: ${text}`, { keyPattern: index.key, keyValue, ...(index.collated ? { collation: index.spec["collation"] } : {}) });
}

export function indexName(key: Doc): string {
  return Object.keys(key).map((k) => `${k}_${key[k]}`).join("_");
}

export function makeIndex(spec: Doc): Index {
  const key = spec["key"] as Doc;
  for (const f of Object.keys(key)) {
    const v = key[f];
    if (typeof v === "string") {
      if (v === "text") throw notHere("text indexes");
      if (v === "2d" || v === "2dsphere") throw notHere(`location indexes (${v})`);
      if (v !== "hashed") throw new MongoError(67, `Unknown index plugin '${v}'`);
    }
    if (f === "$**" || f.endsWith(".$**")) throw notHere("wildcard indexes ($**)");
  }
  return {
    name: spec["name"],
    key,
    unique: spec["unique"] === true,
    several: Object.keys(key).length > 1,
    sparse: spec["sparse"] === true,
    partial: spec["partialFilterExpression"],
    expireAfterSeconds: spec["expireAfterSeconds"] === undefined ? undefined : Number(spec["expireAfterSeconds"]),
    spec,
    covers: spec["partialFilterExpression"] ? parse(spec["partialFilterExpression"]) : undefined,
    collated: spec["collation"] ? readCollation(spec["collation"]) : undefined,
    held: new Map(),
  };
}

/** The keys a document has in an index: one, or one for each element where a field is a list. */
export function keysOf(index: Index, doc: Doc): Val[][] {
  if (index.covers && !index.covers(doc)) return [];
  const fields = Object.keys(index.key);
  const each = fields.map((f) => valuesAt(doc, f.split(".")));
  if (index.sparse && each.every((vs) => vs.values.every((v) => v === MISSING))) return [];
  for (const vs of each) if (vs.values.includes(MISSING)) vs.values = vs.values.map((v) => (v === MISSING ? null : v));
  const lists = each.filter((vs) => vs.list);
  if (lists.length > 1) {
    const roots = new Set(fields.filter((_, i) => each[i]!.list).map((f, _i) => listRoot(doc, f.split("."))));
    if (roots.size > 1) {
      const names = fields.filter((_, i) => each[i]!.list).reverse();
      throw new MongoError(171, `cannot index parallel arrays [${names[0]!.split(".").at(-1)}] [${names[1]!.split(".").at(-1)}]`);
    }
    // Fields of the documents of one list: their values go together, element by element.
    const n = Math.max(...lists.map((l) => l.values.length));
    return Array.from({ length: n }, (_, k) => each.map((vs) => (vs.list ? vs.values[k] : vs.values[0])));
  }
  const n = lists[0]?.values.length ?? 1;
  const seen = new Set<string>();
  return Array.from({ length: n }, (_, k) => each.map((vs) => (vs.list ? vs.values[k] : vs.values[0]))).filter((key) => {
    // A value that is in a list twice is one key.
    if (n === 1) return true;
    const id = key.map((v) => keyOf(v, index.collated?.key)).join("|");
    return !seen.has(id) && Boolean(seen.add(id));
  });
}

function listRoot(doc: Val, path: string[]): string {
  let v = doc;
  for (const [i, p] of path.entries()) {
    v = isDoc(v) ? own(v, p) : undefined;
    if (Array.isArray(v)) return path.slice(0, i + 1).join(".");
  }
  return path.join(".");
}

/** Stands for a field that is not there, while the keys of a document are worked out. */
const MISSING = Symbol("missing");

/** The keys at a path. An empty list is `undefined`: MongoDB keeps it apart from a missing field, and before it. */
function valuesAt(doc: Val, path: string[]): { values: Val[]; list: boolean } {
  let v = doc;
  for (let i = 0; i < path.length; i++) {
    v = isDoc(v) ? own(v, path[i]!) : undefined;
    if (!Array.isArray(v)) continue;
    const rest = path.slice(i + 1);
    if (!rest.length) return { values: v.length ? v : [undefined], list: true };
    if (/^\d+$/.test(rest[0]!) && Number(rest[0]) < v.length) {
      const x = v[Number(rest[0])];
      if (rest.length === 1) return { values: [Array.isArray(x) && !x.length ? undefined : x], list: true };
      return valuesAt({ v: x }, ["v", ...rest.slice(1)]);
    }
    const values = v.flatMap((x) => (isDoc(x) ? valuesAt(x, rest).values : [MISSING]));
    return { values: values.length ? values : [MISSING], list: true };
  }
  return { values: [v === undefined ? MISSING : v], list: false };
}

export class Store {
  readonly dbs = new Map<string, Map<string, Collection>>();

  get(db: string, name: string): Collection | undefined {
    return this.dbs.get(db)?.get(name);
  }
  make(db: string, name: string, options: CollectionOptions = {}): Collection {
    checkName(db, name);
    let all = this.dbs.get(db);
    if (!all) this.dbs.set(db, (all = new Map()));
    let c = all.get(name);
    if (!c) all.set(name, (c = new Collection(db, name, options)));
    return c;
  }
}

export function checkName(db: string, name: string): void {
  if (name === "" || name.includes("\0") || name.startsWith(".") || name.includes("$")) {
    throw new MongoError(73, `Invalid ${name === "" ? "namespace specified" : "collection name:"} '${name === "" ? `${db}.` : name}'`);
  }
}

/** Gives a document its `_id` when it has none, first of all fields, and refuses one MongoDB would. */
export function withId(doc: Doc): Doc {
  const id = own(doc, "_id");
  if (id === undefined) return { _id: new ObjectId(), ...doc };
  if (Array.isArray(id)) throw new MongoError(53, "The '_id' value cannot be of type array");
  if (!isNumber(id) && !isBinary(id) && Object.prototype.toString.call(id) === "[object Object]" && id._bsontype === "BSONRegExp") {
    throw new MongoError(53, "The '_id' value cannot be of type regex");
  }
  if (isDoc(id)) {
    const dollar = Object.keys(id).find((k) => k.startsWith("$") && !["$ref", "$id", "$db"].includes(k));
    if (dollar) throw new MongoError(52, `_id fields may not contain '$'-prefixed fields: ${dollar} is not valid for storage.`);
  }
  if (Object.keys(doc)[0] === "_id") return doc;
  const out: Doc = { _id: id };
  for (const k of Object.keys(doc)) if (k !== "_id") put(out, k, doc[k]);
  return out;
}
