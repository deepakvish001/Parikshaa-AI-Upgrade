import { type Collated, fullCollation, readCollation } from "./collation.js";
import { MongoError, notHere } from "./errors.js";
import { UUID } from "bson";
import { bind, compile, type Env, type Scope, userName } from "./expr.js";
import { type Match, parse, type Seen } from "./match.js";
import { parseProjection } from "./project.js";
import { type Ask, explainRead, joinPlan, lookupStats, needsOf, plain, plainGroup, type Ordered, read, type Told } from "./plan.js";
import { checkStages, type Context, joined, matchOptions, pipeline, readSort, type Stage } from "./stages.js";
import { Collection, type Index, indexName, keysOf, makeIndex, Store, withId } from "./store.js";
import { Blocked, Sessions, type Transaction } from "./transactions.js";
import { fromFilter, NeedsId, parseUpdate, unchanged, type Update } from "./update.js";
import { compare, type Doc, isDoc, isNumber, keyOf, Long, own, put, same, show, Timestamp, typeName, type Val } from "./values.js";

const bad = (code: number, message: string): MongoError => new MongoError(code, message);

/** What every command may carry and this server has no use for. */
const COMMON = new Set([
  "$db", "lsid", "$clusterTime", "$readPreference", "$audit", "$client", "txnNumber", "startTransaction", "autocommit", "readConcern", "writeConcern",
  "maxTimeMS", "maxTimeMSOpOnly", "comment", "apiVersion", "apiStrict", "apiDeprecationErrors", "rawData", "stmtId", "stmtIds", "$configServerState",
]);

function only(cmd: Doc, fields: string[], refused: Record<string, string> = {}): void {
  const name = Object.keys(cmd).find((k) => k !== "$db")!;
  for (const k of Object.keys(cmd)) {
    if (k === name || COMMON.has(k)) continue;
    if (refused[k] !== undefined && cmd[k] !== undefined && cmd[k] !== false) throw notHere(refused[k]);
    if (!fields.includes(k) && refused[k] === undefined) throw bad(40415, `BSON field '${name}.${k}' is an unknown field.`);
  }
}

interface Cursor {
  id: Long;
  ns: string;
  rest: Doc[];
}

/** One call: the database, the collation, the variables, and the transaction it is in. */
interface Call {
  db: string;
  cmd: Doc;
  txn: Transaction | undefined;
}

export interface EngineOptions {
  /** Its own address, as clients reach it: a client asks the server where the set's members are. */
  address: string;
  now?: () => Date;
}

type Handler = (c: Call) => Doc | Promise<Doc>;

export class Engine {
  readonly store = new Store();
  readonly sessions = new Sessions(this.store);
  private readonly cursors = new Map<string, Cursor>();
  private nextCursor = 1;
  private tick = 0;
  constructor(readonly options: EngineOptions) {}

  private now(): Date {
    return this.options.now?.() ?? new Date();
  }

  /** Answers one command. It never throws: an error is an answer, as on the real server. */
  async run(cmd: Doc): Promise<Doc> {
    const db = String(cmd["$db"] ?? "test");
    const name = Object.keys(cmd).find((k) => k !== "$db") ?? "";
    let body: Doc;
    try {
      const handler = Object.hasOwn(this.handlers, name) ? this.handlers[name] : undefined;
      if (!handler) {
        if (NOT_HERE[name]) throw notHere(NOT_HERE[name]);
        throw bad(59, `no such command: '${name}'`);
      }
      const txn = this.sessions.of(cmd, name);
      try {
        body = { ...(await handler({ db, cmd, txn })), ok: 1 };
      } catch (e) {
        if (txn && name !== "commitTransaction" && name !== "abortTransaction") this.sessions.abort(txn);
        throw e;
      }
    } catch (e) {
      body = failure(e);
    }
    const at = new Timestamp({ t: Math.floor(Date.now() / 1000), i: (++this.tick % 1e6) + 1 });
    body["$clusterTime"] = { clusterTime: at, signature: { hash: new Uint8Array(20), keyId: 0 } };
    body["operationTime"] = at;
    return body;
  }

  // ---- Reading a collection, live or as a transaction sees it

  private collection(c: Call, name: string): Collection | undefined {
    return c.txn ? c.txn.get(c.db, name) : this.store.get(c.db, name);
  }
  private writable(c: Call, name: string): Collection {
    return c.txn ? c.txn.make(c.db, name) : this.store.make(c.db, name);
  }
  private name(c: Call): string {
    const [key, v] = Object.entries(c.cmd).find(([k]) => k !== "$db")!;
    if (typeof v !== "string") throw bad(2, `collection name has invalid type ${typeName(v)}`);
    if (v === "") throw bad(73, `Invalid namespace specified: ${c.db}`);
    if (v.startsWith("$") || v.includes("\0")) throw bad(73, `Invalid collection name specified '${c.db}.${v}'`);
    void key;
    return v;
  }

  private context(c: Call, collation: Val, lets: Val): Context {
    const collated = readCollation(collation);
    let scope: Scope = { names: new Set(), collated, now: this.now(), failures: [] };
    let vars: Env["vars"];
    if (lets !== undefined) {
      if (!isDoc(lets)) throw bad(14, `BSON field '${Object.keys(c.cmd).find((k) => k !== "$db")}.let' is the wrong type '${typeName(lets)}', expected type 'object'`);
      for (const k of Object.keys(lets)) {
        try {
          userName(k);
        } catch (e) {
          throw bad(9, `Invalid 'let' parameter :: caused by :: ${(e as Error).message}`);
        }
      }
      for (const k of Object.keys(lets)) vars = bind({ root: {}, vars }, k, compile(lets[k], scope)({ root: {}, vars: undefined })).vars;
      scope = { ...scope, names: new Set(Object.keys(lets)) };
    }
    return {
      db: c.db,
      scope,
      collated,
      vars,
      read: (name) => [...(this.collection(c, name)?.docs.values() ?? [])],
      places: { get: (db, name) => (c.txn ? c.txn.get(db, name) : this.store.get(db, name)), make: (db, name) => (c.txn ? c.txn.make(db, name) : this.store.make(db, name)) },
    };
  }

  /** Ends what is only read so far: an error in a part that no document changes is told before any is looked at. */
  private settle(ctx: Context): void {
    const e = ctx.scope.failures?.[0];
    if (e) throw e;
  }

  /** What a pipeline begins from: its first `$match` and `$sort` are the collection's to answer, as a find would. */
  private start(coll: Collection | undefined, given: Doc[], ctx: Context, hint: Val): Ordered & { ask: Ask; taken: number } {
    let taken = 0;
    const stages = joined(given);
    const first = own(stages[0] ?? {}, "$match");
    if (first !== undefined) taken++;
    const sort = own(stages[taken] ?? {}, "$sort");
    if (sort !== undefined) taken++;
    return { ...this.read(coll, first ?? {}, ctx, { sort, hint }), taken };
  }

  private filter(q: Val, ctx: Context): Match {
    return parse(q ?? {}, matchOptions(ctx, () => ctx.vars));
  }

