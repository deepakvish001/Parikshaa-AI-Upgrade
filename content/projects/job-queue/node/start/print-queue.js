// This is the file you change. server.js calls it for every request.

export class Queue {
  constructor({ now, db }) {
    this.now = now; // now() is the time in milliseconds; the checks move it
    this.db = db; // await db.run(sql, ...values) and await db.all(sql, ...values)
  }

  // Called once, when the server starts.
  async open() {
    await this.db.run("CREATE TABLE IF NOT EXISTS jobs (id INTEGER PRIMARY KEY, what TEXT NOT NULL)");
  }

  // POST /jobs. `after` is in milliseconds, 0 when nobody gave it. Gives { job }.
  async add({ what, priority, after }) {
    const [{ id }] = await this.db.all("INSERT INTO jobs (what) VALUES (?) RETURNING id", what);
    return { job: id };
  }

  // POST /take. Gives { job, what, try, until }, or null when there is nothing to do.
  async take(worker) {
    const [job] = await this.db.all("SELECT id, what FROM jobs ORDER BY id LIMIT 1");
    return job === undefined ? null : { job: job.id, what: job.what, try: 1, until: this.now() };
  }

  // POST /jobs/:id/done. Gives { job, state } or { error }.
  async done(id, worker) {
    return { error: "no_such_job" };
  }

  // POST /jobs/:id/failed. Gives { job, state } or { error }.
  async failed(id, worker) {
    return { error: "no_such_job" };
  }

  // GET /jobs/:id. Gives { job, what, priority, state, tries } or { error }.
  async job(id) {
    return { error: "no_such_job" };
  }

  // GET /dead. Gives a list of ids.
  async dead() {
    return [];
  }
}
