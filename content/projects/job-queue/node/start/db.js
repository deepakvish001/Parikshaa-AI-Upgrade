// The database, a file that outlives the server (SQLite). It is finished. It stands in another room, so every statement takes a moment.
import { DatabaseSync } from "node:sqlite";
import { setTimeout as moment } from "node:timers/promises";

const file = new DatabaseSync("queue.db");

export const db = {
  /** Runs one statement that writes. Says how many rows it changed. */
  async run(sql, ...values) {
    await moment(10);
    return Number(file.prepare(sql).run(...values).changes);
  },
  /** Runs one statement that gives rows: a SELECT, or a writing one with RETURNING. The rows, each an object. */
  async all(sql, ...values) {
    await moment(10);
    return file.prepare(sql).all(...values).map((row) => ({ ...row }));
  },
};