  /** The documents a filter finds, in the order the server would give them: by the index that serves it, and sorted if asked. */
  private read(coll: Collection | undefined, q: Val, ctx: Context, how: { sort?: Doc | undefined; natural?: "forward" | "backward" | undefined; hint?: Val } = {}): Ordered & { ask: Ask } {
    const filter = isDoc(q) ? q : {};
    const ask: Ask = { filter, match: this.filter(q, ctx), matcher: (f) => this.filter(f, ctx), sort: how.sort, natural: how.natural, hint: how.hint, collated: ctx.collated };
    return coll ? { ...read(coll, ask), ask } : { plan: { kind: "all", backward: false, sort: false, or: false }, docs: [], ask };
  }
  private find(coll: Collection | undefined, q: Val, ctx: Context, hint?: Val): Doc[] {
    return this.read(coll, q, ctx, { hint }).docs;
  }

  // ---- Cursors

  private firstBatch(ns: string, docs: Doc[], size: number, single = false): Doc {
    const batch = cut(docs, size);
    const rest = docs.slice(batch.length);
    let id = Long.fromNumber(0);
    if (rest.length && !single) {
      id = Long.fromNumber(1e12 + this.nextCursor++);
      this.cursors.set(id.toString(), { id, ns, rest });
    }
    return { cursor: { firstBatch: batch, id, ns } };
  }

