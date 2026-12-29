// This is the file you change. server.js calls it for every request.

export class Digest {
  constructor({ db, gateway, now }) {
    this.db = db; // db.run(sql, ...values), db.all(sql, ...values), db.whole(work)
    this.gateway = gateway; // await gateway.send(key, person, lines)
    this.now = now; // now() is the time in milliseconds; the checks move it
  }

  // Called once, when the server starts, before tick().
  open() {
    this.db.run("CREATE TABLE IF NOT EXISTS events (n INTEGER PRIMARY KEY, id TEXT, person TEXT, kind TEXT, text TEXT)");
  }

  // PUT /people/:name. `quiet` is { from, to } or null, `off` is a list of kinds.
  async choose(person, { hour, quiet, off }) {
    return { person, hour, quiet, off };
  }

  // POST /events
  async take({ id, person, kind, text, urgent }) {
    this.db.run("INSERT INTO events (id, person, kind, text) VALUES (?, ?, ?, ?)", id, person, kind, text);
    await this.gateway.send(id, person, [text]);
    return { state: "sent" };
  }

  // Called when the server has started, and each time the clock has moved.
  async tick() {}
}
