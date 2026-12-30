// The database, a file that outlives the server (SQLite). It is finished.
import { DatabaseSync } from "node:sqlite";

const file = new DatabaseSync("tiffin.db");

export const db = {
  /** Runs one statement that writes. Says how many rows it changed. */
  run: (sql, ...values) => Number(file.prepare(sql).run(...values).changes),
  /** Runs one query, or a statement with RETURNING. The rows, each an object. */
  all: (sql, ...values) => file.prepare(sql).all(...values).map((row) => ({ ...row })),
};