  private readonly handlers: Record<string, Handler> = {
    hello: () => this.hello(),
    isMaster: () => ({ ...this.hello(), ismaster: true }),
    ismaster: () => ({ ...this.hello(), ismaster: true }),
    ping: () => ({}),
    buildInfo: () => ({ version: "9.0.0", versionArray: [9, 0, 0, 0], gitVersion: "parikshaa-mongo-lite", modules: [], bits: 64, debug: false, maxBsonObjectSize: 16777216 }),
    buildinfo: () => this.handlers["buildInfo"]!({ db: "admin", cmd: {}, txn: undefined }),
    connectionStatus: () => ({ authInfo: { authenticatedUsers: [], authenticatedUserRoles: [] } }),
    endSessions: () => ({}),
    refreshSessions: () => ({}),
    startSession: () => ({ timeoutMinutes: 30 }),
    getParameter: () => {
      throw notHere("getParameter");
    },

    find: (c) => {
      only(c.cmd, ["filter", "sort", "projection", "hint", "skip", "limit", "batchSize", "singleBatch", "collation", "let", "allowDiskUse", "noCursorTimeout", "allowPartialResults", "oplogReplay"], {
        min: "find's min", max: "find's max", returnKey: "find's returnKey", showRecordId: "find's showRecordId", tailable: "tailable cursors", awaitData: "tailable cursors",
      });
      const name = this.name(c);
      const { filter, sort, projection, skip, limit, batchSize } = c.cmd;
      if (filter !== undefined && !isDoc(filter)) throw bad(14, "Expected field filter to be of type object");
      for (const [k, v] of Object.entries({ sort, projection })) {
        if (v !== undefined && !isDoc(v)) throw bad(14, `BSON field 'find.${k}' is the wrong type '${typeName(v)}', expected type 'object'`);
      }
      for (const [k, v] of Object.entries({ skip, limit, batchSize })) {
        if (v !== undefined && Number(v) < 0) throw bad(2, `BSON field '${k}' value must be >= 0, actual value '${v}'`);
      }
      const ctx = this.context(c, c.cmd["collation"], c.cmd["let"]);
      const coll = this.collection(c, name);
      const by = sort && Object.keys(sort).length ? natural(sort) ?? readSort(sort) : undefined;
      const options = { scope: ctx.scope, find: { match: matchOptions(ctx, () => ctx.vars) } };
      const project = projection && Object.keys(projection).length ? parseProjection(projection, options) : undefined;
      const m = this.filter(filter, ctx);
      this.settle(ctx);
      let docs: Doc[] = [];
      during(`Executor error during find command: ${c.db}.${name}`, () => {
        docs = this.read(coll, filter ?? {}, ctx, { hint: c.cmd["hint"], ...(typeof by === "string" ? { natural: by } : { sort: by }) }).docs;
        const from = Number(skip ?? 0);
        const most = Number(limit ?? 0);
        if (from || most) docs = docs.slice(from, most ? from + most : undefined);
        if (project) {
          docs = docs.map((d) => {
            const seen: Seen = {};
            m(d, seen);
            return project(d, seen, { root: d, vars: ctx.vars });
          });
        }
      });
      return this.firstBatch(`${c.db}.${name}`, docs, batchSize === undefined ? 101 : Number(batchSize), c.cmd["singleBatch"] === true);
    },

    getMore: (c) => {
      only(c.cmd, ["collection", "batchSize", "term", "lastKnownCommittedOpTime"]);
      const id = String(c.cmd["getMore"]);
      const cur = this.cursors.get(id);
      if (!cur) throw bad(43, `cursor id ${id} not found`);
      const batch = cut(cur.rest, Number(c.cmd["batchSize"] ?? 0) || Infinity);
      cur.rest = cur.rest.slice(batch.length);
      if (!cur.rest.length) this.cursors.delete(id);
      return { cursor: { nextBatch: batch, id: cur.rest.length ? cur.id : Long.fromNumber(0), ns: cur.ns } };
    },
    killCursors: (c) => {
      const killed: Val[] = [];
      const missing: Val[] = [];
      for (const id of c.cmd["cursors"] ?? []) (this.cursors.delete(String(id)) ? killed : missing).push(id);
      return { cursorsKilled: killed, cursorsNotFound: missing, cursorsAlive: [], cursorsUnknown: [] };
    },

    count: (c) => {
      only(c.cmd, ["query", "limit", "skip", "hint", "collation", "fields"]);
      const ctx = this.context(c, c.cmd["collation"], undefined);
      let n = this.find(this.collection(c, this.name(c)), c.cmd["query"] ?? {}, ctx).length;
      n = Math.max(0, n - Number(c.cmd["skip"] ?? 0));
      const most = Math.abs(Number(c.cmd["limit"] ?? 0));
      return { n: most ? Math.min(n, most) : n };
    },
    distinct: (c) => {
      only(c.cmd, ["key", "query", "collation", "hint"]);
      const key = c.cmd["key"];
      if (typeof key !== "string") throw bad(key === undefined ? 40414 : 14, key === undefined ? "BSON field 'distinct.key' is missing but a required field" : `BSON field 'distinct.key' is the wrong type '${typeName(key)}', expected type 'string'`);
      const ctx = this.context(c, c.cmd["collation"], undefined);
      const seen = new Map<string, Val>();
      const coll = this.collection(c, this.name(c));
      const found = this.read(coll, c.cmd["query"] ?? {}, ctx, { hint: c.cmd["hint"] });
      // Where an index begins with the field the values are taken from its keys, in their order: what a document lacks is null there.
      const index = coll?.indexes.find((i) => Object.keys(i.key)[0] === key && !i.partial && !i.sparse && i.key[key] !== "hashed" && !i.spec["hidden"]);
      const keyed = index && !ctx.collated && (found.plan.kind === "index" ? found.plan.index === index : !Object.keys(found.ask.filter).length);
      for (const d of found.docs) {
        for (const v of keyed ? keysOf(index, d).flatMap((k) => (Array.isArray(k[0]) ? k[0] : [k[0]])) : distinctValues(d, key.split("."))) {
          const k = keyOf(v, ctx.collated?.key);
          if (!seen.has(k)) seen.set(k, v);
        }
      }
      const values = [...seen.values()];
      if (keyed) values.sort((x, y) => (Number(index.key[key]) < 0 ? -1 : 1) * compare(x, y));
      // The key of an empty list is nothing at all, which a program reads as null.
      return { values: values.map((v) => v ?? null) };
    },

    aggregate: (c) => {
      only(c.cmd, ["pipeline", "cursor", "explain", "allowDiskUse", "bypassDocumentValidation", "collation", "hint", "let"]);
      const stages = c.cmd["pipeline"];
      if (!Array.isArray(stages)) throw bad(stages === undefined ? 40414 : 14, stages === undefined ? "BSON field 'aggregate.pipeline' is missing but a required field" : "'pipeline' option must be specified as an array");
      if (c.cmd["explain"]) return this.explain({ ...c, cmd: { explain: c.cmd } });
      if (!isDoc(c.cmd["cursor"])) throw bad(9, "The 'cursor' option is required, except for aggregate with the explain argument");
      const whole = c.cmd["aggregate"] === 1;
      const name = whole ? "$cmd.aggregate" : this.name(c);
      const first = isDoc(stages[0]) ? Object.keys(stages[0])[0] : undefined;
      if (whole && first !== "$documents") throw bad(73, `{aggregate: 1} is not valid for '${first ?? "an empty pipeline"}'; a collection is required.`);
      if (!whole && first === "$documents") throw bad(73, "'$documents' can only be run with database or cluster-level aggregation {aggregate: 1}");
      const ctx = this.context(c, c.cmd["collation"], c.cmd["let"]);
      const run: Stage = pipeline(stages, ctx);
      const coll = whole ? undefined : this.collection(c, name);
      this.settle(ctx);
      const docs = during(`Executor error during aggregate command on namespace: ${c.db}.${name}`, () => run(whole ? [] : this.start(coll, stages, ctx, c.cmd["hint"]).docs, ctx.vars));
      const size = c.cmd["cursor"]["batchSize"];
      return this.firstBatch(`${c.db}.${name}`, docs, size === undefined ? 101 : Number(size));
    },
    explain: (c) => this.explain(c),

    insert: (c) => {
      only(c.cmd, ["documents", "ordered", "bypassDocumentValidation"]);
      const docs = list(c.cmd, "insert", "documents");
      return this.statements(c, docs, async (doc, out) => {
        const coll = this.writable(c, this.name(c));
        const full = withId(doc);
        coll.admit(full, c.cmd["bypassDocumentValidation"] === true);
        coll.insert(full);
        out["n"]++;
      });
    },

    update: (c) => {
      only(c.cmd, ["updates", "ordered", "bypassDocumentValidation", "let"]);
      // What cannot even be read as an update fails the whole command.
      for (const u of list(c.cmd, "update", "updates")) {
        for (const k of Object.keys(u)) if (!["q", "u", "c", "multi", "upsert", "collation", "arrayFilters", "hint", "sort"].includes(k)) throw bad(40415, `BSON field 'update.updates.${k}' is an unknown field.`);
        if (!isDoc(u["u"]) && !Array.isArray(u["u"])) throw bad(9, "Update argument must be either an object or an array");
        if (Array.isArray(u["u"])) checkStages(u["u"]);
      }
      return this.statements(c, list(c.cmd, "update", "updates"), async (u, out, i) => {
        const r = this.update(c, this.name(c), { ...u, let: c.cmd["let"], bypass: c.cmd["bypassDocumentValidation"] === true });
        out["n"] += r.matched + (r.upserted === undefined ? 0 : 1);
        out["nModified"] += r.modified;
        if (r.upserted !== undefined) (out["upserted"] ??= []).push({ index: i, _id: r.upserted });
      }, { nModified: 0 });
    },

    delete: (c) => {
      only(c.cmd, ["deletes", "ordered", "let"]);
      return this.statements(c, list(c.cmd, "delete", "deletes"), async (d, out) => {
        const coll = this.collection(c, this.name(c));
        const ctx = this.context(c, d["collation"], c.cmd["let"]);
        const limit = Number(d["limit"]);
        if (limit !== 0 && limit !== 1) throw bad(9, `The limit field in delete objects must be 0 or 1. Got ${show(d["limit"])}`);
        let found = this.find(coll, d["q"], ctx, d["hint"]);
        if (limit) found = found.slice(0, 1);
        coll?.free(found);
        for (const x of found) coll!.remove(x);
        out["n"] += found.length;
      });
    },

    findAndModify: (c) => this.findAndModify(c),
    findandmodify: (c) => this.findAndModify(c),

    create: (c) => {
      const { validator, validationLevel, validationAction } = c.cmd;
      only(c.cmd, ["validator", "validationLevel", "validationAction", "idIndex", "autoIndexId"], {
        capped: "capped collections", size: "capped collections", max: "capped collections", viewOn: "views", pipeline: "views", timeseries: "time series collections",
        collation: "a collation of a whole collection", clusteredIndex: "clustered collections", changeStreamPreAndPostImages: "change streams", expireAfterSeconds: "time series collections",
        encryptedFields: "encrypted fields", storageEngine: "storage engine options", indexOptionDefaults: "storage engine options",
      });
      const name = this.name(c);
      const there = this.collection(c, name);
      const options = readValidator({ validator, validationLevel, validationAction });
      if (there) {
        if (same(there.options, options)) return {};
        throw bad(48, `namespace '${c.db}.${name}' already exists, but with different options: ${show({ ...there.options, uuid: new UUID(there.uuid) })}, requested: ${show(options)}`);
      }
      this.writable(c, name).setValidator(options);
      return {};
    },
    collMod: (c) => {
      only(c.cmd, ["validator", "validationLevel", "validationAction", "index"]);
      const coll = this.collection(c, this.name(c));
      if (!coll) throw bad(26, `ns does not exist: ${c.db}.${this.name(c)}`);
      const { validator, validationLevel, validationAction, index } = c.cmd;
      if (validator !== undefined || validationLevel !== undefined || validationAction !== undefined) {
        const next: Doc = { ...coll.options, ...readValidator({ validator, validationLevel, validationAction }) };
        coll.setValidator({ ...next, validationLevel: next["validationLevel"] ?? "strict", validationAction: next["validationAction"] ?? "error" });
      }
      if (index === undefined) return {};
      const i = coll.indexes.find((x) => (index["name"] ? x.name === index["name"] : same(x.key, index["keyPattern"])));
      if (!i) throw bad(27, `cannot find index ${show(index["name"] ?? index["keyPattern"])} for ns ${coll.ns}`);
      const out: Doc = {};
      if (index["expireAfterSeconds"] !== undefined) {
        if (i.expireAfterSeconds !== undefined) out["expireAfterSeconds_old"] = i.expireAfterSeconds;
        out["expireAfterSeconds_new"] = index["expireAfterSeconds"];
        i.expireAfterSeconds = Number(index["expireAfterSeconds"]);
        i.spec["expireAfterSeconds"] = index["expireAfterSeconds"];
      }
      if (index["hidden"] !== undefined) {
        out["hidden_old"] = i.spec["hidden"] === true;
        out["hidden_new"] = index["hidden"];
        if (index["hidden"]) i.spec["hidden"] = true;
        else delete i.spec["hidden"];
      }
      return out;
    },
    drop: (c) => {
      const name = this.name(c);
      const coll = this.store.get(c.db, name);
      if (!coll) return { ns: `${c.db}.${name}` };
      this.store.dbs.get(c.db)!.delete(name);
      return { nIndexesWas: coll.indexes.length, ns: coll.ns };
    },
    dropDatabase: (c) => {
      const had = this.store.dbs.delete(c.db);
      return had ? { dropped: c.db } : {};
    },
    renameCollection: (c) => {
      const [fromDb, from] = split(String(c.cmd["renameCollection"]));
      const [toDb, to] = split(String(c.cmd["to"]));
      if (fromDb !== toDb) throw notHere("renaming a collection into another database");
      const coll = this.store.get(fromDb, from);
      if (!coll) throw bad(26, `Source collection ${fromDb}.${from} does not exist`);
      if (from === to) throw bad(20, "Can't rename a collection to itself");
      if (this.store.get(toDb, to) && !c.cmd["dropTarget"]) throw bad(48, "target namespace exists");
      const all = this.store.dbs.get(fromDb)!;
      all.delete(from);
      coll.name = to;
      all.set(to, coll);
      return {};
    },
    listDatabases: (c) => {
      const all = [...this.store.dbs].filter(([, m]) => m.size).map(([name]) => ({ name, sizeOnDisk: 8192, empty: false })).sort((a, b) => (a.name < b.name ? -1 : 1));
      const m = c.cmd["filter"] ? parse(c.cmd["filter"]) : () => true;
      const kept = all.filter((d) => m(d));
      return c.cmd["nameOnly"] ? { databases: kept.map(({ name }) => ({ name })) } : { databases: kept, totalSize: 8192 * kept.length, totalSizeMb: 0 };
    },
    listCollections: (c) => {
      const m = c.cmd["filter"] ? parse(c.cmd["filter"]) : () => true;
      const all = [...(this.store.dbs.get(c.db)?.values() ?? [])].map((x): Doc => ({
        name: x.name, type: "collection", options: x.options, info: { readOnly: false }, idIndex: { v: 2, key: { _id: 1 }, name: "_id_" },
      }));
      const kept = all.filter((d) => m(d)).map((d) => (c.cmd["nameOnly"] ? { name: d["name"], type: d["type"] } : d));
      return this.firstBatch(`${c.db}.$cmd.listCollections`, kept, Number(c.cmd["cursor"]?.["batchSize"] ?? Infinity));
    },

    createIndexes: (c) => {
      only(c.cmd, ["indexes", "commitQuorum", "ignoreUnknownIndexOptions"]);
      const name = this.name(c);
      const specs = list(c.cmd, "createIndexes", "indexes").map(readIndex);
      if (!specs.length) throw bad(2, "Must specify at least one index to create");
      const existed = this.collection(c, name) !== undefined;
      const coll = this.writable(c, name);
      const before = coll.indexes.length;
      for (const s of specs) {
        const clash = coll.indexes.find((i) => i.name === s["name"]);
        const twin = coll.indexes.find((i) => same(i.key, s["key"]) && Object.keys(i.key).join() === Object.keys(s["key"]).join() && same(i.partial ?? {}, s["partialFilterExpression"] ?? {}) && same(i.spec["collation"] ?? {}, s["collation"] ?? {}));
        const alike = (i: Index): boolean => same(i.key, s["key"]) && (i.unique || i.name === "_id_") === (s["unique"] === true || i.name === "_id_") && i.sparse === (s["sparse"] === true) && i.expireAfterSeconds === (s["expireAfterSeconds"] === undefined ? undefined : Number(s["expireAfterSeconds"])) && same(i.spec["collation"] ?? {}, s["collation"] ?? {}) && same(i.partial ?? {}, s["partialFilterExpression"] ?? {});
        if (clash) {
          if (alike(clash)) continue;
          throw bad(86, `An existing index has the same name as the requested index. When index names are not specified, they are auto generated and can cause conflicts. Please refer to our documentation. Requested index: ${show(asked(s))}, existing index: ${show(clash.spec)}`);
        }
        if (twin) {
          if (alike(twin)) throw bad(85, `Index already exists with a different name: ${twin.name}`);
          throw bad(85, `An equivalent index already exists with a different name and options. Requested index: ${show(asked(s))}, existing index: ${show(twin.spec)}`);
        }
        coll.addIndex(makeIndex(s));
      }
      const after = coll.indexes.length;
      return { numIndexesBefore: before, numIndexesAfter: after, createdCollectionAutomatically: !existed, ...(after === before ? { note: "all indexes already exist" } : {}) };
    },
    listIndexes: (c) => {
      const coll = this.collection(c, this.name(c));
      if (!coll) throw bad(26, `ns does not exist: ${c.db}.${this.name(c)}`);
      return this.firstBatch(coll.ns, coll.indexes.map((i) => i.spec), Number(c.cmd["cursor"]?.["batchSize"] ?? Infinity));
    },
    dropIndexes: (c) => {
      const coll = this.collection(c, this.name(c));
      if (!coll) throw bad(26, `ns not found ${c.db}.${this.name(c)}`);
      const was = coll.indexes.length;
      const which = c.cmd["index"];
      if (which === "*") {
        coll.indexes = coll.indexes.slice(0, 1);
        return { nIndexesWas: was, msg: "non-_id indexes dropped for collection" };
      }
      for (const w of Array.isArray(which) ? which : [which]) {
        const i = coll.indexes.find((x) => (typeof w === "string" ? x.name === w : same(x.key, w)));
        // To drop what is not there is no error any more (MongoDB 8.3).
        if (!i) continue;
        if (i.name === "_id_") throw bad(72, "cannot drop _id index");
        coll.indexes = coll.indexes.filter((x) => x !== i);
      }
      return { nIndexesWas: was };
    },

    commitTransaction: (c) => {
      this.sessions.commit(c.txn);
      return {};
    },
    abortTransaction: (c) => {
      if (c.txn) this.sessions.abort(c.txn);
      return {};
    },
  };

