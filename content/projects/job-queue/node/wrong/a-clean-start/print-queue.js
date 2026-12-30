// This is the file you change. server.js calls it for every request.

const LEASE = 30_000;
const TRIES = 5;
const FIRST_WAIT = 10_000;

export class Queue {
  constructor({ now, db }) {
    this.now = now;
    this.db = db;
  }

  // Called once, when the server starts.
  async open() {
    // ready: from when it may be taken. until: the end of the lease. died: when it went to the dead list.
    await this.db.run(`CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY, what TEXT NOT NULL, priority INTEGER NOT NULL, ready INTEGER NOT NULL,
      state TEXT NOT NULL DEFAULT 'waiting', tries INTEGER NOT NULL DEFAULT 0, worker TEXT, until INTEGER, died INTEGER)`);
    await this.db.run("UPDATE jobs SET state = 'waiting', worker = NULL WHERE state = 'taken'");
  }

  // Nobody runs at the end of a lease, so every request first writes down which ones are over.
  async endLeases() {
    await this.db.run(
      "UPDATE jobs SET state = iif(tries >= ?, 'dead', 'waiting'), died = until, worker = NULL WHERE state = 'taken' AND until <= ?",
      TRIES, this.now(),
    );
  }

  // POST /jobs. `after` is in milliseconds, 0 when nobody gave it.
  async add({ what, priority, after }) {
    const [job] = await this.db.all("INSERT INTO jobs (what, priority, ready) VALUES (?, ?, ?) RETURNING id AS job", what, priority, this.now() + after);
    return job;
  }

  // POST /take
  async take(worker) {
    await this.endLeases();
    const now = this.now();
    // The look and the mark are one statement: the database lets nobody in between.
    const [job] = await this.db.all(
      `UPDATE jobs SET state = 'taken', tries = tries + 1, worker = ?, until = ?
       WHERE id = (SELECT id FROM jobs WHERE state = 'waiting' AND ready <= ? ORDER BY priority DESC, id LIMIT 1)
       RETURNING id AS job, what, tries AS try, until`,
      worker, now + LEASE, now,
    );
    return job ?? null;
  }

  // POST /jobs/:id/done
  async done(id, worker) {
    await this.endLeases();
    const rows = await this.db.all("UPDATE jobs SET state = 'done' WHERE id = ? AND state = 'taken' AND worker = ? RETURNING id AS job, state", id, worker);
    return rows[0] ?? this.whyNot(id);
  }

  // POST /jobs/:id/failed
  async failed(id, worker) {
    await this.endLeases();
    const now = this.now();
    // 10 s after the first try, and twice as long after each one more.
    const rows = await this.db.all(
      `UPDATE jobs SET state = iif(tries >= ?, 'dead', 'waiting'), ready = ? + ? * (1 << (tries - 1)), died = ?, worker = NULL
       WHERE id = ? AND state = 'taken' AND worker = ? RETURNING id AS job, state`,
      TRIES, now, FIRST_WAIT, now, id, worker,
    );
    return rows[0] ?? this.whyNot(id);
  }

  async whyNot(id) {
    const rows = await this.db.all("SELECT id FROM jobs WHERE id = ?", id);
    return { error: rows.length === 0 ? "no_such_job" : "not_yours" };
  }

  // GET /jobs/:id
  async job(id) {
    await this.endLeases();
    const rows = await this.db.all("SELECT id AS job, what, priority, state, tries FROM jobs WHERE id = ?", id);
    return rows[0] ?? { error: "no_such_job" };
  }

  // GET /dead
  async dead() {
    await this.endLeases();
    const rows = await this.db.all("SELECT id FROM jobs WHERE state = 'dead' ORDER BY died, id");
    return rows.map((row) => row.id);
  }
}
