// The database, a file that outlives the server (SQLite). It is finished.
import { DatabaseSync } from "node:sqlite";

const file = new DatabaseSync("digest.db");

export const db = {
  /** Runs one statement that writes. Says how many rows it changed. */
  run: (sql, ...values) => Number(file.prepare(sql).run(...values).changes),
  /** Runs one query. The rows, each an object. */
  all: (sql, ...values) => file.prepare(sql).all(...values).map((row) => ({ ...row })),
  /** Runs work(), which must not wait for anything: all it writes is kept, or nothing if it throws. */
  whole(work) {
    file.exec("BEGIN IMMEDIATE");
    try {
      const out = work();
      file.exec("COMMIT");
      return out;
    } catch (error) {
      file.exec("ROLLBACK");
      throw error;
    }
  },
};