  private hello(): Doc {
    const at = this.options.address;
    return {
      helloOk: true, isWritablePrimary: true, secondary: false, setName: "rs0", setVersion: 1, hosts: [at], primary: at, me: at,
      maxBsonObjectSize: 16777216, maxMessageSizeBytes: 48000000, maxWriteBatchSize: 100000, localTime: new Date(), logicalSessionTimeoutMinutes: 30,
      connectionId: 1, minWireVersion: 0, maxWireVersion: 29, readOnly: false,
    };
  }

  /** Runs each statement of a write; a failed one is told beside the others, and ends an ordered write. */
  private async statements(c: Call, all: Doc[], one: (d: Doc, out: Doc, i: number) => Promise<void>, start: Doc = {}): Promise<Doc> {
    if (!all.length) throw bad(16, "Write batch sizes must be between 1 and 100000. Got 0 operations.");
    const out: Doc = { n: 0, ...start };
    const errors: Doc[] = [];
    for (const [i, d] of all.entries()) {
      for (;;) {
        try {
          await one(d, out, i);
        } catch (e) {
          if (e instanceof Blocked) {
            await e.txn.done;
            continue;
          }
          if (!(e instanceof MongoError)) throw e;
          if (e.code === 112 || (c.txn && e.code !== 11000 && e.code !== 121)) throw e;
          errors.push({ index: i, code: e.code, errmsg: e.message, ...e.extra });
        }
        break;
      }
      if (errors.length && (c.cmd["ordered"] !== false || c.txn)) break;
    }
    if (errors.length) {
      out["writeErrors"] = errors;
      if (c.txn) this.sessions.abort(c.txn);
    }
    return out;
  }

