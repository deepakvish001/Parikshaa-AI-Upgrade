# This is the file you change. server.py calls it for every request.
import json
import sys

HOUR = 3_600_000
DAY = 24 * HOUR
IST = 11 * HOUR // 2  # India is this far ahead of the clock's own time, all year


# The next time it is `hour` o'clock in India, after `time` and never at it.
def next_at(hour, time):
    today = (time + IST) // DAY * DAY - IST + hour * HOUR
    return today if today > time else today + DAY


def is_quiet(quiet, time):
    if quiet is None:
        return False
    hour = (time + IST) // HOUR % 24
    start, end = quiet["from"], quiet["to"]
    # 22 to 6 goes over midnight: it is the late part of one day and the early part of the next.
    return start <= hour < end if start < end else hour >= start or hour < end


# One line for each kind, in the order they first came.
def lines_of(events):
    kinds = {}
    for e in events:
        kinds.setdefault(e["kind"], []).append(e["text"])
    return [texts[0] if len(texts) == 1 else f"{kind}: {len(texts)} new" for kind, texts in kinds.items()]


class Digest:
    def __init__(self, db, gateway, now):
        self.db = db
        self.gateway = gateway
        self.now = now

    # Called once, when the server starts, before tick().
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS people (person TEXT PRIMARY KEY, choice TEXT NOT NULL)")
        # `message` is empty while an event waits, then the message it went into, or 0 when its kind was turned off.
        self.db.run("CREATE TABLE IF NOT EXISTS events (n INTEGER PRIMARY KEY, id TEXT NOT NULL UNIQUE, person TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL, urgent INTEGER NOT NULL, due INTEGER NOT NULL, message INTEGER)")
        self.db.run("CREATE TABLE IF NOT EXISTS messages (n INTEGER PRIMARY KEY, person TEXT NOT NULL, lines TEXT NOT NULL, sent INTEGER NOT NULL DEFAULT 0)")

    def choice_of(self, person):
        rows = self.db.all("SELECT choice FROM people WHERE person = ?", person)
        return json.loads(rows[0]["choice"]) if rows else {"hour": 20, "quiet": None, "off": []}

    def due(self, choice, urgent):
        time = self.now() if urgent else next_at(choice["hour"], self.now())
        return next_at(choice["quiet"]["to"], time) if is_quiet(choice["quiet"], time) else time

    # PUT /people/:name. `quiet` is {"from", "to"} or None, `off` is a list of kinds.
    def choose(self, person, choice):
        with self.db.whole():
            self.db.run("INSERT OR REPLACE INTO people (person, choice) VALUES (?, ?)", person, json.dumps(choice))
            for e in self.db.all("SELECT n, kind, urgent FROM events WHERE person = ? AND message IS NULL", person):
                if e["kind"] in choice["off"]:
                    self.db.run("UPDATE events SET message = 0 WHERE n = ?", e["n"])
                else:
                    self.db.run("UPDATE events SET due = ? WHERE n = ?", self.due(choice, e["urgent"]), e["n"])
        self.tick()
        return {"person": person, **choice}

    # POST /events. An event has "id", "person", "kind", "text" and "urgent".
    def take(self, event):
        with self.db.whole():
            if self.db.all("SELECT n FROM events WHERE id = ?", event["id"]):
                return {"state": "seen"}
            choice = self.choice_of(event["person"])
            if event["kind"] in choice["off"]:
                return {"state": "off"}
            due = self.due(choice, event["urgent"])
            self.db.run("INSERT INTO events (id, person, kind, text, urgent, due) VALUES (?, ?, ?, ?, ?, ?)", event["id"], event["person"], event["kind"], event["text"], event["urgent"], due)
        if due > self.now():
            return {"state": "waiting"}
        self.tick()
        rows = self.db.all("SELECT sent FROM messages WHERE n = (SELECT message FROM events WHERE id = ?)", event["id"])
        return {"state": "sent" if rows[0]["sent"] else "waiting"}

    # Called when the server has started, and each time the clock has moved.
    def tick(self):
        self.pack()
        for m in self.db.all("SELECT n, person, lines FROM messages WHERE sent = 0 ORDER BY n"):
            try:
                # The key is the message's own number, so a second try is known as the same message.
                self.gateway.send(str(m["n"]), m["person"], json.loads(m["lines"]))
                self.db.run("UPDATE messages SET sent = 1 WHERE n = ?", m["n"])
            except ConnectionError as error:
                print(f"message {m['n']} is tried again later: {error}", file=sys.stderr)
                return

    # Turns what is due into messages. From then on their text is fixed, whatever comes in later.
    def pack(self):
        with self.db.whole():
            bundles = {}
            for e in self.db.all("SELECT * FROM events WHERE message IS NULL AND due <= ? ORDER BY due, n", self.now()):
                bundles.setdefault(e["n"] if e["urgent"] else (e["due"], e["person"]), []).append(e)
            for events in bundles.values():
                lines = [events[0]["text"]] if events[0]["urgent"] else lines_of(events)
                self.db.run("INSERT INTO messages (person, lines) VALUES (?, ?)", events[0]["person"], json.dumps(lines))
                n = self.db.all("SELECT max(n) AS n FROM messages")[0]["n"]
                for e in events:
                    self.db.run("UPDATE events SET message = ? WHERE n = ?", n, e["n"])
