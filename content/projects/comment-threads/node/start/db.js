// The database, a file that outlives the server (SQLite). It is finished. It stands in another room: each call takes a moment.
import { DatabaseSync } from "node:sqlite";
import { setTimeout as moment } from "node:timers/promises";

const file = new DatabaseSync("comments.db");
const meter = { queries: 0, rows: 0 };

const now = {
  run: (sql, ...values) => Number(file.prepare(sql).run(...values).changes),
  all(sql, ...values) {
    const rows = file.prepare(sql).all(...values).map((row) => ({ ...row }));
    meter.queries += 1;
    meter.rows += rows.length;
    return rows;
  },
};

export const db = {
  /** Runs one statement that writes. Says how many rows it changed. */
  async run(sql, ...values) {
    await moment(5);
    return now.run(sql, ...values);
  },
  /** Runs one query. The rows, each an object. */
  async all(sql, ...values) {
    await moment(5);
    return now.all(sql, ...values);
  },
  /** Runs work(tx) in one go, with nothing of others in between. Inside, tx.run and tx.all answer at once: no await. All it writes is kept, or nothing if it throws. */
  async whole(work) {
    await moment(5);
    file.exec("BEGIN IMMEDIATE");
    try {
      const out = work(now);
      file.exec("COMMIT");
      return out;
    } catch (error) {
      file.exec("ROLLBACK");
      throw error;
    }
  },
  /** For the checks: the queries since the last look, and the rows they gave. */
  read: () => {
    const out = { ...meter };
    Object.assign(meter, { queries: 0, rows: 0 });
    return out;
  },
};