  private updater(u: Val, ctx: Context, spec: Doc): Update {
    if (Array.isArray(u)) {
      if (spec["arrayFilters"] !== undefined) throw bad(9, "arrayFilters may not be specified for pipeline-style updates");
      const vars = own(spec, "c");
      let inner = ctx;
      let bound = ctx.vars;
      if (isDoc(vars)) {
        for (const k of Object.keys(vars)) bound = bind({ root: {}, vars: bound }, k, vars[k]).vars;
        inner = { ...ctx, scope: { ...ctx.scope, names: new Set([...ctx.scope.names, ...Object.keys(vars)]) } };
      }
      for (const s of u) {
        const k = isDoc(s) ? Object.keys(s)[0] : undefined;
        if (k?.startsWith("$") && !["$addFields", "$set", "$project", "$unset", "$replaceRoot", "$replaceWith"].includes(k)) {
          pipeline([s], inner);
          throw bad(72, `${k} is not allowed to be used within an update`);
        }
      }
      const run = pipeline(u, inner);
      return (doc, seen) => {
        const next = run([doc], bound)[0]!;
        if (Object.keys(next).length && !unchanged(doc, next)) seen.forced = true;
        return own(next, "_id") === undefined && doc["_id"] !== undefined ? { _id: doc["_id"], ...next } : next;
      };
    }
    if (!isDoc(u)) throw bad(9, "Update argument must be either an object or an array");
    const first = Object.keys(u)[0];
    if (first?.startsWith("$")) {
      return parseUpdate(u, { ...matchOptions(ctx, () => ctx.vars), arrayFilters: spec["arrayFilters"] });
    }
    if (spec["multi"]) throw bad(9, "multi update is not supported for replacement-style update");
    if (spec["arrayFilters"] !== undefined) throw bad(9, "arrayFilters may not be specified for replacement-style updates");
    const dollar = Object.keys(u).find((k) => k.startsWith("$"));
    return (doc, seen) => {
      // The server compares what it is given with the document: one that does not name the _id counts as a change.
      if (Object.keys(u).length && !unchanged(doc, u)) seen.forced = true;
      if (dollar) throw bad(52, `The dollar ($) prefixed field '${dollar}' in '${dollar}' is not allowed in the context of an update's replacement document. Consider using an aggregation pipeline with $replaceWith.`);
      const id = own(u, "_id") ?? own(doc, "_id");
      const out: Doc = id === undefined ? {} : { _id: id };
      for (const k of Object.keys(u)) if (k !== "_id") put(out, k, u[k]);
      return out;
    };
  }

  private update(c: Call, name: string, spec: Doc): { matched: number; modified: number; upserted?: Val; before?: Doc; after?: Doc } {
    const ctx = this.context(c, spec["collation"], spec["let"]);
    const change = this.updater(spec["u"], ctx, spec);
    const m = this.filter(spec["q"], ctx);
    if (spec["sort"] !== undefined && spec["multi"]) throw bad(9, "Cannot specify sort with multi=true");
    this.settle(ctx);
    let coll = this.collection(c, name);
    let found = this.read(coll, spec["q"], ctx, { hint: spec["hint"], sort: spec["sort"] !== undefined && Object.keys(spec["sort"]).length ? readSort(spec["sort"]) : undefined }).docs;
    if (!spec["multi"]) found = found.slice(0, 1);
    return during(`Plan executor error during ${c.cmd["update"] !== undefined && c.cmd["updates"] ? "update" : "findAndModify"}`, () => {
      if (!found.length) {
        if (!spec["upsert"]) return { matched: 0, modified: 0 };
        const operators = Array.isArray(spec["u"]) || Object.keys(spec["u"])[0]?.startsWith("$") === true;
        const start = operators ? fromFilter(spec["q"]) : idOnly(fromFilter(spec["q"]));
        let made = finish(() => change(start, {}, true), start);
        if (start["_id"] !== undefined && !same(own(made, "_id"), start["_id"])) throw immutable(start["_id"], made["_id"], operators);
        made = withId(made);
        coll = this.writable(c, name);
        coll.admit(made, spec["bypass"]);
        coll.insert(made);
        return { matched: 0, modified: 0, upserted: made["_id"], after: made };
      }
      coll!.free(found);
      let modified = 0;
      let before: Doc | undefined;
      let after: Doc | undefined;
      for (const d of found) {
        const seen: Seen = {};
        m(d, seen);
        let next = finish(() => change(d, seen, false), d);
        if (!same(own(next, "_id"), d["_id"]) || typeName(own(next, "_id")) !== typeName(d["_id"])) {
          throw immutable(d["_id"], own(next, "_id"), !Array.isArray(spec["u"]) && Object.keys(spec["u"])[0]?.startsWith("$") === true);
        }
        next = withId(next);
        before = d;
        after = next;
        if (!seen.forced && unchanged(d, next)) continue;
        coll!.admit(next, spec["bypass"], d);
        coll!.replace(d, next);
        modified++;
      }
      return { matched: found.length, modified, ...(before ? { before } : {}), ...(after ? { after } : {}) };
    });
  }

  private async findAndModify(c: Call): Promise<Doc> {
    only(c.cmd, ["query", "sort", "remove", "update", "new", "fields", "upsert", "bypassDocumentValidation", "collation", "arrayFilters", "hint", "let"]);
    const { query = {}, sort, remove, update, fields, upsert } = c.cmd;
    const name = this.name(c);
    if (remove && update !== undefined) throw bad(9, "Cannot specify both an update and remove=true");
    if (remove && c.cmd["new"]) throw bad(9, "Cannot specify both new=true and remove=true; 'remove' always returns the deleted document");
    if (remove && upsert) throw bad(9, "Cannot specify both upsert=true and remove=true ");
    if (!remove && update === undefined) throw bad(9, "Either an update or remove=true must be specified");
    const ctx = this.context(c, c.cmd["collation"], c.cmd["let"]);
    const options = { scope: ctx.scope, find: { match: matchOptions(ctx, () => ctx.vars) } };
    const project = fields && Object.keys(fields).length ? parseProjection(fields, options) : undefined;
    const m = this.filter(query, ctx);
    const show1 = (d: Doc | undefined): Doc | null => {
      if (!d) return null;
      const seen: Seen = {};
      m(d, seen);
      return project ? project(d, seen, { root: d, vars: ctx.vars }) : d;
    };
    for (;;) {
      try {
        if (remove) {
          const coll = this.collection(c, name);
          const d = this.read(coll, query, ctx, { hint: c.cmd["hint"], sort: sort && Object.keys(sort).length ? readSort(sort) : undefined }).docs[0];
          if (d) {
            coll!.free([d]);
            coll!.remove(d);
          }
          return { lastErrorObject: { n: d ? 1 : 0 }, value: show1(d) };
        }
        const r = this.update(c, name, {
          q: query, u: update, upsert: upsert === true, collation: c.cmd["collation"], arrayFilters: c.cmd["arrayFilters"], hint: c.cmd["hint"],
          let: c.cmd["let"], bypass: c.cmd["bypassDocumentValidation"] === true, ...(sort ? { sort } : {}),
        });
        const last: Doc = { n: r.matched || r.upserted !== undefined ? 1 : 0, updatedExisting: r.matched > 0 };
        if (r.upserted !== undefined) last["upserted"] = r.upserted;
        return { lastErrorObject: last, value: show1(c.cmd["new"] ? r.after : r.before) };
      } catch (e) {
        if (!(e instanceof Blocked)) throw e;
        await e.txn.done;
      }
    }
  }

