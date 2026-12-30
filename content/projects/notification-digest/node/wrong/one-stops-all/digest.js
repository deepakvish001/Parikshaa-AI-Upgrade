// This is the file you change. server.js calls it for every request.

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const IST = 5.5 * HOUR; // India is this far ahead of the clock's own time, all year

// The next time it is `hour` o'clock in India, after `time` and never at it.
function nextAt(hour, time) {
  const today = Math.floor((time + IST) / DAY) * DAY - IST + hour * HOUR;
  return today > time ? today : today + DAY;
}

function isQuiet(quiet, time) {
  if (quiet === null) return false;
  const hour = Math.floor((time + IST) / HOUR) % 24;
  // 22 to 6 goes over midnight: it is the late part of one day and the early part of the next.
  return quiet.from < quiet.to ? hour >= quiet.from && hour < quiet.to : hour >= quiet.from || hour < quiet.to;
}

// One line for each kind, in the order they first came.
function linesOf(events) {
  const kinds = Map.groupBy(events, (e) => e.kind);
  return [...kinds].map(([kind, list]) => (list.length === 1 ? list[0].text : `${kind}: ${list.length} new`));
}

export class Digest {
  constructor({ db, gateway, now }) {
    this.db = db;
    this.gateway = gateway;
    this.now = now;
  }

  // Called once, when the server starts, before tick().
  open() {
    this.db.run("CREATE TABLE IF NOT EXISTS people (person TEXT PRIMARY KEY, choice TEXT NOT NULL)");
    // `message` is empty while an event waits, then the message it went into, or 0 when its kind was turned off.
    this.db.run("CREATE TABLE IF NOT EXISTS events (n INTEGER PRIMARY KEY, id TEXT NOT NULL UNIQUE, person TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL, urgent INTEGER NOT NULL, due INTEGER NOT NULL, message INTEGER)");
    this.db.run("CREATE TABLE IF NOT EXISTS messages (n INTEGER PRIMARY KEY, person TEXT NOT NULL, lines TEXT NOT NULL, sent INTEGER NOT NULL DEFAULT 0)");
  }

  choiceOf(person) {
    const [row] = this.db.all("SELECT choice FROM people WHERE person = ?", person);
    return row === undefined ? { hour: 20, quiet: null, off: [] } : JSON.parse(row.choice);
  }

  due({ hour, quiet }, urgent) {
    const time = urgent ? this.now() : nextAt(hour, this.now());
    return isQuiet(quiet, time) ? nextAt(quiet.to, time) : time;
  }

  // PUT /people/:name. `quiet` is { from, to } or null, `off` is a list of kinds.
  async choose(person, choice) {
    this.db.whole(() => {
      this.db.run("INSERT OR REPLACE INTO people (person, choice) VALUES (?, ?)", person, JSON.stringify(choice));
      for (const { n, kind, urgent } of this.db.all("SELECT n, kind, urgent FROM events WHERE person = ? AND message IS NULL", person)) {
        if (choice.off.includes(kind)) this.db.run("UPDATE events SET message = 0 WHERE n = ?", n);
        else this.db.run("UPDATE events SET due = ? WHERE n = ?", this.due(choice, urgent === 1), n);
      }
    });
    await this.tick();
    return { person, ...choice };
  }

  // POST /events
  async take({ id, person, kind, text, urgent }) {
    if (this.db.all("SELECT n FROM events WHERE id = ?", id).length > 0) return { state: "seen" };
    const choice = this.choiceOf(person);
    if (choice.off.includes(kind)) return { state: "off" };
    const due = this.due(choice, urgent);
    this.db.run("INSERT INTO events (id, person, kind, text, urgent, due) VALUES (?, ?, ?, ?, ?, ?)", id, person, kind, text, urgent ? 1 : 0, due);
    if (due > this.now()) return { state: "waiting" };
    await this.tick();
    const [{ sent }] = this.db.all("SELECT sent FROM messages WHERE n = (SELECT message FROM events WHERE id = ?)", id);
    return { state: sent === 1 ? "sent" : "waiting" };
  }

  // Called when the server has started, and each time the clock has moved.
  async tick() {
    this.pack();
    for (const { n, person, lines } of this.db.all("SELECT n, person, lines FROM messages WHERE sent = 0 ORDER BY n")) {
      try {
        // The key is the message's own number, so a second try is known as the same message.
        await this.gateway.send(String(n), person, JSON.parse(lines));
        this.db.run("UPDATE messages SET sent = 1 WHERE n = ?", n);
      } catch (error) {
        console.error(`message ${n} is tried again later: ${error.message}`);
        return;
      }
    }
  }

  // Turns what is due into messages. From then on their text is fixed, whatever comes in later.
  pack() {
    this.db.whole(() => {
      const events = this.db.all("SELECT * FROM events WHERE message IS NULL AND due <= ? ORDER BY due, n", this.now());
      const bundles = Map.groupBy(events, (e) => (e.urgent === 1 ? e.n : `${e.due} ${e.person}`));
      for (const list of bundles.values()) {
        this.db.run("INSERT INTO messages (person, lines) VALUES (?, ?)", list[0].person, JSON.stringify(list[0].urgent === 1 ? [list[0].text] : linesOf(list)));
        const [{ n }] = this.db.all("SELECT max(n) AS n FROM messages");
        for (const e of list) this.db.run("UPDATE events SET message = ? WHERE n = ?", n, e.n);
      }
    });
  }
}
