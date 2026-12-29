# This is the file you change. server.py calls it for every request.


class Digest:
    def __init__(self, db, gateway, now):
        self.db = db  # db.run(sql, *values), db.all(sql, *values), with db.whole():
        self.gateway = gateway  # gateway.send(key, person, lines)
        self.now = now  # now() is the time in milliseconds; the checks move it

    # Called once, when the server starts, before tick().
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS events (n INTEGER PRIMARY KEY, id TEXT, person TEXT, kind TEXT, text TEXT)")

    # PUT /people/:name. `quiet` is {"from", "to"} or None, `off` is a list of kinds.
    def choose(self, person, choice):
        return {"person": person, **choice}

    # POST /events. An event has "id", "person", "kind", "text" and "urgent".
    def take(self, event):
        self.db.run("INSERT INTO events (id, person, kind, text) VALUES (?, ?, ?, ?)", event["id"], event["person"], event["kind"], event["text"])
        self.gateway.send(event["id"], event["person"], [event["text"]])
        return {"state": "sent"}

    # Called when the server has started, and each time the clock has moved.
    def tick(self):
        pass