  /** What a command would do, and which index it would use. `executionStats` says how much it would look at. */
  private explain(c: Call): Doc {
    const cmd = c.cmd["explain"];
    if (!isDoc(cmd)) throw bad(14, "BSON field 'explain' is the wrong type, expected type 'object'");
    const verbosity = c.cmd["verbosity"] ?? "allPlansExecution";
    if (!["queryPlanner", "executionStats", "allPlansExecution"].includes(verbosity)) throw bad(9, "verbosity string must be one of {'queryPlanner', 'executionStats', 'allPlansExecution'}");
    const kind = Object.keys(cmd)[0]!;
    const inner: Call = { ...c, cmd: { ...cmd, $db: c.db } };
    const name = this.name(inner);
    const coll = this.collection(inner, name) ?? new Collection(c.db, name);
    const statement = kind === "update" ? cmd["updates"]?.[0] : kind === "delete" ? cmd["deletes"]?.[0] : undefined;
    const ctx = this.context(inner, statement?.["collation"] ?? cmd["collation"], cmd["let"]);
    let stages: Doc[] = [];
    let found: Ordered & { ask: Ask };
    let shape: { skip: number; limit: number; projection?: Doc } = { skip: 0, limit: 0 };
    switch (kind) {
      case "find": {
        const { sort } = cmd;
        const by = sort && Object.keys(sort).length ? natural(sort) ?? readSort(sort) : undefined;
        found = this.read(coll, cmd["filter"] ?? {}, ctx, { hint: cmd["hint"], ...(typeof by === "string" ? { natural: by } : { sort: by }) });
        shape = { skip: Number(cmd["skip"] ?? 0), limit: Number(cmd["limit"] ?? 0), projection: cmd["projection"] };
        break;
      }
      case "aggregate": {
        pipeline(cmd["pipeline"], ctx);
        const s = this.start(coll, cmd["pipeline"], ctx, cmd["hint"]);
        found = s;
        stages = counted(joined(cmd["pipeline"])).slice(s.taken);
        break;
      }
      case "count": case "distinct":
        found = this.read(coll, cmd["query"] ?? {}, ctx, { hint: cmd["hint"] });
        break;
      case "findAndModify": case "findandmodify":
        found = this.read(coll, cmd["query"] ?? {}, ctx, { hint: cmd["hint"], sort: cmd["sort"] ? readSort(cmd["sort"]) : undefined });
        break;
      case "update": case "delete":
        if (!statement) throw bad(9, `explained ${kind} must have exactly one statement`);
        found = this.read(coll, statement["q"], ctx, { hint: statement["hint"] });
        break;
      default:
        throw notHere(`explain of ${kind}`);
    }
    // The first stages of a pipeline the server joins to the reading of the collection, by the names it gives them.
    const told: Told = { plan: found.plan, coll, ask: found.ask, found: found.docs.length, skip: shape.skip, limit: shape.limit };
    if (kind === "count") told.count = "command";
    if (kind === "distinct") told.distinct = String(cmd["key"]);
    if (shape.projection && Object.keys(shape.projection).length) {
      const n = needsOf("$project", shape.projection);
      Object.assign(told, { projection: { stage: n.stage }, needs: n.needs });
    }
    // A group, or a join by two fields, makes it a plan of the newer kind, which takes in some of the stages after it too.
    const on: ((top: Doc) => Doc)[] = [];
    let [joinKeys, joinDocs] = [0, 0];
    const whole = kind === "aggregate" ? counted(joined(cmd["pipeline"])) : [];
    const run = (upTo: number): Doc[] => pipeline(whole.slice(0, upTo), ctx)([...coll.docs.values()], ctx.vars);
    const all = stages.length;
    const next = (): [string, Val] => Object.entries(stages[0] ?? {})[0] ?? ["", undefined];
    if (stages.length) {
      if (next()[0] === "$skip") {
        told.skip = Number(next()[1]);
        stages = stages.slice(1);
      }
      if (next()[0] === "$limit") {
        told.limit = Number(next()[1]);
        stages = stages.slice(1);
      }
      if (next()[0] === "$unset") stages = [{ $project: Object.fromEntries([next()[1]].flat().map((f) => [f, 0])) }, ...stages.slice(1)];
      const [op, spec] = next();
      if (op === "$project" || op === "$group") {
        const n = needsOf(op, spec);
        told.needs = n.needs;
        if (op === "$project") {
          told.projection = { stage: n.stage };
          stages = stages.slice(1);
        } else if (n.needs?.length === 0 && !told.skip && !told.limit) told.count = "group";
        else if (n.needs && (told.limit || !plainGroup(spec))) told.projection = { stage: "PROJECTION_SIMPLE" };
      }
      if (op === "$unwind" && isDoc(stages[1]?.["$group"])) {
        const { needs } = needsOf("$group", stages[1]["$group"]);
        const path: string = (typeof spec === "string" ? spec : String(spec["path"])).slice(1);
        if (needs) Object.assign(told, { needs: [...new Set([...needs, path])], projection: { stage: "PROJECTION_SIMPLE" } });
      }
      const joins = stages.slice(0, stages.findIndex((s) => !("$lookup" in s)) + 1 || stages.length + 1).filter((s) => "$lookup" in s).map((s) => s["$lookup"]);
      const after = Object.entries(stages[joins.length] ?? {})[0];
      if (joins.length && joins.every(byFields) && after && ["$project", "$group", "$replaceWith"].includes(after[0])) {
        const needs = needsOf(after[0] === "$project" ? "$project" : "$group", after[1]).needs;
        const root = (f: string): string => f.split(".")[0]!;
        if (needs) {
          told.needs = [...new Set([...needs, ...joins.map((j) => j["localField"])])].filter((f) => !joins.some((j) => root(j["as"]) === root(f)));
          told.projection = { stage: "PROJECTION_SIMPLE" };
        }
      }
      while (stages.length) {
        const [name, arg] = next();
        const unwound = stages[1]?.["$unwind"];
        if (name === "$group" && plainGroup(arg)) on.push((inputStage) => ({ stage: "GROUP", inputStage }));
        else if (name === "$lookup" && byFields(arg) && (unwound === undefined || (unwound?.path ?? unwound) !== `$${arg["as"]}`)) {
          const from = this.collection(inner, String(arg["from"]));
          const join = joinPlan(from, arg, verbosity === "queryPlanner" ? [] : run(whole.length - stages.length));
          joinKeys += join.keys;
          joinDocs += join.docs;
          on.push((inputStage) => ({ stage: "EQ_LOOKUP", foreignCollection: `${c.db}.${arg["from"]}`, localField: arg["localField"], foreignField: arg["foreignField"], asField: arg["as"], strategy: join.strategy, inputStages: [inputStage, join.other] }));
        } else if (!on.length) break;
        else if (name === "$match") on.push((inputStage) => ({ stage: "MATCH", inputStage }));
        else if (["$project", "$set", "$addFields", "$unset"].includes(name) && plain(arg)) on.push((inputStage) => ({ stage: "PROJECTION_DEFAULT", inputStage }));
        else if ((name === "$replaceWith" || name === "$replaceRoot") && plain(arg)) on.push((inputStage) => ({ stage: "REPLACE_ROOT", inputStage }));
        else break;
        stages = stages.slice(1);
      }
    }
    const seen = explainRead(told);
    let top = seen.winningPlan;
    for (const j of on) top = j(top);
    if (kind === "update" || kind.toLowerCase() === "findandmodify") top = { stage: cmd["remove"] ? "DELETE" : "UPDATE", inputStage: top };
    if (kind === "delete") top = { stage: "DELETE", inputStage: top };
    const queryPlanner = { namespace: `${c.db}.${name}`, parsedQuery: found.ask.filter, winningPlan: on.length ? { queryPlan: top } : top, rejectedPlans: [] };
    let executionStats: Doc | undefined;
    if (verbosity !== "queryPlanner") {
      let n = Math.max(0, found.docs.length - told.skip);
      if (told.limit) n = Math.min(n, told.limit);
      if (on.length || (all && !stages.length)) n = run(whole.length - stages.length).length;
      if (kind === "distinct" && top["stage"] === "PROJECTION_COVERED") n = new Set(found.docs.map((d) => keyOf(distinctValues(d, String(cmd["key"]).split("."))[0] ?? null))).size;
      if (kind === "count") n = 0;
      executionStats = { executionSuccess: true, nReturned: n, executionTimeMillis: 0, totalKeysExamined: seen.keys + joinKeys, totalDocsExamined: seen.docs + joinDocs, executionStages: top };
    }
    const out = { queryPlanner, ...(executionStats ? { executionStats } : {}) };
    // What is left of the pipeline follows as it was given; a join also says what it would look at.
    const rest = stages.flatMap((x, i): Doc[] => {
      const spec = own(x, "$lookup");
      // A sort takes in the limit after it, and a join the taking apart of what it joined.
      const before = stages[i - 1] ?? {};
      if ("$limit" in x && "$sort" in before) return [];
      if ("$unwind" in x && isDoc(before["$lookup"]) && (x["$unwind"]?.path ?? x["$unwind"]) === `$${before["$lookup"]["as"]}`) return [];
      if (!spec || !executionStats) return [x];
      const stats = lookupStats(this.collection(inner, String(spec["from"])), spec, run(whole.length - stages.length + i));
      return [stats ? { ...x, nReturned: run(whole.length - stages.length + i + 1).length, ...stats } : x];
    });
    return { explainVersion: on.length ? "2" : "1", ...(rest.length ? { stages: [{ $cursor: out }, ...rest] } : out), command: cmd, serverInfo: { version: "parikshaa-mongo-lite" } };
  }

