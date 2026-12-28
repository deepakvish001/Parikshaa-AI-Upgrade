import { MongoError } from "./errors.js";
import type { Collection, Store } from "./store.js";
import type { Doc } from "./values.js";

// Transactions of one server: each works on its own picture of the database, taken when it began, and its writes reach the
// others all at once when it commits. Two that write one document do not wait: the second fails, and the driver tries it again.

/** A write outside a transaction that must wait: a transaction holds the document. */
export class Blocked extends Error {
  constructor(readonly txn: Transaction) {
    super("a transaction holds this document");
  }
}

export const conflict = (): MongoError =>
  new MongoError(112, "Caused by :: Write conflict during plan execution and yielding is disabled. :: Please retry your operation or multi-document transaction.", { errorLabels: ["TransientTransactionError"] });

export class Transaction {
  private readonly was = new Map<string, Collection>();
  private readonly forks = new Map<string, Collection>();
  readonly done: Promise<void>;
  private end!: () => void;
  constructor(private readonly store: Store) {
    this.done = new Promise((r) => (this.end = r));
    for (const [db, all] of store.dbs) for (const [name, c] of all) this.was.set(`${db}.${name}`, c.fork());
  }
  get(db: string, name: string): Collection | undefined {
    const ns = `${db}.${name}`;
    const fork = this.forks.get(ns);
    if (fork) return fork;
    const picture = this.was.get(ns);
    if (!picture) return undefined;
    return this.open(ns, db, name, picture);
  }
  make(db: string, name: string): Collection {
    const have = this.get(db, name);
    if (have) return have;
    const live = this.store.make(db, name);
    return this.open(`${db}.${name}`, db, name, live);
  }
  private open(ns: string, db: string, name: string, picture: Collection): Collection {
    const fork = picture.fork();
    const live = (): Collection | undefined => this.store.get(db, name);
    fork.guard = (id) => {
      const now = live();
      const holder = now?.locks.get(id);
      if ((holder && holder !== this) || now?.docs.get(id) !== picture.docs.get(id)) throw conflict();
      now?.locks.set(id, this);
      fork.touched.add(id);
    };
    this.forks.set(ns, fork);
    return fork;
  }
  commit(): void {
    try {
      const undo: (() => void)[] = [];
      try {
        for (const fork of this.forks.values()) {
          if (!fork.touched.size) continue;
          const live = this.store.make(fork.db, fork.name);
          // First what goes, then what comes, so that a unique value may move from one document to another.
          for (const id of fork.touched) {
            const before = live.docs.get(id);
            const after = fork.docs.get(id);
            if (before && before !== after) {
              live.locks.delete(id);
              live.remove(before);
              undo.push(() => live.insert(before));
            }
          }
          for (const id of fork.touched) {
            const after = fork.docs.get(id);
            if (after && !live.docs.has(id)) {
              live.locks.delete(id);
              live.insert(after);
              undo.push(() => live.remove(after));
            }
          }
        }
      } catch (e) {
        for (const u of undo.reverse()) u();
        if (e instanceof MongoError && e.code === 11000) throw conflict();
        throw e;
      }
    } finally {
      this.release();
    }
  }
  release(): void {
    for (const fork of this.forks.values()) {
      const live = this.store.get(fork.db, fork.name);
      for (const id of fork.touched) if (live?.locks.get(id) === this) live.locks.delete(id);
    }
    this.end();
  }
}

type Known = { number: string; txn: Transaction | undefined; state: "open" | "committed" | "aborted" };

export class Sessions {
  private readonly known = new Map<string, Known>();
  constructor(private readonly store: Store) {}

  /** The transaction a command belongs to, begun if it says so. */
  of(cmd: Doc, name: string): Transaction | undefined {
    if (cmd["autocommit"] !== false) return undefined;
    const id = String(cmd["lsid"]?.["id"]?.toString("hex"));
    const number = String(cmd["txnNumber"]);
    const had = this.known.get(id);
    if (cmd["startTransaction"] === true) {
      if (had?.state === "open" && had.txn) this.abort(had.txn);
      const txn = new Transaction(this.store);
      this.known.set(id, { number, txn, state: "open" });
      if (!["insert", "find", "update", "delete", "aggregate", "findAndModify", "findandmodify", "distinct", "getMore", "create", "createIndexes", "count", "killCursors"].includes(name)) {
        this.abort(txn);
        throw new MongoError(263, `Cannot run '${name}' in a multi-document transaction.`);
      }
      if (name === "count") {
        this.abort(txn);
        throw new MongoError(263, "Cannot run 'count' in a multi-document transaction.");
      }
      return txn;
    }
    if (had?.number !== number) throw this.none(number);
    if (had.state === "open") return had.txn;
    if (name === "commitTransaction" && had.state === "committed") return undefined;
    if (had.state === "committed") throw new MongoError(256, `Transaction with { txnNumber: ${number} } has been committed.`);
    throw new MongoError(251, `Transaction with { txnNumber: ${number} } has been aborted.`, { errorLabels: ["TransientTransactionError"] });
  }
  private none(number: string): MongoError {
    return new MongoError(251, `Given transaction number ${number} does not match any in-progress transactions. The active transaction number is -1`, { errorLabels: ["TransientTransactionError"] });
  }
  private entry(txn: Transaction): Known | undefined {
    for (const k of this.known.values()) if (k.txn === txn) return k;
    return undefined;
  }
  commit(txn: Transaction | undefined): void {
    if (!txn) return;
    const k = this.entry(txn);
    if (k) {
      k.state = "aborted";
      k.txn = undefined;
    }
    txn.commit();
    if (k) k.state = "committed";
  }
  abort(txn: Transaction): void {
    const k = this.entry(txn);
    if (!k) return;
    k.state = "aborted";
    k.txn = undefined;
    txn.release();
  }
}