  /** Takes away the documents whose time is over (TTL indexes). */
  expire(now = this.now()): number {
    let gone = 0;
    for (const db of this.store.dbs.values()) {
      for (const coll of db.values()) {
        for (const i of coll.indexes) {
          if (i.expireAfterSeconds === undefined) continue;
          const field = Object.keys(i.key)[0]!;
          for (const d of coll.docs.values()) {
            const dates = distinctValues(d, field.split(".")).filter((v): v is Date => v instanceof Date);
            if (!dates.length || (i.covers && !i.covers(d))) continue;
            if (Math.min(...dates.map((x) => x.getTime())) + i.expireAfterSeconds * 1000 > now.getTime()) continue;
            try {
              coll.free([d]);
            } catch {
              continue;
            }
            coll.remove(d);
            gone++;
          }
        }
      }
    }
    return gone;
  }
}

/** `$count` as the server writes it. */
const counted = (stages: Doc[]): Doc[] => stages.flatMap((s) => ("$count" in s ? [{ $group: { _id: null, [s["$count"]]: { $sum: 1 } } }, { $project: { _id: 0 } }] : [s]));

/** A join by a field of each side and nothing more. */
const byFields = (spec: Val): boolean => isDoc(spec) && typeof spec["localField"] === "string" && typeof spec["foreignField"] === "string" && spec["pipeline"] === undefined && spec["let"] === undefined;

const NOT_HERE: Record<string, string> = {
  mapReduce: "mapReduce", createUser: "users", updateUser: "users", createSearchIndexes: "Atlas Search", listSearchIndexes: "Atlas Search", collStats: "collStats",
  dbStats: "dbStats", serverStatus: "serverStatus", validate: "validate", currentOp: "currentOp", bulkWrite: "a bulk write over several collections (client.bulkWrite)",
  profile: "the profiler", compact: "compact", geoSearch: "location queries", replSetGetStatus: "replica set commands", shardCollection: "sharding", enableSharding: "sharding",
};

function failure(e: unknown): Doc {
  if (e instanceof MongoError) return { ok: 0, errmsg: e.message, code: e.code, codeName: e.codeName, ...e.extra };
  if (e instanceof Blocked) return { ok: 0, errmsg: "Write conflict", code: 112, codeName: "WriteConflict" };
  // A fault of this server, never dressed as an answer.
  return { ok: 0, errmsg: `Parikshaa's practice database failed on this: ${(e as Error).message}`, code: 1, codeName: "InternalError" };
}

/** An error met while documents are gone through says so, as the server's does. */
function during<T>(where: string, f: () => T): T {
  try {
    return f();
  } catch (e) {
    if (!(e instanceof MongoError) || e.code === 238 || e.code === 112 || e.code === 51183 || e.message.startsWith("error enumerating plans")) throw e;
    throw new MongoError(e.code, `${where} :: caused by :: ${e.message}`, e.extra);
  }
}

const finish = <T>(f: () => T, doc: Doc): T => {
  try {
    return f();
  } catch (e) {
    if (e instanceof NeedsId) throw e.finish(doc["_id"]);
    throw e;
  }
};

const idOnly = (d: Doc): Doc => (own(d, "_id") === undefined ? {} : { _id: d["_id"] });

function immutable(_was: Val, now: Val, byOperator: boolean): MongoError {
  if (byOperator) return bad(66, "Performing an update on the path '_id' would modify the immutable field '_id'");
  return bad(66, `After applying the update, the (immutable) field '_id' was found to have been altered to _id: ${show(now)}`);
}

function list(cmd: Doc, name: string, field: string): Doc[] {
  const v = cmd[field];
  if (v === undefined) throw bad(40414, `BSON field '${name}.${field}' is missing but a required field`);
  if (!Array.isArray(v)) throw bad(14, `BSON field '${name}.${field}' is the wrong type '${typeName(v)}', expected type 'array'`);
  return v;
}

function cut(docs: Doc[], size: number): Doc[] {
  return size >= docs.length ? docs : docs.slice(0, size);
}

const split = (ns: string): [string, string] => {
  const i = ns.indexOf(".");
  return [ns.slice(0, i), ns.slice(i + 1)];
};

function natural(sort: Doc): "forward" | "backward" | undefined {
  if (!("$natural" in sort)) return undefined;
  return isNumber(sort["$natural"]) && Number(sort["$natural"]) < 0 ? "backward" : "forward";
}

/** The values `distinct` takes from a document: a list gives its elements. */
function distinctValues(d: Val, path: string[], i = 0): Val[] {
  let v = d;
  for (; i < path.length; i++) {
    if (Array.isArray(v)) {
      const next = path[i]!;
      const byIndex = /^\d+$/.test(next) && Number(next) < v.length ? distinctValues(v[Number(next)], path, i + 1) : [];
      return [...byIndex, ...v.flatMap((x) => (isDoc(x) ? distinctValues(x, path, i) : []))];
    }
    v = isDoc(v) ? own(v, path[i]!) : undefined;
  }
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function readValidator(v: { validator?: Val; validationLevel?: Val; validationAction?: Val }): Doc {
  const out: Doc = {};
  if (v.validator !== undefined) {
    if (!isDoc(v.validator)) throw bad(14, `BSON field 'create.validator' is the wrong type '${typeName(v.validator)}', expected type 'object'`);
    out["validator"] = v.validator;
  }
  for (const [k, ok] of [["validationLevel", ["off", "strict", "moderate"]], ["validationAction", ["error", "warn", "errorAndLog"]]] as const) {
    if (v[k] === undefined) continue;
    if (!(ok as readonly string[]).includes(v[k])) throw bad(2, `Enumeration value '${v[k]}' for field 'create.${k}' is not a valid value.`);
    out[k] = v[k];
  }
  return out;
}

const INDEX_OPTIONS = ["key", "name", "unique", "sparse", "partialFilterExpression", "expireAfterSeconds", "hidden", "collation", "v", "background", "ns"];
/** An index as an error shows it: the options first, then the key and the name. */
function asked(s: Doc): Doc {
  const { v, key, name, ...rest } = s;
  return { v, ...rest, key, name };
}

function readIndex(s: Doc): Doc {
  if (!isDoc(s)) throw bad(14, "BSON field 'createIndexes.indexes.0' is the wrong type");
  const key = s["key"];
  const wrong = (code: number, why: string, spec: Doc = s): MongoError => bad(code, `Error in specification ${show(spec)} :: caused by :: ${why}`);
  if (key === undefined) throw bad(9, "Error in specification: The 'key' field is a required property of an index specification");
  if (!isDoc(key)) throw bad(14, `The field 'key' must be an object, but got ${typeName(key)}`);
  if (!Object.keys(key).length) throw wrong(67, "Index keys cannot be empty.");
  for (const k of Object.keys(s)) {
    if (["weights", "default_language", "language_override", "textIndexVersion"].includes(k)) throw notHere("text indexes");
    if (["2dsphereIndexVersion", "bits", "min", "max"].includes(k)) throw notHere("location indexes");
    if (k === "wildcardProjection") throw notHere("wildcard indexes ($**)");
    if (!INDEX_OPTIONS.includes(k)) throw bad(197, `The field '${k}' is not valid for an index specification. Specification: ${show(s)}`);
  }
  for (const f of Object.keys(key)) {
    const v = key[f];
    if (isNumber(v)) {
      if (Number(v) === 0) throw wrong(67, "Values in the index key pattern cannot be 0.");
    } else if (typeof v !== "string") throw wrong(67, `Values in v:2 index key pattern cannot be of type ${typeName(v)}. Only numbers > 0, numbers < 0, and strings are allowed.`);
    else if (v === "") throw wrong(67, "Values in the index key pattern cannot be empty strings");
    else if (!["text", "2d", "2dsphere", "hashed"].includes(v)) throw wrong(67, `Unknown index plugin '${v}'`);
    if (f === "") throw wrong(67, "Index keys cannot be an empty field.");
  }
  const ttl = s["expireAfterSeconds"];
  if (ttl !== undefined) {
    const why = !isNumber(ttl) ? `TTL index 'expireAfterSeconds' option must be numeric, but received a type of '${typeName(ttl)}` : Number(ttl) < 0 ? "TTL index 'expireAfterSeconds' option cannot be less than 0" : undefined;
    if (why) throw bad(67, `. Index spec: ${show(s)} :: caused by :: ${why}`);
    if (Object.keys(key).length > 1) throw bad(67, `TTL indexes are single-field indexes, compound indexes do not support TTL. Index spec: ${show(s)}`);
  }
  const partial = s["partialFilterExpression"];
  if (partial !== undefined && !isDoc(partial)) throw wrong(14, `The field 'partialFilterExpression' must be an object, but got ${typeName(partial)}`);
  const full = { ...s, v: 2 };
  if (s["sparse"] && partial) throw wrong(67, 'cannot mix "partialFilterExpression" and "sparse" options', full);
  if (partial !== undefined) {
    const why = checkPartial(partial);
    if (why) throw wrong(67, why, full);
  }
  const out: Doc = { v: 2, key, name: s["name"] ?? indexName(key) };
  for (const k of Object.keys(s)) if (!["key", "name", "v", "ns", "background"].includes(k) && s[k] !== false) out[k] = s[k];
  if (s["collation"] !== undefined) {
    const full = fullCollation(s["collation"]);
    if (full) out["collation"] = full;
    else delete out["collation"];
  }
  if (Object.keys(key).join() === "_id" && Number(key["_id"]) === 1) {
    for (const k of ["unique", "sparse", "partialFilterExpression", "expireAfterSeconds"]) if (s[k] !== undefined) throw bad(197, `The field '${k}' is not valid for an _id index specification. Specification: ${show(full)}`);
    out["name"] = "_id_";
  }
  return out;
}

/** Why a partial index cannot have this filter, if it cannot. */
function checkPartial(p: Doc): string | undefined {
  parse(p);
  const visit = (d: Doc): string | undefined => {
    for (const k of Object.keys(d)) {
      if (k === "$and" || k === "$or") {
        for (const x of d[k]) {
          const why = visit(x);
          if (why) return why;
        }
      } else if (k.startsWith("$")) return `Expression not supported in partial index: ${k}`;
      else if (isDoc(d[k])) {
        for (const o of Object.keys(d[k])) {
          if (o === "$ne") return `Expression not supported in partial index: $not\n    ${k} $eq ${show(d[k][o])}\n`;
          if (o === "$exists" && !d[k][o]) return `Expression not supported in partial index: $not\n    ${k} exists\n`;
          if (o.startsWith("$") && !["$eq", "$gt", "$gte", "$lt", "$lte", "$type", "$exists", "$in"].includes(o)) return `Expression not supported in partial index: ${k} ${o} ${show(d[k][o])}`;
        }
      }
    }
    return undefined;
  };
  return visit(p);
}
